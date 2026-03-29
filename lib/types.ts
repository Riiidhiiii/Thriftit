// Types for Thriftit application

export type Category = 'Women' | 'Men' | 'Jewellery' | 'Accessories' | 'Footwear';
export type Subcategory = string;
export type ListingType = 'rent' | 'buy' | 'both';
export type Condition = 'like-new' | 'excellent' | 'good' | 'fair';
export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'One Size';

export interface User {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  reviews: number;
  credits: number;
  joinedDate: string;
}

export interface ClothingItem {
  id: string;
  title: string;
  description: string;
  category: Category;
  subcategory: Subcategory;
  condition: Condition;
  size: Size;
  brand: string;
  color: string;
  material: string;
  images: string[];
  rentPrice?: number;
  buyPrice?: number;
  listingType: ListingType;
  owner: User;
  createdAt: string;
  savedCount: number;
  isSaved?: boolean;
}

export interface Board {
  id: string;
  name: string;
  description: string;
  userId: string;
  items: ClothingItem[];
  createdAt: string;
  coverImage?: string;
}

export interface Order {
  id: string;
  userId: string;
  itemId: string;
  orderType: 'rent' | 'buy';
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'returned';
  createdAt: string;
  deliveryDate?: string;
  returnDate?: string;
  total: number;
}

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  avatar: string;
  rating: number;
  reviews: number;
  credits: number;
  joinedDate: string;
  listings: ClothingItem[];
  savedBoards: Board[];
  orders: Order[];
}
