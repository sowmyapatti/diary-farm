import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Users,
  ShieldCheck,
  Tractor,
  Store,
  Bike,
  Building2,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Lock,
  Layers,
  ChevronRight,
  ExternalLink,
  Info,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { UserRole } from '../../types';

interface PortalCardConfig {
  id: UserRole;
  name: string;
  badge: string;
  targetPath: string;
  userPersona: string;
  roleDescription: string;
  icon: React.ElementType;
  themeColor: {
    bgLight: string;
    border: string;
    badgeBg: string;
    badgeText: string;
    iconBg: string;
    iconColor: string;
    buttonBg: string;
  };
  features: string[];
  primaryMetrics: { label: string; value: string }[];
}

export const PortalsHub: React.FC = () => {
  const { role: currentRole, user, loginAs } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState<UserRole>(currentRole);

  const portals: PortalCardConfig[] = [
    {
      id: 'customer',
      name: 'Household Customer Portal',
      badge: 'B2C Subscribers',
      targetPath: '/customer/dashboard',
      userPersona: 'Anita Rao (Subscribed Resident)',
      roleDescription:
        'Explore sample product orders, subscription controls, delivery preferences, and account tools.',
      icon: Users,
      themeColor: {
        bgLight: 'bg-forest-50',
        border: 'border-forest-200',
        badgeBg: 'bg-forest-100',
        badgeText: 'text-forest-800',
        iconBg: 'bg-forest-700',
        iconColor: 'text-white',
        buttonBg: 'bg-forest-800 hover:bg-forest-900',
      },
      features: [
        'Pause & Resume Milk Subscriptions',
        'Manage sample delivery preferences',
        'Review simulated payment activity',
        'Explore order tracking screens',
      ],
      primaryMetrics: [
        { label: 'Sample active plans', value: '2 subscriptions' },
        { label: 'Sample next delivery', value: 'Illustrative' },
      ],
    },
    {
      id: 'admin',
      name: 'Operations & Platform Admin',
      badge: 'Super Admin',
      targetPath: '/admin/dashboard',
      userPersona: 'Rajesh Varma (Platform Administrator)',
      roleDescription:
        'Review sample catalog, inventory, order, partner, and reporting workflows.',
      icon: ShieldCheck,
      themeColor: {
        bgLight: 'bg-charcoal-50',
        border: 'border-charcoal-200',
        badgeBg: 'bg-charcoal-100',
        badgeText: 'text-charcoal-800',
        iconBg: 'bg-charcoal-800',
        iconColor: 'text-white',
        buttonBg: 'bg-charcoal-800 hover:bg-charcoal-900',
      },
      features: [
        'Complete Product & Price Engine',
        'Telangana Route Dispatch Optimizer',
        'Seller Compliance & Milk Payouts',
        'Real-time Orders & Financial Ledger',
      ],
      primaryMetrics: [
        { label: 'Sample orders', value: '1,420 / day' },
        { label: 'Sample routes', value: '18 configured' },
      ],
    },
    {
      id: 'farm_manager',
      name: 'Farm Operations & Herd Portal',
      badge: 'Farm & Herd Hub',
      targetPath: '/farm/dashboard',
      userPersona: 'K. Venkat Reddy (Dairy Farm Supervisor)',
      roleDescription:
        'Explore sample herd, production, quality-check, feed, and batch workflows.',
      icon: Tractor,
      themeColor: {
        bgLight: 'bg-gold-50',
        border: 'border-gold-200',
        badgeBg: 'bg-gold-100',
        badgeText: 'text-charcoal-900',
        iconBg: 'bg-gold-600',
        iconColor: 'text-white',
        buttonBg: 'bg-forest-700 hover:bg-forest-800',
      },
      features: [
        'Sample animal and herd records',
        'Production and collection views',
        'Example quality-check records',
        'Inventory and batch workflows',
      ],
      primaryMetrics: [
        { label: 'Sample daily yield', value: '1,840 liters' },
        { label: 'Sample specifications', value: 'Illustrative' },
      ],
    },
    {
      id: 'delivery_partner',
      name: 'Delivery Driver & Fleet Partner',
      badge: 'Morning Fleet',
      targetPath: '/delivery/dashboard',
      userPersona: 'Shiva Kumar (Hub Delivery Partner)',
      roleDescription:
        'Explore assigned-task, route, delivery-status, and earnings screens using sample data.',
      icon: Bike,
      themeColor: {
        bgLight: 'bg-fresh-50',
        border: 'border-fresh-200',
        badgeBg: 'bg-fresh-100',
        badgeText: 'text-fresh-900',
        iconBg: 'bg-fresh-700',
        iconColor: 'text-white',
        buttonBg: 'bg-fresh-700 hover:bg-forest-800',
      },
      features: [
        'Sample route and delivery tasks',
        'Delivery-status interaction',
        'Example delivery history',
        'Sample earnings and payout views',
      ],
      primaryMetrics: [
        { label: 'Sample deliveries', value: '48 drops' },
        { label: 'Sample completion', value: 'Illustrative' },
      ],
    },
    {
      id: 'seller',
      name: 'Dairy Producer & Village Society',
      badge: 'Supplier Portal',
      targetPath: '/seller/dashboard',
      userPersona: 'Balram Milk Society (Dairy Farmer Group)',
      roleDescription:
        'Review sample product, inventory, order, profile, and payout workflows.',
      icon: Store,
      themeColor: {
        bgLight: 'bg-forest-50',
        border: 'border-forest-300',
        badgeBg: 'bg-forest-200',
        badgeText: 'text-forest-900',
        iconBg: 'bg-forest-800',
        iconColor: 'text-white',
        buttonBg: 'bg-forest-800 hover:bg-forest-900',
      },
      features: [
        'Sample intake and inventory logs',
        'Example product information',
        'Payout history interface',
        'Document management screens',
      ],
      primaryMetrics: [
        { label: 'Sample weekly supply', value: '4,200 liters' },
        { label: 'Sample quality field', value: 'Illustrative' },
      ],
    },
    {
      id: 'business_buyer',
      name: 'B2B & HoReCa Commercial Buyer',
      badge: 'Commercial Buyer',
      targetPath: '/business/dashboard',
      userPersona: 'P. Srinivas (Sri Krishna Grand Hotels)',
      roleDescription:
        'Explore sample bulk catalogue, quote, order, invoice, and payment workflows.',
      icon: Building2,
      themeColor: {
        bgLight: 'bg-cream-50',
        border: 'border-cream-300',
        badgeBg: 'bg-gold-100',
        badgeText: 'text-charcoal-900',
        iconBg: 'bg-charcoal-800',
        iconColor: 'text-white',
        buttonBg: 'bg-forest-800 hover:bg-forest-900',
      },
      features: [
        'Sample bulk catalogue and quotes',
        'Invoice and order screens',
        'Payment history interface',
        'Business profile settings',
      ],
      primaryMetrics: [
        { label: 'Sample monthly volume', value: '1,500 L' },
        { label: 'Sample credit balance', value: 'Illustrative' },
      ],
    },
  ];

  const handleEnterPortal = (portal: PortalCardConfig) => {
    loginAs(portal.id);
    showToast(
      `Switched to ${portal.name}`,
      'success',
      `Active demo role set to ${portal.userPersona}`
    );
    navigate(portal.targetPath);
  };

  return (
    <div className="min-h-screen bg-cream-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-100 text-forest-800 text-xs font-bold uppercase tracking-wider border border-forest-200">
            <Sparkles className="w-3.5 h-3.5 text-forest-700" />
            <span>Quantum Dairy Unified Ecosystem</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-forest-950 tracking-tight">
            Role Portals & Management Console
          </h1>
          <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed">
            Explore the customer, business, seller, delivery, farm, and admin experiences.
            Role metrics and operations data below are illustrative.
          </p>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-gold-200 bg-gold-50 p-4 text-sm text-charcoal-800">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
          <p>
            <strong>Demo portals:</strong> The activity, performance metrics, and role details shown here are sample data—not live service information.
          </p>
        </div>

        {/* Current Active Session Info Card */}
        <div className="bg-white rounded-3xl p-6 border border-cream-300 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-forest-800 text-white font-bold flex items-center justify-center text-lg shadow-sm">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-charcoal-500 font-medium">Currently Logged In As:</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-forest-100 text-forest-800 uppercase">
                  {currentRole.replace('_', ' ')}
                </span>
              </div>
              <h2 className="text-base font-bold text-forest-950">
                {user?.name || 'Anita Rao'} • <span className="text-charcoal-500 text-xs font-normal">{user?.email}</span>
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-charcoal-500">Quick Navigation:</span>
            <button
              onClick={() => {
                const cur = portals.find((p) => p.id === currentRole);
                if (cur) navigate(cur.targetPath);
                else navigate('/customer/dashboard');
              }}
              className="px-4 py-2 rounded-xl bg-forest-800 hover:bg-forest-900 text-white text-xs font-semibold flex items-center gap-2 shadow-xs transition"
            >
              <span>Go to Active Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Portals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portals.map((portal) => {
            const Icon = portal.icon;
            const isCurrent = currentRole === portal.id;

            return (
              <div
                key={portal.id}
                className={`bg-white rounded-3xl border transition-all duration-300 hover:shadow-xl flex flex-col justify-between overflow-hidden ${
                  isCurrent ? 'ring-2 ring-forest-700 border-forest-300' : 'border-cream-300 hover:border-forest-300'
                }`}
              >
                {/* Card Header */}
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className={`p-3 rounded-2xl ${portal.themeColor.iconBg} text-white shadow-sm`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${portal.themeColor.badgeBg} ${portal.themeColor.badgeText}`}>
                      {portal.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-serif font-bold text-forest-950 leading-snug">
                      {portal.name}
                    </h3>
                    <p className="text-xs text-charcoal-500 mt-1">
                      Persona: <strong className="text-charcoal-800">{portal.userPersona}</strong>
                    </p>
                  </div>

                  <p className="text-xs text-charcoal-600 leading-relaxed min-h-[48px]">
                    {portal.roleDescription}
                  </p>

                  {/* Highlights */}
                  <div className="pt-2 border-t border-cream-200">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-charcoal-400 block mb-2">
                      Key Capabilities
                    </span>
                    <ul className="space-y-1.5 text-xs text-charcoal-700">
                      {portal.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-fresh-600 shrink-0" />
                          <span className="truncate">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Metrics Bar */}
                  <div className="pt-3 border-t border-cream-200 grid grid-cols-2 gap-2 text-center bg-cream-50/70 p-3 rounded-2xl">
                    {portal.primaryMetrics.map((metric, i) => (
                      <div key={i} className="text-left">
                        <span className="text-[10px] text-charcoal-500 block truncate">{metric.label}</span>
                        <strong className="text-xs text-forest-950 font-semibold truncate block">{metric.value}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="p-6 pt-0">
                  <button
                    onClick={() => handleEnterPortal(portal)}
                    className={`w-full py-3 px-4 rounded-xl text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-sm transition ${portal.themeColor.buttonBg}`}
                  >
                    <span>{isCurrent ? 'Enter Dashboard (Current Role)' : `Switch to ${portal.name}`}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust & Platform Compliance Footer Note */}
        <div className="bg-forest-950 text-cream-200 rounded-3xl p-8 border border-forest-900 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl text-center md:text-left">
            <h4 className="text-white font-serif font-bold text-lg">
              Enterprise Role-Based Access Control (RBAC)
            </h4>
            <p className="text-xs text-cream-300 leading-relaxed">
              Every portal is segregated with scoped permissions, isolated state adaptors,
              and dedicated telemetry designed for farm staff, delivery fleets, business procurement,
              and household subscribers.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/products"
              className="px-4 py-2.5 rounded-xl bg-cream-100 hover:bg-cream-200 text-forest-950 text-xs font-semibold transition"
            >
              Browse Consumer Store
            </Link>
            <Link
              to="/contact"
              className="px-4 py-2.5 rounded-xl border border-forest-700 hover:bg-forest-900 text-white text-xs font-semibold transition"
            >
              Support & Help Desk
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
export default PortalsHub;

