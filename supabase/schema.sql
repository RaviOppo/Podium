-- Supabase Schema for PODIUM AVANTO
-- Run this in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Event Info table (single row)
CREATE TABLE IF NOT EXISTS event_info (
  id TEXT PRIMARY KEY DEFAULT 'main',
  name TEXT NOT NULL DEFAULT 'PODIUM AVANTO',
  subtitle TEXT NOT NULL DEFAULT 'BULAN NOVEMBER',
  location TEXT NOT NULL DEFAULT 'BANJARMASIN BIG',
  year TEXT NOT NULL DEFAULT '2026',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Regions table (4 rows: BJM, BJB, BDL, BANUA)
CREATE TABLE IF NOT EXISTS regions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  region TEXT UNIQUE NOT NULL,
  winners JSONB NOT NULL DEFAULT '[]',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for faster lookups
CREATE INDEX IF NOT EXISTS idx_regions_region ON regions(region);

-- RLS Policies (adjust for your auth needs)
ALTER TABLE event_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE regions ENABLE ROW LEVEL SECURITY;

-- Public read access (for podium page)
CREATE POLICY "Public read event_info" ON event_info FOR SELECT USING (true);
CREATE POLICY "Public read regions" ON regions FOR SELECT USING (true);

-- Admin write access (requires service role key or authenticated user)
-- For production, replace with proper auth checks
CREATE POLICY "Admin write event_info" ON event_info FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Admin write regions" ON regions FOR ALL USING (auth.role() = 'service_role');

-- Insert default event info
INSERT INTO event_info (id, name, subtitle, location, year)
VALUES ('main', 'PODIUM AVANTO', 'BULAN NOVEMBER', 'BANJARMASIN BIG', '2026')
ON CONFLICT (id) DO NOTHING;

-- Insert default regions
INSERT INTO regions (region, winners) VALUES
('BJM', '[]'::jsonb),
('BJB', '[]'::jsonb),
('BDL', '[]'::jsonb),
('BANUA', '[]'::jsonb)
ON CONFLICT (region) DO NOTHING;