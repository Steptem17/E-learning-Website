import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useCourse } from '../contexts/CourseContext'
import { useAuth } from '../contexts/AuthContext'
import SeoHead from '../components/SEO/SeoHead'
import VideoPlayer from '../components/Course/VideoPlayer'
import { ArrowLeft, CheckCircle, Play, Lock } from 'lucide-react'

const VideoLesson = () => {
  const { courseId, videoId } = useParams()
  const navigate = useNavigate()
  const { getCourseById, enrolledCourses, updateVideoProgress, getVideoProgress, updateCourseProgress } = useCourse()
  const { isAuthenticated } = useAuth()
  const [currentVideo, setCurrentVideo] = useState(null)
  const [completedVideos, setCompletedVideos] = useState(new Set())

  const course = getCourseById(courseId)
  const isEnrolled = enrolledCourses.some(ec => ec.id === course?.id)

  // Sample curriculum with videos
  const curriculum = [
    {
      id: 'intro',
      title: 'Course Introduction',
      duration: '5:30',
      videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
      freePreview: true
    },
    {
      id: 'setup',
      title: 'Environment Setup',
      duration: '12:15',
      videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
      freePreview: false
    },
    {
      id: 'basics',
      title: 'Basic Concepts',
      duration: '18:45',
      videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
      freePreview: false
    }
  ]

  useEffect(() => {
    const video = curriculum.find(v => v.id === videoId)
    setCurrentVideo(video)
  }, [videoId])

  const handleVideoProgress = (currentTime, duration) => {
    if (course && currentVideo) {
      updateVideoProgress(course.id, currentVideo.id, currentTime, duration)
      
      // Mark as completed if watched 90% of the video
      if (currentTime / duration > 0.9) {
        setCompletedVideos(prev => new Set([...prev, currentVideo.id]))
        
        // Update overall course progress
        const totalVideos = curriculum.length
        const completedCount = completedVideos.size + 1
        const progress = (completedCount / totalVideos) * 100
        updateCourseProgress(course.id, Math.max(enrolledCourses.find(ec => ec.id === course.id)?.progress || 0, progress))
      }
    }
  }

  const videoProgress = course && currentVideo ? getVideoProgress(course.id, currentVideo.id) : null

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Please Login
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            You need to be logged in to access course content.
          </p>
          <Link
            to="/login"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium"
          >
            Login to Continue
          </Link>
        </div>
      </div>
    )
  }

  if (!isEnrolled) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Course Not Enrolled
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            You need to enroll in this course to access the content.
          </p>
          <Link
            to={`/course/${courseId}`}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium"
          >
            Enroll Now
          </Link>
        </div>
      </div>
    )
  }

  if (!currentVideo) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Video Not Found
          </h1>
          <Link
            to={`/course/${courseId}`}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium"
          >
            Back to Course
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <SeoHead title={`${currentVideo.title} - ${course?.title}`} />
      
      <div className="min-h-screen bg-gray-900">
        {/* Header */}
        <div className="bg-black border-b border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Link
                  to={`/course/${courseId}`}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <ArrowLeft size={24} />
                </Link>
                <div>
                  <h1 className="text-white font-semibold">{course?.title}</h1>
                  <p className="text-gray-400 text-sm">{currentVideo.title}</p>
                </div>
              </div>
              {videoProgress && (
                <div className="text-sm text-gray-400">
                  Last watched: {Math.floor(videoProgress.currentTime / 60)}:{(videoProgress.currentTime % 60).toString().padStart(2, '0')}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Video Player */}
            <div className="lg:col-span-3">
              <VideoPlayer
                videoUrl={currentVideo.videoUrl}
                title={currentVideo.title}
                onTimeUpdate={handleVideoProgress}
                initialTime={videoProgress?.currentTime || 0}
              />
              
              {/* Video Info */}
              <div className="bg-gray-800 rounded-lg p-6 mt-6">
                <h2 className="text-2xl font-bold text-white mb-4">{currentVideo.title}</h2>
                <p className="text-gray-300">
                  Watch this lesson to learn the fundamental concepts and get started with the course material.
                </p>
              </div>
            </div>

            {/* Curriculum Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-gray-800 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Course Content</h3>
                <div className="space-y-2">
                  {curriculum.map((video, index) => {
                    const isCompleted = completedVideos.has(video.id)
                    const isCurrent = video.id === videoId
                    const videoProg = getVideoProgress(course.id, video.id)
                    
                    return (
                      <button
                        key={video.id}
                        onClick={() => navigate(`/course/${courseId}/video/${video.id}`)}
                        className={`w-full text-left p-3 rounded-lg transition-colors ${
                          isCurrent
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            {isCompleted ? (
                              <CheckCircle size={16} className="text-green-400" />
                            ) : (
                              <Play size={16} className={isCurrent ? 'text-white' : 'text-gray-400'} />
                            )}
                            <span className="text-sm font-medium">
                              {index + 1}. {video.title}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            {!video.freePreview && !isEnrolled && (
                              <Lock size={14} className="text-gray-400" />
                            )}
                            <span className="text-xs text-gray-400">{video.duration}</span>
                          </div>
                        </div>
                        {videoProg && videoProg.progress > 0 && (
                          <div className="w-full bg-gray-600 rounded-full h-1 mt-2">
                            <div 
                              className="bg-blue-500 h-1 rounded-full transition-all"
                              style={{ width: `${videoProg.progress}%` }}
                            ></div>
                          </div>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default VideoLesson