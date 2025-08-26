import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingBag, Heart } from 'lucide-react'
import { useCart } from '../context/CartContext'

const ProductCard = ({ product, viewMode = 'grid' }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const { addToCart } = useCart()

  const handleAddToCart = (e) => {
    e.preventDefault()
    addToCart(product)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    setIsWishlisted(!isWishlisted)
  }

  if (viewMode === 'list') {
    return (
      <Link to={`/product/${product.id}`}>
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="flex items-center gap-6 p-6 bg-fog-gray border border-fog-light-gray hover:border-fog-gold transition-colors duration-300"
        >
          <div className="relative w-32 h-32 flex-shrink-0">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-2 right-2 flex gap-2">
              <button
                onClick={handleWishlist}
                className={`p-2 rounded-full ${isWishlisted ? 'bg-fog-gold text-fog-black' : 'bg-fog-black/50 text-fog-white'} hover:bg-fog-gold hover:text-fog-black transition-colors duration-300`}
              >
                <Heart className="h-4 w-4" />
              </button>
            </div>
          </div>
          
          <div className="flex-1">
            <h3 className="text-fog-white font-medium text-xl mb-2">{product.name}</h3>
            <p className="text-fog-white/70 text-sm mb-3 line-clamp-2">{product.description}</p>
            <div className="flex items-center justify-between">
              <p className="text-fog-gold font-semibold text-lg">A${product.price}</p>
              <button
                onClick={handleAddToCart}
                className="bg-fog-white text-fog-black px-4 py-2 text-sm font-medium tracking-wide hover:bg-fog-gold transition-colors duration-300"
              >
                ADD TO CART
              </button>
            </div>
          </div>
        </motion.div>
      </Link>
    )
  }

  return (
    <Link to={`/product/${product.id}`}>
      <motion.div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group"
      >
        <div className="relative overflow-hidden bg-fog-gray aspect-[3/4]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-fog-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          {/* Action Buttons */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ 
                opacity: isHovered ? 1 : 0, 
                x: isHovered ? 0 : 20 
              }}
              transition={{ duration: 0.3 }}
              onClick={handleWishlist}
              className={`p-3 rounded-full ${isWishlisted ? 'bg-fog-gold text-fog-black' : 'bg-fog-black/50 text-fog-white'} hover:bg-fog-gold hover:text-fog-black transition-colors duration-300`}
            >
              <Heart className="h-5 w-5" />
            </motion.button>
          </div>
          
          {/* Add to Cart Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ 
              opacity: isHovered ? 1 : 0, 
              y: isHovered ? 0 : 20 
            }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-4 left-4 right-4"
          >
            <button
              onClick={handleAddToCart}
              className="w-full bg-fog-white text-fog-black py-4 text-sm font-medium tracking-wide hover:bg-fog-gold transition-colors duration-300 flex items-center justify-center gap-2 min-h-[52px]"
            >
              <ShoppingBag className="h-5 w-5" />
              ADD TO CART
            </button>
          </motion.div>
        </div>
        
        <div className="mt-4">
          <h3 className="text-fog-white font-medium text-sm sm:text-base lg:text-lg mb-2 group-hover:text-fog-gold transition-colors duration-300 line-clamp-2">
            {product.name}
          </h3>
          <p className="text-fog-gold font-semibold text-sm sm:text-base">A${product.price}</p>
        </div>
      </motion.div>
    </Link>
  )
}

export default ProductCard 