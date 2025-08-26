import React, { useState } from 'react'
import { Copy, ExternalLink, Check } from 'lucide-react'
import toast from 'react-hot-toast'

const UrlResult = ({ result }) => {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(result.shortUrl)
      setCopied(true)
      toast.success('Copied to clipboard!')
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      toast.error('Failed to copy to clipboard')
    }
  }

  const openUrl = () => {
    window.open(result.shortUrl, '_blank')
  }

  return (
    <div className="card animate-slide-up">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Your shortened URL is ready!
      </h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Original URL
          </label>
          <div className="p-3 bg-gray-50 rounded-lg border">
            <p className="text-sm text-gray-600 truncate">
              {result.originalUrl}
            </p>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Shortened URL
          </label>
          <div className="flex items-center space-x-2">
            <div className="flex-1 p-3 bg-primary-50 rounded-lg border border-primary-200">
              <p className="text-primary-700 font-medium">
                {result.shortUrl}
              </p>
            </div>
            <button
              onClick={copyToClipboard}
              className="p-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              title="Copy to clipboard"
            >
              {copied ? (
                <Check className="h-5 w-5 text-green-600" />
              ) : (
                <Copy className="h-5 w-5 text-gray-600" />
              )}
            </button>
            <button
              onClick={openUrl}
              className="p-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              title="Open URL"
            >
              <ExternalLink className="h-5 w-5 text-gray-600" />
            </button>
          </div>
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-500 pt-2 border-t">
          <span>Clicks: {result.clicks}</span>
          <span>Created: {new Date(result.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  )
}

export default UrlResult