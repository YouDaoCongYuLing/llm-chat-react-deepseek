import { useSettingStore } from '../stores/setting'

/**
 * 调用deepseek的API接口的相关设置
 */
const API_BASE_URL = 'https://api.deepseek.com/chat/completions'

export const createChatCompletion = async (messages: Array<{ role: string; content: string }>) => {
  const settingStore = useSettingStore.getState()
  const payload = {
    model: settingStore.settings.model,
    messages,
    stream: settingStore.settings.stream,
    max_tokens: settingStore.settings.maxTokens,
    temperature: settingStore.settings.temperature,
    top_p: settingStore.settings.topP,
    thinking: {
      type: "enabled"
    }
  }

  const options = {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${settingStore.settings.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  }

  try {
    const startTime = Date.now()
    const response = await fetch(API_BASE_URL, options)

    if (!response.ok) {
      const errorText = await response.text()
      console.error('API Error Response:', errorText)
      throw new Error(`HTTP ${response.status}: ${errorText}`)
    }

    if (settingStore.settings.stream) {
      return response
    } else {
      const data = await response.json()
      const duration = (Date.now() - startTime) / 1000
      data.speed = (data.usage.completion_tokens / duration).toFixed(2)
      return data
    }
  } catch (error) {
    console.error('Chat API Error:', error)
    throw error
  }
}




