import { Product, Review } from '../types/product';

export const mockProduct: Product = {
  id: 'premium-laptop-001',
  title: 'Premium Ultrabook 15" Pro Series',
  description: 'Experience the ultimate in laptop performance with our Premium Ultrabook Pro Series. Featuring the latest Intel i7 processor, 16GB RAM, and a stunning 15.6" 4K display, this laptop is perfect for professionals, content creators, and anyone who demands excellence. With its sleek aluminum design, backlit keyboard, and all-day battery life, productivity has never looked this good.',
  price: 1299.99,
  originalPrice: 1599.99,
  currency: 'USD',
  availability: 'in-stock',
  images: [
    {
      id: '1',
      url: '/images/products/hero-main.jpg',
      alt: 'Premium Ultrabook - Front View',
      thumbnailUrl: '/images/products/hero-main.jpg'
    },
    {
      id: '2',
      url: '/images/products/gallery-open.jpg',
      alt: 'Premium Ultrabook - Open View',
      thumbnailUrl: '/images/products/gallery-open.jpg'
    },
    {
      id: '3',
      url: '/images/products/gallery-side.jpg',
      alt: 'Premium Ultrabook - Side View',
      thumbnailUrl: '/images/products/gallery-side.jpg'
    },
    {
      id: '4',
      url: '/images/products/gallery-back.jpg',
      alt: 'Premium Ultrabook - Back View',
      thumbnailUrl: '/images/products/gallery-back.jpg'
    },
    {
      id: '5',
      url: '/images/products/gallery-keyboard.jpg',
      alt: 'Premium Ultrabook - Keyboard View',
      thumbnailUrl: '/images/products/gallery-keyboard.jpg'
    }
  ],
  variants: [
    // Size variants
    {
      id: 'size-13',
      name: 'Size',
      type: 'size',
      value: '13"',
      priceModifier: -200,
      available: true,
      sku: 'PUL-13-BSE'
    },
    {
      id: 'size-15',
      name: 'Size',
      type: 'size',
      value: '15"',
      priceModifier: 0,
      available: true,
      sku: 'PUL-15-STD'
    },
    {
      id: 'size-17',
      name: 'Size',
      type: 'size',
      value: '17"',
      priceModifier: 300,
      available: true,
      sku: 'PUL-17-PLX'
    },
    // Color variants
    {
      id: 'color-space-gray',
      name: 'Color',
      type: 'color',
      value: 'Space Gray',
      available: true,
      sku: 'PUL-SG'
    },
    {
      id: 'color-silver',
      name: 'Color',
      type: 'color',
      value: 'Silver',
      available: true,
      sku: 'PUL-SL'
    },
    {
      id: 'color-gold',
      name: 'Color',
      type: 'color',
      value: 'Gold',
      priceModifier: 50,
      available: true,
      sku: 'PUL-GD'
    },
    // Storage variants
    {
      id: 'storage-256',
      name: 'Storage',
      type: 'style',
      value: '256GB SSD',
      priceModifier: -150,
      available: true,
      sku: 'PUL-256'
    },
    {
      id: 'storage-512',
      name: 'Storage',
      type: 'style',
      value: '512GB SSD',
      available: true,
      sku: 'PUL-512'
    },
    {
      id: 'storage-1tb',
      name: 'Storage',
      type: 'style',
      value: '1TB SSD',
      priceModifier: 200,
      available: true,
      sku: 'PUL-1TB'
    }
  ],
  rating: 4.7,
  reviewCount: 234,
  brand: 'TechPro',
  category: 'Laptops',
  tags: ['ultrabook', 'laptop', 'professional', 'high-performance', 'portable'],
  specifications: {
    'Processor': 'Intel Core i7-12700H',
    'RAM': '16GB DDR4',
    'Storage': '512GB SSD',
    'Display': '15.6" 4K (3840x2160)',
    'Graphics': 'Intel Iris Xe Graphics',
    'Weight': '1.5 kg',
    'Battery': '67Wh, up to 15 hours',
    'Connectivity': 'Wi-Fi 6, Bluetooth 5.2',
    'Ports': '2x USB-C, 1x USB-A, 1x HDMI, 1x Audio Jack',
    'Operating System': 'Windows 11 Pro'
  }
};

export const mockReviews: Review[] = [
  {
    id: 'review-1',
    userId: 'user-1',
    userName: 'Sarah Chen',
    userAvatar: '/images/avatars/avatar-1.jpg',
    rating: 5,
    title: 'Absolutely amazing laptop!',
    content: 'This laptop has completely exceeded my expectations. The performance is outstanding, the screen is gorgeous, and the build quality is premium. I use it daily for video editing and it handles everything seamlessly. The battery life is also impressive - I can work all day without needing to charge.',
    date: '2024-10-15',
    verified: true,
    helpful: 24
  },
  {
    id: 'review-2',
    userId: 'user-2',
    userName: 'Michael Rodriguez',
    userAvatar: '/images/avatars/avatar-2.jpg',
    rating: 4,
    title: 'Great performance, minor issues',
    content: 'Really solid laptop for professional work. The screen quality is fantastic and the processor handles heavy multitasking well. Only minor complaint is that it can get a bit warm during intensive tasks, but the cooling system does its job. Overall very satisfied with the purchase.',
    date: '2024-10-08',
    verified: true,
    helpful: 18
  },
  {
    id: 'review-3',
    userId: 'user-3',
    userName: 'Emily Johnson',
    userAvatar: '/images/avatars/avatar-3.jpg',
    rating: 5,
    title: 'Perfect for content creators',
    content: 'As a graphic designer, I needed a laptop that could handle Adobe Creative Suite effortlessly. This machine delivers exactly that. The 4K display shows colors beautifully, and the performance is incredibly smooth. The aluminum build feels premium and durable.',
    date: '2024-09-28',
    verified: true,
    helpful: 31
  },
  {
    id: 'review-4',
    userId: 'user-4',
    userName: 'David Kim',
    userAvatar: '/images/avatars/avatar-4.jpg',
    rating: 4,
    title: 'Excellent value for money',
    content: 'After doing extensive research, I chose this laptop and I am not disappointed. It offers great performance at a competitive price point. The 15" screen size is perfect for my needs, and the battery life easily lasts through a full workday.',
    date: '2024-09-20',
    verified: true,
    helpful: 15
  },
  {
    id: 'review-5',
    userId: 'user-5',
    userName: 'Jessica Martinez',
    userAvatar: '/images/avatars/avatar-5.jpg',
    rating: 5,
    title: 'Exceeded all expectations',
    content: 'This laptop has been a game-changer for my remote work setup. The webcam quality is excellent for video calls, the keyboard is comfortable for long typing sessions, and the overall user experience is superb. Highly recommended!',
    date: '2024-09-10',
    verified: true,
    helpful: 22
  }
];

export const relatedProducts: Product[] = [
  {
    id: 'laptop-002',
    title: 'Gaming Laptop Pro 17"',
    description: 'High-performance gaming laptop with dedicated graphics and RGB lighting.',
    price: 1899.99,
    currency: 'USD',
    availability: 'in-stock',
    images: [
      {
        id: 'gaming-1',
        url: '/images/related/gaming-laptop.jpg',
        alt: 'Gaming Laptop'
      }
    ],
    variants: [
      {
        id: 'gaming-color-1',
        name: 'Color',
        type: 'color',
        value: 'Black',
        available: true
      }
    ],
    rating: 4.5,
    reviewCount: 89,
    brand: 'TechPro',
    category: 'Gaming',
    tags: ['gaming', 'high-performance'],
    specifications: {}
  },
  {
    id: 'laptop-003',
    title: 'Business Ultrabook 14"',
    description: 'Lightweight business laptop perfect for professionals on the go.',
    price: 999.99,
    currency: 'USD',
    availability: 'in-stock',
    images: [
      {
        id: 'business-1',
        url: '/images/related/business-laptop.jpg',
        alt: 'Business Laptop'
      }
    ],
    variants: [
      {
        id: 'business-color-1',
        name: 'Color',
        type: 'color',
        value: 'Silver',
        available: true
      }
    ],
    rating: 4.3,
    reviewCount: 156,
    brand: 'TechPro',
    category: 'Business',
    tags: ['business', 'portable'],
    specifications: {}
  },
  {
    id: 'laptop-004',
    title: 'Creator Edition 16"',
    description: 'Specially designed for content creators and video editors.',
    price: 2199.99,
    currency: 'USD',
    availability: 'limited',
    images: [
      {
        id: 'creator-1',
        url: '/images/related/creator-laptop.jpg',
        alt: 'Creator Laptop'
      }
    ],
    variants: [
      {
        id: 'creator-color-1',
        name: 'Color',
        type: 'color',
        value: 'Space Gray',
        available: true
      }
    ],
    rating: 4.8,
    reviewCount: 67,
    brand: 'TechPro',
    category: 'Creator',
    tags: ['creator', 'professional'],
    specifications: {}
  }
];