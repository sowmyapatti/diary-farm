import React, { useState } from 'react';
import {
  UtensilsCrossed,
  Boxes,
  FileSpreadsheet,
  ShoppingBag,
  Receipt,
  CreditCard,
  User,
  CheckCircle2,
  Clock,
  Download,
} from 'lucide-react';
import { DEMO_USERS } from '../../mock/data';
import { useNotification } from '../../context/NotificationContext';

export const BusinessDashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-cream-200">
        <div>
          <span className="text-xs font-bold text-forest-700 tracking-wider uppercase font-mono">
            HoReCa Wholesale Account
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 mt-1">
            {DEMO_USERS.business_buyer.businessName}
          </h1>
          <p className="text-xs text-charcoal-500 mt-0.5">
            GSTIN: {DEMO_USERS.business_buyer.gstin} • Daily 05:00 AM Commercial Dispatch.
          </p>
        </div>

        <span className="px-3 py-1.5 rounded-full bg-forest-100 text-forest-800 text-xs font-bold">
          Tier 1 Gold HoReCa Partner
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-2">
          <span className="text-charcoal-500">Daily Milk Intake</span>
          <div className="text-2xl font-bold text-forest-950">30 Liters / day</div>
          <span className="text-fresh-700 font-semibold">In 3x 10L Insulated Cans</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-2">
          <span className="text-charcoal-500">Available Credit Balance</span>
          <div className="text-2xl font-bold text-forest-950">₹45,000</div>
          <span className="text-forest-700 font-semibold">Net-15 payment terms</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-2">
          <span className="text-charcoal-500">Next Delivery Timing</span>
          <div className="text-2xl font-bold text-forest-950">Tomorrow 5:00 AM</div>
          <span className="text-fresh-700 font-semibold">Gachibowli Central Kitchen</span>
        </div>
      </div>
    </div>
  );
};

export const BusinessCatalogue: React.FC = () => {
  const { showToast } = useNotification();
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Wholesale Commercial Catalogue</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Bulk packs configured for cafes, restaurants, and sweetmakers.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        <div className="bg-white p-6 rounded-3xl border border-cream-200 shadow-card space-y-3">
          <h3 className="font-bold text-forest-950 text-sm">Bulk Whole Buffalo Milk (10L Can)</h3>
          <p className="text-charcoal-600">6.8% Fat unskimmed buffalo milk for tea counters, coffee frothing & curd.</p>
          <div className="flex justify-between items-baseline pt-2">
            <span className="font-bold text-forest-950 text-base">₹780.00 / Can</span>
            <button
              onClick={() => showToast('10L Can added to commercial order', 'success')}
              className="px-3 py-1.5 rounded-lg bg-forest-800 text-white font-semibold"
            >
              Add to Daily Order
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-cream-200 shadow-card space-y-3">
          <h3 className="font-bold text-forest-950 text-sm">Bulk Malai Paneer (5kg Vacuum Block)</h3>
          <p className="text-charcoal-600">Velvety artisanal paneer for curries, tikka, and vegetarian appetizers.</p>
          <div className="flex justify-between items-baseline pt-2">
            <span className="font-bold text-forest-950 text-base">₹1,950.00 / Block</span>
            <button
              onClick={() => showToast('5kg Paneer block added to order', 'success')}
              className="px-3 py-1.5 rounded-lg bg-forest-800 text-white font-semibold"
            >
              Add to Daily Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const BusinessQuotes: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Contracted Price Quotes</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Annual volume rate commitments.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card text-xs space-y-2">
        <div className="flex justify-between items-center pb-2 border-b border-cream-200">
          <span className="font-bold text-forest-950 text-sm">Contract #B2B-HYD-2026-04</span>
          <span className="px-2.5 py-1 rounded-full bg-fresh-100 text-fresh-800 font-bold text-[10px]">
            ACTIVE CONTRACT
          </span>
        </div>
        <p className="text-charcoal-600">Fixed rate: ₹78/L for whole milk • Valid through October 2027.</p>
      </div>
    </div>
  );
};

export const BusinessOrders: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Bulk Supply Orders</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Commercial dispatches to your kitchen locations.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card text-xs space-y-2">
        <div className="flex justify-between items-center pb-2 border-b border-cream-200">
          <span className="font-bold text-forest-950">ORD-B2B-1028 • 30 Liters</span>
          <span className="px-2 py-0.5 rounded-full bg-fresh-100 text-fresh-800 font-bold text-[10px]">
            DELIVERED 05:40 AM TODAY
          </span>
        </div>
        <p className="text-charcoal-600">Location: Sri Krishna Grand Cyber Towers Branch • Signed by: Head Chef Mohan</p>
      </div>
    </div>
  );
};

export const BusinessInvoices: React.FC = () => {
  const { showToast } = useNotification();
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">GST Tax Invoices</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Compliant B2B invoices with input tax credit (ITC).</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card text-xs flex justify-between items-center">
        <div>
          <span className="font-mono font-bold text-forest-950 text-sm">INV-2026-B2B-089</span>
          <p className="text-charcoal-500">Period: Oct 01 – Oct 15, 2026 • Amount: ₹35,100.00 (GST: ₹1,755.00)</p>
        </div>
        <button
          onClick={() => showToast('Simulated PDF invoice downloaded.', 'info')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-forest-800 text-white font-semibold"
        >
          <Download className="w-3.5 h-3.5" />
          <span>PDF Invoice</span>
        </button>
      </div>
    </div>
  );
};

export const BusinessPayments: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Commercial Credit & Payments</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Net-15 revolving credit balance and RTGS bank transfer details.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card text-xs space-y-3">
        <div className="flex justify-between items-center pb-2 border-b border-cream-200">
          <span className="font-bold text-forest-950 text-sm">Credit Terms: Net 15 Days</span>
          <span className="text-fresh-700 font-bold">Good Standing</span>
        </div>
        <p className="text-charcoal-600">RTGS Bank: HDFC Bank Jubilee Hills Branch • IFSC: HDFC0000120</p>
      </div>
    </div>
  );
};

export const BusinessProfile: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Corporate Buyer Profile</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Business registration details and delivery gate instructions.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card max-w-xl text-xs space-y-3">
        <div>
          <span className="text-charcoal-500 block">Establishment:</span>
          <span className="font-bold text-forest-950 text-sm">{DEMO_USERS.business_buyer.businessName}</span>
        </div>
        <div>
          <span className="text-charcoal-500 block">GSTIN:</span>
          <span className="font-mono font-semibold">{DEMO_USERS.business_buyer.gstin}</span>
        </div>
        <div>
          <span className="text-charcoal-500 block">Delivery Dock:</span>
          <span className="text-charcoal-800">Rear Service Gate 2, Cyber Towers Main Road, Madhapur, Hyderabad</span>
        </div>
      </div>
    </div>
  );
};

