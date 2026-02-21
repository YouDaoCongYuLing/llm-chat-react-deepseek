import { useState, useEffect, useRef } from 'react'
import { useSettingStore, modelOptions } from '../stores/setting'
import './SettingsPanel.scss'

interface SettingsPanelProps {
  isOpen: boolean
  onClose: () => void
}

const SettingsPanel = ({ isOpen, onClose }: SettingsPanelProps) => {
  const settings = useSettingStore((state) => state.settings)
  const [localSettings, setLocalSettings] = useState(settings)
  const drawerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setLocalSettings(settings)
  }, [settings])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, onClose])

  const currentMaxTokens = modelOptions.find((option) => option.value === localSettings.model)?.maxTokens || 4096

  const handleModelChange = (model: string) => {
    const selectedModel = modelOptions.find((option) => option.value === model)
    if (selectedModel) {
      setLocalSettings({
        ...localSettings,
        model,
        maxTokens: Math.min(localSettings.maxTokens, selectedModel.maxTokens),
      })
      useSettingStore.setState({
        settings: {
          ...localSettings,
          model,
          maxTokens: Math.min(localSettings.maxTokens, selectedModel.maxTokens),
        },
      })
    }
  }

  const handleChange = (key: keyof typeof localSettings, value: any) => {
    const newSettings = { ...localSettings, [key]: value }
    setLocalSettings(newSettings)
    useSettingStore.setState({ settings: newSettings })
  }

  if (!isOpen) return null

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-drawer" ref={drawerRef} onClick={(e) => e.stopPropagation()}>
        <div className="settings-header">
          <h2>设置</h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="setting-container">
          <div className="setting-item">
            <div className="setting-label">Model</div>
            <select
              className="model-select"
              value={localSettings.model}
              onChange={(e) => handleModelChange(e.target.value)}
            >
              {modelOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="setting-item">
            <div className="setting-label-row">
              <div className="label-with-tooltip">
                <span>流式响应</span>
                <span className="tooltip-icon" title="开启后将流式响应 AI 的回复">
                  ?
                </span>
              </div>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={localSettings.stream}
                  onChange={(e) => handleChange('stream', e.target.checked)}
                />
                <span className="slider"></span>
              </label>
            </div>
          </div>

          <div className="setting-item">
            <div className="setting-label-row">
              <div className="label-with-tooltip">
                <span>API Key</span>
                <span className="tooltip-icon" title="设置 API Key">
                  ?
                </span>
              </div>
              <a href="https://cloud.siliconflow.cn/account/ak" target="_blank" rel="noopener noreferrer" className="get-key-link">
                获取 API Key
              </a>
            </div>
            <input
              type="password"
              className="api-key-input"
              value={localSettings.apiKey}
              onChange={(e) => handleChange('apiKey', e.target.value)}
              placeholder="请输入 API Key"
            />
          </div>

          <div className="setting-item">
            <div className="setting-label">
              Max Tokens
              <span className="tooltip-icon" title="生成文本的最大长度">?</span>
            </div>
            <div className="setting-control">
              <input
                type="range"
                min="1"
                max={currentMaxTokens}
                step="1"
                value={localSettings.maxTokens}
                onChange={(e) => handleChange('maxTokens', Number(e.target.value))}
                className="setting-slider"
              />
              <input
                type="number"
                min="1"
                max={currentMaxTokens}
                step="1"
                value={localSettings.maxTokens}
                onChange={(e) => handleChange('maxTokens', Number(e.target.value))}
                className="setting-input-number"
              />
            </div>
          </div>

          <div className="setting-item">
            <div className="setting-label">
              Temperature
              <span className="tooltip-icon" title="值越高，回答越随机">?</span>
            </div>
            <div className="setting-control">
              <input
                type="range"
                min="0"
                max="2"
                step="0.1"
                value={localSettings.temperature}
                onChange={(e) => handleChange('temperature', Number(e.target.value))}
                className="setting-slider"
              />
              <input
                type="number"
                min="0"
                max="2"
                step="0.1"
                value={localSettings.temperature}
                onChange={(e) => handleChange('temperature', Number(e.target.value))}
                className="setting-input-number"
              />
            </div>
          </div>

          <div className="setting-item">
            <div className="setting-label">
              Top-P
              <span className="tooltip-icon" title="核采样阈值">?</span>
            </div>
            <div className="setting-control">
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={localSettings.topP}
                onChange={(e) => handleChange('topP', Number(e.target.value))}
                className="setting-slider"
              />
              <input
                type="number"
                min="0"
                max="1"
                step="0.1"
                value={localSettings.topP}
                onChange={(e) => handleChange('topP', Number(e.target.value))}
                className="setting-input-number"
              />
            </div>
          </div>

          <div className="setting-item">
            <div className="setting-label">
              Top-K
              <span className="tooltip-icon" title="保留概率最高的 K 个词">?</span>
            </div>
            <div className="setting-control">
              <input
                type="range"
                min="1"
                max="100"
                step="1"
                value={localSettings.topK}
                onChange={(e) => handleChange('topK', Number(e.target.value))}
                className="setting-slider"
              />
              <input
                type="number"
                min="1"
                max="100"
                step="1"
                value={localSettings.topK}
                onChange={(e) => handleChange('topK', Number(e.target.value))}
                className="setting-input-number"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SettingsPanel

