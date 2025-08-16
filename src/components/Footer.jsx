import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Instagram, Twitter, Facebook, Mail } from 'lucide-react'
import { motion } from 'framer-motion'

const Footer = () => {
  const [email, setEmail] = useState('')

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    // Handle newsletter signup
    console.log('Newsletter signup:', email)
    setEmail('')
  }

  return (
    <footer className="bg-fog-gray border-t border-fog-light-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl fog-heading font-bold text-fog-white mb-4">
              BACSHICRAY
            </h3>
            <p className="text-fog-white/70 text-sm leading-relaxed mb-6 max-w-md">
              Bacshicray is a luxury streetwear brand that redefines contemporary fashion through 
              minimalist design, premium materials, and timeless aesthetics.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-fog-white/70 hover:text-fog-gold transition-colors duration-300">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-fog-white/70 hover:text-fog-gold transition-colors duration-300">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-fog-white/70 hover:text-fog-gold transition-colors duration-300">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-fog-white fog-caption font-semibold mb-4">SHOP</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/shop" className="text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/shop?category=hoodies" className="text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm">
                  Hoodies
                </Link>
              </li>
              <li>
                <Link to="/shop?category=t-shirts" className="text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm">
                  T-Shirts
                </Link>
              </li>
              <li>
                <Link to="/shop?category=pants" className="text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm">
                  Pants
                </Link>
              </li>
              <li>
                <Link to="/shop?category=jackets" className="text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm">
                  Jackets
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-fog-white fog-caption font-semibold mb-4">SUPPORT</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/contact" className="text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href="#" className="text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm">
                  Returns
                </a>
              </li>
              <li>
                <a href="#" className="text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm">
                  Size Guide
                </a>
              </li>
              <li>
                <a href="#" className="text-fog-white/70 hover:text-fog-white transition-colors duration-300 text-sm">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-fog-light-gray">
          <div className="max-w-md">
            <h4 className="text-fog-white fog-caption font-semibold mb-4">NEWSLETTER</h4>
            <p className="text-fog-white/70 text-sm mb-4">
              Subscribe to receive updates on new collections and exclusive offers.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 bg-fog-black border border-fog-light-gray text-fog-white px-4 py-3 text-sm focus:outline-none focus:border-fog-gold"
                required
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="bg-fog-white text-fog-black px-6 py-3 text-sm font-medium tracking-wide hover:bg-fog-gold transition-colors duration-300"
              >
                SUBSCRIBE
              </motion.button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-8 border-t border-fog-light-gray">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-fog-white/50 text-sm">
              © 2024 Bacshicray. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-fog-white/50 hover:text-fog-white text-sm transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-fog-white/50 hover:text-fog-white text-sm transition-colors duration-300">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer 