
export interface Package {
  name: string;
  price: number;
  features: string[];
}

export interface Testimonial {
  author: string;
  role: string;
  comment: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  detailDescription?: string;
  icon: any;
  price: number;
  imageUrl: string;
  packages?: Package[];
  testimonials?: Testimonial[];
  exampleImages?: string[];
}

export interface CartItem extends Service {
  quantity: number;
}

export interface User {
  name: string;
  email: string;
  isLoggedIn: boolean;
}

export interface DesignIdea {
  title: string;
  concept: string;
  colorPalette: string[];
  tips: string[];
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}
