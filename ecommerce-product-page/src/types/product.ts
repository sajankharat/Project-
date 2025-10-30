export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  currency: string;
  availability: 'in-stock' | 'out-of-stock' | 'limited';
  images: ProductImage[];
  variants: ProductVariant[];
  rating: number;
  reviewCount: number;
  brand: string;
  category: string;
  tags: string[];
  specifications: { [key: string]: string };
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  thumbnailUrl?: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  type: 'size' | 'color' | 'style' | 'material';
  value: string;
  priceModifier?: number;
  available: boolean;
  sku?: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  verified: boolean;
  helpful: number;
  images?: string[];
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  variant: ProductVariant | null;
  quantity: number;
  price: number;
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, variant?: ProductVariant, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}