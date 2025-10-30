import React, { useState } from 'react';
import { X, Plus, Minus, ShoppingBag, Trash2, CreditCard } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { formatPrice } from '../lib/productUtils';
import { cn } from '../lib/productUtils';
import Checkout from './Checkout';

interface ShoppingCartProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

const ShoppingCart: React.FC<ShoppingCartProps> = ({ 
  isOpen, 
  onClose, 
  className 
}) => {
  const { 
    items, 
    removeFromCart, 
    updateQuantity, 
    getTotalItems, 
    getTotalPrice 
  } = useCart();

  const [showCheckout, setShowCheckout] = useState(false);

  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    if (newQuantity >= 1) {
      updateQuantity(itemId, newQuantity);
    }
  };

  const handleProceedToCheckout = () => {
    setShowCheckout(true);
  };

  const handleCheckoutSuccess = (orderId: string) => {
    console.log('Order successful:', orderId);
    // Optionally close cart or show success state
  };

  const handleCheckoutClose = () => {
    setShowCheckout(false);
  };

  if (!isOpen) return null;

  if (showCheckout) {
    return (
      <Checkout
        isOpen={showCheckout}
        onClose={handleCheckoutClose}
        onSuccess={handleCheckoutSuccess}
      />
    );
  }

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Cart Panel */}
      <div className={cn(
        'fixed right-0 top-0 h-full w-96 bg-white shadow-xl z-50 transform transition-transform',
        isOpen ? 'translate-x-0' : 'translate-x-full',
        className
      )}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-6 w-6 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">
              Shopping Cart ({getTotalItems()})
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Close cart"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Cart Content */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            /* Empty State */
            <div className="flex flex-col items-center justify-center h-full p-6 text-center">
              <ShoppingBag className="h-16 w-16 text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Your cart is empty
              </h3>
              <p className="text-gray-600 mb-4">
                Add some products to get started
              </p>
              <button
                onClick={onClose}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            /* Cart Items */
            <div className="p-6 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                >
                  {/* Product Image */}
                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={item.product.images[0].url}
                      alt={item.product.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 space-y-2">
                    <h3 className="text-sm font-medium text-gray-900 line-clamp-2">
                      {item.product.title}
                    </h3>
                    
                    {/* Variant Info */}
                    {item.variant && (
                      <p className="text-xs text-gray-600">
                        {item.variant.type}: {item.variant.value}
                      </p>
                    )}

                    {/* Price */}
                    <p className="text-sm font-semibold text-gray-900">
                      {formatPrice(item.price)}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-gray-300 rounded">
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-gray-50"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2 py-1 text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-gray-50"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-1 text-red-500 hover:bg-red-50 rounded"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-200 p-6 space-y-4">
            {/* Subtotal */}
            <div className="flex items-center justify-between text-lg font-semibold">
              <span>Total:</span>
              <span>{formatPrice(getTotalPrice())}</span>
            </div>

            {/* Checkout Button */}
            <button 
              onClick={handleProceedToCheckout}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <CreditCard className="h-5 w-5" />
              Proceed to Checkout
            </button>

            {/* Free Shipping Notice */}
            {getTotalPrice() < 99 && (
              <p className="text-sm text-center text-gray-600">
                Add {formatPrice(99 - getTotalPrice())} more for free shipping
              </p>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default ShoppingCart;