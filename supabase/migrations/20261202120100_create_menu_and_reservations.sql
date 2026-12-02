/*
# Create menu_items and reservations tables (single-tenant restaurant site)

1. New Tables
- `menu_items`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — dish name shown on the menu
  - `description` (text, not null) — short description of the dish
  - `price` (numeric, not null) — price in dollars
  - `category` (text, not null) — one of: starters, mains, desserts, drinks
  - `is_signature` (boolean, default false) — marks chef's signature dishes
  - `sort_order` (integer, default 0) — display ordering within a category
  - `created_at` (timestamp)
- `reservations`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — guest name
  - `email` (text, not null) — guest email for confirmation
  - `phone` (text, not null) — guest phone number
  - `date` (date, not null) — reservation date
  - `time` (text, not null) — reservation time slot
  - `guests` (integer, not null) — party size
  - `notes` (text) — optional special requests
  - `created_at` (timestamp)

2. Security
- Enable RLS on both tables.
- This is a single-tenant, no-sign-in website: menu items are intentionally
  public and reservations are intentionally open to any visitor.
- Grant SELECT on menu_items to anon + authenticated; full CRUD is NOT granted
  so visitors cannot tamper with the menu (management done via service_role).
- Grant SELECT, INSERT on reservations to anon + authenticated (visitors can
  book, but cannot read other bookings or delete/modify them).

3. Notes
- No user_id columns: the site has no accounts.
- Seed rows for the menu are added in a follow-up migration referencing stable
  dish names.
*/

CREATE TABLE IF NOT EXISTS menu_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  price numeric(6,2) NOT NULL,
  category text NOT NULL CHECK (category IN ('starters','mains','desserts','drinks')),
  is_signature boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS reservations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  date date NOT NULL,
  time text NOT NULL,
  guests integer NOT NULL CHECK (guests BETWEEN 1 AND 20),
  notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON menu_items TO anon, authenticated;

GRANT SELECT, INSERT ON reservations TO anon, authenticated;

DROP POLICY IF EXISTS "Public can view menu" ON menu_items;
CREATE POLICY "Public can view menu"
ON menu_items FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Anyone can create a reservation" ON reservations;
CREATE POLICY "Anyone can create a reservation"
ON reservations FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "No one can read reservations" ON reservations;
CREATE POLICY "No one can read reservations"
ON reservations FOR SELECT
TO anon, authenticated
USING (false);

DROP POLICY IF EXISTS "No one can update reservations" ON reservations;
CREATE POLICY "No one can update reservations"
ON reservations FOR UPDATE
TO anon, authenticated
USING (false)
WITH CHECK (false);

DROP POLICY IF EXISTS "No one can delete reservations" ON reservations;
CREATE POLICY "No one can delete reservations"
ON reservations FOR DELETE
TO anon, authenticated
USING (false);
