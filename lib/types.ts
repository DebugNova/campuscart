export type VerificationStatus = 'verified' | 'pending' | 'unverified';
export type ItemCondition = 'New' | 'Like New' | 'Good' | 'Fair' | 'Used';
export type ListingStatus = 'active' | 'reserved' | 'sold' | 'archived';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';
export type OrderStatus = 'pending' | 'confirmed' | 'delivered' | 'completed' | 'cancelled';
export type ReportReason = 'scam' | 'fake_product' | 'prohibited' | 'spam' | 'inappropriate' | 'price_gouging' | 'other';
export type ReportStatus = 'pending' | 'reviewed' | 'actioned' | 'dismissed';

export interface College {
  id: string;
  name: string;
  shortName: string;
  domain: string;
  location: string;
  city: string;
  state: string;
  logo: string;
  coverImage: string;
  studentCount: number;
  activeListingsCount: number;
  popularLocations: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar: string;
  college_id: string;
  college_name: string;
  department?: string;
  year_of_study?: string;
  hostel_block?: string;
  student_id_number?: string;
  verification_status: VerificationStatus;
  role: 'student' | 'admin';
  rating: number;
  rating_count: number;
  joined_date: string;
  bio?: string;
  verified_at?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
  color: string;
  subcategories: string[];
  itemCount: number;
}

export interface Listing {
  id: string;
  seller_id: string;
  seller: {
    id: string;
    name: string;
    avatar: string;
    rating: number;
    rating_count: number;
    verification_status: VerificationStatus;
    college_id: string;
    college_name: string;
    hostel_block?: string;
  };
  college_id: string;
  category_id: string;
  category_name: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  original_price?: number;
  condition: ItemCondition;
  location: string;
  negotiable: boolean;
  status: ListingStatus;
  views: number;
  favorites_count: number;
  images: string[];
  tags: string[];
  created_at: string;
  updated_at: string;
  brand?: string;
  age_months?: number;
  urgency?: 'immediate' | 'flexible' | 'leaving_campus';
}

export interface Favorite {
  id: string;
  user_id: string;
  listing_id: string;
  created_at: string;
}

export interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  text: string;
  image_url?: string;
  created_at: string;
  read_at?: string;
  is_offer?: boolean;
  offer_amount?: number;
}

export interface Conversation {
  id: string;
  buyer_id: string;
  seller_id: string;
  listing_id: string;
  listing: {
    id: string;
    title: string;
    price: number;
    image: string;
    status: ListingStatus;
    location: string;
  };
  buyer: {
    id: string;
    name: string;
    avatar: string;
    college_name: string;
    verification_status: VerificationStatus;
  };
  seller: {
    id: string;
    name: string;
    avatar: string;
    college_name: string;
    verification_status: VerificationStatus;
  };
  last_message: string;
  last_message_time: string;
  unread_count_buyer: number;
  unread_count_seller: number;
  status: 'active' | 'archived' | 'blocked';
}

export interface Order {
  id: string;
  order_number: string;
  buyer_id: string;
  seller_id: string;
  listing_id: string;
  listing_title: string;
  listing_image: string;
  amount: number;
  platform_fee: number;
  total_amount: number;
  payment_method: 'upi' | 'razorpay' | 'cash_on_pickup';
  payment_status: PaymentStatus;
  order_status: OrderStatus;
  pickup_location: string;
  pickup_code: string;
  transaction_id?: string;
  created_at: string;
  completed_at?: string;
}

export interface Report {
  id: string;
  reporter_id: string;
  reporter_name: string;
  reported_user_id?: string;
  listing_id?: string;
  listing_title?: string;
  reason: ReportReason;
  description: string;
  status: ReportStatus;
  created_at: string;
  action_taken?: string;
}

export interface NotificationItem {
  id: string;
  user_id: string;
  type: 'message' | 'favorite' | 'sold' | 'order' | 'verification' | 'price_drop' | 'system';
  title: string;
  message: string;
  link: string;
  read: boolean;
  created_at: string;
}

export interface MarketplaceFilter {
  searchQuery: string;
  collegeId: string | 'all';
  categoryId: string | 'all';
  minPrice?: number;
  maxPrice?: number;
  condition?: ItemCondition | 'all';
  location?: string | 'all';
  verifiedOnly: boolean;
  negotiableOnly: boolean;
  status: ListingStatus | 'all';
  sortBy: 'recommended' | 'newest' | 'price_asc' | 'price_desc' | 'popular';
}
