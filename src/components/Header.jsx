import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, Menu, X, ChevronDown, Search } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { motion, AnimatePresence } from 'framer-motion'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const { getTotalItems } = useCart()

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const handleDropdownEnter = (dropdown) => {
    setActiveDropdown(dropdown)
  }

  const handleDropdownLeave = () => {
    setActiveDropdown(null)
  }

  return (
    <>
      {/* Backdrop Blur Effect */}
      <AnimatePresence>
        {activeDropdown && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-fog-black/20 backdrop-blur-sm z-40"
            onClick={handleDropdownLeave}
          />
        )}
      </AnimatePresence>
      
      <header className="fixed top-0 left-0 right-0 z-50 bg-fog-black/95 backdrop-blur-sm border-b border-fog-light-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <h1 className="text-2xl fog-heading font-bold text-fog-white">
              BACSHICRAY
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-fog-white hover:text-fog-gold transition-colors duration-300 fog-caption font-medium text-xs"
            >
              HOME
            </Link>
            
            {/* Bacsh Classic Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => handleDropdownEnter('bacshclassic')}
              onMouseLeave={handleDropdownLeave}
            >
              <button className="text-fog-white hover:text-fog-gold transition-colors duration-300 fog-caption font-medium flex items-center gap-1 text-xs">
                BACSH CLASSIC
                <ChevronDown className="h-3 w-3" />
              </button>
              
              <AnimatePresence>
                {activeDropdown === 'bacshclassic' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-64 bg-fog-black border border-fog-light-gray py-4 z-50"
                  >
                    <div className="px-4 py-2">
                      <Link to="/shop?category=hoodies" className="block text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm py-2">
                        Tops
                      </Link>
                      <Link to="/shop?category=pants" className="block text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm py-2">
                        Bottoms
                      </Link>
                      <Link to="/shop?category=jackets" className="block text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm py-2">
                        Outerwear
                      </Link>
                      <Link to="/shop?category=shoes" className="block text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm py-2">
                        Footwear
                      </Link>
                      <Link to="/shop?category=accessories" className="block text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm py-2">
                        Accessories
                      </Link>
                      <Link to="/shop" className="block text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm py-2">
                        Shop All
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Essentials Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => handleDropdownEnter('essentials')}
              onMouseLeave={handleDropdownLeave}
            >
              <button className="text-fog-white hover:text-fog-gold transition-colors duration-300 fog-caption font-medium flex items-center gap-1 text-xs">
                ESSENTIALS
                <ChevronDown className="h-3 w-3" />
              </button>
              
              <AnimatePresence>
                {activeDropdown === 'essentials' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-64 bg-fog-black border border-fog-light-gray py-4 z-50"
                  >
                    <div className="px-4 py-2">
                      <Link to="/shop?category=t-shirts" className="block text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm py-2">
                        Tops
                      </Link>
                      <Link to="/shop?category=pants" className="block text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm py-2">
                        Bottoms
                      </Link>
                      <Link to="/shop?category=hoodies" className="block text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm py-2">
                        Outerwear
                      </Link>
                      <Link to="/shop?category=accessories" className="block text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm py-2">
                        Hats
                      </Link>
                      <Link to="/shop" className="block text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm py-2">
                        Shop All
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Athletics Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => handleDropdownEnter('athletics')}
              onMouseLeave={handleDropdownLeave}
            >
              <button className="text-fog-white hover:text-fog-gold transition-colors duration-300 fog-caption font-medium flex items-center gap-1 text-xs">
                ATHLETICS
                <ChevronDown className="h-3 w-3" />
              </button>
              
              <AnimatePresence>
                {activeDropdown === 'athletics' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-64 bg-fog-black border border-fog-light-gray py-4 z-50"
                  >
                    <div className="px-4 py-2">
                      <Link to="/shop?category=t-shirts" className="block text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm py-2">
                        Tops
                      </Link>
                      <Link to="/shop?category=pants" className="block text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm py-2">
                        Bottoms
                      </Link>
                      <Link to="/shop?category=jackets" className="block text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm py-2">
                        Outerwear
                      </Link>
                      <Link to="/shop?category=shoes" className="block text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm py-2">
                        Shop Footwear
                      </Link>
                      <Link to="/shop" className="block text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm py-2">
                        Shop All
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Cart and Menu */}
          <div className="flex items-center space-x-4">
            <button className="text-fog-white hover:text-fog-gold transition-colors duration-300">
              <Search className="h-5 w-5" />
            </button>
            <Link to="/cart" className="relative">
              <ShoppingBag className="h-5 w-5 text-fog-white hover:text-fog-gold transition-colors duration-300" />
              {getTotalItems() > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-fog-gold text-fog-black text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold"
                >
                  {getTotalItems()}
                </motion.span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden text-fog-white hover:text-fog-gold transition-colors duration-300"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-fog-light-gray"
            >
              <nav className="py-4 space-y-4">
                <Link 
                  to="/" 
                  className="block text-fog-white hover:text-fog-gold transition-colors duration-300 fog-caption font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  HOME
                </Link>
                <Link 
                  to="/shop" 
                  className="block text-fog-white hover:text-fog-gold transition-colors duration-300 fog-caption font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  SHOP
                </Link>
                <Link 
                  to="/about" 
                  className="block text-fog-white hover:text-fog-gold transition-colors duration-300 fog-caption font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  ABOUT
                </Link>
                <Link 
                  to="/contact" 
                  className="block text-fog-white hover:text-fog-gold transition-colors duration-300 fog-caption font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  CONTACT
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
    </>
  )
}

export default Header 