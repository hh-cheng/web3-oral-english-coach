'use client'
import { useEffect, useRef } from 'react'

import MessageBubble from '@/components/MessageBubble'
import useSpeechCoach from '@/lib/hooks/useSpeechCoach'
import RecordingButton from '@/components/RecordingButton'

export default function Home() {
  const {
    messages,
    isRecording,
    isProcessing,
    startRecording,
    stopRecording,
    clearMessages,
    addMessage,
  } = useSpeechCoach()

  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Add welcome message on first load
  useEffect(() => {
    if (messages.length === 0) {
      addMessage({
        type: 'assistant',
        content:
          "Welcome to your Oral English Coach! 🎯\n\nI'm here to help you practice your English speaking skills. Click the microphone button below to start recording your speech, and I'll provide feedback on your pronunciation, fluency, grammar, and vocabulary.\n\nReady to get started? 🚀",
      })
    }
  }, [messages.length, addMessage])

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Oral English Coach
            </h1>
            <p className="text-sm text-gray-600">
              Practice your English speaking skills with AI feedback
            </p>
          </div>
          <button
            onClick={clearMessages}
            className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Clear Chat
          </button>
        </div>
      </header>

      {/* Chat Messages */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-6 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto mb-6">
          <div className="space-y-4">
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Recording Controls */}
        <div className="flex flex-col items-center space-y-4 bg-white rounded-2xl p-6 shadow-lg">
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-800 mb-2">
              {isRecording
                ? 'Recording your speech...'
                : isProcessing
                  ? 'Processing your speech...'
                  : 'Ready to practice!'}
            </div>
            <div className="text-sm text-gray-600">
              {isRecording
                ? "Click the stop button when you're done speaking"
                : isProcessing
                  ? 'Please wait while I analyze your speech'
                  : 'Click the microphone to start recording'}
            </div>
          </div>

          <RecordingButton
            isRecording={isRecording}
            isProcessing={isProcessing}
            onStart={startRecording}
            onStop={stopRecording}
          />

          {/* Status indicators */}
          <div className="flex items-center space-x-4 text-xs text-gray-500">
            <div
              className={`flex items-center space-x-1 ${isRecording ? 'text-red-500' : ''}`}
            >
              <div
                className={`w-2 h-2 rounded-full ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-gray-300'}`}
              />
              <span>Recording</span>
            </div>
            <div
              className={`flex items-center space-x-1 ${isProcessing ? 'text-blue-500' : ''}`}
            >
              <div
                className={`w-2 h-2 rounded-full ${isProcessing ? 'bg-blue-500 animate-pulse' : 'bg-gray-300'}`}
              />
              <span>Processing</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
