import { useEffect, useRef, useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import ChatInput from '../components/ChatInput'
import ChatMessage from '../components/ChatMessage'
import SettingsPanel from '../components/SettingsPanel'
import PopupMenu from '../components/PopupMenu'
import DialogEdit from '../components/DialogEdit'
import { useChatStore } from '../stores/chat'
import { messageHandler } from '../utils/messageHandler'
import { createChatCompletion } from '../utils/api'
import { useSettingStore } from '../stores/setting'
import './ChatView.scss'

const ChatView = () => {
  const navigate = useNavigate()
  const messagesContainerRef = useRef<HTMLDivElement>(null)
  const [settingsPanelOpen, setSettingsPanelOpen] = useState(false)
  const dialogEditRef = useRef<{ openDialog: (id: string, type: string) => void }>(null)

  const conversations = useChatStore((state) => state.conversations)
  const isLoading = useChatStore((state) => state.isLoading)
  const currentConversationId = useChatStore((state) => state.currentConversationId)
  const createConversation = useChatStore((state) => state.createConversation)
  const addMessage = useChatStore((state) => state.addMessage)
  const setIsLoading = useChatStore((state) => state.setIsLoading)
  const updateLastMessage = useChatStore((state) => state.updateLastMessage)
  const getLastMessage = useChatStore((state) => state.getLastMessage)

  const currentConversation = useMemo(
    () => conversations.find((conv) => conv.id === currentConversationId),
    [conversations, currentConversationId]
  )

  const currentMessages = useMemo(() => currentConversation?.messages || [], [currentConversation])

  const settings = useSettingStore((state) => state.settings)

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight
    }
  }, [currentMessages])

  useEffect(() => {
    if (conversations.length === 0) {
      createConversation()
    }
  }, [conversations.length, createConversation])

  const handleSend = async (messageContent: { text: string; files: any[] }) => {
    try {
      addMessage(messageHandler.formatMessage('user', messageContent.text, '', messageContent.files))
      addMessage(messageHandler.formatMessage('assistant', '', ''))
      updateLastMessage('', '', 0, 0, true)

      setIsLoading(true)

      // 获取最新的消息列表
      const state = useChatStore.getState()
      const conversation = state.conversations.find((c) => c.id === currentConversationId)
      //给API发的消息取消最后一个消息,因为最后一个是角色为AI的空消息，但是AI要求最后一个消息不能是角色为AI的消息
      const messages = (conversation?.messages || []).slice(0, -1).map(({ role, content }) => ({ role, content }));

      const response = await createChatCompletion(messages)

      await messageHandler.handleResponse(
        response,
        settings.stream,
        (content, reasoning_content, tokens, speed) => {
          updateLastMessage(content, reasoning_content, tokens, parseFloat(speed), false)
        }
      )
    } catch (error) {
      console.error('Failed to send message:', error)
      updateLastMessage('抱歉，发生了一些错误，请稍后重试。', '', 0, 0, false)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegenerate = async () => {
    try {
      const lastUserMessage = currentMessages[currentMessages.length - 2]
      const conversation = conversations.find((c) => c.id === currentConversationId)
      if (conversation) {
        const updatedMessages = conversation.messages.slice(0, -2)
        useChatStore.setState((state) => ({
          conversations: state.conversations.map((conv) =>
            conv.id === currentConversationId ? { ...conv, messages: updatedMessages } : conv
          ),
        }))
      }
      await handleSend({ text: lastUserMessage.content, files: lastUserMessage.files || [] })
    } catch (error) {
      console.error('Failed to regenerate message:', error)
    }
  }

  const handleNewChat = () => {
    createConversation()
  }

  const formatTitle = (title: string) => {
    return title.length > 4 ? title.slice(0, 4) + '...' : title
  }

  const currentTitle = currentConversation?.title || 'LLM Chat'

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="header-left">
          <PopupMenu />
          <button className="new-chat-btn" onClick={handleNewChat}>
            <span>+</span>
            新对话
          </button>
          <div className="divider"></div>
          <div className="title-wrapper">
            <h1 className="chat-title">{formatTitle(currentTitle)}</h1>
            <button
              className="edit-btn"
              onClick={() => dialogEditRef.current?.openDialog(currentConversationId, 'edit')}
            >
              <img src="/src/assets/photo/编辑.png" alt="edit" />
            </button>
          </div>
        </div>

        <div className="header-right">
          <button className="action-btn" onClick={() => setSettingsPanelOpen(true)} title="设置">
            <img src="/src/assets/photo/设置.png" alt="settings" />
          </button>
          <button className="action-btn" onClick={() => navigate('/')} title="回到首页">
            <img src="/src/assets/photo/返回.png" alt="back" />
          </button>
        </div>
      </div>

      <div className="messages-container" ref={messagesContainerRef}>
        {currentMessages.length > 0 ? (
          currentMessages.map((message, index) => (
            <ChatMessage
              key={message.id}
              message={message}
              isLastAssistantMessage={
                index === currentMessages.length - 1 && message.role === 'assistant'
              }
              onRegenerate={handleRegenerate}
            />
          ))
        ) : (
          <div className="empty-state">
            <div className="empty-content">
              <img src="/src/assets/photo/对话.png" alt="chat" className="empty-icon" />
              <h2>开始对话吧</h2>
              <p>有什么想和我聊的吗？</p>
            </div>
          </div>
        )}
      </div>

      <div className="chat-input-container">
        <ChatInput loading={isLoading} onSend={handleSend} />
      </div>

      <SettingsPanel isOpen={settingsPanelOpen} onClose={() => setSettingsPanelOpen(false)} />
      <DialogEdit ref={dialogEditRef} />
    </div>
  )
}

export default ChatView

