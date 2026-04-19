-- Core tables from product spec + auxiliary tables for rate limiting

CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'pro', 'agency')),
  paddle_customer_id TEXT,
  paddle_subscription_id TEXT,
  checks_this_month INTEGER DEFAULT 0,
  checks_limit INTEGER DEFAULT 5,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS contracts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  original_text TEXT NOT NULL,
  word_count INTEGER,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS scope_checks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  contract_id UUID REFERENCES contracts(id),
  client_message TEXT NOT NULL,
  verdict TEXT CHECK (verdict IN ('IN_SCOPE', 'OUT_OF_SCOPE', 'UNCLEAR')),
  confidence INTEGER CHECK (confidence BETWEEN 1 AND 10),
  relevant_clause TEXT,
  reasoning TEXT,
  suggested_reply TEXT,
  invoice_needed BOOLEAN DEFAULT false,
  estimated_hours DECIMAL,
  suggested_price DECIMAL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS scope_usage (
  identifier TEXT PRIMARY KEY,
  minute_key TEXT NOT NULL,
  minute_count INTEGER NOT NULL DEFAULT 0,
  day_key TEXT NOT NULL,
  day_count INTEGER NOT NULL DEFAULT 0,
  month_key TEXT NOT NULL,
  month_count INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS abuse_counters (
  id TEXT PRIMARY KEY,
  hour_bucket TEXT NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS paddle_events (
  id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  payload JSONB NOT NULL,
  received_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE contracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE scope_checks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users see own profile" ON profiles;
CREATE POLICY "Users see own profile" ON profiles
  FOR ALL USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users see own contracts" ON contracts;
CREATE POLICY "Users see own contracts" ON contracts
  FOR ALL USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users see own checks" ON scope_checks;
CREATE POLICY "Users see own checks" ON scope_checks
  FOR ALL USING (auth.uid() = user_id);

-- Auto-create profile row when a user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.email, ''),
    COALESCE(NEW.raw_user_meta_data->>'full_name', NULL)
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
