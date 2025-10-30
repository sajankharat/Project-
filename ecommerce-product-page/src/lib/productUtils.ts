import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(price);
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
}

export function calculateDiscountPercentage(originalPrice: number, currentPrice: number): number {
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

export function getProductAvailabilityText(availability: string): string {
  switch (availability) {
    case 'in-stock':
      return 'In Stock';
    case 'out-of-stock':
      return 'Out of Stock';
    case 'limited':
      return 'Limited Stock';
    default:
      return 'Unavailable';
  }
}

export function getAvailabilityColor(availability: string): string {
  switch (availability) {
    case 'in-stock':
      return 'text-green-600';
    case 'out-of-stock':
      return 'text-red-600';
    case 'limited':
      return 'text-yellow-600';
    default:
      return 'text-gray-600';
  }
}

export function groupVariantsByType(variants: any[]): { [key: string]: any[] } {
  return variants.reduce((groups, variant) => {
    const type = variant.type;
    if (!groups[type]) {
      groups[type] = [];
    }
    groups[type].push(variant);
    return groups;
  }, {});
}