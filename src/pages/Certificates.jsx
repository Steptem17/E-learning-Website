import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useCourse } from '../contexts/CourseContext'
import SeoHead from '../components/SEO/SeoHead'
import Certificate from '../components/Course/Certificate'
import { Award, Download, Share2 } from 'lucide-react'

const Certificates = () => {
  const { user } = useAuth()
  const { getCompletedCourses, getCertificate } = useCourse()

  const completedCourses = getCompletedCourses()

  const handleDownload = (certificateData) => {
   
    alert(`Downloading certificate for: ${certificateData.courseName}`)
  }

  const handleShare = (certificateData) => {
  
    alert(`Sharing certificate for: ${certificateData.courseName}`)
  }

  return (
    <>
      <SeoHead 
        title="My Certificates - LearnFlek"
        description="View and download your earned certificates from completed LearnFlek courses."
      />
      
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full mb-4">
              <Award className="text-blue-600 dark:text-blue-400" size={32} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              My Certificates
            </h1>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Congratulations on your achievements! View and download certificates for your completed courses.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center border border-gray-200 dark:border-gray-700">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                {completedCourses.length}
              </div>
              <div className="text-gray-600 dark:text-gray-400">Certificates Earned</div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center border border-gray-200 dark:border-gray-700">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">
                {completedCourses.length}
              </div>
              <div className="text-gray-600 dark:text-gray-400">Courses Completed</div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center border border-gray-200 dark:border-gray-700">
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                {completedCourses.length > 0 ? '100%' : '0%'}
              </div>
              <div className="text-gray-600 dark:text-gray-400">Success Rate</div>
            </div>
          </div>

          {/* Certificates Grid */}
          <div className="space-y-8">
            {completedCourses.map((course) => {
              const certificateData = getCertificate(course.id)
              if (!certificateData) return null
              
              return (
                <div key={course.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1 mb-4 lg:mb-0">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        {course.title}
                      </h3>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <div>
                          <span className="font-semibold">Completed:</span>{' '}
                          {new Date(course.completedAt).toLocaleDateString()}
                        </div>
                        <div>
                          <span className="font-semibold">Instructor:</span>{' '}
                          {course.instructor || 'LearnFlek Team'}
                        </div>
                        <div>
                          <span className="font-semibold">Certificate ID:</span>{' '}
                          <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-xs">
                            {course.certificateId}
                          </code>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-3">
                      <button 
                        onClick={() => handleDownload(certificateData)}
                        className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                      >
                        <Download size={16} />
                        <span>Download</span>
                      </button>
                      <button 
                        onClick={() => handleShare(certificateData)}
                        className="flex items-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors"
                      >
                        <Share2 size={16} />
                        <span>Share</span>
                      </button>
                    </div>
                  </div>
                  
                  {/* Certificate Preview */}
                  <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-6">
                    <Certificate
                      studentName={user?.firstName + ' ' + user?.lastName}
                      courseName={certificateData.courseName}
                      completionDate={certificateData.completionDate}
                      certificateId={certificateData.certificateId}
                      instructor={certificateData.instructor}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          {/* Empty State */}
          {completedCourses.length === 0 && (
            <div className="text-center py-12">
              <Award className="mx-auto h-16 w-16 text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No certificates yet
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
                Complete your first course to earn a certificate! Certificates are awarded when you finish a course with a passing grade.
              </p>
              <a
                href="/courses"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                Browse Courses
              </a>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default Certificates