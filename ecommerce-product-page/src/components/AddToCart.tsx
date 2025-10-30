import React, { useState } from 'react';
import { ShoppingCart, Minus, Plus, Heart, Share2 } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { Product, ProductVariant } from '../types/product';
import { cn } from '../lib/productUtils';

interface AddToCartProps {
  product: Product;
  selectedVariants: { [key: string]: ProductVariant };
  className?: string;
}

const AddToCart: React.FC<AddToCartProps> = ({ 
  product, 
  selectedVariants, 
  className 
}) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = async () => {
    setIsAdding(true);
    
    // Get selected variants
    const selectedVariantArray = Object.values(selectedVariants);
    
    // Simulate API call delay for better UX
    await new Promise(resolve => setTimeout(resolve, 500));
    
    addToCart(
      product,
      selectedVariantArray.length > 0 ? selectedVariantArray[0] : undefined,
      quantity
    );
    
    setIsAdding(false);
  };

  const canAddToCart = product.availability !== 'out-of-stock';

  return (
    <div className={cn('space-y-6', className)}>
      {/* Quantity Selector */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-gray-900">
          Quantity
        </label>
        <div className="flex items-center gap-3">
          <div className="flex items-center border border-gray-300 rounded-lg">
            <button
              onClick={() => handleQuantityChange(quantity - 1)}
              disabled={quantity <= 1}
              className="p-2 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="px-4 py-2 font-medium">
              {quantity}
            </span>
            <button
              onClick={() => handleQuantityChange(quantity + 1)}
              disabled={quantity >= 10}
              className="p-2 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <span className="text-sm text-gray-500">
            {canAddToCart ? 'In stock' : 'Out of stock'}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <button
          onClick={handleAddToCart}
          disabled={!canAddToCart || isAdding}
          className={cn(
            'w-full flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-all',
            'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
            canAddToCart && !isAdding
              ? 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          )}
        >
          {isAdding ? (
            <>
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Adding to cart...
            </>
          ) : (
            <>
              <ShoppingCart className="h-5 w-5" />
              Add to Cart
            </>
          )}
        </button>

        <div className="flex gap-3">
          <button className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all">
            <Heart className="h-5 w-5" />
            Wishlist
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all">
            <Share2 className="h-5 w-5" />
            Share
          </button>
        </div>
      </div>

      {/* Additional Info */}
      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <span className="font-medium">Free shipping</span> on orders over $99
        </div>
        <div className="flex items-center gap-2">
          <span className="font-medium">30-day returns</span> policy
        </div>
        <div className="flex items-center gap-2">
          <span className="font-medium">2-year warranty</span> included
        </div>
      </div>
    </div>
  );
};

export default AddToCart;