import React, { useState } from 'react';
import { Bike, CheckCircle2, Send, Clock, IndianRupee, ShieldCheck } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

export const BecomeDeliveryPartner: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    vehicleType: 'electric_scooter',
    preferredCluster: 'Madhapur',
    hasSmartphone: 'yes',
    hasDrivingLicense: 'yes',
  });

  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useNotification();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) return;
    setSubmitted(true);
    showToast(
      'Demo application submitted',
      'success',
      'No application has been sent to a hiring team.'
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold text-forest-700 tracking-wider uppercase">
          Delivery partner portal
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-forest-950">
          Explore delivery partner opportunities
        </h1>
        <p className="text-sm text-charcoal-600 leading-relaxed">
          Learn about the delivery partner experience and explore the mobile-first tools included in this demo. Schedules, earnings, and opportunities are not live offers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-cream-200 shadow-card text-center">
          <Clock className="w-8 h-8 text-forest-700 mx-auto mb-2" />
          <h4 className="font-semibold text-sm text-forest-950">Route information</h4>
          <p className="text-xs text-charcoal-500 mt-1">Review how assigned tasks and routes appear in the demo portal.</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-cream-200 shadow-card text-center">
          <IndianRupee className="w-8 h-8 text-forest-700 mx-auto mb-2" />
          <h4 className="font-semibold text-sm text-forest-950">Earnings overview</h4>
          <p className="text-xs text-charcoal-500 mt-1">Earnings and payout figures in the portal are sample data.</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-cream-200 shadow-card text-center">
          <ShieldCheck className="w-8 h-8 text-forest-700 mx-auto mb-2" />
          <h4 className="font-semibold text-sm text-forest-950">Partner profile</h4>
          <p className="text-xs text-charcoal-500 mt-1">Explore profile and onboarding screens in the demonstration.</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-cream-200 shadow-card">
        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <CheckCircle2 className="w-16 h-16 text-fresh-600 mx-auto" />
            <h3 className="text-2xl font-serif font-bold text-forest-950">
              Demo application complete
            </h3>
            <p className="text-xs text-charcoal-600 max-w-md mx-auto leading-relaxed">
              Thank you, {formData.fullName}. This form is a demonstration; your details were not sent to a route operations team.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <h3 className="font-serif font-bold text-lg text-forest-950 pb-3 border-b border-cream-200">
              Delivery Partner Application Form
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">
                  Full Legal Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Shiva Kumar"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-forest-700/30"
                />
              </div>

              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">
                  Mobile Number (WhatsApp Enabled) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 88970 00000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-forest-700/30"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">
                  Vehicle Type Owned
                </label>
                <select
                  value={formData.vehicleType}
                  onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 bg-cream-50 focus:outline-none"
                >
                  <option value="electric_scooter">Electric Two-Wheeler (EV)</option>
                  <option value="petrol_motorcycle">Motorcycle / Scooter</option>
                  <option value="commercial_van">Commercial Mini-Van (Tata Ace / Eeco)</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">
                  Preferred Delivery Hub & Cluster
                </label>
                <select
                  value={formData.preferredCluster}
                  onChange={(e) => setFormData({ ...formData, preferredCluster: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 bg-cream-50 focus:outline-none"
                >
                  <option value="Madhapur">Madhapur & Kondapur Hub</option>
                  <option value="Gachibowli">Gachibowli & Financial District</option>
                  <option value="Banjara Hills">Banjara Hills & Jubilee Hills</option>
                  <option value="Kukatpally">Kukatpally & Miyapur</option>
                  <option value="Secunderabad">Secunderabad & Begumpet</option>
                  <option value="Chevella">Chevella & Shankarpally</option>
                </select>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 bg-forest-800 hover:bg-forest-900 text-white rounded-xl font-semibold text-xs transition shadow-card flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Demo Application</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

