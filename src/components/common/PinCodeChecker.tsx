import React, { useState } from 'react';
import { MapPin, Search, CheckCircle, AlertTriangle, XCircle, ArrowRight } from 'lucide-react';
import { useDeliveryArea } from '../../context/DeliveryAreaContext';

interface PinCodeCheckerProps {
  compact?: boolean;
  onSuccess?: (pincode: string) => void;
}

export const PinCodeChecker: React.FC<PinCodeCheckerProps> = ({
  compact = false,
  onSuccess,
}) => {
  const [pinInput, setPinInput] = useState('');
  const [result, setResult] = useState<{
    status: 'idle' | 'serviceable' | 'coming_soon' | 'not_serviceable' | 'invalid';
    message: string;
    areaName?: string;
    district?: string;
    hub?: string;
  }>({ status: 'idle', message: '' });

  const { checkPincode, setSelectedPincode } = useDeliveryArea();

  const handleCheck = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!pinInput.trim()) {
      setResult({
        status: 'invalid',
        message: 'Please enter a 6-digit PIN code to check serviceability.',
      });
      return;
    }

    const res = checkPincode(pinInput);
    if (res.status === 'serviceable') {
      setSelectedPincode(pinInput);
      setResult({
        status: 'serviceable',
        message: `${res.zone?.areaName || 'This area'} is listed as serviceable in the demo configuration.`,
        areaName: res.zone?.areaName,
        district: res.zone?.district,
        hub: res.zone?.hub,
      });
      if (onSuccess) onSuccess(pinInput);
    } else if (res.status === 'coming_soon') {
      setResult({
        status: 'coming_soon',
        message: `${res.zone?.areaName || 'This area'} is listed as coming soon in the demo configuration.`,
        areaName: res.zone?.areaName,
        district: res.zone?.district,
        hub: res.zone?.hub,
      });
    } else if (res.status === 'not_serviceable') {
      setResult({
        status: 'not_serviceable',
        message: 'Service not yet available in this area. We are continuously adding Telangana delivery clusters.',
      });
    } else {
      setResult({
        status: 'invalid',
        message: res.message,
      });
    }
  };

  const setSamplePin = (pin: string) => {
    setPinInput(pin);
    const res = checkPincode(pin);
    if (res.status === 'serviceable') {
      setSelectedPincode(pin);
      setResult({
        status: 'serviceable',
        message: `${res.zone?.areaName || 'This area'} is listed as serviceable in the demo configuration.`,
        areaName: res.zone?.areaName,
        district: res.zone?.district,
        hub: res.zone?.hub,
      });
    } else if (res.status === 'coming_soon') {
      setResult({
        status: 'coming_soon',
        message: `${res.zone?.areaName || 'This area'} is listed as coming soon in the demo configuration.`,
        areaName: res.zone?.areaName,
        district: res.zone?.district,
        hub: res.zone?.hub,
      });
    }
  };

  return (
    <div className={`w-full ${compact ? '' : 'bg-white rounded-2xl p-6 shadow-card border border-cream-200'}`}>
      <div className="flex items-center gap-2 mb-2">
        <MapPin className="w-5 h-5 text-forest-700" />
        <h3 className="font-semibold text-forest-950 text-base">Check demo delivery coverage</h3>
      </div>
      <p className="text-xs text-charcoal-600 mb-4">
        Enter a PIN code to see whether it appears in the configured sample service areas.
      </p>

      <form onSubmit={handleCheck} className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            maxLength={6}
            placeholder="Enter 6-digit PIN (e.g. 500081)"
            value={pinInput}
            onChange={(e) => {
              setPinInput(e.target.value.replace(/\D/g, ''));
              setResult({ status: 'idle', message: '' });
            }}
            className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 text-sm focus:outline-none focus:ring-2 focus:ring-forest-700/30 focus:border-forest-700 transition"
          />
          {pinInput && (
            <button
              type="button"
              onClick={() => {
                setPinInput('');
                setResult({ status: 'idle', message: '' });
              }}
              className="absolute right-3 top-3 text-charcoal-400 hover:text-charcoal-600 text-xs"
            >
              Clear
            </button>
          )}
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-forest-800 hover:bg-forest-900 text-white font-medium text-sm transition shadow-sm hover:shadow"
        >
          <Search className="w-4 h-4" />
          <span>Check PIN</span>
        </button>
      </form>

      {/* Quick Test PIN helpers */}
      <div className="mt-3 flex items-center gap-2 flex-wrap text-xs text-charcoal-500">
        <span className="font-medium">Try sample PINs:</span>
        <button
          type="button"
          onClick={() => setSamplePin('500081')}
          className="px-2 py-0.5 rounded bg-cream-100 hover:bg-cream-200 text-forest-800 border border-cream-200 transition"
        >
          500081 (Madhapur)
        </button>
        <button
          type="button"
          onClick={() => setSamplePin('500033')}
          className="px-2 py-0.5 rounded bg-cream-100 hover:bg-cream-200 text-forest-800 border border-cream-200 transition"
        >
          500033 (Banjara Hills)
        </button>
        <button
          type="button"
          onClick={() => setSamplePin('501501')}
          className="px-2 py-0.5 rounded bg-cream-100 hover:bg-cream-200 text-forest-800 border border-cream-200 transition"
        >
          501501 (Chevella Farm)
        </button>
        <button
          type="button"
          onClick={() => setSamplePin('506001')}
          className="px-2 py-0.5 rounded bg-cream-100 hover:bg-cream-200 text-forest-800 border border-cream-200 transition"
        >
          506001 (Warangal)
        </button>
      </div>

      {/* Result Card */}
      {result.status !== 'idle' && (
        <div
          className={`mt-4 p-4 rounded-xl border text-sm flex items-start gap-3 transition-all ${
            result.status === 'serviceable'
              ? 'bg-fresh-50/70 border-fresh-200 text-forest-900'
              : result.status === 'coming_soon'
              ? 'bg-amber-50 border-amber-200 text-amber-900'
              : 'bg-red-50/80 border-red-200 text-red-900'
          }`}
        >
          {result.status === 'serviceable' && (
            <CheckCircle className="w-5 h-5 text-fresh-600 shrink-0 mt-0.5" />
          )}
          {result.status === 'coming_soon' && (
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          )}
          {(result.status === 'not_serviceable' || result.status === 'invalid') && (
            <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          )}

          <div>
            <div className="font-semibold">
              {result.status === 'serviceable' && 'Listed as serviceable in demo'}
              {result.status === 'coming_soon' && 'Coming soon in demo configuration'}
              {result.status === 'not_serviceable' && 'Not listed in demo service areas'}
              {result.status === 'invalid' && 'Invalid PIN Code'}
            </div>
            <p className="text-xs mt-1 text-charcoal-700 leading-relaxed">
              {result.message}
            </p>
            {result.areaName && (
              <div className="mt-2 text-xs flex flex-wrap gap-2 text-charcoal-600 font-medium">
                <span className="bg-white/90 px-2 py-0.5 rounded border border-cream-300">
                  Area: {result.areaName}
                </span>
                {result.hub && (
                  <span className="bg-white/90 px-2 py-0.5 rounded border border-cream-300">
                    Hub: {result.hub}
                  </span>
                )}
              </div>
            )}
            {result.status === 'not_serviceable' && (
              <p className="text-[11px] text-charcoal-500 mt-2">
                Try another PIN code. This demo does not confirm actual delivery coverage.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

