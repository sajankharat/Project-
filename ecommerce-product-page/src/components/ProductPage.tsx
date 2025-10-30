import React, { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext';
import { Product, Review } from '../types/product';
import { mockProduct, mockReviews } from '../data/mockData';
import { productAPI, useMockData } from '../services/api';

import Header from './Header';
import ProductGallery from './ProductGallery';
import ProductDetails from './ProductDetails';
import ProductVariants from './ProductVariants';
import AddToCart from './AddToCart';
import ProductSpecifications from './ProductSpecifications';
import ProductReviews from './ProductReviews';
import RelatedProducts from './RelatedProducts';
import ShoppingCart from './ShoppingCart';

interface ProductPageProps {
  productId?: string;
}

const ProductPage: React.FC<ProductPageProps> = ({ productId = 'premium-laptop-001' }) => {
  const { addToCart } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedVariants, setSelectedVariants] = useState<{ [key: string]: any }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [product, setProduct] = useState<Product>(mockProduct);
  const [reviews, setReviews] = useState<Review[]>(mockReviews);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

  useEffect(() => {
    const loadProductData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        if (!useMockData) {
          const productData = await productAPI.getProduct(productId);
          setProduct(productData.product);
          setReviews(productData.reviews || []);
          
          const relatedProductsData = await productAPI.getProducts();
          setRelatedProducts(relatedProductsData.filter((p: Product) => p.id !== productId).slice(0, 3));
        } else {
          setProduct(mockProduct);
          setReviews(mockReviews);
          setRelatedProducts([
            {
              ...mockProduct,
              id: 'gaming-variant',
              title: 'Gaming Laptop Pro 17"',
              description: 'High-performance gaming laptop with dedicated graphics and RGB lighting.',
              price: 1899.99,
              images: [{ id: 'gaming-1', url: '/images/related/gaming-laptop.jpg', alt: 'Gaming Laptop' }],
              rating: 4.5,
              reviewCount: 89,
              brand: 'TechPro',
              category: 'Gaming'
            },
            {
              ...mockProduct,
              id: 'business-variant', 
              title: 'Business Ultrabook 14"',
              description: 'Lightweight business laptop perfect for professionals on the go.',
              price: 999.99,
              images: [{ id: 'business-1', url: '/images/related/business-laptop.jpg', alt: 'Business Laptop' }],
              rating: 4.3,
              reviewCount: 156,
              brand: 'TechPro',
              category: 'Business'
            },
            {
              ...mockProduct,
              id: 'creator-variant',
              title: 'Creator Edition 16"',
              description: 'Specially designed for content creators and video editors.',
              price: 2199.99,
              images: [{ id: 'creator-1', url: '/images/related/creator-laptop.jpg', alt: 'Creator Laptop' }],
              rating: 4.8,
              reviewCount: 67,
              brand: 'TechPro',
              category: 'Creator'
            }
          ]);
        }
      } catch (err) {
        console.error('Error loading product data:', err);
        setError('Failed to load product data. Using fallback data.');
        setProduct(mockProduct);
        setReviews(mockReviews);
        setRelatedProducts([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadProductData();
  }, [productId]);

  const selectedPrice = Object.values(selectedVariants).reduce((total: number, variant: any) => {
    return total + (variant.priceModifier || 0);
  }, product.price);

  const handleVariantSelect = (type: string, variant: any) => {
    setSelectedVariants(prev => ({
      ...prev,
      [type]: variant
    }));
  };

  const handleCartOpen = () => {
    setIsCartOpen(true);
  };

  const handleCartClose = () => {
    setIsCartOpen(false);
  };

  const handleAddReview = async (reviewData: any) => {
    try {
      if (!useMockData) {
        const newReview = await productAPI.addReview({
          product_id: product.id,
          ...reviewData
        });
        setReviews(prev => [newReview, ...prev]);
      } else {
        const newReview = {
          id: `review-${Date.now()}`,
          product_id: product.id,
          ...reviewData,
          date: new Date().toISOString().split('T')[0],
          verified: false,
          helpful: 0
        };
        setReviews(prev => [newReview, ...prev]);
      }
    } catch (error) {
      console.error('Error adding review:', error);
      throw error;
    }
  };

  const handleMarkHelpful = async (reviewId: string) => {
    try {
      if (!useMockData) {
        await productAPI.markReviewHelpful(reviewId);
      }
      
      setReviews(prev => prev.map(review => 
        review.id === reviewId 
          ? { ...review, helpful: review.helpful + 1 }
          : review
      ));
    } catch (error) {
      console.error('Error marking review as helpful:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product...</p>
        </div>
      </div>
    );
  }

  if (error && !product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error Loading Product</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header onCartOpen={handleCartOpen} />
      
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <nav className="mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2 text-sm text-gray-500">
            <li>
              <a href="/" className="hover:text-gray-700">Home</a>
            </li>
            <li className="flex items-center">
              <span className="mx-2">/</span>
              <a href="/laptops" className="hover:text-gray-700">Laptops</a>
            </li>
            <li className="flex items-center">
              <span className="mx-2">/</span>
              <span className="text-gray-900">{product.title}</span>
            </li>
          </ol>
        </nav>

        {useMockData && (
          <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>Development Mode:</strong> Using mock data. Backend API integration ready for production.
            </p>
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-800">
              <strong>Warning:</strong> {error}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="lg:sticky lg:top-24 lg:h-fit">
            <ProductGallery 
              images={product.images}
              className="w-full"
            />
          </div>

          <div className="space-y-8">
            <ProductDetails 
              product={product}
              selectedPrice={selectedPrice}
            />
            
            <ProductVariants
              variants={product.variants}
              selectedVariants={selectedVariants}
              onVariantSelect={handleVariantSelect}
            />
            
            <AddToCart
              product={product}
              selectedVariants={selectedVariants}
            />
          </div>
        </div>

        <section className="mb-16">
          <ProductSpecifications
            specifications={product.specifications}
            description={product.description}
            brand={product.brand}
            category={product.category}
          />
        </section>

        <section className="mb-16">
          <ProductReviews
            reviews={reviews}
            productRating={product.rating}
            reviewCount={product.reviewCount}
            onAddReview={handleAddReview}
            onMarkHelpful={handleMarkHelpful}
          />
        </section>

        {relatedProducts.length > 0 && (
          <section className="mb-16">
            <RelatedProducts
              products={relatedProducts}
            />
          </section>
        )}
      </main>

      <footer className="bg-gray-900 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">TechPro</h3>
              <p className="text-gray-400 text-sm">
                Premium laptops and accessories for professionals and creators.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">Laptops</a></li>
                <li><a href="#" className="hover:text-white">Accessories</a></li>
                <li><a href="#" className="hover:text-white">Software</a></li>
                <li><a href="#" className="hover:text-white">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
                <li><a href="#" className="hover:text-white">Returns</a></li>
                <li><a href="#" className="hover:text-white">Warranty</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Press</a></li>
                <li><a href="#" className="hover:text-white">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 TechPro. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <ShoppingCart 
        isOpen={isCartOpen}
        onClose={handleCartClose}
      />
    </div>
  );
};

export default ProductPage;