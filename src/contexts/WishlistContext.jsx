import React, { createContext, useContext, useState, useEffect } from 'react'

const WishlistContext = createContext()

export const useWishlist = () => {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error('useWishlist must be used within WishlistProvider')
  }
  return context
}

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([])

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const savedWishlist = localStorage.getItem('learnflek-wishlist')
    if (savedWishlist) {
      setWishlist(JSON.parse(savedWishlist))
    }
  }, [])

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('learnflek-wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  const addToWishlist = (course) => {
    if (!wishlist.find(item => item.id === course.id)) {
      setWishlist(prev => [...prev, course])
      return { success: true, message: 'Course added to wishlist' }
    }
    return { success: false, message: 'Course already in wishlist' }
  }

  const removeFromWishlist = (courseId) => {
    setWishlist(prev => prev.filter(course => course.id !== courseId))
    return { success: true, message: 'Course removed from wishlist' }
  }

  const isInWishlist = (courseId) => {
    return wishlist.some(course => course.id === courseId)
  }

  const clearWishlist = () => {
    setWishlist([])
  }

  const value = {
    wishlist,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    clearWishlist,
    wishlistCount: wishlist.length
  }

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  )
}