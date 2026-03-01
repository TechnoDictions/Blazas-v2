-- Enable the pgcrypto extension to use gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Create the articles table
CREATE TABLE IF NOT EXISTS public.articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  author_id TEXT NOT NULL, -- Storing the Google UID
  author_name TEXT NOT NULL, -- Explicit Author string
  publish_date DATE NOT NULL DEFAULT CURRENT_DATE,
  read_time TEXT NOT NULL, -- e.g., "5 min read"
  content JSONB NOT NULL DEFAULT '[]'::jsonb, -- Array of block objects
  seo_description TEXT,
  featured_image TEXT NOT NULL,
  category TEXT,
  is_published BOOLEAN DEFAULT FALSE,
  views INTEGER DEFAULT 0
);

-- Migrations: Add columns if they don't exist (in case table was created in an earlier version)
DO $$ 
BEGIN 
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='articles' AND column_name='author_name') THEN
    ALTER TABLE public.articles ADD COLUMN author_name TEXT NOT NULL DEFAULT 'Anonymous';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='articles' AND column_name='publish_date') THEN
    ALTER TABLE public.articles ADD COLUMN publish_date DATE NOT NULL DEFAULT CURRENT_DATE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='articles' AND column_name='read_time') THEN
    ALTER TABLE public.articles ADD COLUMN read_time TEXT NOT NULL DEFAULT '5 min read';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='articles' AND column_name='views') THEN
    ALTER TABLE public.articles ADD COLUMN views INTEGER DEFAULT 0;
  END IF;
END $$;

-- Enable Row Level Security (RLS)
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;

-- Articles Policies (Public Read)
DROP POLICY IF EXISTS "Allow public read-only access to published articles" ON public.articles;
CREATE POLICY "Allow public read-only access to published articles"
ON public.articles
FOR SELECT
USING (is_published = TRUE);

-- Articles Policies (Admin Write)
DROP POLICY IF EXISTS "Allow admins to insert articles" ON public.articles;
CREATE POLICY "Allow admins to insert articles" 
ON public.articles 
FOR INSERT 
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.users 
    WHERE users.id = auth.uid() AND users.role = 'admin'
  )
);

DROP POLICY IF EXISTS "Allow admins to update articles" ON public.articles;
CREATE POLICY "Allow admins to update articles" 
ON public.articles 
FOR UPDATE 
USING (
  EXISTS (
    SELECT 1 FROM public.users 
    WHERE users.id = auth.uid() AND users.role = 'admin'
  )
);

DROP POLICY IF EXISTS "Allow admins to delete articles" ON public.articles;
CREATE POLICY "Allow admins to delete articles" 
ON public.articles 
FOR DELETE 
USING (
  EXISTS (
    SELECT 1 FROM public.users 
    WHERE users.id = auth.uid() AND users.role = 'admin'
  )
);

-- Create the tools table
CREATE TABLE IF NOT EXISTS public.tools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  href TEXT NOT NULL,
  icon TEXT NOT NULL DEFAULT 'LayoutTemplate', -- Lucide icon string name
  internal BOOLEAN DEFAULT true,
  color TEXT NOT NULL DEFAULT 'var(--primary)',
  is_published BOOLEAN DEFAULT FALSE,
  display_order INTEGER DEFAULT 0
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.tools ENABLE ROW LEVEL SECURITY;

-- Tools Policies (Public Read)
DROP POLICY IF EXISTS "Allow public read-only access to published tools" ON public.tools;
CREATE POLICY "Allow public read-only access to published tools"
ON public.tools
FOR SELECT
USING (is_published = TRUE);

-- Tools Policies (Admin Write)
DROP POLICY IF EXISTS "Allow admins to insert tools" ON public.tools;
CREATE POLICY "Allow admins to insert tools" 
ON public.tools 
FOR INSERT 
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.users 
    WHERE users.id = auth.uid() AND users.role = 'admin'
  )
);

DROP POLICY IF EXISTS "Allow admins to update tools" ON public.tools;
CREATE POLICY "Allow admins to update tools" 
ON public.tools 
FOR UPDATE 
USING (
  EXISTS (
    SELECT 1 FROM public.users 
    WHERE users.id = auth.uid() AND users.role = 'admin'
  )
);

DROP POLICY IF EXISTS "Allow admins to delete tools" ON public.tools;
CREATE POLICY "Allow admins to delete tools" 
ON public.tools 
FOR DELETE 
USING (
  EXISTS (
    SELECT 1 FROM public.users 
    WHERE users.id = auth.uid() AND users.role = 'admin'
  )
);

-- Create the users table to mirror auth.users
CREATE TABLE IF NOT EXISTS public.users (
  id UUID REFERENCES auth.users NOT NULL PRIMARY KEY,
  name TEXT,
  email TEXT NOT NULL,
  avatar_url TEXT,
  role TEXT NOT NULL DEFAULT 'user',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Users Policies
DROP POLICY IF EXISTS "Allow users to read their own profile" ON public.users;
CREATE POLICY "Allow users to read their own profile"
ON public.users
FOR SELECT
USING (auth.uid() = id);

-- Function to handle new user signups from Google / Auth
CREATE OR REPLACE FUNCTION public.handle_new_user() 
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, name, email, avatar_url, role)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    NEW.email,
    NEW.raw_user_meta_data->>'avatar_url',
    'user' -- Default role. You must manually set an admin role in the DB.
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to execute the function on new user creation
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ==========================================
-- STORAGE BUCKETS (FOR IMAGES)
-- ==========================================

-- Insert the 'media' bucket if it doesn't already exist
INSERT INTO storage.buckets (id, name, public) 
VALUES ('media', 'media', true)
ON CONFLICT (id) DO NOTHING;

-- Storage Policies: Public Read
DROP POLICY IF EXISTS "Allow public access to media" ON storage.objects;
CREATE POLICY "Allow public access to media" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'media');

-- Storage Policies: Admin Upload
DROP POLICY IF EXISTS "Allow admins to upload media" ON storage.objects;
CREATE POLICY "Allow admins to upload media" 
ON storage.objects 
FOR INSERT 
WITH CHECK (
  bucket_id = 'media' 
  AND EXISTS (
    SELECT 1 FROM public.users 
    WHERE users.id = auth.uid() AND users.role = 'admin'
  )
);

-- Storage Policies: Admin Update
DROP POLICY IF EXISTS "Allow admins to update media" ON storage.objects;
CREATE POLICY "Allow admins to update media" 
ON storage.objects 
FOR UPDATE 
USING (
  bucket_id = 'media' 
  AND EXISTS (
    SELECT 1 FROM public.users 
    WHERE users.id = auth.uid() AND users.role = 'admin'
  )
);

-- Storage Policies: Admin Delete
DROP POLICY IF EXISTS "Allow admins to delete media" ON storage.objects;
CREATE POLICY "Allow admins to delete media" 
ON storage.objects 
FOR DELETE 
USING (
  bucket_id = 'media' 
  AND EXISTS (
    SELECT 1 FROM public.users 
    WHERE users.id = auth.uid() AND users.role = 'admin'
  )
);
