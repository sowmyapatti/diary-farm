# Quantum Dairy Farm — Full-Stack Frontend Application

A premium dairy commerce and operations management platform for Telangana, built with React 18, TypeScript, Vite, and Tailwind CSS.

---

## Features

| Portal | Description |
|--------|-------------|
| **Public Website** | Product catalogue, farm story, delivery areas, FAQ, legal pages |
| **Customer Portal** | Subscription management, orders, addresses, payments, wishlist, support |
| **Admin Portal** | KPI dashboard, product/inventory/order/subscription management, customer management, seller approvals, delivery partner approvals, payments, refunds, coupons, reports, audit logs |
| **Farm Operations Portal** | Production records, quality checks, batch management, animal health, feeding logs, vet visits, wastage records |
| **Seller Portal** | Products, inventory, orders, payouts, profile, documents |
| **Delivery Partner Portal** | Task manifest, delivery flow with simulated actions, earnings, proof of delivery |
| **Business Buyer Portal** | Wholesale catalogue, quotation requests, bulk orders, GST invoices |

---

## Quick Start

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Installation
```bash
git clone <repo-url>
cd "DAIRY FORM"
npm install
```

### Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173)

### Production Build
```bash
npm run build
npm run preview   # preview the build locally
```

### Type Check
```bash
npx tsc --noEmit
```

---

## Demo Login

Navigate to `/login` and use the **Instant Demo Role Switcher** to access any portal:

| Role | Portal Path | Demo Email |
|------|------------|-----------|
| Customer | `/customer/dashboard` | anita.rao@example.com |
| Admin | `/admin/dashboard` | rajesh.varma@quantumdairy.com |
| Farm Manager | `/farm/dashboard` | venkat.reddy@quantumdairy.com |
| Seller | `/seller/dashboard` | contact@chevelladairy.org |
| Delivery Partner | `/delivery/dashboard` | shiva.k@quantumfleet.com |
| Business Buyer | `/business/dashboard` | procurement@srikrishnagrand.com |

> All logins are simulated. OTP code is always `123456`. No real authentication occurs.

---

## Environment Variables

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

See `.env.example` for all configuration keys. **Never commit real secrets.**

---

## Project Structure

```
src/
├── components/
│   ├── common/          # Navbar, Footer, BrandLogo, etc.
│   ├── layout/          # Role-specific layout wrappers
│   └── ui/              # Shared design system (index.tsx)
├── context/             # Auth, Cart, Subscription, Notification, etc.
├── mock/                # All typed mock data (data.ts)
├── pages/
│   ├── public/          # Home, Products, About, Farm, etc.
│   ├── auth/            # Login, Register, OTP, etc.
│   ├── cart/            # Cart, Checkout, Success
│   ├── customer/        # Customer dashboard, subscriptions, orders, etc.
│   ├── admin/           # Full admin portal pages
│   ├── farm/            # Farm operations pages
│   ├── seller/          # Seller portal pages
│   ├── delivery/        # Delivery partner pages
│   └── business/        # B2B buyer pages
├── services/            # authAdapter (swap with real API later)
├── types/               # TypeScript interfaces
└── App.tsx              # Route definitions
```

---

## Architecture Notes

### Mock → Real API Migration
All data flows through `src/services/authAdapter.ts` and Context providers. To connect a real backend:
1. Replace `authAdapter` methods with real API calls (fetch/axios)
2. Replace mock data imports in Context providers with API fetches
3. Update environment variables to point to the real backend

### Role-Based Access
All role checks in this application are **frontend-only demonstration logic**. A production backend must:
- Authenticate every request with JWT or session tokens
- Enforce role permissions server-side
- Never trust a role value stored in the browser

### localStorage Usage
Used only for:
- Demo user session persistence (non-sensitive, demo-only)
- Cart state
- Subscription state

Never stores: passwords, real auth tokens, payment credentials, or identity documents.

---

## Known Limitations (Demo Mode)

| Feature | Status | Backend Requirement |
|---------|--------|-------------------|
| Authentication & OTP | Simulated | Auth provider (Twilio, Firebase, etc.) |
| Payment processing | Simulated | Razorpay / Cashfree integration |
| Recurring UPI autopay | Simulated | Payment gateway e-mandate API |
| Real GPS tracking | ⚠️ Not available | Google Maps Platform |
| Document storage | Simulated upload | Cloud storage (S3, GCS) |
| Email/SMS notifications | Simulated | SendGrid / MSG91 |
| Real-time stock reservation | Simulated | Backend inventory service |
| Delivery assignment | Simulated | Dispatch algorithm service |

---

## Compliance Notes

1. **FSSAI**: Display of FSSAI license numbers requires your actual registered FBO number. Sample numbers shown are illustrative only.
2. **GDPR / IT Act**: Customer data shown in admin panels (addresses, phone numbers) requires appropriate data handling, retention policies, and consent mechanisms in production.
3. **Recurring payments**: UPI AutoPay e-mandate creation requires RBI-compliant backend integration. No actual debit occurs in this demo.
4. **Animal health**: Veterinary records shown are operational logs only. Actual animal health management requires licensed veterinary oversight.
5. **Product labelling**: Net quantity, batch numbers, and MFD/BBD details shown are illustrative. Verify against applicable FSSAI and Legal Metrology rules for your products.

---

## Telangana Delivery Coverage (Demo Configuration)

14 serviceable zones across Hyderabad & Rangareddy:
- Madhapur / HITEC City, Banjara Hills, Jubilee Hills, Gachibowli, Kondapur
- Kokapet, Manikonda, Kukatpally, Chandanagar, Secunderabad, Begumpet
- ECIL, Chevella, Shankarpally

3 coming-soon zones: Sangareddy, Warangal, Karimnagar

**These are demo configuration zones and do not represent confirmed operational coverage.**

---

## Tech Stack

- **React 18** with TypeScript
- **Vite** build tool
- **Tailwind CSS** with custom design tokens
- **React Router v6** for routing
- **Recharts** for analytics charts
- **Lucide React** for icons
- **date-fns** for date manipulation
- **Zod** + **react-hook-form** for form validation

---

## License

Demo / Evaluation use. All farm and business names, prices, and registration numbers shown are fictional examples for demonstration purposes only.
