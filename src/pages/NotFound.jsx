import React from 'react'
import { Link } from 'react-router-dom'
import SeoHead from '../components/SEO/SeoHead'
import { Home, ArrowLeft } from 'lucide-react'

const NotFound = () => {
  return (
    <>
      <SeoHead 
        title="Page Not Found - LearnFlek"
        description="The page you're looking for doesn't exist. Return to LearnFlek's home page."
      />
      
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full text-center">
          <div className="mb-8">
            <h1 className="text-9xl font-bold text-blue-600 dark:text-blue-400">404</h1>
            <h2 className="mt-4 text-3xl font-bold text-gray-900 dark:text-white">
              Page not found
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
              Sorry, we couldn't find the page you're looking for. The page might have been moved or doesn't exist.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
            >
              <Home size={20} className="mr-2" />
              Go Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-base font-medium rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <ArrowLeft size={20} className="mr-2" />
              Go Back
            </button>
          </div>
          
          <div className="mt-12 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Looking for something specific?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Check out our popular courses or contact support if you need help.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/courses"
                className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
              >
                Browse Courses
              </Link>
              <Link
                to="/contact"
                className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default NotFound