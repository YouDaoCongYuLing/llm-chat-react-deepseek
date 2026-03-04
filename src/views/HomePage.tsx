import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SearchDialog from '../components/SearchDialog'
import './HomePage.scss'

const HomePage = () => {
  const [showSearchDialog, setShowSearchDialog] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowSearchDialog(false)
      }
      if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
        event.preventDefault()
        setShowSearchDialog(true)
      }
    }

    document.addEventListener('keydown', handleKeydown)
    return () => {
      document.removeEventListener('keydown', handleKeydown)
    }
  }, [])

  const handleSearchClick = () => {
    setShowSearchDialog(true)
  }

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    
    if ((e.target as HTMLElement).classList.contains('search-dialog-overlay')) {
      setShowSearchDialog(false)
    }
  }

  return (
    <div className="home-page">
      <header className="header">
        <div className="header-left">
          <span className="logo-text" onClick={() => navigate('/')}>
            LLM Chat
          </span>
        </div>
        <div className="header-right">
          <div className="search-container" onClick={handleSearchClick}>
            <div className="search-input">
              <span className="search-icon">🔍</span>
              <input type="text" placeholder="搜索" readOnly />
              <div className="shortcut-key">Ctrl + K</div>
            </div>
          </div>
          <a href="https://github.com/Solomon-He/LLM-chat" target="_blank" rel="noopener noreferrer" className="github-link">
            <img src="/src/assets/photo/github.png" alt="GitHub" className="github-icon" />
          </a>
        </div>
      </header>

      <main className="main-content">
        <div className="hero-section">
          <h1 className="title">欢迎使用 LLM Chat</h1>
          <p className="description">
            一个强大的 AI 聊天助手，基于大语言模型，为您提供智能对话体验
          </p>
          <div className="features">
            <div className="feature-item">
              <div className="feature-icon">💬</div>
              <h3>智能对话</h3>
              <p>自然流畅的对话体验，理解上下文</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📄</div>
              <h3>文件支持</h3>
              <p>支持多种格式文件上传，增强信息输入</p>
              <p className="note">注意：由于接口限制，后台无法读取到文件内容</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">⚙️</div>
              <h3>个性化设置</h3>
              <p>可自定义的对话参数，满足不同场景需求</p>
              <p className="note" style={{ color: '#3f7af1' }}>支持 deepseek_r1 模型</p>
            </div>
          </div>
          <Link to="/chat" className="start-button">
            <span className="mirror-text">开始对话</span>
            <div className="liquid"></div>
          </Link>
        </div>
      </main>

      {showSearchDialog && (
        <div className="search-dialog-overlay fade-enter-active" onClick={handleOverlayClick}>
          <div className="search-dialog-container" onClick={(e) => e.stopPropagation()}>
            <SearchDialog />
          </div>
        </div>
      )}
    </div>
  )
}

export default HomePage




