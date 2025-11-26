import React, { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useReview } from '../../contexts/ReviewContext'
import { Star } from 'lucide-react'

const ReviewForm = ({ courseId, onReviewAdded }) => {
  const { user } = useAuth()
  const { addReview } = useReview()
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [hoverRating, setHoverRating] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!user) {
      alert('Please login to submit a review')
      return
    }

    if (rating === 0) {
      alert('Please select a rating')
      return
    }

    if (comment.trim().length < 10) {
      alert('Please write a review with at least 10 characters')
      return
    }

    setIsSubmitting(true)
    try {
      const result = addReview(courseId, rating, comment, user)
      if (result.success) {
        setRating(0)
        setComment('')
        onReviewAdded?.(result.review)
      }
    } catch (error) {
      console.error('Failed to submit review:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, index) => {
      const starValue = index + 1
      return (
        <button
          key={starValue}
          type="button"
          onClick={() => setRating(starValue)}
          onMouseEnter={() => setHoverRating(starValue)}
          onMouseLeave={() => setHoverRating(0)}
          className="p-1 focus:outline-none"
        >
          <Star
            size={32}
            className={
              starValue <= (hoverRating || rating)
                ? 'text-yellow-400 fill-current transition-colors'
                : 'text-gray-300 transition-colors'
            }
          />
        </button>
      )
    })
  }

  if (!user) {
    return (
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 text-center">
        <p className="text-blue-800 dark:text-blue-200">
          Please <a href="/login" className="font-semibold underline">login</a> to leave a review
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
        Write a Review
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Star Rating */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Your Rating
          </label>
          <div className="flex items-center space-x-1">
            {renderStars()}
            <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
              {rating > 0 ? `${rating} out of 5` : 'Select rating'}
            </span>
          </div>
        </div>

        {/* Comment */}
        <div>
          <label htmlFor="comment" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Your Review
          </label>
          <textarea
            id="comment"
            rows={4}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            placeholder="Share your experience with this course..."
            required
          />
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {comment.length}/500 characters
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting || rating === 0 || comment.length < 10}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center"
        >
          {isSubmitting ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Submitting...
            </>
          ) : (
            'Submit Review'
          )}
        </button>
      </form>
    </div>
  )
}

export default ReviewForm