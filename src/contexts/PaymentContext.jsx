import React, { createContext, useContext, useState } from 'react'
import { loadStripe } from '@stripe/stripe-js'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY)

const PaymentContext = createContext()

export const usePayment = () => {
  const context = useContext(PaymentContext)
  if (!context) {
    throw new Error('usePayment must be used within PaymentProvider')
  }
  return context
}

export const PaymentProvider = ({ children }) => {
  const [paymentLoading, setPaymentLoading] = useState(false)

  const createPaymentIntent = async (course) => {
    setPaymentLoading(true)
    try {
      // In a real app, this would call your backend API
      const response = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          courseId: course.id,
          amount: Math.round(course.price * 100), // Convert to cents
          currency: 'usd'
        }),
      })
      
      if (!response.ok) {
        throw new Error('Payment initialization failed')
      }
      
      const { clientSecret } = await response.json()
      return { success: true, clientSecret }
    } catch (error) {
      console.error('Payment error:', error)
      // Fallback to simulated payment for demo
      return await processSimulatedPayment(course)
    } finally {
      setPaymentLoading(false)
    }
  }

  const processSimulatedPayment = async (course) => {
    // Simulate payment processing for demo
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const paymentResult = {
      success: true,
      paymentId: 'pay_' + Math.random().toString(36).substr(2, 9),
      courseId: course.id,
      amount: course.price,
      timestamp: new Date().toISOString()
    }
    
    return { success: true, paymentResult }
  }

  const value = {
    paymentLoading,
    createPaymentIntent,
    stripePromise,
  }

  return (
    <PaymentContext.Provider value={value}>
      {children}
    </PaymentContext.Provider>
  )
}