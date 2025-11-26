import React, { useState } from 'react'
import { usePayment } from '../../contexts/PaymentContext'
import { useCourse } from '../../contexts/CourseContext'
import { X, CreditCard, Lock, CheckCircle } from 'lucide-react'

const PaymentModal = ({ course, isOpen, onClose, onSuccess }) => {
  const { processPayment, paymentLoading } = usePayment()
  const { enrollInCourse } = useCourse()
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [paymentCompleted, setPaymentCompleted] = useState(false)

  if (!isOpen) return null

  const handlePayment = async () => {
    const paymentResult = await processPayment(course, paymentMethod)
    
    if (paymentResult.success) {
      
      const enrollmentResult = await enrollInCourse(course.id)
      
      if (enrollmentResult.success) {
        setPaymentCompleted(true)
        setTimeout(() => {
          onSuccess()
          onClose()
        }, 2000)
      }
    }
  }

  if (paymentCompleted) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full p-8 text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Payment Successful!
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            You are now enrolled in {course.title}
          </p>
          <button
            onClick={onClose}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors"
          >
            Start Learning
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Complete Your Purchase
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <X size={24} />
          </button>
        </div>

        {/* Course Info */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
            {course.title}
          </h3>
          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Price</span>
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              ${course.price}
            </span>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
            Payment Method
          </h3>
          
          <div className="space-y-3">
            <label className="flex items-center space-x-3 p-4 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-blue-500">
              <input
                type="radio"
                name="paymentMethod"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="text-blue-600 focus:ring-blue-500"
              />
              <CreditCard size={20} className="text-gray-600 dark:text-gray-400" />
              <span className="flex-1 text-gray-900 dark:text-white">Credit Card</span>
            </label>

            <label className="flex items-center space-x-3 p-4 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-blue-500">
              <input
                type="radio"
                name="paymentMethod"
                value="paypal"
                checked={paymentMethod === 'paypal'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="text-blue-600 focus:ring-blue-500"
              />
              <div className="w-5 h-5 bg-blue-600 rounded"></div>
              <span className="flex-1 text-gray-900 dark:text-white">PayPal</span>
            </label>
          </div>
        </div>

        {/* Security Notice */}
        <div className="p-6 bg-gray-50 dark:bg-gray-700">
          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
            <Lock size={16} />
            <span>Your payment is secure and encrypted</span>
          </div>
        </div>

        {/* Payment Button */}
        <div className="p-6">
          <button
            onClick={handlePayment}
            disabled={paymentLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-4 rounded-lg font-semibold transition-colors flex items-center justify-center"
          >
            {paymentLoading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Processing Payment...
              </>
            ) : (
              `Pay $${course.price}`
            )}
          </button>
          
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-3">
            By completing your purchase, you agree to our Terms of Service
          </p>
        </div>
      </div>
    </div>
  )
}

export default PaymentModal