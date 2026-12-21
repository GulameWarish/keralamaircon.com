-- Keralam Aircon India Private Limited
-- Initial Supabase PostgreSQL Schema & Row Level Security Policies
-- Public Corporate Website: Insert-only public access; no public SELECT/UPDATE/DELETE.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. General & Quote Enquiries
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_number TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL CHECK (char_length(trim(full_name)) >= 2),
  company_name TEXT,
  phone TEXT NOT NULL CHECK (char_length(trim(phone)) >= 7),
  email TEXT NOT NULL CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  city TEXT,
  industry TEXT,
  enquiry_type TEXT NOT NULL DEFAULT 'general',
  required_service TEXT,
  project_size TEXT,
  message TEXT,
  attachment_url TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON public.enquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_enquiries_status ON public.enquiries (status);
CREATE INDEX IF NOT EXISTS idx_enquiries_type ON public.enquiries (enquiry_type);

-- 2. Contact Messages
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL CHECK (char_length(trim(full_name)) >= 2),
  email TEXT NOT NULL CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  phone TEXT NOT NULL CHECK (char_length(trim(phone)) >= 7),
  subject TEXT NOT NULL CHECK (char_length(trim(subject)) >= 2),
  message TEXT NOT NULL CHECK (char_length(trim(message)) >= 5),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at ON public.contact_messages (created_at DESC);

-- 3. HVAC Product Enquiries
CREATE TABLE IF NOT EXISTS public.product_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL CHECK (char_length(trim(customer_name)) >= 2),
  company_name TEXT,
  phone TEXT NOT NULL CHECK (char_length(trim(phone)) >= 7),
  email TEXT NOT NULL CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  product_category TEXT NOT NULL,
  brand TEXT,
  model TEXT,
  quantity TEXT,
  location TEXT,
  requirements TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_product_enquiries_created_at ON public.product_enquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_product_enquiries_category ON public.product_enquiries (product_category);

-- 4. Industrial & HVAC Service Enquiries
CREATE TABLE IF NOT EXISTS public.service_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL CHECK (char_length(trim(customer_name)) >= 2),
  company_name TEXT,
  phone TEXT NOT NULL CHECK (char_length(trim(phone)) >= 7),
  email TEXT NOT NULL CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  service_name TEXT NOT NULL,
  industry TEXT,
  site_location TEXT,
  project_size TEXT,
  description TEXT,
  attachment_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_service_enquiries_created_at ON public.service_enquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_service_enquiries_service ON public.service_enquiries (service_name);

-- 5. Newsletter Subscribers
CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable Row Level Security on all tables
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Public Insert-Only Policies (No public SELECT, UPDATE, or DELETE)
CREATE POLICY "Allow public insert on enquiries"
  ON public.enquiries FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow public insert on contact_messages"
  ON public.contact_messages FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow public insert on product_enquiries"
  ON public.product_enquiries FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow public insert on service_enquiries"
  ON public.service_enquiries FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow public insert on newsletter_subscribers"
  ON public.newsletter_subscribers FOR INSERT TO anon, authenticated
  WITH CHECK (true);

-- Storage bucket for optional enquiry attachments (private bucket, insert-only for anon)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'enquiry-attachments',
  'enquiry-attachments',
  false,
  5242880,
  ARRAY[
    'application/pdf',
    'image/jpeg',
    'image/png',
    'image/webp',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel'
  ]
)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Allow public upload to enquiry-attachments"
  ON storage.objects FOR INSERT TO anon, authenticated
  WITH CHECK (bucket_id = 'enquiry-attachments');
