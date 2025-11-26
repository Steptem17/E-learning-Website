import React from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { ThemeProvider } from './contexts/ThemeContext'
import { AuthProvider } from './contexts/AuthContext'
import { CourseProvider } from './contexts/CourseContext'
import ErrorBoundary from './components/Common/ErrorBoundary'
import AppRoutes from './routes/AppRoutes'
import './styles/globals.css'
import { PaymentProvider } from './contexts/PaymentContext'
import { ReviewProvider } from './contexts/ReviewContext'
import { WishlistProvider } from './contexts/WishlistContext'

function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <ThemeProvider>
          <AuthProvider>
            <PaymentProvider>
            <ReviewProvider>
              <WishlistProvider>
            <CourseProvider>
              <Router>
                <div className="App">
                  <AppRoutes />
                </div>
              </Router>
            </CourseProvider>
            </WishlistProvider>
            </ReviewProvider>
            </PaymentProvider>
          </AuthProvider>
        </ThemeProvider>
      </HelmetProvider>
    </ErrorBoundary>
  )
}

export default App