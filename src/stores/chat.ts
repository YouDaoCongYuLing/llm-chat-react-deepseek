import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { devtools } from 'zustand/middleware'

export interface Message {
  id: number
  role: 'user' | 'assistant'
  content: string
  reasoning_content?: string
  files?: FileItem[]
  completion_tokens?: number
  speed?: number
  loading?: boolean
  timestamp?: string
}

export interface FileItem {
  name: string
  url: string
  type: 'image' | 'file'
  size: number
}

export interface Conversation {
  id: string
  title: string
  messages: Message[]
  createdAt: number
}

interface ChatStore {
  conversations: Conversation[]
  currentConversationId: string
  isLoading: boolean
  createConversation: () => void
  switchConversation: (conversationId: string) => void
  addMessage: (message: Message) => void
  setIsLoading: (value: boolean) => void
  updateLastMessage: (content: string, reasoning_content?: string, completion_tokens?: number, speed?: number, loading?: boolean) => void
  getLastMessage: () => Message | null
  getCurrentConversation: () => Conversation | undefined
  getCurrentMessages: () => Message[]
  updateConversationTitle: (conversationId: string, newTitle: string) => void
  deleteConversation: (conversationId: string) => void
}

export const useChatStore = create<ChatStore>()(
  devtools(
    persist(
      (set, get) => ({
      conversations: [
        {
          id: '1',
          title: '日常问候',
          messages: [],
          createdAt: Date.now(),
        },
      ],
      currentConversationId: '1',
      isLoading: false,

      getCurrentConversation: () => {
        const state = get()
        return state.conversations.find((conv) => conv.id === state.currentConversationId)
      },

      getCurrentMessages: () => {
        const state = get()
        const conversation = state.conversations.find((conv) => conv.id === state.currentConversationId)
        return conversation?.messages || []
      },

      createConversation: () => {
        const newConversation: Conversation = {
          id: Date.now().toString(),
          title: '日常问候',
          messages: [],
          createdAt: Date.now(),
        }
        set((state) => ({
          conversations: [newConversation, ...state.conversations],
          currentConversationId: newConversation.id,
        }))
      },

      switchConversation: (conversationId: string) => {
        set({ currentConversationId: conversationId })
      },

      addMessage: (message: Message) => {
        const state = get()
        const conversation = state.conversations.find((c) => c.id === state.currentConversationId)
        if (conversation) {
          const newMessage: Message = {
            ...message,
            id: Date.now(),
            timestamp: new Date().toISOString(),
          }
          set((state) => ({
            conversations: state.conversations.map((conv) =>
              conv.id === state.currentConversationId
                ? { ...conv, messages: [...conv.messages, newMessage] }
                : conv
            ),
          }))
        }
      },

      setIsLoading: (value: boolean) => {
        set({ isLoading: value })
      },

      updateLastMessage: (content: string, reasoning_content?: string, completion_tokens?: number, speed?: number, loading?: boolean) => {
        const state = get()
        const conversation = state.conversations.find((c) => c.id === state.currentConversationId)
        if (conversation && conversation.messages.length > 0) {
          set((state) => ({
            conversations: state.conversations.map((conv) =>
              conv.id === state.currentConversationId
                ? {
                    ...conv,
                    messages: conv.messages.map((msg, index) =>
                      index === conv.messages.length - 1
                        ? {
                            ...msg,
                            content,
                            reasoning_content: reasoning_content !== undefined ? reasoning_content : msg.reasoning_content,
                            completion_tokens: completion_tokens !== undefined ? completion_tokens : msg.completion_tokens,
                            speed: speed !== undefined ? speed : msg.speed,
                            loading: loading !== undefined ? loading : msg.loading,
                          }
                        : msg
                    ),
                  }
                : conv
            ),
          }))
        }
      },

      getLastMessage: () => {
        const state = get()
        const conversation = state.conversations.find((c) => c.id === state.currentConversationId)
        if (conversation && conversation.messages.length > 0) {
          return conversation.messages[conversation.messages.length - 1]
        }
        return null
      },

      updateConversationTitle: (conversationId: string, newTitle: string) => {
        set((state) => ({
          conversations: state.conversations.map((conv) =>
            conv.id === conversationId ? { ...conv, title: newTitle } : conv
          ),
        }))
      },

      deleteConversation: (conversationId: string) => {
        set((state) => {
          const filtered = state.conversations.filter((c) => c.id !== conversationId)
          let newCurrentId = state.currentConversationId

          if (filtered.length === 0) {
            // 如果删除后没有对话了，创建一个新对话
            const newConversation: Conversation = {
              id: Date.now().toString(),
              title: '日常问候',
              messages: [],
              createdAt: Date.now(),
            }
            return {
              conversations: [newConversation],
              currentConversationId: newConversation.id,
            }
          } else if (conversationId === state.currentConversationId) {
            // 如果删除的是当前对话，切换到第一个对话
            newCurrentId = filtered[0].id
          }

          return {
            conversations: filtered,
            currentConversationId: newCurrentId,
          }
        })
      },
      }),
      {
        name: 'llm-chat-storage',
        storage: createJSONStorage(() => localStorage),
      }
    ),
    { name: 'ChatStore' }
  )
)
