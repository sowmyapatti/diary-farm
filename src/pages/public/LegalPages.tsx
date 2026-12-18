import React from 'react';
import { ShieldCheck, Truck, RotateCcw, FileText, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-charcoal-600 hover:text-forest-900">
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </Link>

      <div className="space-y-3 pb-6 border-b border-cream-200">
        <span className="text-xs font-bold text-forest-700 tracking-wider uppercase">Legal & Compliance</span>
        <h1 className="text-3xl font-serif font-bold text-forest-950">Privacy Policy</h1>
        <p className="text-xs text-charcoal-500">Effective Date: October 2026 • Applicable for Quantum Dairy Farm</p>
      </div>

      <div className="space-y-6 text-xs text-charcoal-700 leading-relaxed bg-white p-8 rounded-3xl border border-cream-200 shadow-card">
        <section className="space-y-2">
          <h2 className="text-sm font-bold text-forest-950">1. Information We Collect</h2>
          <p>
            When you register, place orders, or subscribe to dairy deliveries with Quantum Dairy Farm, we collect your name, phone number, delivery address, postal pin code, email address, and delivery preferences. Payment information is securely processed via certified Indian payment gateways; we never store raw debit/credit card numbers or UPI MPINs on our servers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-forest-950">2. How We Use Your Data</h2>
          <p>
            Your information is used strictly to fulfill early morning dairy deliveries, send WhatsApp / SMS delivery alerts, manage subscription schedules, verify address serviceability in Telangana clusters, and respond to customer service requests.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-forest-950">3. Data Sharing & Third Parties</h2>
          <p>
            We do not sell, rent, or trade your personal data with third-party advertisers. Your address and phone number are shared solely with our dedicated delivery partners and route drivers to successfully drop morning orders at your doorstep.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-forest-950">4. Contact Grievance Officer</h2>
          <p>
            For any queries regarding privacy practices or data removal, contact our Grievance Officer at privacy@quantumdairy.com or via mail at: Plot 120, Road 36, Jubilee Hills, Hyderabad, Telangana 500033.
          </p>
        </section>
      </div>
    </div>
  );
};

export const TermsOfService: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-charcoal-600 hover:text-forest-900">
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </Link>

      <div className="space-y-3 pb-6 border-b border-cream-200">
        <span className="text-xs font-bold text-forest-700 tracking-wider uppercase">Terms & Agreement</span>
        <h1 className="text-3xl font-serif font-bold text-forest-950">Terms of Service</h1>
        <p className="text-xs text-charcoal-500">Effective Date: October 2026 • Quantum Dairy Farm Pvt. Ltd.</p>
      </div>

      <div className="space-y-6 text-xs text-charcoal-700 leading-relaxed bg-white p-8 rounded-3xl border border-cream-200 shadow-card">
        <section className="space-y-2">
          <h2 className="text-sm font-bold text-forest-950">1. Acceptance of Terms</h2>
          <p>
            This page is illustrative demo content and is not a live contract or a substitute for the terms of an operating service.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-forest-950">2. Subscriptions & Cutoff Times</h2>
          <p>
            Subscription controls and cutoff times shown in this demonstration are examples only. No real subscription or delivery is created.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-forest-950">3. Bottle Deposits & Hygiene Protocol</h2>
          <p>
            Product, packaging, deposit, and return information shown in the demo catalogue is not an active commercial offer.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-forest-950">4. Demo Disclaimer</h2>
          <p>
            Product, pricing, delivery, application, account, and review data are simulated. No live order, payment, or application is processed.
          </p>
        </section>
      </div>
    </div>
  );
};

export const ShippingDelivery: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-charcoal-600 hover:text-forest-900">
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </Link>

      <div className="space-y-3 pb-6 border-b border-cream-200">
        <span className="text-xs font-bold text-forest-700 tracking-wider uppercase">Delivery information</span>
        <h1 className="text-3xl font-serif font-bold text-forest-950">Shipping & Delivery Policy</h1>
        <p className="text-xs text-charcoal-500">Illustrative delivery details for the demo experience</p>
      </div>

      <div className="space-y-6 text-xs text-charcoal-700 leading-relaxed bg-white p-8 rounded-3xl border border-cream-200 shadow-card">
        <section className="space-y-2">
          <h2 className="text-sm font-bold text-forest-950">1. Delivery Hours & Slots</h2>
          <p>
            Delivery slots and preferences displayed in this demo are examples only and do not confirm a delivery schedule.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-forest-950">2. Serviceable Telangana Zones</h2>
          <p>
            The PIN checker and listed zones use sample configuration data. Check any current coverage directly with the business before placing an order.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-forest-950">3. Delivery Fees</h2>
          <p>
            Any delivery fees shown in the storefront or checkout are sample values and are not active pricing.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-forest-950">4. Delivery information</h2>
          <p>
            Product handling and delivery information in this demonstration is illustrative and does not guarantee a particular service level.
          </p>
        </section>
      </div>
    </div>
  );
};

export const RefundCancellation: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-charcoal-600 hover:text-forest-900">
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </Link>

      <div className="space-y-3 pb-6 border-b border-cream-200">
        <span className="text-xs font-bold text-forest-700 tracking-wider uppercase">Customer Protection</span>
        <h1 className="text-3xl font-serif font-bold text-forest-950">Refund & Cancellation Policy</h1>
        <p className="text-xs text-charcoal-500">Illustrative information; no real orders or refunds are processed</p>
      </div>

      <div className="space-y-6 text-xs text-charcoal-700 leading-relaxed bg-white p-8 rounded-3xl border border-cream-200 shadow-card">
        <section className="space-y-2">
          <h2 className="text-sm font-bold text-forest-950">1. Customer issue workflow</h2>
          <p>
            This demo does not process orders, refunds, replacements, or wallet credits. Contact the business directly for any current customer-protection terms.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-forest-950">2. Subscription Cancellation & Pause</h2>
          <p>
            Subscription controls and payment balances shown in the customer portal are simulated. No real subscription cancellation or refund is processed.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-forest-950">3. Non-Returnable Items</h2>
          <p>
            Return and food-safety requirements depend on the actual product and applicable terms. This demo page does not establish a live returns policy.
          </p>
        </section>
      </div>
    </div>
  );
};

