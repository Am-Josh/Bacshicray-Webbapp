import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-8">
        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-500 text-xs">
            © 2024 BACSHICRAY. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-2 sm:mt-0">
            <a href="#" className="text-gray-500 hover:text-gray-800 text-xs transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 hover:text-gray-800 text-xs transition-colors duration-300">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer 