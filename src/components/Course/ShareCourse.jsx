import React, { useState } from 'react'
import { Share2, Twitter, Facebook, Linkedin, Link2, Mail, CheckCircle } from 'lucide-react'

const ShareCourse = ({ course, onClose }) => {
  const [copied, setCopied] = useState(false)

  const courseUrl = `${window.location.origin}/course/${course.id}`
  const shareText = `Check out "${course.title}" on LearnFlek!`

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(courseUrl)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(courseUrl)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(courseUrl)}`,
    email: `mailto:?subject=${encodeURIComponent(shareText)}&body=${encodeURIComponent(`Check out this course: ${courseUrl}`)}`
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(courseUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy: ', err)
    }
  }

  const handleShare = async (platform) => {
    if (platform === 'copy') {
      await copyToClipboard()
      return
    }

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareText,
          text: course.description,
          url: courseUrl,
        })
      } catch (err) {
        console.error('Error sharing:', err)
      }
    } else {
      window.open(shareLinks[platform], '_blank', 'width=600,height=400')
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-md w-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Share this course</h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          ×
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <button
          onClick={() => handleShare('twitter')}
          className="flex items-center justify-center space-x-2 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
        >
          <Twitter className="text-blue-400" size={24} />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Twitter</span>
        </button>

        <button
          onClick={() => handleShare('facebook')}
          className="flex items-center justify-center space-x-2 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
        >
          <Facebook className="text-blue-600" size={24} />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Facebook</span>
        </button>

        <button
          onClick={() => handleShare('linkedin')}
          className="flex items-center justify-center space-x-2 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
        >
          <Linkedin className="text-blue-700" size={24} />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">LinkedIn</span>
        </button>

        <button
          onClick={() => handleShare('email')}
          className="flex items-center justify-center space-x-2 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
        >
          <Mail className="text-gray-600 dark:text-gray-400" size={24} />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</span>
        </button>
      </div>

      <div className="flex items-center space-x-2">
        <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-lg px-4 py-2 text-sm text-gray-600 dark:text-gray-400 truncate">
          {courseUrl}
        </div>
        <button
          onClick={() => handleShare('copy')}
          className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors flex items-center space-x-1"
        >
          {copied ? (
            <CheckCircle size={16} />
          ) : (
            <Link2 size={16} />
          )}
        </button>
      </div>

      {copied && (
        <div className="mt-3 text-sm text-green-600 dark:text-green-400 flex items-center space-x-1">
          <CheckCircle size={16} />
          <span>Link copied to clipboard!</span>
        </div>
      )}
    </div>
  )
}

export default ShareCourse