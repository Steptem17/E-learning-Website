import React, { createContext, useContext, useState } from 'react'

const ReviewContext = createContext()

export const useReview = () => {
  const context = useContext(ReviewContext)
  if (!context) {
    throw new Error('useReview must be used within ReviewProvider')
  }
  return context
}

export const ReviewProvider = ({ children }) => {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      courseId: 1,
      userId: 1,
      userName: 'Alex Johnson',
      rating: 5,
      comment: 'This course transformed my design skills! The instructor explains complex concepts in a very understandable way.',
      date: '2024-01-10',
      avatar: null
    },
    {
      id: 2,
      courseId: 1,
      userId: 2,
      userName: 'Sarah Miller',
      rating: 4,
      comment: 'Great content and practical examples. Would recommend to anyone starting with UI/UX design.',
      date: '2024-01-15',
      avatar: null
    },
    {
      id: 3,
      courseId: 2,
      userId: 3,
      userName: 'Mike Chen',
      rating: 5,
      comment: 'Comprehensive full-stack course with real-world projects. Exactly what I needed for career transition.',
      date: '2024-02-01',
      avatar: null
    }
  ])

  const addReview = (courseId, rating, comment, user) => {
    const newReview = {
      id: Date.now(),
      courseId,
      userId: user?.id || 1,
      userName: user?.firstName + ' ' + user?.lastName || 'Anonymous',
      rating,
      comment,
      date: new Date().toISOString().split('T')[0],
      avatar: null
    }
    
    setReviews(prev => [newReview, ...prev])
    return { success: true, review: newReview }
  }

  const getReviewsByCourse = (courseId) => {
    return reviews.filter(review => review.courseId === courseId)
  }

  const getAverageRating = (courseId) => {
    const courseReviews = getReviewsByCourse(courseId)
    if (courseReviews.length === 0) return 0
    
    const total = courseReviews.reduce((sum, review) => sum + review.rating, 0)
    return (total / courseReviews.length).toFixed(1)
  }

  const value = {
    reviews,
    addReview,
    getReviewsByCourse,
    getAverageRating,
  }

  return (
    <ReviewContext.Provider value={value}>
      {children}
    </ReviewContext.Provider>
  )
}