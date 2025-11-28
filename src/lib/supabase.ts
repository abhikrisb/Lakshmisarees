import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Category = {
  id: string;
  name: string;
  display_order: number;
  created_at: string;
};

export type Product = {
  id: string;
  category_id: string;
  name: string;
  price: number;
  colour: string;
  fabric: string;
  description: string;
  image_url: string;
  is_new_arrival: boolean;
  is_best_seller: boolean;
  special_offer: string | null;
  created_at: string;
};

export type CartItem = {
  id: string;
  product_id: string;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  quantity: number;
  status: string;
  created_at: string;
  products?: Product;
};

export type ProductImage = {
  id: string;
  product_id: string;
  image_url: string;
  display_order: number;
  created_at: string;
};
