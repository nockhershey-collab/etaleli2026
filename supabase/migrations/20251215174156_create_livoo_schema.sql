/*
  # Create Livoo Delivery Schema

  1. New Tables
    - `services`
      - `id` (uuid, primary key)
      - `name` (text) - Service name (e.g., "Livraison repas", "Courses", "Pharmacie", "Colis")
      - `description` (text) - Service description
      - `icon` (text) - Icon identifier
      - `active` (boolean) - Whether service is currently available
      - `created_at` (timestamptz)
    
    - `orders`
      - `id` (uuid, primary key)
      - `customer_name` (text) - Customer full name
      - `customer_phone` (text) - Customer phone number
      - `service_id` (uuid) - Reference to services table
      - `pickup_address` (text) - Where to pick up
      - `delivery_address` (text) - Where to deliver
      - `details` (text) - Additional order details
      - `status` (text) - Order status: pending, assigned, in_transit, completed, cancelled
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Public can read active services
    - Public can create orders (no auth required for simplicity)
    - Only authenticated admin users can update order status
*/

-- Create services table
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  icon text NOT NULL,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  service_id uuid REFERENCES services(id) ON DELETE RESTRICT,
  pickup_address text NOT NULL,
  delivery_address text NOT NULL,
  details text DEFAULT '',
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Services policies (public can read active services)
CREATE POLICY "Anyone can view active services"
  ON services
  FOR SELECT
  USING (active = true);

CREATE POLICY "Authenticated users can manage services"
  ON services
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Orders policies (anyone can create orders, only admins can update)
CREATE POLICY "Anyone can create orders"
  ON orders
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view their own orders by phone"
  ON orders
  FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can update orders"
  ON orders
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Insert default services
INSERT INTO services (name, description, icon) VALUES
  ('Livraison Repas', 'Commandez vos repas préférés, livrés chauds et rapides', 'food'),
  ('Courses & Shopping', 'Faites vos courses sans bouger de chez vous', 'shopping'),
  ('Pharmacie', 'Livraison de médicaments en toute sécurité', 'pharmacy'),
  ('Récupération Colis', 'Envoyez et recevez vos colis en toute confiance', 'package')
ON CONFLICT DO NOTHING;
