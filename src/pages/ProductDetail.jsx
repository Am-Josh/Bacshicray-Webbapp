import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingBag, Heart, ArrowLeft } from 'lucide-react'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'

const ProductDetail = () => {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)

  useEffect(() => {
    const foundProduct = products.find(p => p.id === parseInt(id))
    setProduct(foundProduct)
    if (foundProduct) {
      setSelectedColor(foundProduct.colors[0])
      setSelectedSize(foundProduct.sizes[0])
    }
  }, [id])

  if (!product) {
    return (
      <div className="pt-16 min-h-screen bg-fog-black flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-fog-display font-bold text-fog-white mb-4">
            Product not found
          </h2>
          <Link to="/shop" className="fog-button-outline">
            Back to Shop
          </Link>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color')
      return
    }
    
    addToCart({
      ...product,
      selectedSize,
      selectedColor,
      quantity
    })
  }

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity)
    }
  }

  return (
    <div className="pt-16 min-h-screen bg-fog-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link to="/shop" className="flex items-center gap-2 text-fog-white/70 hover:text-fog-white transition-colors duration-300">
            <ArrowLeft className="h-4 w-4" />
            Back to Shop
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative aspect-[4/5] lg:aspect-auto">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`absolute top-4 right-4 p-4 rounded-full ${isWishlisted ? 'bg-fog-gold text-fog-black' : 'bg-fog-black/50 text-fog-white'} hover:bg-fog-gold hover:text-fog-black transition-colors duration-300`}
              >
                <Heart className="h-6 w-6" />
              </button>
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 lg:space-y-8"
          >
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-fog-display font-bold text-fog-white mb-4 tracking-wider">
                {product.name}
              </h1>
              <p className="text-2xl sm:text-3xl font-bold text-fog-gold mb-4">
                A${product.price}
              </p>
              <p className="text-fog-white/70 text-lg leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="text-fog-white font-semibold mb-4 text-lg">Color</h3>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-6 py-3 border-2 transition-colors duration-300 min-h-[48px] ${
                      selectedColor === color
                        ? 'border-fog-gold text-fog-gold'
                        : 'border-fog-light-gray text-fog-white/70 hover:border-fog-white hover:text-fog-white'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="text-fog-white font-semibold mb-4 text-lg">Size</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-4 border-2 transition-colors duration-300 min-h-[48px] ${
                      selectedSize === size
                        ? 'border-fog-gold text-fog-gold'
                        : 'border-fog-light-gray text-fog-white/70 hover:border-fog-white hover:text-fog-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="text-fog-white font-semibold mb-4 text-lg">Quantity</h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => handleQuantityChange(quantity - 1)}
                  className="w-12 h-12 border border-fog-light-gray text-fog-white hover:border-fog-gold hover:text-fog-gold transition-colors duration-300 flex items-center justify-center text-lg"
                >
                  -
                </button>
                <span className="text-fog-white text-xl font-medium w-16 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange(quantity + 1)}
                  className="w-12 h-12 border border-fog-light-gray text-fog-white hover:border-fog-gold hover:text-fog-gold transition-colors duration-300 flex items-center justify-center text-lg"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="space-y-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className="w-full bg-fog-white text-fog-black py-5 text-lg font-medium tracking-wide hover:bg-fog-gold transition-colors duration-300 flex items-center justify-center gap-3 min-h-[56px]"
              >
                <ShoppingBag className="h-6 w-6" />
                ADD TO CART
              </motion.button>
              
              <button className="w-full border-2 border-fog-white text-fog-white py-5 text-lg font-medium tracking-wide hover:bg-fog-white hover:text-fog-black transition-colors duration-300 min-h-[56px]">
                BUY NOW
              </button>
            </div>

            {/* Product Details */}
            <div className="border-t border-fog-light-gray pt-8">
              <h3 className="text-fog-white font-semibold mb-4">Product Details</h3>
              <ul className="space-y-2 text-fog-white/70">
                <li>• Premium materials and construction</li>
                <li>• Designed for comfort and style</li>
                <li>• Made with sustainable practices</li>
                <li>• Free shipping on orders over $200</li>
              </ul>
            </div>

            {/* Shipping Info */}
            <div className="border-t border-fog-light-gray pt-8">
              <h3 className="text-fog-white font-semibold mb-4">Shipping & Returns</h3>
              <ul className="space-y-2 text-fog-white/70">
                <li>• Free shipping on orders over $200</li>
                <li>• 30-day return policy</li>
                <li>• Secure checkout</li>
                <li>• Worldwide shipping available</li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20"
        >
          <h2 className="text-3xl font-fog-display font-bold text-fog-white mb-8 tracking-wider">
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {products
              .filter(p => p.id !== product.id)
              .slice(0, 4)
              .map((relatedProduct) => (
                <Link key={relatedProduct.id} to={`/product/${relatedProduct.id}`}>
                  <div className="group">
                    <div className="relative overflow-hidden bg-fog-gray">
                      <img
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        className="w-full h-48 sm:h-56 lg:h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="mt-3 lg:mt-4">
                      <h3 className="text-fog-white font-medium text-sm sm:text-base lg:text-lg mb-1 lg:mb-2 group-hover:text-fog-gold transition-colors duration-300 line-clamp-2">
                        {relatedProduct.name}
                      </h3>
                      <p className="text-fog-gold font-semibold text-sm sm:text-base">A${relatedProduct.price}</p>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </motion.section>
      </div>
    </div>
  )
}

export default ProductDetail 