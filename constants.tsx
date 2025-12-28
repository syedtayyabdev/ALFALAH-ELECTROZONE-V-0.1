
import React from 'react';
import { Smartphone, Tablet, Watch, Headphones, Laptop, Speaker, Zap, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'mobiles', name: 'Mobiles', icon: 'smartphone' },
  { id: 'tablets', name: 'Tablets', icon: 'tablet' },
  { id: 'watches', name: 'Smart Watches', icon: 'watch' },
  { id: 'audio', name: 'Wireless Earbuds', icon: 'headphones' },
  { id: 'laptops', name: 'Laptops', icon: 'laptop' },
  { id: 'speakers', name: 'Bluetooth Speakers', icon: 'speaker' },
];

export const BRANDS = [
  { name: 'Apple', logo: 'https://www.vectorlogo.zone/logos/apple/apple-ar21.svg' },
  { name: 'Samsung', logo: 'https://www.vectorlogo.zone/logos/samsung/samsung-ar21.svg' },
  { name: 'Xiaomi', logo: 'https://www.vectorlogo.zone/logos/xiaomi/xiaomi-ar21.svg' },
  { name: 'Vivo', logo: 'https://www.vectorlogo.zone/logos/vivo/vivo-ar21.svg' },
  { name: 'Oppo', logo: 'https://www.vectorlogo.zone/logos/oppo/oppo-ar21.svg' },
  { name: 'Infinix', logo: 'https://www.vectorlogo.zone/logos/infinix/infinix-ar21.svg' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Samsung Galaxy S24 Ultra (12GB, 512GB)',
    price: 399999,
    originalPrice: 425000,
    image: 'https://picsum.photos/seed/s24u/400/400',
    category: 'mobiles',
    brand: 'Samsung',
    rating: 4.8,
    reviews: 125,
    discount: '6%'
  },
  {
    id: '2',
    name: 'Apple iPhone 15 Pro Max (256GB) - Natural Titanium',
    price: 485000,
    originalPrice: 510000,
    image: 'https://picsum.photos/seed/ip15pm/400/400',
    category: 'mobiles',
    brand: 'Apple',
    rating: 4.9,
    reviews: 89,
    discount: '5%'
  },
  {
    id: '3',
    name: 'Sony WH-1000XM5 Noise Canceling Headphones',
    price: 85000,
    originalPrice: 95000,
    image: 'https://picsum.photos/seed/sonyh/400/400',
    category: 'audio',
    brand: 'Sony',
    rating: 4.7,
    reviews: 210,
    discount: '10%'
  },
  {
    id: '4',
    name: 'MacBook Air M3 13-inch (8GB, 256GB)',
    price: 315000,
    originalPrice: 340000,
    image: 'https://picsum.photos/seed/mbam3/400/400',
    category: 'laptops',
    brand: 'Apple',
    rating: 4.9,
    reviews: 56,
    discount: '7%'
  },
  {
    id: '5',
    name: 'Samsung Galaxy Watch 6 Classic (47mm)',
    price: 45000,
    originalPrice: 52000,
    image: 'https://picsum.photos/seed/sw6c/400/400',
    category: 'watches',
    brand: 'Samsung',
    rating: 4.5,
    reviews: 142,
    discount: '13%'
  },
  {
    id: '6',
    name: 'JBL Flip 6 Waterproof Portable Speaker',
    price: 28000,
    originalPrice: 35000,
    image: 'https://picsum.photos/seed/jblf6/400/400',
    category: 'speakers',
    brand: 'JBL',
    rating: 4.6,
    reviews: 320,
    discount: '20%'
  },
  {
    id: '7',
    name: 'Xiaomi Redmi Note 13 Pro (8GB, 256GB)',
    price: 74999,
    originalPrice: 85000,
    image: 'https://picsum.photos/seed/rn13/400/400',
    category: 'mobiles',
    brand: 'Xiaomi',
    rating: 4.4,
    reviews: 450,
    discount: '12%'
  },
  {
    id: '8',
    name: 'AirPods Pro (2nd Gen) with MagSafe Case (USB-C)',
    price: 58000,
    originalPrice: 65000,
    image: 'https://picsum.photos/seed/app2/400/400',
    category: 'audio',
    brand: 'Apple',
    rating: 4.9,
    reviews: 1100,
    discount: '11%'
  }
];

export const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'smartphone': return <Smartphone size={20} />;
    case 'tablet': return <Tablet size={20} />;
    case 'watch': return <Watch size={20} />;
    case 'headphones': return <Headphones size={20} />;
    case 'laptop': return <Laptop size={20} />;
    case 'speaker': return <Speaker size={20} />;
    default: return <Smartphone size={20} />;
  }
};

export const FEATURES = [
  { icon: <ShieldCheck className="text-green-500" />, title: 'Genuine Product', desc: '100% Original' },
  { icon: <Truck className="text-blue-500" />, title: 'Fast Delivery', desc: 'Secure Shipping' },
  { icon: <RefreshCcw className="text-orange-500" />, title: 'Easy Returns', desc: '7 Days Policy' },
  { icon: <Zap className="text-yellow-500" />, title: 'Best Prices', desc: 'Price Match' },
];
