/**
 * Represents a product available in the webshop.
 */
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  stock: number; // Number of items in stock
  type: 'physical';
}

/**
 * Represents an online course available on the platform.
 */
export interface Course {
  id: string;
  name: string; // Changed from 'title' for consistency
  description: string;
  longDescription: string;
  price: number;
  imageUrl: string;
  videoCount: number;
  durationHours: number;
  type: 'digital';
}

/**
 * Represents a physical or online workshop.
 */
export interface Workshop {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  imageUrl: string;
  date: string; // ISO 8601 date string
  location: string;
  spotsAvailable: number;
  type: 'workshop';
}

/**
 * Represents an item in the user's shopping cart.
 * It can be a Product, a Course, or a Workshop, with a quantity.
 */
export type CartItem = (Product | Course | Workshop) & {
  quantity: number;
};

/**
 * Represents a logged-in user.
 */
export interface User {
  id: string;
  name: string;
  email: string;
  courseProgress: { courseId: string; progress: number }[]; // Tracks progress percentage for each course
}

/**
 * Represents a customer testimonial.
 */
export interface Testimonial {
  quote: string;
  author: string;
  relation: string;
  sourceUrl?: string; // Optional: A URL to the original review (e.g., Facebook, Trustpilot)
}

/**
 * Represents an item in Sine's portfolio.
 */
export interface PortfolioItem {
  id: string;
  type: 'image' | 'video';
  title: string;
  description: string;
  imageUrl: string; // Thumbnail for both image and video
  videoUrl?: string; // URL for the video file (e.g., MP4)
  year: number; // The year the event/photo took place
}