import React from 'react'
import { Star } from 'lucide-react'

const ReviewCard = ({ review }) => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={16}
        className={index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
      />
    ))
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
            <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm">
              {review.userName.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white">
              {review.userName}
            </h4>
            <div className="flex items-center space-x-1">
              {renderStars(review.rating)}
            </div>
          </div>
        </div>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {new Date(review.date).toLocaleDateString()}
        </span>
      </div>
      
      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
        {review.comment}
      </p>
    </div>
  )
}

export default ReviewCard