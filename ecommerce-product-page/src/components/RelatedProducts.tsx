import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Star, StarHalf, ShoppingCart } from 'lucide-react';
import { Product } from '../types/product';
import { formatPrice } from '../lib/productUtils';
import { cn } from '../lib/productUtils';

interface RelatedProductsProps {
  products: Product[];
  className?: string;
}

const RelatedProducts: React.FC<RelatedProductsProps> = ({ products, className }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -300,
        behavior: 'smooth'
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 300,
        behavior: 'smooth'
      });
    }
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <StarHalf key="half" className="h-3 w-3 fill-yellow-400 text-yellow-400" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="h-3 w-3 text-gray-300" />
      );
    }

    return stars;
  };

  if (products.length === 0) {
    return null;
  }

  return (
    <div className={cn('space-y-6', className)}>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">
          Related Products
        </h2>
        <div className="flex gap-2">
          <button
            onClick={scrollLeft}
            className="rounded-full bg-white p-2 shadow-lg hover:shadow-xl transition-all border border-gray-200"
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-5 w-5 text-gray-600" />
          </button>
          <button
            onClick={scrollRight}
            className="rounded-full bg-white p-2 shadow-lg hover:shadow-xl transition-all border border-gray-200"
            aria-label="Scroll right"
          >
            <ChevronRight className="h-5 w-5 text-gray-600" />
          </button>
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none'
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="flex-shrink-0 w-80 rounded-lg border border-gray-200 bg-white hover:shadow-lg transition-all duration-300 group"
          >
            {/* Product Image */}
            <div className="relative aspect-square overflow-hidden rounded-t-lg bg-gray-100">
              <img
                src={product.images[0].url}
                alt={product.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              
              {/* Availability Badge */}
              {product.availability !== 'in-stock' && (
                <div className="absolute top-3 left-3 rounded-full bg-black/70 px-2 py-1 text-xs text-white">
                  {product.availability === 'limited' ? 'Limited' : 'Out of Stock'}
                </div>
              )}

              {/* Quick Add Button */}
              <button className="absolute bottom-3 right-3 rounded-full bg-white p-2 opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100 hover:bg-blue-50 hover:scale-110">
                <ShoppingCart className="h-4 w-4 text-gray-700" />
              </button>
            </div>

            {/* Product Info */}
            <div className="p-4 space-y-3">
              {/* Brand */}
              <div className="text-xs text-gray-500 uppercase tracking-wide">
                {product.brand}
              </div>

              {/* Title */}
              <h3 className="text-sm font-medium text-gray-900 line-clamp-2 leading-tight">
                {product.title}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5">
                  {renderStars(product.rating)}
                </div>
                <span className="text-xs text-gray-600">
                  {product.rating.toFixed(1)} ({product.reviewCount})
                </span>
              </div>

              {/* Price */}
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-gray-900">
                    {formatPrice(product.price, product.currency)}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <span className="text-sm text-gray-500 line-through">
                      {formatPrice(product.originalPrice, product.currency)}
                    </span>
                  )}
                </div>
                
                {product.originalPrice && product.originalPrice > product.price && (
                  <div className="inline-flex items-center rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800">
                    Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                  </div>
                )}
              </div>

              {/* Quick Add to Cart */}
              <button
                disabled={product.availability === 'out-of-stock'}
                className={cn(
                  'w-full rounded-lg px-4 py-2 text-sm font-medium transition-all',
                  product.availability === 'out-of-stock'
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-md'
                )}
              >
                {product.availability === 'out-of-stock' ? 'Out of Stock' : 'Add to Cart'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="flex justify-center">
        <div className="flex gap-1">
          {products.map((_, index) => (
            <div
              key={index}
              className="h-1 w-8 rounded-full bg-gray-200"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RelatedProducts;