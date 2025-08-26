import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Home = () => {
  const [email, setEmail] = useState('')
  const [currentSlide, setCurrentSlide] = useState(0)

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    console.log('Newsletter signup:', email)
    setEmail('')
  }

  // Collaboration carousel images
  const collaborationImages = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Collaboration Piece 1"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Collaboration Piece 2"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Collaboration Piece 3"
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % collaborationImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + collaborationImages.length) % collaborationImages.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % collaborationImages.length)
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(interval)
  }, [collaborationImages.length])

  // Get current Australian date
  const getAustralianDate = () => {
    const now = new Date()
    const australianDate = new Intl.DateTimeFormat('en-AU', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'Australia/Sydney'
    }).format(now)
    return australianDate
  }

  return (
    <div className="pt-16">
      {/* Date Display */}
      <section className="py-2 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <p className="text-center text-gray-500 text-xs">
            {getAustralianDate()} • Sydney
          </p>
        </div>
      </section>

      {/* Hero Section - Collaboration Announcement */}
      <section className="relative min-h-screen bg-white flex items-center justify-center">
        <div className="text-center px-6 sm:px-8 w-full max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-12"
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-900 mb-6 tracking-wide">
              BACSHICRAY
            </h1>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 mb-8 tracking-wide">
              / THE NORTH FACE
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="max-w-md mx-auto mb-12"
          >
            <form onSubmit={handleNewsletterSubmit} className="mb-6">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Subscribe for more information"
                className="w-full px-4 py-3 border border-gray-300 text-gray-900 text-sm focus:outline-none focus:border-gray-900 transition-colors duration-300"
                required
              />
            </form>
            <button
              type="submit"
              onClick={handleNewsletterSubmit}
              className="w-full bg-gray-900 text-white px-6 py-3 text-sm font-medium tracking-wide hover:bg-gray-800 transition-colors duration-300"
            >
              Submit
            </button>
          </motion.div>
        </div>
      </section>

      {/* Collaboration Preview Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3 className="text-gray-900 font-light text-lg mb-4">Collaboration Preview</h3>
            <p className="text-gray-600 text-sm max-w-2xl mx-auto">
              Discover the latest collaboration between Bacshicray and The North Face, 
              featuring premium outerwear and streetwear essentials.
            </p>
          </motion.div>
          
          <div className="relative max-w-sm mx-auto">
            {/* Carousel Container */}
            <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden rounded-lg">
              {collaborationImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: index === currentSlide ? 1 : 0,
                    x: `${(index - currentSlide) * 100}%`
                  }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-4 space-x-2">
              {collaborationImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? 'bg-gray-800 scale-125' 
                      : 'bg-gray-300 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-light text-gray-900 mb-6 tracking-wide">
              Fall / Winter 2025
            </h2>
            <p className="text-gray-600 text-sm mb-8 max-w-2xl mx-auto">
              The latest collection featuring premium materials and contemporary design.
            </p>
            <Link to="/shop">
              <button className="bg-gray-900 text-white px-8 py-3 text-sm font-medium tracking-wide hover:bg-gray-800 transition-colors duration-300">
                Shop Collection
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home 