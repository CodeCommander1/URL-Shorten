import React, { useState, useEffect } from 'react'
import { Link, BarChart3, Eye, Calendar } from 'lucide-react'
import toast from 'react-hot-toast'
import { getAllUrls } from '../services/api'
import StatsCard from '../components/StatsCard'
import UrlTable from '../components/UrlTable'

const Admin = () => {
  const [urls, setUrls] = useState([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalUrls: 0,
    totalClicks: 0,
    averageClicks: 0,
    recentUrls: 0
  })

  useEffect(() => {
    fetchUrls()
  }, [])

  const fetchUrls = async () => {
    try {
      setLoading(true)
      const data = await getAllUrls()
      setUrls(data)
      calculateStats(data)
    } catch (error) {
      toast.error('Failed to fetch URLs')
      console.error('Error fetching URLs:', error)
    } finally {
      setLoading(false)
    }
  }

  const calculateStats = (urlData) => {
    const totalUrls = urlData.length
    const totalClicks = urlData.reduce((sum, url) => sum + url.clicks, 0)
    const averageClicks = totalUrls > 0 ? Math.round(totalClicks / totalUrls) : 0
    
    // URLs created in the last 7 days
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    const recentUrls = urlData.filter(url => new Date(url.createdAt) > weekAgo).length

    setStats({
      totalUrls,
      totalClicks,
      averageClicks,
      recentUrls
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600">
            Monitor and manage all your shortened URLs
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total URLs"
            value={stats.totalUrls}
            icon={Link}
            color="primary"
          />
          <StatsCard
            title="Total Clicks"
            value={stats.totalClicks.toLocaleString()}
            icon={Eye}
            color="green"
          />
          <StatsCard
            title="Average Clicks"
            value={stats.averageClicks}
            icon={BarChart3}
            color="blue"
          />
          <StatsCard
            title="Recent URLs"
            value={stats.recentUrls}
            icon={Calendar}
            color="purple"
          />
        </div>

        {/* URLs Table */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              All Shortened URLs
            </h2>
            <button
              onClick={fetchUrls}
              className="btn-secondary"
            >
              Refresh
            </button>
          </div>
          <UrlTable urls={urls} />
        </div>
      </div>
    </div>
  )
}

export default Admin