import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from '../components/Layout/Header'
import Footer from '../components/Layout/Footer'
import ProtectedRoute from '../components/Auth/ProtectedRoute'

// Page imports - organized by category
import Home from '../pages/Home'
import Courses from '../pages/Courses'
import CourseDetail from '../pages/CourseDetail'
import About from '../pages/About'
import Contact from '../pages/Contact'

// Auth pages
import Login from '../pages/Login'
import Signup from '../pages/Signup'

// Protected pages (require authentication)
import Dashboard from '../pages/Dashboard'
import Certificates from '../pages/Certificates'
import Profile from '../pages/Profile'
import Wishlist from '../pages/Wishlist'

// Course content pages
import VideoDemo from '../pages/VideoDemo'
import VideoLesson from '../pages/VideoLesson'

// Admin pages
import AdminDashboard from '../pages/AdminDashboard'

// System pages
import NotFound from '../pages/NotFound'

const AppRoutes = () => {
  return (
    <>
      <Header />
      <main id="main-content">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/course/:id" element={<CourseDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/video-demo" element={<VideoDemo />} />
          
          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          {/* Course Content Routes */}
          <Route path="/course/:courseId/video/:videoId" element={<VideoLesson />} />
          
          {/* Protected Routes (require login) */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/certificates" 
            element={
              <ProtectedRoute>
                <Certificates />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/wishlist" 
            element={
              <ProtectedRoute>
                <Wishlist />
              </ProtectedRoute>
            } 
          />
          
          {/* Admin Routes */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          
          {/* Catch-all 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default AppRoutes