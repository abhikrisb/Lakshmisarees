/*
  # Add Product Images Support

  1. New Tables
    - `product_images`
      - `id` (uuid, primary key)
      - `product_id` (uuid, foreign key)
      - `image_url` (text) - Image URL
      - `display_order` (integer) - Order to display images
      - `created_at` (timestamp)
  
  2. Modified Tables
    - Keep existing `image_url` in products for backward compatibility
  
  3. Security
    - Enable RLS on product_images table
    - Public read access for product images
    - Anyone can insert (admin-controlled in app)
  
  4. Notes
    - Product images allow multiple photos per saree
    - Display order determines image slider sequence
    - Admin can upload multiple images via CSV or UI
*/

CREATE TABLE IF NOT EXISTS product_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  image_url text NOT NULL,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view product images"
  ON product_images FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert product images"
  ON product_images FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update product images"
  ON product_images FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete product images"
  ON product_images FOR DELETE
  USING (true);

CREATE INDEX idx_product_images_product_id ON product_images(product_id);
CREATE INDEX idx_product_images_display_order ON product_images(display_order);
