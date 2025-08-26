import React, { useState } from 'react'
import { Link, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { shortenUrl } from '../services/api'

const UrlForm = ({ onUrlShortened }) => {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!url.trim()) {
      toast.error('Please enter a URL')
      return
    }

    // Add protocol if missing
    let formattedUrl = url.trim()
    if (!formattedUrl.startsWith('http://') && !formattedUrl.startsWith('https://')) {
      formattedUrl = 'https://' + formattedUrl
    }

    setLoading(true)
    
    try {
      const result = await shortenUrl(formattedUrl)
      onUrlShortened(result)
      setUrl('')
      toast.success('URL shortened successfully!')
    } catch (error) {
      toast.error(error.message || 'Failed to shorten URL')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card animate-fade-in">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-primary-100 rounded-lg">
          <Link className="h-6 w-6 text-primary-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">
          Shorten Your URL
        </h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-2">
            Enter your long URL
          </label>
          <input
            type="text"
            id="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/very-long-url"
            className="input-field"
            disabled={loading}
          />
        </div>
        
        <button
          type="submit"
          disabled={loading || !url.trim()}
          className="btn-primary w-full flex items-center justify-center space-x-2"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Shortening...</span>
            </>
          ) : (
            <>
              <Link className="h-4 w-4" />
              <span>Shorten URL</span>
            </>
          )}
        </button>
      </form>
    </div>
  )
}

export default UrlForm