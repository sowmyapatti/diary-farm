import React, { useState } from 'react';
import { Building2, CheckCircle2, Calculator, Send, Truck, Clock, ShieldCheck } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

export const BulkOrders: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState('whole_milk');
  const [dailyVolume, setDailyVolume] = useState(30); // 30 Liters
  const [deliveryFrequency, setDeliveryFrequency] = useState('daily');

  const [businessName, setBusinessName] = useState('');
  const [gstin, setGstin] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('Madhapur');
  const [submitted, setSubmitted] = useState(false);

  const { showToast } = useNotification();

  // Pricing calculations
  const productRates: Record<string, { name: string; ratePerUnit: number; unit: string }> = {
    whole_milk: { name: 'Bulk Whole Buffalo Milk', ratePerUnit: 78, unit: 'Liter' },
    cow_milk: { name: 'Cow Milk (Bulk Can)', ratePerUnit: 84, unit: 'Liter' },
    paneer: { name: 'Fresh Malai Paneer Block', ratePerUnit: 390, unit: 'kg' },
    curd: { name: 'Homestyle Bulk Set Curd', ratePerUnit: 60, unit: 'kg' },
  };

  const selected = productRates[selectedProduct];
  // Tier discounts
  const discountTier = dailyVolume >= 100 ? 0.12 : dailyVolume >= 50 ? 0.08 : 0.04;
  const basePricePerUnit = selected.ratePerUnit * (1 - discountTier);
  const dailyTotal = Math.round(dailyVolume * basePricePerUnit);
  const monthlyTotal = Math.round(dailyTotal * (deliveryFrequency === 'daily' ? 30 : 15));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName || !phone) return;
    setSubmitted(true);
    showToast('Demo quote request saved', 'success', 'No request has been sent to a sales team.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <span className="text-xs font-bold text-forest-700 tracking-wider uppercase">
          Business orders
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-forest-950">
          Dairy ordering for businesses
        </h1>
        <p className="text-sm text-charcoal-600 leading-relaxed">
          Explore the sample bulk-order estimator and request form. Prices, discounts, delivery schedules, and product details are illustrative only.
        </p>
      </div>

      {/* Calculator & Form Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sample estimator */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-8 border border-cream-200 shadow-card space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-cream-200">
            <Calculator className="w-5 h-5 text-forest-700" />
            <h3 className="font-serif font-bold text-xl text-forest-950">
              Sample volume estimator
            </h3>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1.5">
                Select Bulk Product:
              </label>
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 bg-cream-50 font-medium focus:outline-none focus:ring-2 focus:ring-forest-700/30"
              >
                <option value="whole_milk">Bulk Whole Buffalo Milk (10L Cans)</option>
                <option value="cow_milk">Cow Milk (sample listing)</option>
                <option value="paneer">Fresh Handcrafted Malai Paneer (5kg Blocks)</option>
                <option value="curd">Homestyle Set Curd (15kg Foodgrade Tubs)</option>
              </select>
            </div>

            <div>
              <div className="flex justify-between font-semibold text-charcoal-700 mb-1.5">
                <span>Daily Requirement:</span>
                <span className="text-forest-900 font-bold">{dailyVolume} {selected.unit}s / day</span>
              </div>
              <input
                type="range"
                min={10}
                max={250}
                step={5}
                value={dailyVolume}
                onChange={(e) => setDailyVolume(Number(e.target.value))}
                className="w-full accent-forest-800 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-charcoal-400 mt-1">
                <span>10 {selected.unit}s</span>
                <span>Tier Discount: {(discountTier * 100).toFixed(0)}% Off</span>
                <span>250+ {selected.unit}s</span>
              </div>
            </div>

            <div>
              <label className="font-semibold text-charcoal-700 block mb-1.5">
                Delivery Schedule:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDeliveryFrequency('daily')}
                  className={`py-2 px-3 rounded-xl border text-center transition ${
                    deliveryFrequency === 'daily'
                      ? 'bg-forest-800 text-white font-semibold'
                      : 'bg-white text-charcoal-700 border-cream-300'
                  }`}
                >
                  Daily (30 days/mo)
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryFrequency('alternate')}
                  className={`py-2 px-3 rounded-xl border text-center transition ${
                    deliveryFrequency === 'alternate'
                      ? 'bg-forest-800 text-white font-semibold'
                      : 'bg-white text-charcoal-700 border-cream-300'
                  }`}
                >
                  Alternate Days (15 days/mo)
                </button>
              </div>
            </div>
          </div>

          {/* Calculated Output Box */}
          <div className="bg-cream-100/80 p-5 rounded-2xl border border-cream-300 space-y-3">
            <div className="flex justify-between text-xs text-charcoal-600">
              <span>Effective Rate per {selected.unit}:</span>
              <span className="font-bold text-forest-950">₹{basePricePerUnit.toFixed(1)}</span>
            </div>
            <div className="flex justify-between text-xs text-charcoal-600">
              <span>Daily Total:</span>
              <span className="font-bold text-forest-950">₹{dailyTotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-sm pt-2 border-t border-cream-300 font-semibold text-forest-950">
              <span>Estimated Monthly Spend:</span>
              <span className="text-xl font-bold text-forest-900">₹{monthlyTotal.toLocaleString('en-IN')}</span>
            </div>
            <p className="text-[11px] text-charcoal-500 italic">
              Illustrative estimate only. Confirm current products, pricing, taxes, and delivery terms directly with the business.
            </p>
          </div>
        </div>

        {/* Request Form */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-8 border border-cream-200 shadow-card">
          <div className="flex items-center gap-2 pb-4 border-b border-cream-200 mb-6">
            <Building2 className="w-5 h-5 text-forest-700" />
            <h3 className="font-serif font-bold text-xl text-forest-950">
              Request Customized B2B Quotation
            </h3>
          </div>

          {submitted ? (
            <div className="p-6 rounded-2xl bg-fresh-50 border border-fresh-200 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-fresh-600 mx-auto" />
              <h4 className="font-semibold text-forest-950 text-base">Demo form submitted</h4>
              <p className="text-xs text-charcoal-600 max-w-sm mx-auto">
                Thank you, {contactName}. This interaction is local to the demo; no quote request was sent for {businessName}.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">
                  Business / Establishment Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hyderabad Roastery Cafe / Minerva Grand"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-forest-700/30"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">
                    GSTIN (Optional for demo)
                  </label>
                  <input
                    type="text"
                    placeholder="36AAAAA0000A1Z5"
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-forest-700/30 uppercase font-mono"
                  />
                </div>

                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">
                    Contact Person Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh V."
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-forest-700/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98490 00000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-forest-700/30"
                  />
                </div>

                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">
                    Kitchen Location / Area *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Jubilee Hills Road 36"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-forest-700/30"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-forest-800 hover:bg-forest-900 text-white rounded-xl font-semibold text-xs transition shadow-card flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Demo Quote Request</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

