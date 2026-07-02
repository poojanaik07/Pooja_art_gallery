export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Artwork {
  id: string;
  title: string;
  artistId: string;
  artistName: string;
  image: string;
  additionalImages: string[];
  category: string;
  medium: string;
  year: number;
  size: string;
  description: string;
  price: number;
  availability: boolean;
  rating: number;
  reviews: Review[];
}

export interface Artist {
  id: string;
  name: string;
  photo: string;
  bio: string;
  style: string;
  awards: string[];
  featuredWorks: string[];
  social: {
    instagram?: string;
    twitter?: string;
    website?: string;
  };
}

export interface CartItem {
  artwork: Artwork;
  quantity: number;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  date: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'On Hold';
  shippingAddress: ShippingAddress;
}

export interface User {
  fullName: string;
  email: string;
  shippingAddress?: ShippingAddress;
}

export type PageType =
  | 'home'
  | 'gallery'
  | 'artwork-details'
  | 'artists'
  | 'about'
  | 'contact'
  | 'login'
  | 'signup'
  | 'account'
  | 'cart'
  | 'checkout'
  | 'order-success';
