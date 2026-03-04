import { FileItem } from '../stores/chat'

export interface MessageData {
  id: number
  role: 'user' | 'assistant'
  content: string
  reasoning_content?: string
  files?: FileItem[]
  completion_tokens?: number
  speed?: number
  loading?: boolean
}

let messageIdCounter = 0

export const messageHandler = {
  formatMessage(
    role: 'user' | 'assistant',
    content: string,
    reasoning_content: string = '',
    files: FileItem[] = []
  ): MessageData {
    return {
      id: Date.now() + (messageIdCounter++),
      role,
      content,
      reasoning_content,
      files,
      completion_tokens: 0,
      speed: 0,
      loading: false,
    }
  },

  async handleStreamResponse(
    response: Response,
    updateCallback: (content: string, reasoning_content: string, tokens: number, speed: string) => void
  ) {
    const reader = response.body?.getReader()
    if (!reader) return

    const decoder = new TextDecoder()
    let accumulatedContent = ''
    let accumulatedReasoning = ''
    let startTime = Date.now()

    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      const chunk = decoder.decode(value)
      const lines = chunk.split('\n').filter((line) => line.trim() !== '')

      for (const line of lines) {
        if (line === 'data: [DONE]') continue
        if (line.startsWith('data: ')) {
          try {
            const data = JSON.parse(line.slice(5))
            const content = data.choices[0].delta.content || ''
            const reasoning = data.choices[0].delta.reasoning_content || ''

            accumulatedContent += content
            accumulatedReasoning += reasoning

            updateCallback(
              accumulatedContent,
              accumulatedReasoning,
              data.usage?.completion_tokens || 0,
              ((data.usage?.completion_tokens || 0) / ((Date.now() - startTime) / 1000)).toFixed(2)
            )
          } catch (e) {
            console.error('Parse error:', e)
          }
        }
      }
    }
  },

  handleNormalResponse(
    response: any,
    updateCallback: (content: string, reasoning_content: string, tokens: number, speed: string) => void
  ) {
    updateCallback(
      response.choices[0]?.message.content,
      response.choices[0]?.message.reasoning_content || '',
      response.usage?.completion_tokens,
      response.speed
    )
  },

  async handleResponse(
    response: Response | any,
    isStream: boolean,
    updateCallback: (content: string, reasoning_content: string, tokens: number, speed: string) => void
  ) {
    if (isStream) {
      await this.handleStreamResponse(response, updateCallback)
    } else {
      this.handleNormalResponse(response, updateCallback)
    }
  },
}




