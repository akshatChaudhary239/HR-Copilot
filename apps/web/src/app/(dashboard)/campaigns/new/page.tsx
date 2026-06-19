'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function NewCampaignPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    title: '',
    employmentType: 'FULL_TIME',
    location: '',
    isRemote: false,
    salaryMin: '',
    salaryMax: '',
    experienceMinYears: 0,
    requiredSkills: '',
    preferredSkills: '',
    jobDescription: '',
    interviewLimit: 100,
    finalCandidateCount: 5,
  })

  const handleNext = () => setStep((s) => Math.min(s + 1, 4))
  const handlePrev = () => setStep((s) => Math.max(s - 1, 1))

  const handleCreateAndPay = async () => {
    // In a real app, this would call our Express API to create the Razorpay order
    // then open the Razorpay checkout modal
    alert('Mock Razorpay Checkout for: ' + formData.title)
    router.push('/dashboard/campaigns')
  }

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Create New Hiring Campaign</h1>
        <div className="flex items-center mt-4 space-x-2">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${step === s ? 'bg-brand-blue text-white' : step > s ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                {s}
              </div>
              {s < 4 && <div className={`w-12 h-1 ${step > s ? 'bg-green-500' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">Step 1: Basics</h2>
            <div>
              <label className="block text-sm font-medium mb-1">Job Title</label>
              <input type="text" className="w-full border p-2 rounded" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Employment Type</label>
              <select className="w-full border p-2 rounded" value={formData.employmentType} onChange={(e) => setFormData({ ...formData, employmentType: e.target.value })}>
                <option value="FULL_TIME">Full Time</option>
                <option value="PART_TIME">Part Time</option>
                <option value="CONTRACT">Contract</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Location</label>
              <input type="text" className="w-full border p-2 rounded" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
              <label className="flex items-center mt-2">
                <input type="checkbox" className="mr-2" checked={formData.isRemote} onChange={(e) => setFormData({ ...formData, isRemote: e.target.checked })} />
                Remote Role
              </label>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">Step 2: Requirements</h2>
            <div>
              <label className="block text-sm font-medium mb-1">Min Experience (Years)</label>
              <input type="number" className="w-full border p-2 rounded" value={formData.experienceMinYears} onChange={(e) => setFormData({ ...formData, experienceMinYears: parseInt(e.target.value) || 0 })} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Required Skills (comma separated)</label>
              <input type="text" className="w-full border p-2 rounded" placeholder="React, TypeScript, Node.js" value={formData.requiredSkills} onChange={(e) => setFormData({ ...formData, requiredSkills: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Job Description</label>
              <textarea className="w-full border p-2 rounded h-32" value={formData.jobDescription} onChange={(e) => setFormData({ ...formData, jobDescription: e.target.value })} />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">Step 3: AI Settings</h2>
            <div>
              <label className="block text-sm font-medium mb-1">Interview Limit</label>
              <input type="number" className="w-full border p-2 rounded" value={formData.interviewLimit} onChange={(e) => setFormData({ ...formData, interviewLimit: parseInt(e.target.value) || 100 })} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Final Candidate Count (Ranked)</label>
              <input type="number" className="w-full border p-2 rounded" value={formData.finalCandidateCount} onChange={(e) => setFormData({ ...formData, finalCandidateCount: parseInt(e.target.value) || 5 })} />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">Step 4: Review & Pay</h2>
            <div className="bg-gray-50 p-4 rounded text-sm">
              <p><strong>Title:</strong> {formData.title}</p>
              <p><strong>Type:</strong> {formData.employmentType} {formData.isRemote && '(Remote)'}</p>
              <p><strong>Skills:</strong> {formData.requiredSkills}</p>
              <p><strong>AI Interviews:</strong> up to {formData.interviewLimit}</p>
            </div>
            <div className="p-4 border border-brand-indigo rounded-lg bg-indigo-50 text-brand-indigo flex justify-between items-center">
              <div>
                <p className="font-bold text-lg">Growth Plan</p>
                <p className="text-sm">Includes {formData.interviewLimit} AI interviews</p>
              </div>
              <p className="text-2xl font-bold">₹4,999</p>
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-between border-t pt-4">
          <button 
            disabled={step === 1} 
            onClick={handlePrev}
            className="px-4 py-2 border rounded text-gray-600 hover:bg-gray-50 disabled:opacity-50"
          >
            Back
          </button>
          
          {step < 4 ? (
            <button 
              onClick={handleNext}
              className="px-4 py-2 bg-brand-blue text-white rounded hover:bg-blue-700"
            >
              Continue
            </button>
          ) : (
            <button 
              onClick={handleCreateAndPay}
              className="px-6 py-2 bg-green-600 text-white font-bold rounded hover:bg-green-700"
            >
              Pay & Publish Campaign
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
