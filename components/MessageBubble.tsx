import { Message } from '@/lib/hooks/useSpeechCoach'

export default function MessageBubble({ message }: { message: Message }) {
  const isUser = message.type === 'user'

  // Debug log to see if evaluation is present
  if (!isUser && message.evaluation) {
    console.log('Rendering evaluation for message:', message.evaluation)
  }

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div
        className={`max-w-[90%] rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-blue-500 text-white rounded-br-md'
            : 'bg-white text-gray-800 rounded-bl-md shadow-lg border'
        }`}
      >
        <div className="text-sm font-medium">{message.content}</div>
        {message.evaluation && (
          <div className="mt-4 pt-4 border-t-2 border-blue-100 space-y-4 bg-linear-to-r from-blue-50 to-purple-50 -mx-4 -mb-3 px-4 pb-3 rounded-b-2xl">
            {/* Header */}
            <div className="flex items-center gap-2 mb-3">
              <div className="text-sm font-bold text-blue-700">
                📊 Evaluation Results
              </div>
            </div>

            {/* Scores */}
            <div>
              <div className="text-xs opacity-90 mb-2 font-medium">
                Scores (0-100):
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="flex flex-col items-center p-2 bg-gray-50 rounded">
                  <span className="font-mono text-lg font-bold text-blue-600">
                    {message.evaluation.scores.grammar}
                  </span>
                  <span className="text-xs">Grammar</span>
                </div>
                <div className="flex flex-col items-center p-2 bg-gray-50 rounded">
                  <span className="font-mono text-lg font-bold text-green-600">
                    {message.evaluation.scores.pronunciation}
                  </span>
                  <span className="text-xs">Pronunciation</span>
                </div>
                <div className="flex flex-col items-center p-2 bg-gray-50 rounded">
                  <span className="font-mono text-lg font-bold text-purple-600">
                    {message.evaluation.scores.fluency}
                  </span>
                  <span className="text-xs">Fluency</span>
                </div>
              </div>
            </div>

            {/* Score Explanations */}
            {(message.evaluation.scoreExplanations.grammar ||
              message.evaluation.scoreExplanations.pronunciation ||
              message.evaluation.scoreExplanations.fluency) && (
              <div>
                <div className="text-xs opacity-90 mb-2 font-medium">
                  Score Explanations:
                </div>
                <div className="space-y-1 text-xs">
                  {message.evaluation.scoreExplanations.grammar && (
                    <div>
                      <strong>Grammar:</strong>{' '}
                      {message.evaluation.scoreExplanations.grammar}
                    </div>
                  )}
                  {message.evaluation.scoreExplanations.pronunciation && (
                    <div>
                      <strong>Pronunciation:</strong>{' '}
                      {message.evaluation.scoreExplanations.pronunciation}
                    </div>
                  )}
                  {message.evaluation.scoreExplanations.fluency && (
                    <div>
                      <strong>Fluency:</strong>{' '}
                      {message.evaluation.scoreExplanations.fluency}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Notes */}
            {(message.evaluation.notes.grammar.length > 0 ||
              message.evaluation.notes.pronunciation.length > 0 ||
              message.evaluation.notes.fluency.length > 0) && (
              <div>
                <div className="text-xs opacity-90 mb-2 font-medium">
                  Detailed Notes:
                </div>
                <div className="space-y-2 text-xs">
                  {message.evaluation.notes.grammar.length > 0 && (
                    <div>
                      <div className="font-medium text-blue-600 mb-1">
                        Grammar:
                      </div>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        {message.evaluation.notes.grammar.map((note, index) => (
                          <li key={index}>{note}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {message.evaluation.notes.pronunciation.length > 0 && (
                    <div>
                      <div className="font-medium text-green-600 mb-1">
                        Pronunciation:
                      </div>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        {message.evaluation.notes.pronunciation.map(
                          (note, index) => (
                            <li key={index}>{note}</li>
                          ),
                        )}
                      </ul>
                    </div>
                  )}
                  {message.evaluation.notes.fluency.length > 0 && (
                    <div>
                      <div className="font-medium text-purple-600 mb-1">
                        Fluency:
                      </div>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        {message.evaluation.notes.fluency.map((note, index) => (
                          <li key={index}>{note}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Drills */}
            {(message.evaluation.drill.pronunciation ||
              message.evaluation.drill.speakingPrompt) && (
              <div>
                <div className="text-xs opacity-90 mb-2 font-medium">
                  Practice Exercises:
                </div>
                <div className="space-y-2 text-xs">
                  {message.evaluation.drill.pronunciation && (
                    <div className="p-2 bg-yellow-50 rounded border-l-2 border-yellow-400">
                      <div className="font-medium text-yellow-700 mb-1">
                        🎯 Pronunciation Drill:
                      </div>
                      <div>{message.evaluation.drill.pronunciation}</div>
                    </div>
                  )}
                  {message.evaluation.drill.speakingPrompt && (
                    <div className="p-2 bg-blue-50 rounded border-l-2 border-blue-400">
                      <div className="font-medium text-blue-700 mb-1">
                        💬 Speaking Prompt:
                      </div>
                      <div>{message.evaluation.drill.speakingPrompt}</div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Encouragement */}
            {message.evaluation.encouragement && (
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="text-xs font-medium text-green-700 mb-1">
                  🌟 Keep Going!
                </div>
                <div className="text-xs text-green-600">
                  {message.evaluation.encouragement}
                </div>
              </div>
            )}
          </div>
        )}
        <div className="text-xs opacity-70 mt-2">
          {message.timestamp.toLocaleTimeString()}
        </div>
      </div>
    </div>
  )
}
