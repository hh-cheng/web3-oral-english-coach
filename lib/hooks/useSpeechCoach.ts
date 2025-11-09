import { useRef, useState, useCallback } from 'react'

export interface EvaluationResponse {
  summary: string
  scores: {
    grammar: number
    pronunciation: number
    fluency: number
  }
  scoreExplanations: {
    grammar?: string
    pronunciation?: string
    fluency?: string
  }
  notes: {
    grammar: string[]
    pronunciation: string[]
    fluency: string[]
  }
  drill: {
    pronunciation: string
    speakingPrompt: string
  }
  encouragement: string
}

export interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: Date
  evaluation?: EvaluationResponse
}

export default function useSpeechCoach() {
  const [sessionId, setSessionId] = useState<string>()
  const [messages, setMessages] = useState<Message[]>([])
  const [isRecording, setIsRecording] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const addMessage = useCallback(
    (message: Omit<Message, 'id' | 'timestamp'>) => {
      const newMessage: Message = {
        ...message,
        id: Date.now().toString(),
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, newMessage])
      return newMessage
    },
    [],
  )

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream

      mediaRecorderRef.current = new MediaRecorder(stream, {
        mimeType: 'audio/webm',
      })

      mediaRecorderRef.current.ondataavailable = async (evt) => {
        if (evt.data.size === 0) return

        setIsProcessing(true)

        try {
          const fd = new FormData()
          fd.append('file', evt.data, `speech-${Date.now()}.webm`)
          if (sessionId) fd.append('sessionId', sessionId)

          const res = await fetch(
            'https://oral-english.bonelycheng.cc/evaluate',
            // 'http://localhost:8787/evaluate',
            {
              method: 'POST',
              body: fd,
            },
          )

          if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`)
          }

          const data = await res.json()
          console.log('API Response:', data) // Debug log
          setSessionId(data.sessionId)

          // Extract evaluation data (it's nested under data.evaluation)
          const evaluation = data.evaluation

          // Add assistant response with feedback and evaluation
          const messageData = {
            type: 'assistant' as const,
            content:
              evaluation?.summary ||
              'Thank you for your speech! Keep practicing.',
            evaluation: evaluation
              ? {
                  summary: evaluation.summary,
                  scores: {
                    grammar: evaluation.scores?.grammar || 0,
                    pronunciation: evaluation.scores?.pronunciation || 0,
                    fluency: evaluation.scores?.fluency || 0,
                  },
                  scoreExplanations: {
                    grammar: evaluation.scoreExplanations?.grammar,
                    pronunciation: evaluation.scoreExplanations?.pronunciation,
                    fluency: evaluation.scoreExplanations?.fluency,
                  },
                  notes: {
                    grammar: evaluation.notes?.grammar || [],
                    pronunciation: evaluation.notes?.pronunciation || [],
                    fluency: evaluation.notes?.fluency || [],
                  },
                  drill: {
                    pronunciation: evaluation.drill?.pronunciation || '',
                    speakingPrompt: evaluation.drill?.speakingPrompt || '',
                  },
                  encouragement: evaluation.encouragement || '',
                }
              : undefined,
          }

          console.log('Message being added:', messageData) // Debug log
          addMessage(messageData)
        } catch (error) {
          console.error('Error processing speech:', error)
          addMessage({
            type: 'assistant',
            content:
              'Sorry, there was an error processing your speech. Please try again.',
          })
        } finally {
          setIsProcessing(false)
        }
      }

      mediaRecorderRef.current.onstart = () => {
        setIsRecording(true)
        addMessage({
          type: 'user',
          content: '🎤 Recording...',
        })
      }

      mediaRecorderRef.current.onstop = () => {
        setIsRecording(false)
        // Update the last user message to show it's finished recording
        setMessages((prev) => {
          const updated = [...prev]
          const lastMessage = updated[updated.length - 1]
          if (
            lastMessage &&
            lastMessage.type === 'user' &&
            lastMessage.content === '🎤 Recording...'
          ) {
            lastMessage.content = '🎤 Speech recorded'
          }
          return updated
        })
      }

      mediaRecorderRef.current.start()
    } catch (error) {
      console.error('Error starting recording:', error)
      addMessage({
        type: 'assistant',
        content:
          "Sorry, I couldn't access your microphone. Please check your permissions and try again.",
      })
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()

      // Stop all tracks to release the microphone
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
        streamRef.current = null
      }
    }
  }

  const clearMessages = () => {
    setMessages([])
    setSessionId(undefined)
  }

  return {
    messages,
    isRecording,
    isProcessing,
    startRecording,
    stopRecording,
    clearMessages,
    addMessage,
  }
}
