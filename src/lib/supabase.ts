import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  active: boolean;
  created_at: string;
}

export interface Order {
  id?: string;
  customer_name: string;
  customer_phone: string;
  service_id: string;
  pickup_address: string;
  delivery_address: string;
  details: string;
  status?: string;
  created_at?: string;
  updated_at?: string;
}
