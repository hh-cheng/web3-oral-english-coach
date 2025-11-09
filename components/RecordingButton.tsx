export default function RecordingButton({
  isRecording,
  isProcessing,
  onStart,
  onStop,
}: {
  isRecording: boolean
  isProcessing: boolean
  onStart: () => void
  onStop: () => void
}) {
  const handleClick = () => {
    if (isRecording) {
      onStop()
    } else {
      onStart()
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={isProcessing}
      className={`
        relative w-16 h-16 rounded-full border-4 transition-all duration-200
        ${
          isRecording
            ? 'bg-red-500 border-red-600 animate-pulse'
            : 'bg-blue-500 border-blue-600 hover:bg-blue-600'
        }
        ${isProcessing ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 active:scale-95'}
        disabled:hover:scale-100 disabled:hover:bg-blue-500
      `}
    >
      {isProcessing ? (
        <div className="flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="flex items-center justify-center text-white text-2xl">
          {isRecording ? '⏹️' : '🎤'}
        </div>
      )}
    </button>
  )
}
