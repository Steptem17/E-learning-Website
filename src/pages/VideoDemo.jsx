import React from 'react'
import { Link } from 'react-router-dom'
import SeoHead from '../components/SEO/SeoHead'
import VideoPlayer from '../components/Course/VideoPlayer'
import { ArrowLeft } from 'lucide-react'

const VideoDemo = () => {
  // Sample video URL (you can replace this with any public video URL)
  const sampleVideoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"

  return (
    <>
      <SeoHead 
        title="Video Player Demo - LearnFlek"
        description="Experience LearnFlek's professional video player with advanced controls and features."
      />
      
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <Link
              to="/courses"
              className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mb-4"
            >
              <ArrowLeft size={20} className="mr-2" />
              Back to Courses
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Video Player Demo
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Experience our professional video player with advanced controls
            </p>
          </div>

          {/* Video Player */}
          <div className="mb-8">
            <VideoPlayer 
              videoUrl={sampleVideoUrl}
              title="Introduction to Web Development - Sample Lesson"
            />
          </div>

          {/* Features List */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Video Player Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mt-1">
                  <span className="text-green-600 dark:text-green-400 text-sm font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Playback Controls</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Play, pause, and seek through videos</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mt-1">
                  <span className="text-green-600 dark:text-green-400 text-sm font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Volume Control</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Adjust volume and mute/unmute</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mt-1">
                  <span className="text-green-600 dark:text-green-400 text-sm font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Playback Speed</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Adjust speed from 0.5x to 2x</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mt-1">
                  <span className="text-green-600 dark:text-green-400 text-sm font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Progress Tracking</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">See current time and duration</p>
                </div>
              </div>
            </div>
          </div>

          {/* Usage Instructions */}
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 mt-6">
            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
              How to Use the Video Player
            </h3>
            <ul className="space-y-2 text-blue-800 dark:text-blue-200 text-sm">
              <li>• Click the play button or click on the video to start playback</li>
              <li>• Use the progress bar to skip to different parts of the video</li>
              <li>• Adjust volume using the volume slider or mute button</li>
              <li>• Change playback speed using the settings button</li>
              <li>• Hover over the video to see quick controls</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

export default VideoDemo