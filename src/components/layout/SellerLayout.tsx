import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Boxes,
  ShoppingBag,
  IndianRupee,
  User,
  FileCheck2,
  Menu,
  X,
  ArrowLeft,
  Building2,
} from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { DemoDisclaimerBanner } from '../common/DemoDisclaimerBanner';
import { useAuth } from '../../context/AuthContext';

export const SellerLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  const sellerLinks = [
    { label: 'Seller Dashboard', path: '/seller/dashboard', icon: LayoutDashboard },
    { label: 'Product Catalog', path: '/seller/products', icon: Package },
    { label: 'Batch Inventory', path: '/seller/inventory', icon: Boxes },
    { label: 'Procurement Orders', path: '/seller/orders', icon: ShoppingBag },
    { label: 'Payments & Payouts', path: '/seller/payouts', icon: IndianRupee },
    { label: 'Producer Profile', path: '/seller/profile', icon: User },
    { label: 'Compliance & Documents', path: '/seller/documents', icon: FileCheck2 },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-cream-50">
      <DemoDisclaimerBanner />

      {/* Topbar */}
      <header className="bg-forest-950 text-white border-b border-forest-900 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label={sidebarOpen ? 'Close seller navigation' : 'Open seller navigation'}
              aria-expanded={sidebarOpen}
              className="lg:hidden p-2 rounded-lg text-cream-200 hover:bg-forest-900"
            >
              <Menu className="w-5 h-5" />
            </button>
            <BrandLogo light={true} size="sm" />
            <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded bg-forest-900 text-fresh-300 text-xs border border-forest-800">
              <Building2 className="w-3.5 h-3.5" />
              <span>Dairy Producer Org (FPO)</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-semibold text-white">{user?.name || 'Balram Dairy Society'}</p>
              <p className="text-[10px] text-cream-300">Verified Dairy Partner</p>
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-forest-900 hover:bg-forest-800 text-xs text-cream-100 border border-forest-800 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Store</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full flex gap-8">
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="bg-white rounded-2xl p-4 border border-cream-200 shadow-card sticky top-24">
            <div className="text-[11px] font-bold uppercase tracking-wider text-charcoal-400 px-3 mb-2">
              Producer Portal
            </div>
            <nav className="space-y-1">
              {sellerLinks.map((link) => {
                const Icon = link.icon;
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition ${
                      isActive
                        ? 'bg-forest-800 text-white font-semibold shadow-xs'
                        : 'text-charcoal-700 hover:bg-cream-100 hover:text-forest-900'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Mobile Drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Seller navigation">
            <div className="portal-drawer-backdrop fixed inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
            <div className="portal-drawer fixed inset-y-0 left-0 w-72 bg-white p-5 shadow-elevated z-50">
              <div className="flex items-center justify-between pb-3 border-b border-cream-200 mb-4">
                <span className="font-bold text-sm text-forest-950">Seller Navigation</span>
                <button onClick={() => setSidebarOpen(false)} aria-label="Close seller navigation">
                  <X className="w-5 h-5 text-charcoal-500" />
                </button>
              </div>
              <nav className="space-y-1">
                {sellerLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium ${
                        isActive ? 'bg-forest-800 text-white font-semibold' : 'text-charcoal-700 hover:bg-cream-100'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{link.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>
        )}

        <main className="portal-main flex-1 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

