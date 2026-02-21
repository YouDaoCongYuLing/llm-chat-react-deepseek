import { useState, useEffect, useRef } from 'react'
import { Message } from '../stores/chat'
import { renderMarkdown } from '../utils/markdown'
import './ChatMessage.scss'

interface ChatMessageProps {
  message: Message
  isLastAssistantMessage: boolean
  onRegenerate: () => void
}

const ChatMessage = ({ message, isLastAssistantMessage, onRegenerate }: ChatMessageProps) => {
  const [isLiked, setIsLiked] = useState(false)
  const [isDisliked, setIsDisliked] = useState(false)
  const [isCopied, setIsCopied] = useState(false)
  const [isReasoningExpanded, setIsReasoningExpanded] = useState(true)
  const messageRef = useRef<HTMLDivElement>(null)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2500)
    } catch (err) {
      console.error('复制失败:', err)
    }
  }

  const handleLike = () => {
    if (isDisliked) setIsDisliked(false)
    setIsLiked(!isLiked)
  }

  const handleDislike = () => {
    if (isLiked) setIsLiked(false)
    setIsDisliked(!isDisliked)
  }

  const handleCodeCopy = async (event: MouseEvent) => {
    const target = event.target as HTMLElement
    const codeBlock = target.closest('.code-block')
    if (!codeBlock) return

    const code = codeBlock.querySelector('code')?.textContent
    if (!code) return

    try {
      await navigator.clipboard.writeText(code)
    } catch (err) {
      console.error('复制失败:', err)
    }
  }

  const handleThemeToggle = (event: MouseEvent) => {
    const target = event.target as HTMLElement
    const codeBlock = target.closest('.code-block')
    const themeBtn = target.closest('[data-action="theme"]')
    if (!codeBlock || !themeBtn) return

    const themeIcon = themeBtn.querySelector('img')
    if (!themeIcon) return

    const lightIcon = themeIcon.getAttribute('data-light-icon')
    const darkIcon = themeIcon.getAttribute('data-dark-icon')

    codeBlock.classList.toggle('dark-theme')
    themeIcon.setAttribute(
      'src',
      codeBlock.classList.contains('dark-theme') ? lightIcon || '' : darkIcon || ''
    )
  }

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.getAttribute('data-action') === 'copy') {
        handleCodeCopy(e)
      } else if (target.getAttribute('data-action') === 'theme') {
        handleThemeToggle(e)
      }
    }

    document.addEventListener('click', handleClick)
    return () => {
      document.removeEventListener('click', handleClick)
    }
  }, [])

  const renderedContent = renderMarkdown(message.content)
  const renderedReasoning = message.reasoning_content ? renderMarkdown(message.reasoning_content) : ''

  return (
    <div className={`message-item ${message.role === 'user' ? 'is-mine' : ''}`} ref={messageRef}>
      <div className="content">
        {message.files && message.files.length > 0 && (
          <div className="files-container">
            {message.files.map((file) => (
              <div key={file.url} className="file-item">
                {file.type === 'image' ? (
                  <div className="image-preview">
                    <img src={file.url} alt={file.name} />
                  </div>
                ) : (
                  <div className="file-preview">
                    <span className="file-icon">📄</span>
                    <span className="file-name">{file.name}</span>
                    <span className="file-size">{(file.size / 1024).toFixed(1)}KB</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {message.loading && message.role === 'assistant' && (
          <div className="thinking-text">
            <img src="/src/assets/photo/加载中.png" alt="loading" className="loading-icon" />
            <span>内容生成中...</span>
          </div>
        )}

        {message.reasoning_content && (
          <>
            <div className="reasoning-toggle" onClick={() => setIsReasoningExpanded(!isReasoningExpanded)}>
              <img src="/src/assets/photo/深度思考.png" alt="thinking" />
              <span>深度思考</span>
              <span className={`toggle-icon ${isReasoningExpanded ? 'is-expanded' : ''}`}>▼</span>
            </div>
            {isReasoningExpanded && (
              <div className="reasoning markdown-body" dangerouslySetInnerHTML={{ __html: renderedReasoning }} />
            )}
          </>
        )}

        <div className="bubble markdown-body" dangerouslySetInnerHTML={{ __html: renderedContent }} />

        {message.role === 'assistant' && !message.loading && (
          <div className="message-actions">
            {isLastAssistantMessage && (
              <button className="action-btn" onClick={onRegenerate} data-tooltip="重新生成">
                <img src="/src/assets/photo/重新生成.png" alt="regenerate" />
              </button>
            )}
            <button className="action-btn" onClick={handleCopy} data-tooltip="复制">
              <img src={isCopied ? '/src/assets/photo/成功.png' : '/src/assets/photo/复制.png'} alt="copy" />
            </button>
            <button className="action-btn" onClick={handleLike} data-tooltip="喜欢">
              <img src={isLiked ? '/src/assets/photo/赞2.png' : '/src/assets/photo/赞.png'} alt="like" />
            </button>
            <button className="action-btn" onClick={handleDislike} data-tooltip="不喜欢">
              <img
                src={isDisliked ? '/src/assets/photo/踩2.png' : '/src/assets/photo/踩.png'}
                alt="dislike"
              />
            </button>
            {message.completion_tokens && (
              <span className="tokens-info">
                tokens: {message.completion_tokens}, speed: {message.speed} tokens/s
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default ChatMessage




