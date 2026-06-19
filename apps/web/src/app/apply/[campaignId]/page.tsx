'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useParams } from 'next/navigation'

export default function ApplyPage() {
  const router = useRouter()
  const params = useParams()
  const campaignId = params.campaignId as string

  const [resume, setResume] = useState<File | null>(null)
  const [linkedin, setLinkedin] = useState('')
  const [github, setGithub] = useState('')
  const [portfolio, setPortfolio] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call and AI parsing delay
    setTimeout(() => {
      setIsSubmitting(false)
      setSuccess(true)
      
      // After a short delay, redirect to interview
      setTimeout(() => {
        router.push(`/apply/${campaignId}/interview`)
      }, 3000)
    }, 2000)
  }

  if (success) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Application Received!</h2>
          <p className="text-gray-600 mb-6">Our AI has evaluated your profile and you're invited to proceed to the interview phase.</p>
          <div className="animate-pulse flex flex-col items-center">
            <div className="w-6 h-6 border-2 border-brand-indigo border-t-transparent rounded-full animate-spin mb-2"></div>
            <p className="text-sm text-brand-indigo">Preparing your interview space...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-surface py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-8">
        
        {/* Left Side: Job Details */}
        <div className="flex-1">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Senior Frontend Engineer</h1>
            <div className="mt-2 flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">Full Time</span>
              <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">Remote</span>
              <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">Acme Corp</span>
            </div>
          </div>
          <div className="prose text-gray-600">
            <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-2">About the Role</h3>
            <p>We are looking for a Senior Frontend Engineer to lead our web team. You will be responsible for architecting scalable UI systems using React and Next.js.</p>
            <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-2">Requirements</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>5+ years of experience with React</li>
              <li>Strong TypeScript fundamentals</li>
              <li>Experience with Next.js App Router</li>
            </ul>
          </div>
        </div>

        {/* Right Side: Apply Form */}
        <div className="w-full lg:w-96">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Submit Application</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Resume (PDF)</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md hover:border-brand-blue cursor-pointer bg-gray-50 relative">
                  <div className="space-y-1 text-center">
                    <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div className="flex text-sm text-gray-600">
                      <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-brand-blue hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-brand-blue">
                        <span>Upload a file</span>
                        <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={(e) => setResume(e.target.files?.[0] || null)} required />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500">PDF up to 10MB</p>
                  </div>
                  {resume && (
                    <div className="absolute inset-0 bg-white bg-opacity-90 flex items-center justify-center p-4">
                      <span className="text-brand-indigo font-medium text-center truncate">{resume.name}</span>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn Profile</label>
                <input type="url" required className="w-full border-gray-300 rounded-md shadow-sm border p-2 focus:ring-brand-blue focus:border-brand-blue" placeholder="https://linkedin.com/in/..." value={linkedin} onChange={e => setLinkedin(e.target.value)} />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">GitHub Profile (Optional)</label>
                <input type="url" className="w-full border-gray-300 rounded-md shadow-sm border p-2 focus:ring-brand-blue focus:border-brand-blue" placeholder="https://github.com/..." value={github} onChange={e => setGithub(e.target.value)} />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Portfolio (Optional)</label>
                <input type="url" className="w-full border-gray-300 rounded-md shadow-sm border p-2 focus:ring-brand-blue focus:border-brand-blue" placeholder="https://..." value={portfolio} onChange={e => setPortfolio(e.target.value)} />
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting || !resume || !linkedin}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-blue hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue disabled:opacity-50"
              >
                {isSubmitting ? 'Evaluating...' : 'Submit Application'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
