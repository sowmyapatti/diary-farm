import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ShoppingBag,
  User as UserIcon,
  MapPin,
  Menu,
  X,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Sparkles,
  Compass,
  Search,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useDeliveryArea } from '../../context/DeliveryAreaContext';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const location = useLocation();

  const { itemCount } = useCart();
  const { user, role, logout } = useAuth();
  const { currentPincode, currentZone } = useDeliveryArea();

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Our Farm', path: '/our-farm' },
    { label: 'Products', path: '/products' },
    { label: 'Our Process', path: '/quality-and-safety' },
    { label: 'Business Orders', path: '/bulk-orders' },
    { label: 'Contact', path: '/contact' },
  ];

  // Map portal route based on current demo role
  const portalRoutes: Record<string, { label: string; path: string }> = {
    customer: { label: 'Customer Portal', path: '/customer/dashboard' },
    admin: { label: 'Admin Portal', path: '/admin/dashboard' },
    farm_manager: { label: 'Farm Portal', path: '/farm/dashboard' },
    seller: { label: 'Seller Portal', path: '/seller/dashboard' },
    delivery_partner: { label: 'Delivery Portal', path: '/delivery/dashboard' },
    business_buyer: { label: 'Business Portal', path: '/business/dashboard' },
  };

  const activePortal = portalRoutes[role];

  return (
    <header className="sticky top-0 z-40 bg-cream-100/90 backdrop-blur-xl border-b border-cream-300/70 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center gap-6">
            <BrandLogo showTagline={false} size="sm" />

            {/* Location Pill */}
            <Link
              to="/delivery-areas"
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cream-100 hover:bg-cream-200 text-charcoal-700 text-xs font-medium border border-cream-300 transition"
              title="Change Delivery Area"
            >
              <MapPin className="w-3.5 h-3.5 text-forest-700" />
              <span>
                Deliver to: <strong className="text-forest-900">{currentPincode}</strong> ({currentZone ? currentZone.city : 'Telangana'})
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`primary-nav-link px-3 py-2 rounded-lg text-sm font-medium transition ${
                    isActive
                      ? 'text-forest-800 bg-forest-50 font-semibold'
                      : 'text-charcoal-700 hover:text-forest-800 hover:bg-cream-100'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-1 sm:space-x-3">
            <Link
              to="/products"
              className="hidden sm:flex p-2.5 rounded-xl text-forest-900 hover:bg-cream-200 transition"
              aria-label="Search products"
              title="Search products"
            >
              <Search className="w-5 h-5" />
            </Link>

            {/* Direct Portal Directory Button */}
            <Link
              to="/portals"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-cream-300 text-xs font-semibold text-forest-900 bg-cream-50 hover:bg-forest-50 hover:border-forest-200 transition"
              title="Access all role portals"
            >
              <Compass className="w-3.5 h-3.5 text-forest-700" />
              <span className="hidden sm:inline">Portals</span>
            </Link>

            {/* Portal Shortcut Pill (if logged in) */}
            {activePortal && (
              <Link
                to={activePortal.path}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-forest-50 hover:bg-forest-100 border border-forest-200 text-forest-800 text-xs font-semibold transition"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-forest-700" />
                <span>{activePortal.label}</span>
              </Link>
            )}

            {/* Cart Button */}
            <Link
              to="/cart"
              className="relative p-2.5 rounded-xl text-forest-900 hover:bg-cream-100 transition flex items-center justify-center border border-transparent hover:border-cream-300"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5 text-forest-900" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-fresh-600 text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* User Account Menu */}
            <div className="relative">
              {user ? (
                <div>
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 p-1.5 rounded-xl border border-cream-300 hover:bg-cream-100 transition"
                  >
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-7 h-7 rounded-lg object-cover ring-1 ring-forest-600/30"
                      />
                    ) : (
                      <div className="w-7 h-7 rounded-lg bg-forest-800 text-white flex items-center justify-center text-xs font-bold">
                        {user.name.charAt(0)}
                      </div>
                    )}
                    <span className="hidden md:inline text-xs font-medium text-charcoal-800 max-w-[100px] truncate">
                      {user.name}
                    </span>
                    <ChevronDown className="w-3.5 h-3.5 text-charcoal-400" />
                  </button>

                  {/* Dropdown */}
                  {userDropdownOpen && (
                    <div
                      className="user-dropdown-enter absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-elevated border border-cream-200 py-2 z-50 text-xs"
                      onMouseLeave={() => setUserDropdownOpen(false)}
                    >
                      <div className="px-4 py-2 border-b border-cream-200">
                        <p className="font-semibold text-charcoal-900 text-sm">{user.name}</p>
                        <p className="text-charcoal-500 text-[11px]">{user.email}</p>
                        <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-forest-100 text-forest-800 uppercase tracking-wider">
                          Role: {role.replace('_', ' ')}
                        </span>
                      </div>

                      <div className="py-1">
                        <Link
                          to={activePortal?.path || '/customer/dashboard'}
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-charcoal-700 hover:bg-cream-100 hover:text-forest-900 font-medium"
                        >
                          <LayoutDashboard className="w-4 h-4 text-forest-700" />
                          <span>Go to Dashboard</span>
                        </Link>
                        <Link
                          to="/customer/subscriptions"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-charcoal-700 hover:bg-cream-100 hover:text-forest-900 font-medium"
                        >
                          <Sparkles className="w-4 h-4 text-forest-700" />
                          <span>My Milk Subscriptions</span>
                        </Link>
                        <Link
                          to="/customer/orders"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-charcoal-700 hover:bg-cream-100 hover:text-forest-900 font-medium"
                        >
                          <ShoppingBag className="w-4 h-4 text-forest-700" />
                          <span>Order History & Tracking</span>
                        </Link>
                      </div>

                      <div className="border-t border-cream-200 pt-1">
                        <button
                          onClick={() => {
                            logout();
                            setUserDropdownOpen(false);
                          }}
                          className="w-full flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 text-left font-medium"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-forest-800 hover:bg-forest-900 text-white text-xs font-semibold transition shadow-xs"
                >
                  <UserIcon className="w-3.5 h-3.5" />
                  <span>Sign In</span>
                </Link>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl text-charcoal-700 hover:bg-cream-100 transition"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="primary-mobile-navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div id="primary-mobile-navigation" className="nav-drawer-enter xl:hidden border-t border-cream-200 bg-white px-4 pt-3 pb-6 shadow-card">
          <div className="mb-4">
            <Link
              to="/delivery-areas"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-cream-100 text-xs font-medium text-charcoal-800"
            >
              <MapPin className="w-4 h-4 text-forest-700" />
              <span>Deliver to: {currentPincode} ({currentZone?.areaName || 'Telangana'})</span>
            </Link>
          </div>

          <div className="space-y-1 mb-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                  location.pathname === link.path
                    ? 'bg-forest-50 text-forest-800 font-semibold'
                    : 'text-charcoal-700 hover:bg-cream-100'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-cream-200 space-y-2">
            <div className="flex items-center justify-between px-3">
              <span className="text-xs font-semibold text-charcoal-500 uppercase tracking-wider">
                Role Portals
              </span>
              <Link
                to="/portals"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[11px] font-semibold text-forest-700 hover:underline"
              >
                View Hub →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <Link
                to="/customer/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded bg-cream-50 hover:bg-cream-100 border border-cream-200 text-forest-900"
              >
                Customer Portal
              </Link>
              <Link
                to="/admin/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded bg-cream-50 hover:bg-cream-100 border border-cream-200 text-forest-900"
              >
                Admin Portal
              </Link>
              <Link
                to="/farm/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded bg-cream-50 hover:bg-cream-100 border border-cream-200 text-forest-900"
              >
                Farm Operations
              </Link>
              <Link
                to="/delivery/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded bg-cream-50 hover:bg-cream-100 border border-cream-200 text-forest-900"
              >
                Delivery Partner
              </Link>
              <Link
                to="/seller/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded bg-cream-50 hover:bg-cream-100 border border-cream-200 text-forest-900"
              >
                Seller & Producer
              </Link>
              <Link
                to="/business/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded bg-cream-50 hover:bg-cream-100 border border-cream-200 text-forest-900"
              >
                Business Buyer
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

