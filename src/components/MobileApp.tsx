import React from 'react'
import { Download, Smartphone } from 'lucide-react'

const MobileApp: React.FC = () => {
  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-4 right-4 w-20 h-20 border-2 border-green-400 rounded-full"></div>
        <div className="absolute bottom-4 left-4 w-16 h-16 border-2 border-green-400 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-green-400 rounded-full"></div>
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold">ASFWA Mobile App</h3>
            <p className="text-sm text-gray-300">Learn on the go</p>
          </div>
        </div>
        
        <p className="text-sm text-gray-300 mb-6">
          Access your courses, assignments, and resources anywhere with our mobile learning platform.
        </p>
        
        <button className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
          <Download className="w-4 h-4" />
          Download App
        </button>
      </div>
    </div>
  )
}

export default MobileApp