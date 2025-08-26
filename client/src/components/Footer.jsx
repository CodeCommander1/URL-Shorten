import React from 'react'
import { Heart } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 text-gray-600 mb-4 md:mb-0">
            <span>Made with</span>
            <Heart className="h-4 w-4 text-red-500 fill-current" />
            <span>using MERN Stack</span>
          </div>
          
          <div className="text-sm text-gray-500">
            © 2024 ShortLink. Fast, reliable URL shortening service.
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer