import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const linkClass =
  'text-sm text-cream-300 transition-colors hover:text-white focus-visible:text-white';

export const Footer: React.FC = () => (
  <footer className="mt-24 bg-forest-950 text-cream-100">
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-5">
        <div className="space-y-5 lg:col-span-2">
          <BrandLogo light showTagline size="md" />
          <p className="max-w-sm text-sm leading-7 text-cream-300">
            A farm-to-home dairy commerce experience, bringing products, people, and
            farm operations together in one place.
          </p>
          <Link
            to="/delivery-areas"
            className="inline-flex items-center gap-2 text-sm font-medium text-cream-200 transition hover:text-white"
          >
            <MapPin className="h-4 w-4 text-gold-300" />
            Check delivery-area availability
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div>
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-gold-300">
            Explore
          </h2>
          <ul className="space-y-3">
            <li><Link to="/products" className={linkClass}>All products</Link></li>
            <li><Link to="/our-farm" className={linkClass}>Our farm</Link></li>
            <li><Link to="/quality-and-safety" className={linkClass}>Our process</Link></li>
            <li><Link to="/bulk-orders" className={linkClass}>Business orders</Link></li>
            <li><Link to="/delivery-areas" className={linkClass}>Delivery areas</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-gold-300">
            Join the network
          </h2>
          <ul className="space-y-3">
            <li><Link to="/become-a-seller" className={linkClass}>Seller registration</Link></li>
            <li><Link to="/become-a-delivery-partner" className={linkClass}>Delivery partner registration</Link></li>
            <li><Link to="/portals" className={linkClass}>Role portals</Link></li>
            <li><Link to="/contact" className={linkClass}>Contact our team</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-gold-300">
            Help & policies
          </h2>
          <ul className="space-y-3">
            <li><Link to="/faq" className={linkClass}>Frequently asked questions</Link></li>
            <li><Link to="/shipping-and-delivery" className={linkClass}>Shipping & delivery</Link></li>
            <li><Link to="/refund-and-cancellation" className={linkClass}>Refunds & cancellation</Link></li>
            <li><Link to="/privacy-policy" className={linkClass}>Privacy policy</Link></li>
            <li><Link to="/terms" className={linkClass}>Terms of service</Link></li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-6 text-xs text-cream-400 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Quantum Dairy Farm.</p>
        <p>Product, coverage, and review details may include demonstration data.</p>
      </div>
    </div>
  </footer>
);
