import React from 'react'
import { Download, Share2, Award } from 'lucide-react'

const Certificate = ({ 
  studentName, 
  courseName, 
  completionDate, 
  certificateId,
  instructor = "LearnFlek Team"
}) => {
  const handleDownload = () => {
  
    alert('Certificate download feature would be implemented here!')
  }

  const handleShare = () => {
   
    alert('Certificate sharing feature would be implemented here!')
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
      {/* Certificate Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 p-6 text-center text-white">
        <Award size={48} className="mx-auto mb-4" />
        <h1 className="text-3xl font-bold mb-2">Certificate of Completion</h1>
        <p className="text-blue-100">This certifies that</p>
      </div>

      {/* Certificate Body */}
      <div className="p-8 text-center">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6 font-serif">
          {studentName}
        </h2>
        
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
          has successfully completed the course
        </p>
        
        <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-6">
          {courseName}
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 text-sm text-gray-600 dark:text-gray-400">
          <div>
            <p className="font-semibold">Date of Completion</p>
            <p>{new Date(completionDate).toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</p>
          </div>
          <div>
            <p className="font-semibold">Instructor</p>
            <p>{instructor}</p>
          </div>
        </div>

        {/* Certificate ID */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
          <p className="text-xs text-gray-500 dark:text-gray-400 font-mono">
            Certificate ID: {certificateId}
          </p>
        </div>
      </div>

      {/* Certificate Actions */}
      <div className="bg-gray-50 dark:bg-gray-900 px-6 py-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex justify-center space-x-4">
          <button
            onClick={handleDownload}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Download size={18} />
            <span>Download PDF</span>
          </button>
          <button
            onClick={handleShare}
            className="flex items-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Share2 size={18} />
            <span>Share</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Certificate