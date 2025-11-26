import React, { createContext, useContext, useState, useEffect } from 'react'

const CourseContext = createContext()

export const useCourse = () => {
  const context = useContext(CourseContext)
  if (!context) {
    throw new Error('useCourse must be used within CourseProvider')
  }
  return context
}

export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState([])
  const [enrolledCourses, setEnrolledCourses] = useState([])
  const [loading, setLoading] = useState(false)

  // Expanded professional course data
  const sampleCourses = [
    {
      id: 1,
      title: 'UI/UX Design Fundamentals',
      category: 'Design',
      level: 'Beginner',
      duration: '12 weeks',
      modules: 11,
      rating: 4.7,
      students: 2500,
      price: 89.99,
      originalPrice: 129.99,
      instructor: 'Sarah Johnson',
      description: 'Master the principles of user-centered design and create engaging digital experiences that users love.',
      image: '/images/ui-ux-course.jpg',
      featured: true,
      skills: ['Figma', 'User Research', 'Wireframing', 'Prototyping'],
      isFree: false
    },
    {
      id: 2,
      title: 'Full Stack Development',
      category: 'Development',
      level: 'Intermediate',
      duration: '16 weeks',
      modules: 15,
      rating: 4.9,
      students: 3800,
      price: 129.99,
      originalPrice: 199.99,
      instructor: 'Michael Chen',
      description: 'Learn both frontend and backend technologies to build complete web applications from scratch.',
      image: '/images/fullstack-course.jpg',
      featured: true,
      skills: ['React', 'Node.js', 'MongoDB', 'Express'],
      isFree: false
    },
    {
      id: 3,
      title: 'Digital Marketing & E-Commerce',
      category: 'Marketing',
      level: 'Beginner',
      duration: '10 weeks',
      modules: 12,
      rating: 4.6,
      students: 1800,
      price: 79.99,
      originalPrice: 119.99,
      instructor: 'Emily Rodriguez',
      description: 'Master digital marketing strategies and e-commerce techniques to grow businesses online.',
      image: '/images/digital-marketing-course.jpg',
      featured: false,
      skills: ['SEO', 'Social Media', 'Google Ads', 'Analytics'],
      isFree: false
    },
    {
      id: 4,
      title: 'Data Science & Machine Learning',
      category: 'Data Science',
      level: 'Advanced',
      duration: '20 weeks',
      modules: 18,
      rating: 4.8,
      students: 2200,
      price: 149.99,
      originalPrice: 229.99,
      instructor: 'Dr. Alex Thompson',
      description: 'Learn to extract insights from data using statistical methods, machine learning, and data visualization.',
      image: '/images/data-science-course.jpg',
      featured: true,
      skills: ['Python', 'TensorFlow', 'Pandas', 'SQL'],
      isFree: false
    },
    {
      id: 5,
      title: 'Mobile App Development with React Native',
      category: 'Mobile Development',
      level: 'Intermediate',
      duration: '14 weeks',
      modules: 13,
      rating: 4.7,
      students: 1500,
      price: 119.99,
      originalPrice: 179.99,
      instructor: 'David Kim',
      description: 'Build native and cross-platform mobile applications for iOS and Android using React Native.',
      image: '/images/react-native-course.jpg',
      featured: true,
      skills: ['React Native', 'JavaScript', 'Mobile UI', 'APIs'],
      isFree: false
    },
    {
      id: 6,
      title: 'Introduction to Python Programming',
      category: 'Programming',
      level: 'Beginner',
      duration: '6 weeks',
      modules: 8,
      rating: 4.5,
      students: 5200,
      price: 0,
      originalPrice: 49.99,
      instructor: 'Dr. Emily Watson',
      description: 'Learn Python programming basics with hands-on exercises and real-world examples.',
      image: '/images/python-intro-course.jpg',
      featured: true,
      skills: ['Python', 'Programming Basics', 'Problem Solving'],
      isFree: true
    }
  ]

  useEffect(() => {
    loadCourses()
  }, [])

  const loadCourses = async () => {
    setLoading(true)
    try {
      // Simulate API call
      setTimeout(() => {
        setCourses(sampleCourses)
        setLoading(false)
      }, 1000)
    } catch (error) {
      console.error('Failed to load courses:', error)
      setLoading(false)
    }
  }

  const getCourseById = (id) => {
    // Convert id to number and find course
    const courseId = parseInt(id)
    return courses.find(course => course.id === courseId)
  }

  const enrollInCourse = async (courseId) => {
    try {
      const course = getCourseById(courseId)
      if (course && !enrolledCourses.find(ec => ec.id === course.id)) {
        const newEnrollment = {
          ...course,
          enrolledAt: new Date().toISOString(),
          progress: 0,
          completed: false
        }
        setEnrolledCourses(prev => [...prev, newEnrollment])
        return { success: true, course: newEnrollment }
      }
      return { success: false, error: 'Course not found or already enrolled' }
    } catch (error) {
      return { success: false, error: 'Enrollment failed' }
    }
  }

  const updateCourseProgress = (courseId, progress) => {
    setEnrolledCourses(prev => 
      prev.map(course => 
        course.id === courseId 
          ? { ...course, progress: Math.min(100, Math.max(0, progress)) }
          : course
      )
    )
  }

  const completeCourse = (courseId) => {
    setEnrolledCourses(prev => 
      prev.map(course => 
        course.id === courseId 
          ? { 
              ...course, 
              progress: 100,
              completed: true,
              completedAt: new Date().toISOString(),
              certificateId: `LF-${new Date().getFullYear()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
              certificateGenerated: true
            }
          : course
      )
    )
    
    // Show success notification
    const course = getCourseById(courseId)
    if (course) {
      console.log(`🎉 Certificate generated for: ${course.title}`)
    }
  }

  const getCompletedCourses = () => {
    return enrolledCourses.filter(course => course.completed)
  }

  const getCertificate = (courseId) => {
    const course = enrolledCourses.find(course => course.id === courseId && course.completed)
    return course ? {
      studentName: 'Demo User',
      courseName: course.title,
      completionDate: course.completedAt,
      certificateId: course.certificateId,
      instructor: course.instructor
    } : null
  }

  const getFeaturedCourses = () => {
    return courses.filter(course => course.featured)
  }

  const getCoursesByCategory = (category) => {
    return courses.filter(course => course.category === category)
  }

  const updateVideoProgress = (courseId, videoId, currentTime, duration) => {
  setEnrolledCourses(prev => 
    prev.map(course => 
      course.id === courseId 
        ? { 
            ...course, 
            videoProgress: {
              ...course.videoProgress,
              [videoId]: {
                currentTime,
                duration,
                lastWatched: new Date().toISOString(),
                progress: (currentTime / duration) * 100
              }
            }
          }
        : course
    )
  )
}

const getVideoProgress = (courseId, videoId) => {
  const course = enrolledCourses.find(course => course.id === courseId)
  return course?.videoProgress?.[videoId] || null
}

  const value = {
  courses,
  enrolledCourses,
  loading,
  getCourseById,
  enrollInCourse,
  updateCourseProgress,
  completeCourse,
  getCompletedCourses,
  getCertificate,
  getFeaturedCourses,
  getCoursesByCategory,
  updateVideoProgress,
  getVideoProgress,
}

  return (
    <CourseContext.Provider value={value}>
      {children}
    </CourseContext.Provider>
  )
}