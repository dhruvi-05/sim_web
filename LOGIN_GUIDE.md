# Login and payments code: what is where

This is the whole LuvUphysics site **with** accounts (log in / sign up) and the ₹499 pass switched on.
Customers create an account, pay once, and the pass follows the account to any device. There are no payment IDs to remember.

## The login code (accounts)
| File | What it does |
|---|---|
| `src/lib/supabase.ts` | Connects to Supabase (loaded only when needed). `safeNext()` stops "log in then jump to another website" tricks. |
| `src/lib/auth.tsx` | Sign up, log in, Google sign-in, forgot/reset password, resend confirmation, log out, plain-English error messages. |
| `src/pages/Account.tsx` | The three screens: **Login** (log in, sign up, forgot password), **Account** (pass status, payment history, change password, log out), **ResetPassword**. |
| `src/components/Navbar.tsx` | The "Log in" / "Account" button in the header. |
| `src/App.tsx`, `src/main.tsx` | Routes `/login`, `/account`, `/reset-password` and the login provider. |

## The access code (who may open paid simulations)
| File | What it does |
|---|---|
| `api/[action].ts` | The server. Checks who is logged in, reads their purchases, creates Razorpay orders, verifies payments, receives Razorpay's webhook, issues the short-lived access cookie. |
| `middleware.ts` | Locks the paid simulation files themselves (HTTP 402) unless the cookie is valid. |
| `supabase/schema.sql` | The `purchases` table and its security rule. Includes snippets to grant, revoke and list access. |
| `src/lib/access.tsx`, `src/lib/checkout.ts` | Browser side: asks the server about access, runs the Razorpay window, retries a failed confirmation. |
| `src/components/Checkout.tsx`, `Paywall.tsx` | Unlock button, "Create account / Log in" prompt, the locked-simulation screen. |
| `src/pages/Pricing.tsx`, `src/data/pricing.ts` | Pricing and refund pages; the ₹499 and 1-year settings. |
| `scripts/test-payments.ts`, `scripts/check-config.ts` | 70 tests for the rules above; a build check that the price and free demo agree everywhere. |

## Switching it on (full steps are in README.md, section "Accounts and payments")
1. **Supabase**: create a project, run `supabase/schema.sql` in the SQL Editor, copy the URL, `anon` key and `service_role` key.
2. In Supabase set the Site URL and Redirect URLs (`/account`, `/reset-password`), keep **Confirm email** ON, and **connect a real email provider (SMTP)**. Supabase's built-in sender only emails your own team members, about 2 per hour, so customers would receive nothing.
3. **Razorpay**: finish KYC, copy the key pair (start with the `rzp_test_` pair), add a webhook to `https://YOUR-DOMAIN/api/webhook` for the `order.paid` event.
4. **Vercel** environment variables (names are in `.env.example`), then redeploy.
5. Test with Razorpay's test mode before using live keys.

## Honest status
- Tested with fake Supabase and fake Razorpay (70 unit checks, plus browser journeys: sign-up, confirm, log in, pay, log out, log in on a new device, revoked access, a payment whose confirmation failed). It has **not** been run against a real Supabase or Razorpay account, so do one end-to-end test-mode purchase before launch.
- Accounts can be shared by sharing the password; there is no device limit.
- This code was saved before the "coming soon" change to the Complex Concepts simulations. If you merge it into a newer main branch, expect small merge conflicts in `src/data/simulations.ts`, `SimulationCard.tsx`, `SimulationDetail.tsx` and `Home.tsx`.
