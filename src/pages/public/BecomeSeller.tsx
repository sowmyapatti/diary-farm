import React, { useState } from 'react';
import { Store, CheckCircle2, Send, HelpCircle, ShieldCheck } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

export const BecomeSeller: React.FC = () => {
  const [formData, setFormData] = useState({
    societyName: '',
    leadFarmer: '',
    phone: '',
    district: 'Rangareddy',
    mandal: 'Chevella',
    cowCount: '15',
    buffaloCount: '10',
    dailyVolumeLiters: '220',
    chillingFacility: 'no',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useNotification();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.societyName || !formData.phone) return;
    setSubmitted(true);
    showToast(
      'Supplier Application Received',
      'success',
      'Our procurement veterinarian will schedule a herd inspection within 48 hours.'
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold text-forest-700 tracking-wider uppercase">
          Empowering Telangana Dairy Producers
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-forest-950">
          Partner with Quantum Dairy Farm
        </h1>
        <p className="text-sm text-charcoal-600 leading-relaxed">
          We ensure fair, transparent Fat & SNF electronic testing, free veterinary advisory, bulk feed procurement subsidies, and weekly direct bank settlements for dairy farmers across Telangana.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-cream-200 shadow-card">
        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <CheckCircle2 className="w-16 h-16 text-fresh-600 mx-auto" />
            <h3 className="text-2xl font-serif font-bold text-forest-950">
              Application Successfully Submitted
            </h3>
            <p className="text-xs text-charcoal-600 max-w-md mx-auto leading-relaxed">
              Thank you, {formData.leadFarmer}. Your application for <strong>{formData.societyName}</strong> has been logged into the Quantum Milk Procurement System. Our cluster officer will reach you at {formData.phone}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 text-xs">
            <h3 className="font-serif font-bold text-lg text-forest-950 pb-3 border-b border-cream-200">
              Dairy Farm / Society Onboarding Form
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">
                  Farm / Producer Society Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Balram Farmer Milk Producer Org"
                  value={formData.societyName}
                  onChange={(e) => setFormData({ ...formData, societyName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-forest-700/30"
                />
              </div>

              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">
                  Lead Representative / Farmer Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Venkat Rao"
                  value={formData.leadFarmer}
                  onChange={(e) => setFormData({ ...formData, leadFarmer: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-forest-700/30"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">
                  Primary Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 94400 00000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-forest-700/30"
                />
              </div>

              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">
                  District in Telangana
                </label>
                <select
                  value={formData.district}
                  onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 bg-cream-50 focus:outline-none"
                >
                  <option value="Rangareddy">Rangareddy</option>
                  <option value="Medchal-Malkajgiri">Medchal-Malkajgiri</option>
                  <option value="Sangareddy">Sangareddy</option>
                  <option value="Vikarabad">Vikarabad</option>
                  <option value="Yadadri Bhuvanagiri">Yadadri Bhuvanagiri</option>
                  <option value="Other">Other Telangana District</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">
                  Mandal / Village
                </label>
                <input
                  type="text"
                  placeholder="e.g. Shankarpally / Chevella"
                  value={formData.mandal}
                  onChange={(e) => setFormData({ ...formData, mandal: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">
                  Number of Cows
                </label>
                <input
                  type="number"
                  value={formData.cowCount}
                  onChange={(e) => setFormData({ ...formData, cowCount: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">
                  Number of Buffaloes
                </label>
                <input
                  type="number"
                  value={formData.buffaloCount}
                  onChange={(e) => setFormData({ ...formData, buffaloCount: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">
                  Est. Daily Yield (Liters)
                </label>
                <input
                  type="number"
                  value={formData.dailyVolumeLiters}
                  onChange={(e) => setFormData({ ...formData, dailyVolumeLiters: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 bg-forest-800 hover:bg-forest-900 text-white rounded-xl font-semibold text-xs transition shadow-card flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Supplier Application</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

