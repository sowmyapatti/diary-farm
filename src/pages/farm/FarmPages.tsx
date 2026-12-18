import React, { useState } from 'react';
import {
  Milk,
  HeartPulse,
  Wheat,
  TestTube2,
  Boxes,
  Trash2,
  TrendingUp,
  Thermometer,
  ShieldCheck,
  Plus,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import {
  MOCK_CATTLE,
  MOCK_MILK_BATCHES,
  MOCK_QUALITY_TESTS,
  MOCK_FEED_STOCKS,
  MOCK_WASTAGE,
} from '../../mock/data';
import { useNotification } from '../../context/NotificationContext';

export const FarmDashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-cream-200">
        <div>
          <span className="text-xs font-bold text-forest-700 tracking-wider uppercase font-mono">
            Chevella Dairy Farm Unit
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 mt-1">
            Farm Operations Dashboard
          </h1>
          <p className="text-xs text-charcoal-500 mt-0.5">
            Cattle health monitoring, milking yields, and cold chain telemetry.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-fresh-100 text-fresh-800 text-xs font-semibold">
            <Thermometer className="w-4 h-4 text-fresh-700" />
            <span>BMC Temp: 3.6°C (Optimal)</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-2">
          <span className="text-charcoal-500">Morning Shift Yield</span>
          <div className="text-2xl font-bold text-forest-950">1,575 Liters</div>
          <span className="text-fresh-700 font-semibold">+35L vs yesterday morning</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-2">
          <span className="text-charcoal-500">Lactating Herd Size</span>
          <div className="text-2xl font-bold text-forest-950">84 Cattle</div>
          <span className="text-forest-700 font-semibold">46 Gir Cows, 38 Murrah Buffaloes</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-2">
          <span className="text-charcoal-500">Average Fat Content</span>
          <div className="text-2xl font-bold text-forest-950">5.82%</div>
          <span className="text-fresh-700 font-semibold">9.12% Avg SNF</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-2">
          <span className="text-charcoal-500">Feed Stock Health</span>
          <div className="text-2xl font-bold text-forest-950">18.4 Days</div>
          <span className="text-fresh-700 font-semibold">Green fodder buffer adequate</span>
        </div>
      </div>

      {/* Production Batches Preview */}
      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4 text-xs">
        <h3 className="font-serif font-bold text-base text-forest-950 pb-2 border-b border-cream-200">
          Today's Milk Milking Batches
        </h3>
        <table className="w-full text-left">
          <thead className="bg-cream-100/70 border-b border-cream-200 uppercase font-semibold text-[10px]">
            <tr>
              <th className="py-2.5 px-3">Batch ID</th>
              <th className="py-2.5 px-3">Shift</th>
              <th className="py-2.5 px-3">Herd Breed</th>
              <th className="py-2.5 px-3">Volume</th>
              <th className="py-2.5 px-3">Fat %</th>
              <th className="py-2.5 px-3">Temp</th>
              <th className="py-2.5 px-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-100">
            {MOCK_MILK_BATCHES.slice(0, 2).map((b) => (
              <tr key={b.batchId}>
                <td className="py-2.5 px-3 font-mono font-bold text-forest-950">{b.batchId}</td>
                <td className="py-2.5 px-3">{b.shift}</td>
                <td className="py-2.5 px-3 font-medium">{b.sourceType}</td>
                <td className="py-2.5 px-3 font-bold">{b.volumeLiters} L</td>
                <td className="py-2.5 px-3">{b.fatPercent}%</td>
                <td className="py-2.5 px-3 text-fresh-700 font-semibold">{b.chillingTempCelsius}°C</td>
                <td className="py-2.5 px-3">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-fresh-100 text-fresh-800">
                    {b.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const FarmProduction: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Milk Production & Daily Yields</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Records of all raw milk extraction sessions at Chevella Farm.</p>
      </div>

      <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card text-xs">
        <table className="w-full text-left">
          <thead className="bg-cream-100/70 border-b border-cream-200 uppercase font-semibold text-[10px]">
            <tr>
              <th className="py-3 px-4">Batch Code</th>
              <th className="py-3 px-4">Date / Shift</th>
              <th className="py-3 px-4">Origin Barn</th>
              <th className="py-3 px-4">Cattle Group</th>
              <th className="py-3 px-4">Liters</th>
              <th className="py-3 px-4">Fat / SNF</th>
              <th className="py-3 px-4">Chiller Temp</th>
              <th className="py-3 px-4">Technician</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-100">
            {MOCK_MILK_BATCHES.map((b) => (
              <tr key={b.batchId} className="hover:bg-cream-50/50">
                <td className="py-3 px-4 font-mono font-bold text-forest-950">{b.batchId}</td>
                <td className="py-3 px-4">{b.date} ({b.shift})</td>
                <td className="py-3 px-4">{b.originBarn}</td>
                <td className="py-3 px-4 font-semibold text-forest-900">{b.sourceType}</td>
                <td className="py-3 px-4 font-bold">{b.volumeLiters} Liters</td>
                <td className="py-3 px-4">{b.fatPercent}% / {b.snfPercent}%</td>
                <td className="py-3 px-4 font-mono text-fresh-700 font-bold">{b.chillingTempCelsius}°C</td>
                <td className="py-3 px-4 text-charcoal-500">{b.technicianName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const FarmAnimals: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Cattle & Herd Health Registry</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Individual RFID tags, veterinary checkups, lactation stages, and daily yields.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_CATTLE.map((c) => (
          <div key={c.tagId} className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card text-xs space-y-3">
            <div className="flex items-center gap-3">
              <img src={c.image} alt={c.name} className="w-14 h-14 rounded-xl object-cover" />
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-forest-950 text-sm">{c.name}</h3>
                  <span className="font-mono text-[10px] text-charcoal-500 bg-cream-100 px-1.5 py-0.5 rounded">
                    {c.tagId}
                  </span>
                </div>
                <p className="text-forest-700 font-medium">{c.breed} ({c.type})</p>
                <p className="text-[11px] text-charcoal-400">Age: {c.ageYears} yrs • {c.barnNumber}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px] pt-2 border-t border-cream-100">
              <div className="p-2 bg-cream-50 rounded-xl">
                <span className="text-charcoal-500 block">Daily Yield:</span>
                <span className="font-bold text-forest-950 text-xs">{c.dailyYieldLiters} L/day</span>
              </div>
              <div className="p-2 bg-cream-50 rounded-xl">
                <span className="text-charcoal-500 block">Health Status:</span>
                <span className="font-bold text-fresh-700 text-xs">{c.healthStatus}</span>
              </div>
            </div>
            <div className="text-[10px] text-charcoal-400">Last Vet Check: {c.lastHealthCheck}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const FarmFeed: React.FC = () => {
  const { showToast } = useNotification();
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Fodder & Feed Inventory</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Green fodder, silage, and mineral nutritional reserves.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_FEED_STOCKS.map((f) => (
          <div key={f.id} className="bg-white p-6 rounded-3xl border border-cream-200 shadow-card text-xs space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-forest-950 text-sm">{f.name}</h3>
                <p className="text-charcoal-500">{f.type}</p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-fresh-100 text-fresh-800">
                {f.daysRemaining.toFixed(0)} Days Left
              </span>
            </div>

            <div className="space-y-1.5 text-charcoal-600 pt-2 border-t border-cream-100">
              <div className="flex justify-between">
                <span>Current In-Stock:</span>
                <span className="font-bold text-forest-950">{(f.currentStockKg / 1000).toFixed(1)} Metric Tons</span>
              </div>
              <div className="flex justify-between">
                <span>Daily Consumption:</span>
                <span>{f.dailyConsumptionKg} kg/day</span>
              </div>
              <div className="flex justify-between">
                <span>Supplier / Origin:</span>
                <span>{f.supplier}</span>
              </div>
            </div>

            <button
              onClick={() => showToast(`Reorder requested for ${f.name} (Simulated)`, 'success')}
              className="w-full mt-2 py-2 bg-cream-100 hover:bg-cream-200 text-forest-900 font-semibold rounded-xl"
            >
              Request Reorder Dispatch
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export const FarmQualityChecks: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Laboratory Quality Checks</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Multi-parameter testing logs for raw milk and processed goods.</p>
      </div>

      <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card text-xs">
        <table className="w-full text-left">
          <thead className="bg-cream-100/70 border-b border-cream-200 uppercase font-semibold text-[10px]">
            <tr>
              <th className="py-3 px-4">Test Code</th>
              <th className="py-3 px-4">Sample Date</th>
              <th className="py-3 px-4">Product Type</th>
              <th className="py-3 px-4">Fat %</th>
              <th className="py-3 px-4">SNF %</th>
              <th className="py-3 px-4">Alcohol / Boiling</th>
              <th className="py-3 px-4">Adulteration</th>
              <th className="py-3 px-4">Result</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-100">
            {MOCK_QUALITY_TESTS.map((t) => (
              <tr key={t.testId} className="hover:bg-cream-50/50">
                <td className="py-3 px-4 font-mono font-bold text-forest-950">{t.testId}</td>
                <td className="py-3 px-4">{t.date}</td>
                <td className="py-3 px-4 font-semibold text-forest-900">{t.sampleType}</td>
                <td className="py-3 px-4 font-bold">{t.fatActual}%</td>
                <td className="py-3 px-4">{t.snfActual > 0 ? `${t.snfActual}%` : 'N/A'}</td>
                <td className="py-3 px-4 text-fresh-700">{t.alcoholTest}</td>
                <td className="py-3 px-4 font-medium text-fresh-800">{t.adulterationCheck}</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-fresh-100 text-fresh-800">
                    {t.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const FarmBatches: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Packaging Batches</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Glass bottles and food-grade pouch sealing lots.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card text-xs space-y-4">
        <div className="flex justify-between items-center pb-2 border-b border-cream-200">
          <span className="font-bold text-forest-950 text-sm">Batch #LOT-A2-1028 (1,250 Glass Bottles)</span>
          <span className="px-2 py-0.5 rounded-full bg-fresh-100 text-fresh-800 font-bold text-[10px]">
            SEALED & CHILLED
          </span>
        </div>
        <p className="text-charcoal-600">Product: Pure Desi A2 Gir Cow Milk (1L Glass Bottle) • Packed at 07:30 AM today.</p>
      </div>
    </div>
  );
};

export const FarmWastage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Spill & Wastage Logs</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Root cause tracking for production loss prevention.</p>
      </div>

      <div className="space-y-4">
        {MOCK_WASTAGE.map((w) => (
          <div key={w.id} className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card text-xs space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-bold text-forest-950">{w.id} • {w.stage} Stage</span>
              <span className="text-red-600 font-bold">{w.volumeLiters} Liters Lost (₹{w.lossValueInr})</span>
            </div>
            <p className="text-charcoal-700"><strong>Cause:</strong> {w.reason}</p>
            <p className="text-forest-800"><strong>Preventive Action:</strong> {w.preventiveAction}</p>
            <span className="text-[10px] text-charcoal-400">Logged by: {w.recordedBy} on {w.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

