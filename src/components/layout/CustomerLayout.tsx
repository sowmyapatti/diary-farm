import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  MapPin,
  ShoppingBag,
  CalendarDays,
  CreditCard,
  Heart,
  HelpCircle,
  Menu,
  X,
  LogOut,
  ArrowLeft,
  ChevronRight,
} from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { DemoDisclaimerBanner } from '../common/DemoDisclaimerBanner';
import { useAuth } from '../../context/AuthContext';

export const CustomerLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  const links = [
    { label: 'Overview', path: '/customer/dashboard', icon: LayoutDashboard },
    { label: 'Subscriptions', path: '/customer/subscriptions', icon: CalendarDays },
    { label: 'Orders & Tracking', path: '/customer/orders', icon: ShoppingBag },
    { label: 'Delivery Addresses', path: '/customer/addresses', icon: MapPin },
    { label: 'Payment Methods', path: '/customer/payments', icon: CreditCard },
    { label: 'Saved Wishlist', path: '/customer/wishlist', icon: Heart },
    { label: 'Profile Settings', path: '/customer/profile', icon: User },
    { label: 'Help & Support', path: '/customer/support', icon: HelpCircle },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-cream-50">
      <DemoDisclaimerBanner />

      {/* Top Bar */}
      <header className="bg-white border-b border-cream-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label={sidebarOpen ? 'Close customer navigation' : 'Open customer navigation'}
              aria-expanded={sidebarOpen}
              className="lg:hidden p-2 rounded-lg text-charcoal-600 hover:bg-cream-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <BrandLogo size="sm" />
            <span className="hidden sm:inline-block text-xs font-semibold px-2.5 py-1 rounded bg-forest-100 text-forest-800 border border-forest-200">
              Customer Portal
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/products"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-cream-100 hover:bg-cream-200 text-forest-900 border border-cream-300"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Shop Products</span>
            </Link>

            <Link
              to="/"
              className="inline-flex items-center gap-1 text-xs text-charcoal-600 hover:text-forest-900 px-2 py-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Back to Store</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Body with Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full flex gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="bg-white rounded-2xl p-5 border border-cream-200 shadow-card sticky top-24">
            {/* User Info Card */}
            <div className="flex items-center gap-3 pb-5 border-b border-cream-200">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user?.name}
                  className="w-12 h-12 rounded-xl object-cover ring-2 ring-forest-500/30"
                />
              ) : (
                <div className="w-12 h-12 rounded-xl bg-forest-800 text-white font-bold flex items-center justify-center text-base">
                  {user?.name?.charAt(0) || 'A'}
                </div>
              )}
              <div className="overflow-hidden">
                <h3 className="font-semibold text-sm text-charcoal-900 truncate">
                  {user?.name || 'Anita Rao'}
                </h3>
                <p className="text-xs text-charcoal-500 truncate">{user?.phone || '+91 98490 12345'}</p>
                <span className="text-[10px] text-fresh-700 bg-fresh-50 px-2 py-0.5 rounded-full inline-block mt-0.5 font-medium">
                  Active Subscriber
                </span>
              </div>
            </div>

            {/* Nav links */}
            <nav className="mt-4 space-y-1">
              {links.map((link) => {
                const Icon = link.icon;
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition ${
                      isActive
                        ? 'bg-forest-800 text-white shadow-sm font-semibold'
                        : 'text-charcoal-700 hover:bg-cream-100 hover:text-forest-900'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 pt-4 border-t border-cream-200">
              <button
                onClick={logout}
                className="flex items-center gap-3 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 w-full rounded-xl transition"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile Sidebar Drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Customer navigation">
            <div className="portal-drawer-backdrop fixed inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
            <div className="portal-drawer fixed inset-y-0 left-0 w-72 bg-white p-5 shadow-elevated z-50 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-cream-200">
                  <BrandLogo size="sm" />
                  <button onClick={() => setSidebarOpen(false)} aria-label="Close customer navigation" className="p-1 text-charcoal-500">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <nav className="mt-4 space-y-1">
                  {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = location.pathname === link.path;
                    return (
                      <Link
                        key={link.path}
                        to={link.path}
                        onClick={() => setSidebarOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium ${
                          isActive
                            ? 'bg-forest-800 text-white font-semibold'
                            : 'text-charcoal-700 hover:bg-cream-100'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{link.label}</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>
              <button
                onClick={() => {
                  logout();
                  setSidebarOpen(false);
                }}
                className="flex items-center gap-3 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 rounded-xl"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <main className="portal-main flex-1 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

