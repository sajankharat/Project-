import React from 'react';
import { ProductVariant } from '../types/product';
import { cn } from '../lib/productUtils';
import { Check } from 'lucide-react';

interface ProductVariantsProps {
  variants: ProductVariant[];
  selectedVariants: { [key: string]: ProductVariant };
  onVariantSelect: (type: string, variant: ProductVariant) => void;
  className?: string;
}

const ProductVariants: React.FC<ProductVariantsProps> = ({
  variants,
  selectedVariants,
  onVariantSelect,
  className
}) => {
  // Group variants by type
  const variantsByType = variants.reduce((acc, variant) => {
    if (!acc[variant.type]) {
      acc[variant.type] = [];
    }
    acc[variant.type].push(variant);
    return acc;
  }, {} as { [key: string]: ProductVariant[] });

  const handleVariantClick = (type: string, variant: ProductVariant) => {
    if (!variant.available) return;
    onVariantSelect(type, variant);
  };

  const renderVariantOptions = (type: string, options: ProductVariant[]) => {
    const selectedVariant = selectedVariants[type];

    return (
      <div key={type} className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-gray-900 capitalize">
            {type}
          </h3>
          {selectedVariant && (
            <span className="text-sm text-gray-600">
              {selectedVariant.value}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {options.map((option) => {
            const isSelected = selectedVariant?.id === option.id;
            const isAvailable = option.available;

            return (
              <button
                key={option.id}
                onClick={() => handleVariantClick(type, option)}
                disabled={!isAvailable}
                className={cn(
                  'relative min-w-16 rounded-lg border px-4 py-2 text-sm font-medium transition-all',
                  'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
                  isSelected
                    ? 'border-blue-600 bg-blue-50 text-blue-600'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400',
                  !isAvailable && 'cursor-not-allowed opacity-50'
                )}
              >
                {option.value}
                {option.priceModifier && option.priceModifier !== 0 && (
                  <span className="ml-1 text-xs">
                    {option.priceModifier > 0 ? '+' : ''}${Math.abs(option.priceModifier)}
                  </span>
                )}
                
                {isSelected && (
                  <div className="absolute -top-1 -right-1 rounded-full bg-blue-600 p-0.5">
                    <Check className="h-3 w-3 text-white" />
                  </div>
                )}
                
                {!isAvailable && (
                  <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-gray-100/80">
                    <span className="text-xs text-gray-500">Out</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className={cn('space-y-6', className)}>
      {Object.entries(variantsByType).map(([type, options]) =>
        renderVariantOptions(type, options)
      )}
    </div>
  );
};

export default ProductVariants;