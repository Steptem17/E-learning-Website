import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useCourse } from '../contexts/CourseContext'
import { useAuth } from '../contexts/AuthContext'
import { usePayment } from '../contexts/PaymentContext'
import { useReview } from '../contexts/ReviewContext'
import SeoHead from '../components/SEO/SeoHead'
import PaymentModal from '../components/Payment/PaymentModal'
import ReviewCard from '../components/Course/ReviewCard'
import ReviewForm from '../components/Course/ReviewForm'
import { Star, Users, Clock, BookOpen, CheckCircle, Play, ArrowLeft } from 'lucide-react'
import { Share2 } from 'lucide-react'
import ShareCourse from '../components/Course/ShareCourse'

const CourseDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getCourseById, enrollInCourse, enrolledCourses } = useCourse()
  const { isAuthenticated } = useAuth()
  const [enrolling, setEnrolling] = useState(false)

  const course = getCourseById(id)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
const { processPayment } = usePayment()
const { getReviewsByCourse, getAverageRating } = useReview()
const [showReviewForm, setShowReviewForm] = useState(false)
const [showShareModal, setShowShareModal] = useState(false)

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Course Not Found
          </h1>
          <Link to="/courses" className="text-blue-600 dark:text-blue-400 hover:underline">
            Back to Courses
          </Link>
        </div>
      </div>
    )
  }

  const isEnrolled = enrolledCourses.some(ec => ec.id === course.id)

 const handleEnroll = async () => {
  if (!isAuthenticated) {
    // Redirect to login with return URL
    navigate('/login', { state: { from: `/course/${course.id}` } })
    return
  }

  setEnrolling(true)
  try {
    const result = await enrollInCourse(course.id)
    if (result.success) {
      // Enrollment successful - redirect to dashboard
      navigate('/dashboard')
    } else {
      // Show error message (we'll add proper notifications later)
      console.error('Enrollment failed:', result.error)
      alert('Enrollment failed: ' + result.error)
    }
  } catch (error) {
    console.error('Enrollment failed:', error)
    alert('Enrollment failed. Please try again.')
  } finally {
    setEnrolling(false)
  }
}

  const curriculum = [
    { title: 'Introduction to the Course', duration: '30 min', completed: true },
    { title: 'Setting Up Your Environment', duration: '45 min', completed: true },
    { title: 'Core Concepts and Fundamentals', duration: '2 hours', completed: false },
    { title: 'Advanced Techniques', duration: '3 hours', completed: false },
    { title: 'Real-world Projects', duration: '4 hours', completed: false },
    { title: 'Final Assessment', duration: '1 hour', completed: false },
  ]
const reviews = getReviewsByCourse(course.id)
const averageRating = getAverageRating(course.id)
  return (
    <>
      <SeoHead 
        title={`${course.title} - LearnFlek`}
        description={course.description}
      />
      
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4"
            >
              <ArrowLeft size={20} className="mr-2" />
              Back to Courses
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full font-medium">
                    {course.category}
                  </span>
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-sm rounded-full font-medium">
                    {course.level}
                  </span>
                  {course.featured && (
                    <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 text-sm rounded-full font-medium">
                      Featured
                    </span>
                  )}
                </div>

                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  {course.title}
                </h1>

                <p className="text-gray-600 dark:text-gray-400 text-lg mb-6">
                  {course.description}
                </p>

                <div className="flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400 mb-6">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="font-medium">{course.rating}</span>
                    <span>({course.students.toLocaleString()} students)</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <BookOpen className="w-4 h-4" />
                    <span>{course.modules} modules</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">
                      {course.instructor?.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {course.instructor}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Course Instructor
                    </p>
                  </div>
                </div>
              </div>

              {/* Curriculum */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Course Curriculum
                </h2>
                <div className="space-y-3">
                  {curriculum.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-300 dark:hover:border-blue-600 transition-colors"
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          item.completed 
                            ? 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                        }`}>
                          {item.completed ? (
                            <CheckCircle size={16} />
                          ) : (
                            <Play size={16} />
                          )}
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900 dark:text-white">
                            {item.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {item.duration}
                          </p>
                        </div>
                      </div>
                      {item.completed && (
                        <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded-full">
                          Completed
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

              {/* Reviews Section */}
<div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mt-6">
  <div className="flex items-center justify-between mb-6">
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        Student Reviews
      </h2>
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-1">
          <span className="text-3xl font-bold text-gray-900 dark:text-white">
            {averageRating}
          </span>
          <span className="text-gray-600 dark:text-gray-400">/5</span>
        </div>
        <div className="text-gray-600 dark:text-gray-400">
          {reviews.length} review{reviews.length !== 1 ? 's' : ''}
        </div>
      </div>
    </div>
    
    {!showReviewForm && (
      <button
        onClick={() => setShowReviewForm(true)}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
      >
        Write a Review
      </button>
    )}
  </div>

  {/* Review Form */}
  {showReviewForm && (
    <div className="mb-8">
      <ReviewForm 
        courseId={course.id} 
        onReviewAdded={() => setShowReviewForm(false)}
      />
    </div>
  )}

  {/* Reviews List */}
  <div className="space-y-6">
    {reviews.length > 0 ? (
      reviews.map((review) => (
        <ReviewCard key={review.id} review={review} />
      ))
    ) : (
      <div className="text-center py-8">
        <div className="text-gray-400 text-6xl mb-4">⭐</div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          No reviews yet
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Be the first to share your experience with this course!
        </p>
      </div>
    )}
  </div>
</div>

   {/* Sidebar */}
<div className="lg:col-span-1">
  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 sticky top-24">
    <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-indigo-200 dark:from-blue-900 dark:to-indigo-900 rounded-lg flex items-center justify-center mb-6">
      <BookOpen size={64} className="text-blue-600 dark:text-blue-400" />
    </div>

    <div className="text-center mb-6">
      <div className="flex items-center justify-center space-x-2 mb-4">
        <span className="text-3xl font-bold text-gray-900 dark:text-white">
          ${course.price}
        </span>
        {course.originalPrice && course.originalPrice > course.price && (
          <span className="text-xl text-gray-500 dark:text-gray-400 line-through">
            ${course.originalPrice}
          </span>
        )}
      </div>

      {/* Share Button */}
      <button
        onClick={() => setShowShareModal(true)}
        className="w-full border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 mb-4"
      >
        <Share2 size={20} />
        <span>Share Course</span>
      </button>

      {/* Progress for enrolled courses */}
      {isEnrolled && (
        <div className="mb-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-blue-900 dark:text-blue-100">Your Progress</span>
            <span className="text-sm font-bold text-blue-900 dark:text-blue-100">
              {enrolledCourses.find(ec => ec.id === course.id)?.progress || 0}%
            </span>
          </div>
          <div className="w-full bg-blue-200 dark:bg-blue-800 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${enrolledCourses.find(ec => ec.id === course.id)?.progress || 0}%` }}
            ></div>
          </div>
          <Link
            to="/dashboard"
            className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-2 rounded-lg font-medium mt-3 transition-colors text-sm"
          >
            Continue Learning
          </Link>
        </div>
      )}

      {/* Enrollment Buttons */}
      {isEnrolled ? (
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
          <div className="flex items-center justify-center space-x-2 text-green-700 dark:text-green-400">
            <CheckCircle size={20} />
            <span className="font-medium">Already Enrolled</span>
          </div>
          <Link
            to="/dashboard"
            className="block w-full bg-green-600 hover:bg-green-700 text-white text-center py-3 rounded-lg font-medium mt-3 transition-colors"
          >
            Continue Learning
          </Link>
        </div>
      ) : course.isFree ? (
        // Free course enrollment
        <div className="space-y-3">
          <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <p className="text-green-700 dark:text-green-300 font-medium">Free Course</p>
          </div>
          <button
            onClick={handleEnroll}
            disabled={enrolling}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center"
          >
            {enrolling ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Enrolling...
              </>
            ) : (
              'Enroll for Free'
            )}
          </button>
        </div>
      ) : (
        // Paid course enrollment
        <button
          onClick={() => setShowPaymentModal(true)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors mb-4"
        >
          Enroll Now - ${course.price}
        </button>
      )}
    </div>

    <div className="space-y-3 text-sm">
      <div className="flex justify-between">
        <span className="text-gray-600 dark:text-gray-400">Duration</span>
        <span className="font-medium text-gray-900 dark:text-white">{course.duration}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-gray-600 dark:text-gray-400">Level</span>
        <span className="font-medium text-gray-900 dark:text-white">{course.level}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-gray-600 dark:text-gray-400">Modules</span>
        <span className="font-medium text-gray-900 dark:text-white">{course.modules}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-gray-600 dark:text-gray-400">Students</span>
        <span className="font-medium text-gray-900 dark:text-white">{course.students.toLocaleString()}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-gray-600 dark:text-gray-400">Rating</span>
        <span className="font-medium text-gray-900 dark:text-white">{course.rating}/5.0</span>
      </div>
    </div>

    <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
      <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
        What's included:
      </h4>
      <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
        <li className="flex items-center space-x-2">
          <CheckCircle size={16} />
          <span>Lifetime access</span>
        </li>
        <li className="flex items-center space-x-2">
          <CheckCircle size={16} />
          <span>Certificate of completion</span>
        </li>
        <li className="flex items-center space-x-2">
          <CheckCircle size={16} />
          <span>Downloadable resources</span>
        </li>
        <li className="flex items-center space-x-2">
          <CheckCircle size={16} />
          <span>Q&A support</span>
        </li>
      </ul>
    </div>
  </div>
</div>
          </div>
        </div>
      </div>
      <PaymentModal
        course={course}
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onSuccess={() => {
            // Enrollment will be handled by the payment modal
            console.log('Payment and enrollment successful')
        }}
        />
        {/* Share Modal */}
{showShareModal && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <ShareCourse 
      course={course} 
      onClose={() => setShowShareModal(false)}
    />
  </div>
)}
    </>
  )
}

export default CourseDetail