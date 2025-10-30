import React from 'react';
import { Star, StarHalf } from 'lucide-react';
import { Product } from '../types/product';
import { formatPrice, calculateDiscountPercentage, getAvailabilityColor, getProductAvailabilityText } from '../lib/productUtils';
import { cn } from '../lib/productUtils';

interface ProductDetailsProps {
  product: Product;
  selectedPrice?: number;
  className?: string;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ 
  product, 
  selectedPrice, 
  className 
}) => {
  const displayPrice = selectedPrice || product.price;
  const hasDiscount = product.originalPrice && product.originalPrice > displayPrice;
  const discountPercentage = hasDiscount 
    ? calculateDiscountPercentage(product.originalPrice!, displayPrice)
    : 0;

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    // Full stars
    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
      );
    }

    // Half star
    if (hasHalfStar) {
      stars.push(
        <StarHalf key="half" className="h-4 w-4 fill-yellow-400 text-yellow-400" />
      );
    }

    // Empty stars
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="h-4 w-4 text-gray-300" />
      );
    }

    return stars;
  };

  return (
    <div className={cn('space-y-6', className)}>
      {/* Brand */}
      <div className="text-sm text-gray-600">
        {product.brand}
      </div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-900 leading-tight">
        {product.title}
      </h1>

      {/* Rating */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          {renderStars(product.rating)}
        </div>
        <span className="text-sm font-medium text-gray-900">
          {product.rating.toFixed(1)}
        </span>
        <span className="text-sm text-gray-500">
          ({product.reviewCount} reviews)
        </span>
      </div>

      {/* Price */}
      <div className="space-y-2">
        <div className="flex items-center gap-4">
          <span className="text-3xl font-bold text-gray-900">
            {formatPrice(displayPrice, product.currency)}
          </span>
          {hasDiscount && (
            <span className="text-xl text-gray-500 line-through">
              {formatPrice(product.originalPrice!, product.currency)}
            </span>
          )}
        </div>
        
        {hasDiscount && (
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800">
              -{discountPercentage}% OFF
            </span>
            <span className="text-sm text-gray-500">
              You save {formatPrice(product.originalPrice! - displayPrice, product.currency)}
            </span>
          </div>
        )}
      </div>

      {/* Availability */}
      <div className="flex items-center gap-2">
        <div className={cn(
          'h-2 w-2 rounded-full',
          product.availability === 'in-stock' ? 'bg-green-500' :
          product.availability === 'limited' ? 'bg-yellow-500' :
          'bg-red-500'
        )} />
        <span className={cn('text-sm font-medium', getAvailabilityColor(product.availability))}>
          {getProductAvailabilityText(product.availability)}
        </span>
      </div>

      {/* Description */}
      <div className="prose prose-sm text-gray-600">
        <p>{product.description}</p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {product.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProductDetails;