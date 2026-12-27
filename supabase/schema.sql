-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run.
-- One row per successful payment. The website's server writes it (using the service role key);
-- a logged-in user can only read their own rows.

create table if not exists public.purchases (
  id                  uuid primary key default gen_random_uuid(),
  user_id             uuid not null references auth.users (id) on delete cascade,
  razorpay_payment_id text not null unique,
  razorpay_order_id   text not null,
  amount_paise        integer not null,
  currency            text not null default 'INR',
  starts_at           timestamptz not null default now(),
  expires_at          timestamptz not null,
  source              text not null default 'razorpay',   -- 'razorpay', or 'manual' for grants you make by hand
  created_at          timestamptz not null default now()
);

create index if not exists purchases_user_expiry_idx on public.purchases (user_id, expires_at desc);

alter table public.purchases enable row level security;

drop policy if exists "users can read their own purchases" on public.purchases;
create policy "users can read their own purchases"
  on public.purchases for select
  using (auth.uid() = user_id);

-- No insert/update/delete policies on purpose: only the server (service role) can change purchases.

-- ── Handy snippets (run separately when needed) ─────────────────────────────────────────────
-- Give someone a free year (a teacher, a tester, a refund-but-keep, a prize):
--   insert into public.purchases (user_id, razorpay_payment_id, razorpay_order_id, amount_paise, expires_at, source)
--   select id, 'manual_' || gen_random_uuid(), 'manual', 0, now() + interval '365 days', 'manual'
--   from auth.users where email = 'teacher@example.com';
--
-- Take access away from someone (it stops working within 12 hours):
--   update public.purchases set expires_at = now()
--   where user_id = (select id from auth.users where email = 'someone@example.com');
--
-- See who has an active pass:
--   select u.email, p.expires_at, p.source from public.purchases p join auth.users u on u.id = p.user_id
--   where p.expires_at > now() order by p.expires_at;
