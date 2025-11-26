import React from 'react'
import { useWishlist } from '../contexts/WishlistContext'
import { useCourse } from '../contexts/CourseContext'
import SeoHead from '../components/SEO/SeoHead'
import { Heart, Trash2, BookOpen, Star, Users, Clock, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'

const Wishlist = () => {
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist()
  const { enrollInCourse } = useCourse()

  const handleEnroll = async (course) => {
    const result = await enrollInCourse(course.id)
    if (result.success) {
      removeFromWishlist(course.id)
    }
  }

  return (
    <>
      <SeoHead 
        title="My Wishlist - LearnFlek"
        description="View your saved courses and continue your learning journey."
      />
      
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Wishlist</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {wishlist.length} course{wishlist.length !== 1 ? 's' : ''} saved for later
              </p>
            </div>
            {wishlist.length > 0 && (
              <button
                onClick={clearWishlist}
                className="text-red-600 hover:text-red-700 font-medium flex items-center space-x-2"
              >
                <Trash2 size={20} />
                <span>Clear All</span>
              </button>
            )}
          </div>

          {wishlist.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlist.map((course) => (
                <div key={course.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden group hover:shadow-lg transition-shadow">
                  <div className="h-48 bg-gradient-to-br from-blue-100 to-indigo-200 dark:from-blue-900 dark:to-indigo-900 flex items-center justify-center relative">
                    <BookOpen size={48} className="text-blue-600 dark:text-blue-400" />
                    <button
                      onClick={() => removeFromWishlist(course.id)}
                      className="absolute top-4 right-4 p-2 bg-white dark:bg-gray-800 rounded-full shadow-md hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 transition-colors"
                    >
                      <Heart size={20} className="fill-current" />
                    </button>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full font-medium">
                        {course.category}
                      </span>
                      <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-sm rounded-full font-medium">
                        {course.level}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                      {course.title}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                      {course.description}
                    </p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="font-medium">{course.rating}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span>{course.students.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{course.duration}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-gray-900 dark:text-white">
                          ${course.price}
                        </span>
                        {course.originalPrice && course.originalPrice > course.price && (
                          <span className="text-lg text-gray-500 dark:text-gray-400 line-through">
                            ${course.originalPrice}
                          </span>
                        )}
                      </div>
                      <div className="flex space-x-2">
                        <Link
                          to={`/course/${course.id}`}
                          className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                        >
                          Details
                        </Link>
                        <button
                          onClick={() => handleEnroll(course)}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1"
                        >
                          <ShoppingCart size={16} />
                          <span>Enroll</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Heart className="mx-auto h-16 w-16 text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Your wishlist is empty
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
                Start building your learning journey by saving courses you're interested in.
              </p>
              <Link
                to="/courses"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors inline-flex items-center space-x-2"
              >
                <BookOpen size={20} />
                <span>Browse Courses</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default Wishlist