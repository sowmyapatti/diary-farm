import React, { useState } from 'react';
import { AlertCircle, X, ShieldAlert, Users } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';

export const DemoDisclaimerBanner: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);
  const { role, user, loginAs } = useAuth();

  if (dismissed) return null;

  const roleLabels: Record<UserRole, { label: string; path: string }> = {
    customer: { label: 'Customer (Anita Rao)', path: '/customer/dashboard' },
    admin: { label: 'Administrator (Rajesh Varma)', path: '/admin/dashboard' },
    farm_manager: { label: 'Farm Manager (K. Venkat Reddy)', path: '/farm/dashboard' },
    seller: { label: 'Seller / Supplier (Balram Society)', path: '/seller/dashboard' },
    delivery_partner: { label: 'Delivery Partner (Shiva Kumar)', path: '/delivery/dashboard' },
    business_buyer: { label: 'Business Buyer (Sri Krishna Grand)', path: '/business/dashboard' },
    guest: { label: 'Guest (Browsing as visitor)', path: '/' },
  };

  return (
    <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-2 text-charcoal-800 text-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong className="text-amber-900 font-semibold">Demo Environment:</strong> Product, price, coverage, review, and operations data are illustrative. Orders, applications, and payments are not live.
          </span>
        </div>
        <div className="flex min-w-0 items-center gap-2 flex-wrap">
          <div className="flex max-w-full items-center gap-1.5 bg-white/80 px-2 py-1 rounded-md border border-amber-200 shadow-xs">
            <Users className="w-3.5 h-3.5 text-forest-700" />
            <span className="hidden text-charcoal-600 sm:inline">Active Demo Role:</span>
            <span className="text-charcoal-600 sm:hidden">Role:</span>
            <select
              value={role}
              onChange={(e) => loginAs(e.target.value as UserRole)}
              className="max-w-[200px] min-w-0 bg-transparent font-semibold text-forest-900 focus:outline-none cursor-pointer text-xs"
            >
              <option value="customer">Customer: Anita Rao</option>
              <option value="admin">Platform Admin: Rajesh Varma</option>
              <option value="farm_manager">Farm Operations: K. Venkat Reddy</option>
              <option value="seller">Seller / Producer: Balram Org</option>
              <option value="delivery_partner">Delivery Driver: Shiva Kumar</option>
              <option value="business_buyer">B2B Buyer: Sri Krishna Grand</option>
              <option value="guest">Guest (Logged Out)</option>
            </select>
          </div>

          <button
            onClick={() => setDismissed(true)}
            className="text-charcoal-400 hover:text-charcoal-700 p-0.5"
            title="Dismiss banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

