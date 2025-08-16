import React from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, ArrowLeft, CreditCard, Lock } from 'lucide-react'
import { useCart } from '../context/CartContext'

const Cart = () => {
  const { items, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart()

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= 10) {
      updateQuantity(productId, newQuantity)
    }
  }

  const handleCheckout = () => {
    // Handle checkout process
    alert('Checkout functionality would be implemented here')
  }

  if (items.length === 0) {
    return (
      <div className="pt-16 min-h-screen bg-fog-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl font-fog-display font-bold text-fog-white mb-6 tracking-wider">
              YOUR CART
            </h1>
            <p className="text-fog-white/70 text-lg mb-8">
              Your cart is empty. Start shopping to add items.
            </p>
            <Link to="/shop">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="fog-button"
              >
                START SHOPPING
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-16 min-h-screen bg-fog-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-fog-display font-bold text-fog-white mb-2 tracking-wider">
                YOUR CART
              </h1>
              <p className="text-fog-white/70">
                {items.length} {items.length === 1 ? 'item' : 'items'}
              </p>
            </div>
            <Link to="/shop" className="flex items-center gap-2 text-fog-white/70 hover:text-fog-white transition-colors duration-300">
              <ArrowLeft className="h-4 w-4" />
              Continue Shopping
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <AnimatePresence>
                {items.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-center gap-6 p-6 bg-fog-gray border border-fog-light-gray"
                  >
                    {/* Product Image */}
                    <div className="w-24 h-24 flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1">
                      <h3 className="text-fog-white font-medium text-lg mb-2">
                        {item.name}
                      </h3>
                      <p className="text-fog-white/70 text-sm mb-2">
                        {item.selectedColor && `Color: ${item.selectedColor}`}
                        {item.selectedSize && ` • Size: ${item.selectedSize}`}
                      </p>
                                             <p className="text-fog-gold font-semibold">
                         A${item.price}
                       </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          className="w-8 h-8 border border-fog-light-gray text-fog-white hover:border-fog-gold hover:text-fog-gold transition-colors duration-300"
                        >
                          -
                        </button>
                        <span className="text-fog-white font-medium w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          className="w-8 h-8 border border-fog-light-gray text-fog-white hover:border-fog-gold hover:text-fog-gold transition-colors duration-300"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Total Price */}
                    <div className="text-right">
                                           <p className="text-fog-gold font-semibold text-lg">
                       A${(item.price * item.quantity).toFixed(2)}
                     </p>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-fog-white/50 hover:text-fog-white transition-colors duration-300"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Clear Cart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 text-right"
            >
              <button
                onClick={clearCart}
                className="text-fog-white/50 hover:text-fog-white transition-colors duration-300 text-sm"
              >
                Clear Cart
              </button>
            </motion.div>
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="bg-fog-gray border border-fog-light-gray p-6 sticky top-24">
              <h2 className="text-2xl font-fog-display font-bold text-fog-white mb-6 tracking-wider">
                ORDER SUMMARY
              </h2>

              {/* Summary Details */}
              <div className="space-y-4 mb-6">
                                 <div className="flex justify-between text-fog-white/70">
                   <span>Subtotal</span>
                   <span>A${getTotalPrice().toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between text-fog-white/70">
                   <span>Shipping</span>
                   <span>{getTotalPrice() >= 300 ? 'Free' : 'A$25.00'}</span>
                 </div>
                 <div className="flex justify-between text-fog-white/70">
                   <span>Tax</span>
                   <span>A${(getTotalPrice() * 0.10).toFixed(2)}</span>
                 </div>
                <div className="border-t border-fog-light-gray pt-4">
                  <div className="flex justify-between text-fog-white font-semibold text-lg">
                    <span>Total</span>
                                       <span className="text-fog-gold">
                     A${(getTotalPrice() + (getTotalPrice() >= 300 ? 0 : 25) + (getTotalPrice() * 0.10)).toFixed(2)}
                   </span>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCheckout}
                className="w-full bg-fog-white text-fog-black py-4 text-lg font-medium tracking-wide hover:bg-fog-gold transition-colors duration-300 flex items-center justify-center gap-3 mb-4"
              >
                <CreditCard className="h-5 w-5" />
                PROCEED TO CHECKOUT
              </motion.button>

              {/* Security Notice */}
              <div className="flex items-center gap-2 text-fog-white/50 text-sm">
                <Lock className="h-4 w-4" />
                <span>Secure checkout with SSL encryption</span>
              </div>

              {/* Promo Code */}
              <div className="mt-6 pt-6 border-t border-fog-light-gray">
                <h3 className="text-fog-white font-semibold mb-3">Have a promo code?</h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter code"
                    className="flex-1 bg-fog-black border border-fog-light-gray text-fog-white px-3 py-2 text-sm focus:outline-none focus:border-fog-gold"
                  />
                  <button className="bg-fog-white text-fog-black px-4 py-2 text-sm font-medium tracking-wide hover:bg-fog-gold transition-colors duration-300">
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Cart 