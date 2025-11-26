import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useCourse } from '../contexts/CourseContext'
import SeoHead from '../components/SEO/SeoHead'
import { BookOpen, Award, Clock, CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

const Dashboard = () => {
  const { user } = useAuth()
  const { enrolledCourses, updateCourseProgress, completeCourse, getCompletedCourses } = useCourse()
  const [showCertificateNotification, setShowCertificateNotification] = useState(false)
  const [recentCertificate, setRecentCertificate] = useState(null)

  const completedCourses = getCompletedCourses()

  const stats = [
    { 
      icon: BookOpen, 
      label: 'Enrolled Courses', 
      value: enrolledCourses.length.toString() 
    },
    { 
      icon: Award, 
      label: 'Certificates', 
      value: completedCourses.length.toString() 
    },
    { 
      icon: Clock, 
      label: 'Learning Hours', 
      value: Math.floor(enrolledCourses.reduce((total, course) => total + (course.progress || 0) * 2, 0)).toString() 
    },
  ]

  const handleProgressUpdate = (courseId, progress) => {
    const course = enrolledCourses.find(c => c.id === courseId)
    const wasCompleted = course?.completed
    
    updateCourseProgress(courseId, progress)
    
    // Auto-complete if progress reaches 100% and show notification
    if (progress >= 100 && !wasCompleted) {
      completeCourse(courseId)
      setRecentCertificate(course)
      setShowCertificateNotification(true)
      
      // Auto-hide notification after 5 seconds
      setTimeout(() => {
        setShowCertificateNotification(false)
      }, 5000)
    }
  }

  // Sample enrolled courses data (for demo - will be replaced by real data from context)
  const demoEnrolledCourses = [
    { id: 1, title: 'UI/UX Design Fundamentals', progress: 75 },
    { id: 2, title: 'Full Stack Development', progress: 30 },
    { id: 3, title: 'Digital Marketing Basics', progress: 10 },
  ]

  // Use actual enrolled courses from context, fallback to demo data
  const displayCourses = enrolledCourses.length > 0 ? enrolledCourses : demoEnrolledCourses

  return (
    <>
      <SeoHead title="Dashboard - LearnFlek" />
      
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Welcome back, {user?.firstName}! 👋
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Continue your learning journey and track your progress.
            </p>
          </div>

          {/* Certificate Notification */}
          {showCertificateNotification && recentCertificate && (
            <div className="mb-6 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg p-4 text-white shadow-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <Award className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Congratulations! 🎉</h3>
                    <p className="text-green-100">
                      You've completed "{recentCertificate.title}" and earned a certificate!
                    </p>
                  </div>
                </div>
                <Link
                  to="/certificates"
                  className="bg-white text-green-600 hover:bg-green-50 px-4 py-2 rounded-lg font-semibold transition-colors"
                >
                  View Certificate
                </Link>
              </div>
            </div>
          )}

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                      <Icon className="text-blue-600 dark:text-blue-400" size={24} />
                    </div>
                    <div className="ml-4">
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {stat.value}
                      </p>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Enrolled Courses */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
              Your Courses
            </h2>
            <div className="space-y-4">
              {displayCourses.map((course, index) => (
                <div key={course.id || index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-blue-300 dark:hover:border-blue-600 transition-colors">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      {course.title}
                    </h3>
                    <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                      {course.progress}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-3">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {course.completed ? (
                        <span className="text-green-600 dark:text-green-400 flex items-center">
                          <CheckCircle size={14} className="mr-1" />
                          Completed
                        </span>
                      ) : (
                        'In Progress'
                      )}
                    </span>
                    <div className="flex space-x-2">
                      {!course.completed && (
                        <>
                          <button 
                            onClick={() => handleProgressUpdate(course.id, course.progress + 25)}
                            className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded transition-colors"
                          >
                            +25%
                          </button>
                          {course.progress >= 75 && (
                            <button 
                              onClick={() => completeCourse(course.id)}
                              className="text-xs bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded transition-colors"
                            >
                              Complete
                            </button>
                          )}
                        </>
                      )}
                      {course.completed && (
                        <Link
                          to="/certificates"
                          className="text-xs bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded transition-colors"
                        >
                          View Certificate
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              
              {displayCourses.length === 0 && (
                <div className="text-center py-8">
                  <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No courses enrolled</h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Get started by enrolling in your first course.
                  </p>
                  <div className="mt-6">
                    <Link
                      to="/courses"
                      className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                    >
                      Browse Courses
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Recent Certificates */}
          {completedCourses.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 mt-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Recent Certificates
                </h2>
                <Link
                  to="/certificates"
                  className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm font-medium"
                >
                  View All
                </Link>
              </div>
              
              <div className="space-y-4">
                {completedCourses.slice(0, 2).map((course) => (
                  <div key={course.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                        <Award className="text-blue-600 dark:text-blue-400" size={20} />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">
                          {course.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Completed on {course.completedAt ? new Date(course.completedAt).toLocaleDateString() : 'Recently'}
                        </p>
                      </div>
                    </div>
                    <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded-full">
                      Certified
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default Dashboard