import React, { useState } from 'react';
import { MapPin, Search, CheckCircle2, Clock, AlertTriangle, ArrowRight, Send } from 'lucide-react';
import { PinCodeChecker } from '../../components/common/PinCodeChecker';
import { TELANGANA_DELIVERY_ZONES } from '../../mock/data';
import { useNotification } from '../../context/NotificationContext';

export const DeliveryAreas: React.FC = () => {
  const [filterDistrict, setFilterDistrict] = useState('all');
  const [requestPin, setRequestPin] = useState('');
  const [requestSubmitted, setRequestSubmitted] = useState(false);

  const { showToast } = useNotification();

  const districts = ['all', 'Hyderabad', 'Rangareddy', 'Medchal-Malkajgiri', 'Upcoming Telangana Hubs'];

  const filteredZones = TELANGANA_DELIVERY_ZONES.filter((zone) => {
    if (filterDistrict === 'all') return true;
    if (filterDistrict === 'Upcoming Telangana Hubs') return zone.status === 'coming_soon';
    return zone.district.includes(filterDistrict);
  });

  const handleRequestArea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestPin) return;
    setRequestSubmitted(true);
    showToast('Demo request saved', 'success', 'No delivery-area request has been sent.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="max-w-3xl space-y-3">
        <span className="text-xs font-bold text-forest-700 tracking-wider uppercase">
          Service-area information
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-forest-950">
          Check delivery-area availability
        </h1>
        <p className="text-sm text-charcoal-600 leading-relaxed">
          Use the PIN checker to review configured demo zones in Telangana. The areas and status shown here are illustrative and do not confirm active delivery coverage.
        </p>
      </div>

      {/* Interactive PIN Checker */}
      <div className="max-w-xl">
        <PinCodeChecker />
      </div>

      {/* District Filter Pills */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {districts.map((dist) => (
            <button
              key={dist}
              onClick={() => setFilterDistrict(dist)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                filterDistrict === dist
                  ? 'bg-forest-800 text-white shadow-xs'
                  : 'bg-white hover:bg-cream-100 text-charcoal-700 border border-cream-300'
              }`}
            >
              {dist === 'all' ? 'All Delivery Zones' : dist}
            </button>
          ))}
        </div>

        {/* Zones Table */}
        <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-cream-100/70 border-b border-cream-200 text-charcoal-700 font-semibold uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-4 px-6">PIN Code</th>
                  <th className="py-4 px-6">Area & Suburb</th>
                  <th className="py-4 px-6">District / Mandal</th>
                  <th className="py-4 px-6">Demo hub</th>
                  <th className="py-4 px-6">Demo status</th>
                  <th className="py-4 px-6">Sample cutoff</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-100 text-charcoal-700">
                {filteredZones.map((zone) => (
                  <tr key={zone.pincode} className="hover:bg-cream-50/60 transition">
                    <td className="py-3.5 px-6 font-mono font-bold text-forest-950">
                      {zone.pincode}
                    </td>
                    <td className="py-3.5 px-6 font-medium text-forest-900">
                      {zone.areaName}
                    </td>
                    <td className="py-3.5 px-6">
                      {zone.district} <span className="text-charcoal-400">({zone.mandal})</span>
                    </td>
                    <td className="py-3.5 px-6 text-charcoal-600">
                      {zone.hub}
                    </td>
                    <td className="py-3.5 px-6">
                      {zone.status === 'serviceable' ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-fresh-100 text-fresh-800">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Configured</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Coming Soon</span>
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-6 text-charcoal-500 font-medium">
                      {zone.standardCutoff}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Request Your PIN Code Section */}
      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-cream-200 shadow-card max-w-2xl">
        <h3 className="font-serif font-bold text-xl text-forest-950 mb-2">
          Don't see your PIN code?
        </h3>
        <p className="text-xs text-charcoal-600 leading-relaxed mb-6">
          Submit a sample request to see the form interaction. This demo does not send the request to a delivery team.
        </p>

        {requestSubmitted ? (
          <div className="p-4 rounded-xl bg-fresh-50 text-forest-900 border border-fresh-200 text-xs font-semibold">
            Demo request saved locally. No notification or route-planning request was sent.
          </div>
        ) : (
          <form onSubmit={handleRequestArea} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              required
              maxLength={6}
              placeholder="Enter 6-digit PIN"
              value={requestPin}
              onChange={(e) => setRequestPin(e.target.value.replace(/\D/g, ''))}
              className="px-4 py-2.5 rounded-xl border border-cream-300 text-xs text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-forest-700/30 flex-1"
            />
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-forest-800 hover:bg-forest-900 text-white font-semibold text-xs transition"
            >
              Request My Area
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

