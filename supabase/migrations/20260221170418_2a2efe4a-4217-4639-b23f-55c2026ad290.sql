
-- Create products table for the affiliate site
CREATE TABLE public.products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  image_url TEXT NOT NULL,
  affiliate_link TEXT NOT NULL,
  store_name TEXT NOT NULL,
  price TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Public read access (anyone can view products)
CREATE POLICY "Products are publicly readable"
ON public.products
FOR SELECT
USING (true);

-- Public insert (admin panel has no auth)
CREATE POLICY "Anyone can insert products"
ON public.products
FOR INSERT
WITH CHECK (true);

-- Public update
CREATE POLICY "Anyone can update products"
ON public.products
FOR UPDATE
USING (true);

-- Public delete
CREATE POLICY "Anyone can delete products"
ON public.products
FOR DELETE
USING (true);
