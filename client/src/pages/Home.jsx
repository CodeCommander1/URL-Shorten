import React, { useState } from 'react'
import { Zap, Shield, BarChart3 } from 'lucide-react'
import UrlForm from '../components/UrlForm'
import UrlResult from '../components/UrlResult'

const Home = () => {
  const [shortenedUrl, setShortenedUrl] = useState(null)

  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Generate shortened URLs in milliseconds with our optimized infrastructure.'
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Your URLs are protected with enterprise-grade security and 99.9% uptime.'
    },
    {
      icon: BarChart3,
      title: 'Track Performance',
      description: 'Monitor click analytics and track the performance of your shortened URLs.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Shorten URLs
            <span className="text-primary-600 block">Lightning Fast</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Transform your long URLs into short, shareable links in seconds. 
            Track clicks, analyze performance, and manage all your links in one place.
          </p>
        </div>

        {/* URL Form and Result */}
        <div className="max-w-2xl mx-auto mb-20">
          <UrlForm onUrlShortened={setShortenedUrl} />
          {shortenedUrl && (
            <div className="mt-6">
              <UrlResult result={shortenedUrl} />
            </div>
          )}
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card text-center hover:shadow-lg transition-shadow duration-300">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg mb-4">
                <feature.icon className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home