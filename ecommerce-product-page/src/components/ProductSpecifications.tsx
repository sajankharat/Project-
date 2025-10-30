import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';
import { cn } from '../lib/productUtils';

interface ProductSpecificationsProps {
  specifications: { [key: string]: string };
  description: string;
  brand: string;
  category: string;
  className?: string;
}

const ProductSpecifications: React.FC<ProductSpecificationsProps> = ({
  specifications,
  description,
  brand,
  category,
  className
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className={cn('space-y-6', className)}>
      {/* Overview Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">Product Overview</h2>
        
        <div className="prose prose-sm text-gray-600">
          <p>{description}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
          <div>
            <span className="text-sm font-medium text-gray-900">Brand:</span>
            <span className="ml-2 text-sm text-gray-600">{brand}</span>
          </div>
          <div>
            <span className="text-sm font-medium text-gray-900">Category:</span>
            <span className="ml-2 text-sm text-gray-600">{category}</span>
          </div>
        </div>
      </div>

      {/* Specifications */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Specifications</h2>
          <button
            onClick={toggleExpanded}
            className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 transition-colors"
          >
            {isExpanded ? (
              <>
                <span>Show less</span>
                <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                <span>Show all</span>
                <ChevronDown className="h-4 w-4" />
              </>
            )}
          </button>
        </div>

        <div className="border border-gray-200 rounded-lg overflow-hidden">
          {/* Always show first 4 specifications */}
          {Object.entries(specifications)
            .slice(0, isExpanded ? undefined : 4)
            .map(([key, value], index) => (
              <div
                key={key}
                className={cn(
                  'flex justify-between items-center px-4 py-3',
                  index < Object.keys(specifications).length - 1 && 'border-b border-gray-200',
                  index === 3 && !isExpanded && 'bg-gray-50'
                )}
              >
                <div className="flex items-center gap-2">
                  <Info className="h-4 w-4 text-gray-400" />
                  <span className="text-sm font-medium text-gray-900">{key}</span>
                </div>
                <span className="text-sm text-gray-600 text-right max-w-xs">
                  {value}
                </span>
              </div>
            ))}
          
          {/* Show more indicator */}
          {!isExpanded && Object.keys(specifications).length > 4 && (
            <div className="px-4 py-3 text-center text-sm text-gray-500 bg-gray-50">
              +{Object.keys(specifications).length - 4} more specifications
            </div>
          )}
        </div>
      </div>

      {/* Additional Info */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">Additional Information</h2>
        
        <div className="space-y-3 text-sm text-gray-600">
          <div className="flex items-start gap-3">
            <div className="h-2 w-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
            <div>
              <p className="font-medium text-gray-900">Warranty</p>
              <p>All products come with a comprehensive 2-year manufacturer warranty covering defects in materials and workmanship.</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="h-2 w-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
            <div>
              <p className="font-medium text-gray-900">Support</p>
              <p>24/7 customer support available via phone, email, or live chat. Our expert team is ready to help with any technical questions.</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="h-2 w-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
            <div>
              <p className="font-medium text-gray-900">Returns</p>
              <p>30-day return policy with free return shipping. Items must be in original condition with all accessories included.</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="h-2 w-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
            <div>
              <p className="font-medium text-gray-900">Installation</p>
              <p>Professional installation service available upon request. Contact us for pricing and scheduling information.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductSpecifications;