'use client'

import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'

export default function CampaignDetailPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string

  // Mock campaign data
  const campaign = {
    id,
    title: 'Senior Frontend Engineer',
    status: 'ACTIVE',
    candidates: 142,
    interviewed: 89,
    shortlisted: 5,
  }

  const embedCode = `<iframe src="http://localhost:3000/apply/${id}?embed=true" width="100%" height="800px" frameborder="0"></iframe>`

  return (
    <div className="max-w-5xl mx-auto py-8">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{campaign.title}</h1>
          <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
            <span className="flex items-center">
              <div className="w-2 h-2 rounded-full bg-green-500 mr-2" />
              {campaign.status}
            </span>
            <span>ID: {campaign.id}</span>
          </div>
        </div>
        <button 
          onClick={() => router.push(`/apply/${id}`)}
          className="px-4 py-2 border border-gray-300 rounded shadow-sm text-sm font-medium hover:bg-gray-50"
        >
          View Public Page
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-sm font-medium text-gray-500 mb-1">Total Candidates</p>
          <p className="text-3xl font-bold text-gray-900">{campaign.candidates}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-sm font-medium text-gray-500 mb-1">AI Interviews Completed</p>
          <p className="text-3xl font-bold text-brand-blue">{campaign.interviewed}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-sm font-medium text-gray-500 mb-1">Shortlisted (Top 5%)</p>
          <p className="text-3xl font-bold text-green-600">{campaign.shortlisted}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-8">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h3 className="text-lg font-medium text-gray-900">Embed on your Career Page</h3>
        </div>
        <div className="p-6">
          <p className="text-sm text-gray-600 mb-4">Copy the HTML snippet below to embed the application form directly on your company's career page.</p>
          <div className="relative bg-gray-900 rounded-lg p-4 font-mono text-sm text-green-400 overflow-x-auto">
            {embedCode}
            <button 
              className="absolute top-2 right-2 px-3 py-1 bg-gray-700 text-white rounded text-xs hover:bg-gray-600"
              onClick={() => {
                navigator.clipboard.writeText(embedCode)
                alert('Copied to clipboard!')
              }}
            >
              Copy
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-900">Top Candidates</h3>
          <span className="text-sm text-brand-blue cursor-pointer hover:underline">View All</span>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-sm font-medium text-gray-500">
              <th className="px-6 py-3">Candidate</th>
              <th className="px-6 py-3">Match Score</th>
              <th className="px-6 py-3">Interview Score</th>
              <th className="px-6 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 text-sm">
            {[1, 2, 3].map((i) => (
              <tr key={i} className="hover:bg-gray-50 cursor-pointer">
                <td className="px-6 py-4">
                  <p className="font-medium text-gray-900">Jane Doe {i}</p>
                  <p className="text-gray-500">jane.doe{i}@example.com</p>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <span className="text-green-600 font-medium mr-2">{95 - i}%</span>
                    <div className="w-16 h-2 bg-gray-200 rounded-full"><div className="h-2 bg-green-500 rounded-full" style={{width: `${95 - i}%`}}></div></div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <span className="text-brand-blue font-medium mr-2">{92 - i * 2}/100</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">Shortlisted</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
