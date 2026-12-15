export type UserRole = "user" | "seller" | "admin";

export type OrderStatus = "en_cours" | "livree";

export type City = "Douala" | "Yaoundé" | "Kribi" | "Edéa";

export interface Role {
  id: string;
  name: UserRole;
  description: string | null;
  created_at: string;
}

export interface Profile {
  id: string;
  full_name: string;
  phone: string;
  role_id: string;
  created_at: string;
  updated_at: string;
  // Optionnel : quand on fait un join avec roles
  role?: Role;
}

export interface Category {
  id: string;
  name: string;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number; // prix indicatif
  stock_quantity: number;
  image_url: string | null;
  category_id: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  seller_id: string | null;
  status: OrderStatus;
  city: City;
  address: string | null;
  total_amount: number; // prix indicatif
  real_price: number | null; // prix réellement négocié
  proof_image_url: string | null; // capture WhatsApp
  real_price_set_at: string | null;
  whatsapp_number: string | null;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  product_name: string;
  product_price: number;
  quantity: number;
  created_at: string;
}

export interface Review {
  id: string;
  user_id: string;
  product_id: string;
  order_id: string;
  rating: number;
  comment: string | null;
  created_at: string;
}