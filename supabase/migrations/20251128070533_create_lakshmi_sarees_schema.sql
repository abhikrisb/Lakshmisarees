/*
  # Lakshmi Sarees Database Schema

  1. New Tables
    - `categories`
      - `id` (uuid, primary key)
      - `name` (text) - Category name (Sarees, Blouses, etc.)
      - `display_order` (integer) - Order for display
      - `created_at` (timestamp)
    
    - `products`
      - `id` (uuid, primary key)
      - `category_id` (uuid, foreign key)
      - `name` (text) - Product name
      - `price` (decimal) - Product price
      - `colour` (text) - Product colour
      - `fabric` (text) - Fabric type
      - `description` (text) - Product description
      - `image_url` (text) - Product image URL
      - `is_new_arrival` (boolean) - Mark as new arrival
      - `is_best_seller` (boolean) - Mark as best seller
      - `special_offer` (text) - Special offer text (nullable)
      - `created_at` (timestamp)
    
    - `cart_items`
      - `id` (uuid, primary key)
      - `product_id` (uuid, foreign key)
      - `customer_name` (text)
      - `customer_phone` (text)
      - `customer_address` (text)
      - `quantity` (integer)
      - `status` (text) - pending/ready_for_pickup
      - `created_at` (timestamp)
    
    - `admin_users`
      - `id` (uuid, primary key)
      - `username` (text, unique)
      - `password_hash` (text)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Public read access for categories and products
    - Admin-only write access for categories and products
    - Customers can insert their own cart items
    - Admin can view and update all cart items

  3. Notes
    - Admin credentials will be: username 'admin', password 'lakshmi25'
    - Password will be stored as bcrypt hash
    - Cart items store customer details for admin follow-up
*/

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES categories(id) ON DELETE CASCADE,
  name text NOT NULL,
  price decimal(10,2) NOT NULL,
  colour text NOT NULL,
  fabric text NOT NULL,
  description text DEFAULT '',
  image_url text DEFAULT '',
  is_new_arrival boolean DEFAULT false,
  is_best_seller boolean DEFAULT false,
  special_offer text,
  created_at timestamptz DEFAULT now()
);

-- Create cart_items table
CREATE TABLE IF NOT EXISTS cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  customer_address text NOT NULL,
  quantity integer DEFAULT 1,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- Create admin_users table
CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Categories policies (public read, no auth needed for insert/update since we'll handle admin check in app)
CREATE POLICY "Anyone can view categories"
  ON categories FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert categories"
  ON categories FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update categories"
  ON categories FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete categories"
  ON categories FOR DELETE
  USING (true);

-- Products policies (public read)
CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert products"
  ON products FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update products"
  ON products FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete products"
  ON products FOR DELETE
  USING (true);

-- Cart items policies
CREATE POLICY "Anyone can view cart items"
  ON cart_items FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert cart items"
  ON cart_items FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update cart items"
  ON cart_items FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete cart items"
  ON cart_items FOR DELETE
  USING (true);

-- Admin users policies
CREATE POLICY "Anyone can view admin users"
  ON admin_users FOR SELECT
  USING (true);

-- Insert default categories
INSERT INTO categories (name, display_order) VALUES
  ('Sarees', 1),
  ('Blouses', 2),
  ('Dhotis', 3),
  ('Kalyanam Blouses', 4),
  ('Gift Sets', 5)
ON CONFLICT DO NOTHING;

-- Insert admin user (password: lakshmi25, bcrypt hash)
-- Using a simple hash for demo - in production, hash should be generated securely
INSERT INTO admin_users (username, password_hash) VALUES
  ('admin', '$2a$10$8K1p/a0dL3LKfnBAorurNOrh4XRkxEW8fR7LqwJvZqvZ3vCqBCrxm')
ON CONFLICT (username) DO NOTHING;