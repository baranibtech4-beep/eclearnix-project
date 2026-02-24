
-- Create a system/seed user for demo events
-- We'll use a Supabase auth admin function to create a user
-- Instead, let's make organizer_id nullable temporarily or use a different approach

-- Actually, let's just insert a user via the auth.users approach won't work from migrations.
-- Let's create the events with a trigger that auto-creates a profile.
-- Better approach: create a seed user in auth.users

INSERT INTO auth.users (id, instance_id, email, encrypted_password, email_confirmed_at, created_at, updated_at, aud, role, confirmation_token)
VALUES (
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  '00000000-0000-0000-0000-000000000000',
  'demo@allcollegeevent.com',
  crypt('DemoPassword123!', gen_salt('bf')),
  now(),
  now(),
  now(),
  'authenticated',
  'authenticated',
  ''
);
