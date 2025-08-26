import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, Menu, X, Search } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { motion, AnimatePresence } from 'framer-motion'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { getTotalItems } = useCart()

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      setIsScrolled(scrollTop > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen)
    if (!isSearchOpen) {
      setSearchQuery('')
    }
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      // Navigate to shop page with search query
      window.location.href = `/shop?search=${encodeURIComponent(searchQuery.trim())}`
    }
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18">
            {/* Menu Button - Left */}
            <button
              onClick={toggleMenu}
              className="text-gray-800 hover:text-gray-600 transition-colors duration-300 p-2 -m-2"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>

            {/* Logo - Center */}
            <Link to="/" className="absolute left-1/2 transform -translate-x-1/2 flex items-center">
              <AnimatePresence mode="wait">
                {!isScrolled ? (
                  <motion.span
                    key="text"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-gray-900 text-sm font-light tracking-wide"
                  >
                    bacshicray
                  </motion.span>
                ) : (
                  <motion.div
                    key="logo"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center"
                  >
                    <span className="text-white text-xs font-medium">B</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </Link>

            {/* Search and Cart - Right */}
            <div className="flex items-center space-x-3 sm:space-x-4">
              <button 
                onClick={toggleSearch}
                className="text-gray-800 hover:text-gray-600 transition-colors duration-300 p-2 -m-2"
              >
                <Search className="h-5 w-5" />
              </button>
              <Link to="/cart" className="relative p-2 -m-2">
                <ShoppingBag className="h-5 w-5 text-gray-800 hover:text-gray-600 transition-colors duration-300" />
                {getTotalItems() > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-gray-900 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold"
                  >
                    {getTotalItems()}
                  </motion.span>
                )}
              </Link>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="border-t border-gray-200"
              >
                <nav className="py-6 space-y-6">
                  <Link 
                    to="/" 
                    className="block text-gray-800 hover:text-gray-600 transition-colors duration-300 text-sm font-light tracking-wide py-3"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    HOME
                  </Link>
                  <Link 
                    to="/shop" 
                    className="block text-gray-800 hover:text-gray-600 transition-colors duration-300 text-sm font-light tracking-wide py-3"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    SHOP
                  </Link>
                  <Link 
                    to="/news" 
                    className="block text-gray-800 hover:text-gray-600 transition-colors duration-300 text-sm font-light tracking-wide py-3"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    NEWS
                  </Link>
                  <Link 
                    to="/stores" 
                    className="block text-gray-800 hover:text-gray-600 transition-colors duration-300 text-sm font-light tracking-wide py-3"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    STORES
                  </Link>
                  <Link 
                    to="/about" 
                    className="block text-gray-800 hover:text-gray-600 transition-colors duration-300 text-sm font-light tracking-wide py-3"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    ABOUT
                  </Link>
                  <Link 
                    to="/contact" 
                    className="block text-gray-800 hover:text-gray-600 transition-colors duration-300 text-sm font-light tracking-wide py-3"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    CONTACT
                  </Link>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Search Modal */}
          <AnimatePresence>
            {isSearchOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-lg z-50"
              >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                  <form onSubmit={handleSearchSubmit} className="flex items-center space-x-3">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search products..."
                      className="flex-1 px-4 py-2 border border-gray-300 text-gray-900 text-sm focus:outline-none focus:border-gray-900 transition-colors duration-300"
                      autoFocus
                    />
                    <button
                      type="submit"
                      className="px-6 py-2 bg-gray-900 text-white text-sm font-medium tracking-wide hover:bg-gray-800 transition-colors duration-300"
                    >
                      Search
                    </button>
                    <button
                      type="button"
                      onClick={toggleSearch}
                      className="text-gray-500 hover:text-gray-700 transition-colors duration-300"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  )
}

export default Header 