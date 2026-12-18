import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Layers,
  Boxes,
  Factory,
  ShoppingBag,
  Users,
  Store,
  Bike,
  MapPin,
  Navigation,
  CalendarDays,
  CreditCard,
  RotateCcw,
  TicketPercent,
  Star,
  LifeBuoy,
  BarChart3,
  ShieldCheck,
  Settings,
  ClipboardList,
  Menu,
  X,
  Bell,
  Search,
  ExternalLink,
} from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { DemoDisclaimerBanner } from '../common/DemoDisclaimerBanner';
import { useAuth } from '../../context/AuthContext';

export const AdminLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  const navGroups = [
    {
      title: 'Operations & Catalog',
      items: [
        { label: 'Admin Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
        { label: 'Dairy Products', path: '/admin/products', icon: Package },
        { label: 'Categories', path: '/admin/categories', icon: Layers },
        { label: 'Stock & Inventory', path: '/admin/inventory', icon: Boxes },
        { label: 'Farm Production', path: '/admin/production', icon: Factory },
      ],
    },
    {
      title: 'Orders & Logistics',
      items: [
        { label: 'Orders & Dispatches', path: '/admin/orders', icon: ShoppingBag },
        { label: 'Milk Subscriptions', path: '/admin/subscriptions', icon: CalendarDays },
        { label: 'Delivery Zones', path: '/admin/delivery-zones', icon: MapPin },
        { label: 'Delivery Routes', path: '/admin/routes', icon: Navigation },
        { label: 'Delivery Partners', path: '/admin/delivery-partners', icon: Bike },
      ],
    },
    {
      title: 'Partners & Customers',
      items: [
        { label: 'Customer Base', path: '/admin/customers', icon: Users },
        { label: 'Sellers & Societies', path: '/admin/sellers', icon: Store },
        { label: 'Customer Reviews', path: '/admin/reviews', icon: Star },
        { label: 'Support Tickets', path: '/admin/support', icon: LifeBuoy },
      ],
    },
    {
      title: 'Finance & Growth',
      items: [
        { label: 'Payments & Gateway', path: '/admin/payments', icon: CreditCard },
        { label: 'Refund Requests', path: '/admin/refunds', icon: RotateCcw },
        { label: 'Promos & Coupons', path: '/admin/coupons', icon: TicketPercent },
        { label: 'Analytics & Reports', path: '/admin/reports', icon: BarChart3 },
      ],
    },
    {
      title: 'System & Security',
      items: [
        { label: 'Roles & Access', path: '/admin/roles', icon: ShieldCheck },
        { label: 'Platform Settings', path: '/admin/settings', icon: Settings },
        { label: 'System Audit Logs', path: '/admin/audit-logs', icon: ClipboardList },
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-cream-50">
      <DemoDisclaimerBanner />

      {/* Admin Topbar */}
      <header className="bg-forest-950 text-white border-b border-forest-900 sticky top-0 z-30 shadow-sm">
        <div className="px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label={sidebarOpen ? 'Close admin navigation' : 'Open admin navigation'}
              aria-expanded={sidebarOpen}
              className="lg:hidden p-2 rounded-lg text-cream-200 hover:bg-forest-900"
            >
              <Menu className="w-5 h-5" />
            </button>
            <BrandLogo light={true} size="sm" />
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-forest-900 text-fresh-300 text-xs font-mono border border-forest-800">
              <span className="w-2 h-2 rounded-full bg-fresh-400"></span>
              Platform Admin Console
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/"
              target="_blank"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-forest-900 hover:bg-forest-800 text-cream-200 text-xs font-medium border border-forest-800 transition"
            >
              <span>Public Storefront</span>
              <ExternalLink className="w-3 h-3 text-cream-400" />
            </Link>

            <div className="flex items-center gap-3 pl-2 border-l border-forest-800">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-semibold text-white">{user?.name || 'Rajesh Varma'}</p>
                <p className="text-[10px] text-cream-300">Operations Director</p>
              </div>
              <img
                src={user?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80'}
                alt="Admin"
                className="w-8 h-8 rounded-lg object-cover ring-1 ring-fresh-400"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar Desktop */}
        <aside className="hidden lg:block w-72 bg-white border-r border-cream-300 shrink-0 h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto">
          <div className="p-4 space-y-6">
            {navGroups.map((group, idx) => (
              <div key={idx}>
                <div className="text-[10px] uppercase font-bold tracking-wider text-charcoal-400 px-3 mb-2">
                  {group.title}
                </div>
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition ${
                          isActive
                            ? 'bg-forest-800 text-white font-semibold shadow-xs'
                            : 'text-charcoal-700 hover:bg-cream-100 hover:text-forest-900'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Mobile Drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin navigation">
            <div className="portal-drawer-backdrop fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
            <div className="portal-drawer fixed inset-y-0 left-0 w-80 bg-white p-4 shadow-elevated z-50 overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-cream-200 mb-4">
                <span className="font-bold text-forest-950 text-sm">Admin Navigation</span>
                <button onClick={() => setSidebarOpen(false)} aria-label="Close admin navigation" className="p-1 text-charcoal-500">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-6">
                {navGroups.map((group, idx) => (
                  <div key={idx}>
                    <div className="text-[10px] uppercase font-bold tracking-wider text-charcoal-400 px-3 mb-2">
                      {group.title}
                    </div>
                    <div className="space-y-1">
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                          <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setSidebarOpen(false)}
                            className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium ${
                              isActive
                                ? 'bg-forest-800 text-white font-semibold'
                                : 'text-charcoal-700 hover:bg-cream-100'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Admin Content Area */}
        <main className="portal-main flex-1 min-w-0 p-6 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

