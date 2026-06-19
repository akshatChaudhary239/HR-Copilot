'use client'

import { useState, useRef, useEffect } from 'react'

const MOCK_QUESTIONS = [
  { id: 1, text: "Can you explain the difference between Server Components and Client Components in Next.js 13+?" },
  { id: 2, text: "How would you handle global state management in a large React application today?" },
  { id: 3, text: "Describe a time you had to optimize the performance of a slow React component." }
]

export default function InterviewPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [isRecording, setIsRecording] = useState(false)
  const [timeLeft, setTimeLeft] = useState(120) // 2 minutes per question
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [completed, setCompleted] = useState(false)
  
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const currentQuestion = MOCK_QUESTIONS[currentQuestionIndex]

  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleStopRecording()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else if (timerRef.current) {
      clearInterval(timerRef.current)
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [isRecording])

  const handleStartRecording = () => {
    setIsRecording(true)
    // In a real app: initialize MediaRecorder for audio/video
  }

  const handleStopRecording = () => {
    setIsRecording(false)
    // In a real app: stop MediaRecorder, upload blob
    setAnswers({ ...answers, [currentQuestion.id]: 'Audio/Video Blob Recorded' })
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < MOCK_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
      setTimeLeft(120)
    } else {
      setCompleted(true)
    }
  }

  if (completed) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center">
          <div className="w-16 h-16 bg-brand-indigo text-white rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Interview Complete!</h2>
          <p className="text-gray-600">Thank you for your time. Our AI will evaluate your responses and the hiring team will be in touch shortly.</p>
        </div>
      </div>
    )
  }

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      {/* Header */}
      <header className="h-16 border-b border-gray-800 flex items-center justify-between px-6">
        <span className="font-bold text-xl tracking-tight text-gray-200">HR Copilot <span className="text-brand-indigo">Interview</span></span>
        <div className="text-sm text-gray-400">
          Question {currentQuestionIndex + 1} of {MOCK_QUESTIONS.length}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 max-w-4xl mx-auto w-full">
        <div className="w-full mb-8 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold leading-tight">
            {currentQuestion.text}
          </h2>
        </div>

        {/* Recording Interface */}
        <div className="relative w-full max-w-2xl bg-gray-800 rounded-2xl aspect-video flex items-center justify-center border border-gray-700 overflow-hidden shadow-2xl">
          {isRecording ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-800">
              <div className="w-24 h-24 rounded-full border-4 border-red-500 flex items-center justify-center animate-pulse mb-4">
                <div className="w-8 h-8 bg-red-500 rounded-sm"></div>
              </div>
              <p className="text-gray-300 font-mono text-xl">{formatTime(timeLeft)}</p>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-gray-700 rounded-full flex items-center justify-center mb-4">
                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
              </div>
              <p className="text-gray-400">Camera preview will appear here</p>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="mt-8 flex items-center gap-4">
          {!isRecording && !answers[currentQuestion.id] && (
            <button 
              onClick={handleStartRecording}
              className="px-8 py-3 bg-brand-blue text-white rounded-full font-semibold hover:bg-blue-600 transition shadow-lg flex items-center gap-2"
            >
              <div className="w-3 h-3 bg-white rounded-full"></div>
              Start Recording
            </button>
          )}

          {isRecording && (
            <button 
              onClick={handleStopRecording}
              className="px-8 py-3 bg-red-500 text-white rounded-full font-semibold hover:bg-red-600 transition shadow-lg flex items-center gap-2"
            >
              <div className="w-3 h-3 bg-white rounded-sm"></div>
              Stop Recording
            </button>
          )}

          {answers[currentQuestion.id] && !isRecording && (
            <button 
              onClick={handleNextQuestion}
              className="px-8 py-3 bg-brand-indigo text-white rounded-full font-semibold hover:bg-indigo-600 transition shadow-lg flex items-center gap-2"
            >
              {currentQuestionIndex < MOCK_QUESTIONS.length - 1 ? 'Next Question' : 'Finish Interview'}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          )}
        </div>
      </main>
    </div>
  )
}
