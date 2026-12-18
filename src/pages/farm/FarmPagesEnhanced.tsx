import React, { useState } from 'react';
import {
  Milk, HeartPulse, Wheat, TestTube2, Boxes, Trash2, TrendingUp, Thermometer,
  ShieldCheck, Plus, AlertTriangle, CheckCircle2, Clock, Activity, ArrowRight,
  BarChart3, ClipboardList, Users,
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar,
} from 'recharts';
import {
  MOCK_CATTLE, MOCK_MILK_BATCHES, MOCK_QUALITY_TESTS, MOCK_FEED_STOCKS, MOCK_WASTAGE,
  MOCK_PRODUCTION_RECORDS, MOCK_HEALTH_EVENTS, MOCK_FEEDING_RECORDS, MOCK_VET_VISITS,
} from '../../mock/data';
import { useNotification } from '../../context/NotificationContext';
import { StatusBadge, SectionHeader, Modal, FormField, InfoBanner, EmptyState } from '../../components/ui';

const WEEK_PRODUCTION = [
  { day: 'Mon', cow: 685, buffalo: 850 },
  { day: 'Tue', cow: 692, buffalo: 862 },
  { day: 'Wed', cow: 701, buffalo: 878 },
  { day: 'Thu', cow: 680, buffalo: 855 },
  { day: 'Fri', cow: 715, buffalo: 895 },
  { day: 'Sat', cow: 730, buffalo: 910 },
  { day: 'Sun', cow: 685, buffalo: 890 },
];

// ─── Farm Dashboard ───────────────────────────────────────────────────────────
export const FarmDashboardEnhanced: React.FC = () => {
  const totalToday = MOCK_MILK_BATCHES.reduce((a, b) => a + b.volumeLiters, 0);
  const pendingTasks = [
    { id: 1, task: 'Morning milking — Barn A (Gir Cows)', status: 'Completed', time: '05:30 AM' },
    { id: 2, task: 'Morning milking — Barn C (Murrah Buffaloes)', status: 'Completed', time: '06:00 AM' },
    { id: 3, task: 'Milk chilling — BMC Unit 1 & 2', status: 'Completed', time: '06:45 AM' },
    { id: 4, task: 'Quality test — Fat & SNF analysis', status: 'Completed', time: '07:15 AM' },
    { id: 5, task: 'Feed distribution — Morning ration all barns', status: 'Completed', time: '08:00 AM' },
    { id: 6, task: 'Evening milking — All barns', status: 'Pending', time: '05:00 PM' },
    { id: 7, task: 'Wastage report filing', status: 'Pending', time: '07:00 PM' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-cream-200">
        <div>
          <span className="text-xs font-bold text-forest-700 tracking-widest uppercase font-mono">Chevella Dairy Farm Unit — Chevella, Rangareddy</span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 mt-1">Farm Operations Dashboard</h1>
          <p className="text-xs text-charcoal-500 mt-0.5">Wednesday, 28 October 2026 · Morning Shift</p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-fresh-100 text-fresh-800 text-xs font-semibold">
          <Thermometer className="w-4 h-4" /> BMC Temp: 3.6°C (Optimal)
        </span>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Morning Yield Today', value: `${totalToday.toLocaleString()} L`, sub: 'Gir + Murrah combined', icon: Milk, color: 'text-forest-700 bg-forest-50' },
          { label: 'Lactating Herd', value: `${MOCK_CATTLE.length} Animals`, sub: `${MOCK_CATTLE.filter(c=>c.type==='Cow').length} cows, ${MOCK_CATTLE.filter(c=>c.type==='Buffalo').length} buffaloes`, icon: Users, color: 'text-amber-700 bg-amber-50' },
          { label: 'Avg Fat Content', value: '5.82%', sub: '9.12% Avg SNF today', icon: TestTube2, color: 'text-blue-700 bg-blue-50' },
          { label: 'Feed Stock Buffer', value: '18.4 Days', sub: 'Green fodder adequate', icon: Wheat, color: 'text-fresh-700 bg-fresh-50' },
        ].map(({ label, value, sub, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl p-4 border border-cream-200 shadow-sm">
            <div className={`inline-flex items-center justify-center w-8 h-8 rounded-xl ${color} mb-2`}><Icon className="w-4 h-4" /></div>
            <div className="font-bold text-forest-950 text-sm">{value}</div>
            <div className="text-[10px] text-charcoal-400 mt-0.5">{label}</div>
            <div className="text-[10px] text-charcoal-500 mt-0.5">{sub}</div>
          </div>
        ))}
      </div>

      {/* Production Chart */}
      <div className="bg-white rounded-3xl border border-cream-200 p-6 shadow-card">
        <h3 className="font-bold text-sm text-forest-950 mb-4">Weekly Milk Production (Liters)</h3>
        <div className="h-52">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={WEEK_PRODUCTION} barCategoryGap="20%">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0ebe0" />
              <XAxis dataKey="day" fontSize={10} />
              <YAxis fontSize={10} />
              <Tooltip contentStyle={{ backgroundColor: '#1b4332', color: '#fff', borderRadius: '12px', fontSize: '11px' }} />
              <Bar dataKey="cow" name="Gir Cow" fill="#1b4332" radius={[4,4,0,0]} />
              <Bar dataKey="buffalo" name="Murrah Buffalo" fill="#52b788" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Today's Batches */}
      <div className="bg-white rounded-3xl border border-cream-200 p-5 shadow-card">
        <h3 className="font-bold text-sm text-forest-950 pb-3 border-b border-cream-200 mb-3">Today's Milk Batches</h3>
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead className="bg-cream-50/80 text-[10px] font-bold text-charcoal-600 uppercase tracking-wider border-b border-cream-200">
              <tr>
                <th className="py-2.5 px-3">Batch ID</th>
                <th className="py-2.5 px-3">Source</th>
                <th className="py-2.5 px-3 text-right">Volume (L)</th>
                <th className="py-2.5 px-3 text-right">Fat %</th>
                <th className="py-2.5 px-3 text-right">SNF %</th>
                <th className="py-2.5 px-3 text-right">Temp °C</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-100">
              {MOCK_MILK_BATCHES.map((b) => (
                <tr key={b.batchId} className="hover:bg-cream-50/40">
                  <td className="py-2.5 px-3 font-mono font-bold text-forest-950">{b.batchId}</td>
                  <td className="py-2.5 px-3 font-medium">{b.sourceType}</td>
                  <td className="py-2.5 px-3 text-right font-bold">{b.volumeLiters}</td>
                  <td className="py-2.5 px-3 text-right">{b.fatPercent}%</td>
                  <td className="py-2.5 px-3 text-right">{b.snfPercent}%</td>
                  <td className="py-2.5 px-3 text-right font-mono text-fresh-700 font-semibold">{b.chillingTempCelsius}°C</td>
                  <td className="py-2.5 px-3"><StatusBadge status="approved" label={b.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pending Tasks */}
      <div className="bg-white rounded-3xl border border-cream-200 p-5 shadow-card">
        <h3 className="font-bold text-sm text-forest-950 pb-3 border-b border-cream-200 mb-3">Operational Tasks — Today</h3>
        <div className="space-y-2 text-xs">
          {pendingTasks.map((task) => (
            <div key={task.id} className={`flex items-center gap-3 p-2.5 rounded-xl border ${task.status === 'Completed' ? 'border-fresh-200 bg-fresh-50/30' : 'border-amber-200 bg-amber-50/30'}`}>
              {task.status === 'Completed' ? <CheckCircle2 className="w-4 h-4 text-fresh-600 shrink-0" /> : <Clock className="w-4 h-4 text-amber-600 shrink-0" />}
              <span className={`flex-1 ${task.status === 'Completed' ? 'text-charcoal-600' : 'font-semibold text-charcoal-800'}`}>{task.task}</span>
              <span className="text-charcoal-400">{task.time}</span>
              <StatusBadge status={task.status === 'Completed' ? 'active' : 'pending'} label={task.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── Farm Quality Checks ──────────────────────────────────────────────────────
export const FarmQualityChecksEnhanced: React.FC = () => {
  const { showToast } = useNotification();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ batchId: '', sampleType: 'Raw Milk', fat: '', snf: '', alcohol: 'Passed', adulteration: 'Free from Starch, Urea, Detergent', bacterial: '', tester: '' });

  const handleSave = () => {
    if (!form.batchId || !form.fat) { showToast('Fill required fields', 'error'); return; }
    showToast('Quality test recorded (simulated)', 'success');
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Quality Check Records"
        description="Milk quality test results — Fat%, SNF%, alcohol test, adulteration check."
        action={<button onClick={() => setShowForm(true)} className="inline-flex items-center gap-2 px-4 py-2 bg-forest-800 text-white text-xs font-semibold rounded-xl hover:bg-forest-900"><Plus className="w-4 h-4" />Record Test</button>}
      />

      <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card">
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead className="bg-cream-50/80 border-b border-cream-200 text-[10px] font-bold text-charcoal-600 uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">Test ID</th>
                <th className="py-3 px-4">Batch / Date</th>
                <th className="py-3 px-4">Sample</th>
                <th className="py-3 px-4 text-right">Fat %</th>
                <th className="py-3 px-4 text-right">SNF %</th>
                <th className="py-3 px-4">Alcohol Test</th>
                <th className="py-3 px-4">Adulteration</th>
                <th className="py-3 px-4">Bacteria</th>
                <th className="py-3 px-4">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-100 text-charcoal-700">
              {MOCK_QUALITY_TESTS.map((t) => (
                <tr key={t.testId} className="hover:bg-cream-50/40">
                  <td className="py-3 px-4 font-mono font-bold text-forest-950 text-[11px]">{t.testId}</td>
                  <td className="py-3 px-4">
                    <div className="font-mono text-[11px]">{t.batchId}</div>
                    <div className="text-[10px] text-charcoal-400">{t.date}</div>
                  </td>
                  <td className="py-3 px-4">{t.sampleType}</td>
                  <td className="py-3 px-4 text-right font-bold">{t.fatActual}%</td>
                  <td className="py-3 px-4 text-right">{t.snfActual}%</td>
                  <td className="py-3 px-4"><StatusBadge status={t.alcoholTest === 'Passed' ? 'active' : 'rejected'} label={t.alcoholTest} /></td>
                  <td className="py-3 px-4 text-[11px] text-fresh-700 font-medium max-w-[120px] truncate">{t.adulterationCheck}</td>
                  <td className="py-3 px-4 text-[11px] text-charcoal-500">{t.bacterialPlateCount}</td>
                  <td className="py-3 px-4"><StatusBadge status={t.status === 'Passed' ? 'active' : 'pending'} label={t.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={showForm} title="Record Quality Test" onClose={() => setShowForm(false)}>
        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Batch Reference" required><input value={form.batchId} onChange={(e) => setForm({ ...form, batchId: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs font-mono" /></FormField>
            <FormField label="Sample Type"><select value={form.sampleType} onChange={(e) => setForm({ ...form, sampleType: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs bg-white"><option>Raw Milk</option><option>Pasteurized Milk</option><option>Curd</option></select></FormField>
            <FormField label="Fat % (Actual)" required><input type="number" step="0.01" value={form.fat} onChange={(e) => setForm({ ...form, fat: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" /></FormField>
            <FormField label="SNF % (Actual)"><input type="number" step="0.01" value={form.snf} onChange={(e) => setForm({ ...form, snf: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" /></FormField>
            <FormField label="Alcohol Test"><select value={form.alcohol} onChange={(e) => setForm({ ...form, alcohol: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs bg-white"><option>Passed</option><option>Failed</option></select></FormField>
            <FormField label="Bacterial Count"><input value={form.bacterial} onChange={(e) => setForm({ ...form, bacterial: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" placeholder="e.g. < 20,000 CFU/ml" /></FormField>
            <FormField label="Tester Name" className="col-span-2"><input value={form.tester} onChange={(e) => setForm({ ...form, tester: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" /></FormField>
          </div>
          <div className="flex gap-3 pt-2 border-t border-cream-200">
            <button onClick={() => setShowForm(false)} className="flex-1 px-4 py-2.5 border border-cream-300 text-xs text-charcoal-700 rounded-xl">Cancel</button>
            <button onClick={handleSave} className="flex-1 px-4 py-2.5 bg-forest-800 text-white text-xs font-semibold rounded-xl">Save Test</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

// ─── Farm Wastage ─────────────────────────────────────────────────────────────
export const FarmWastageEnhanced: React.FC = () => {
  const { showToast } = useNotification();
  const [showForm, setShowForm] = useState(false);
  const [entries, setEntries] = useState(MOCK_WASTAGE);
  const [form, setForm] = useState({ date: '2026-10-28', stage: 'Packaging', product: '', volumeLiters: '', lossValueInr: '', reason: '', preventiveAction: '', recordedBy: '' });

  const totalLoss = entries.reduce((a, w) => a + w.lossValueInr, 0);
  const totalVol = entries.reduce((a, w) => a + w.volumeLiters, 0);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Wastage & Loss Records"
        description="Record milk spoilage, packaging failures, and transit losses."
        action={<button onClick={() => setShowForm(true)} className="inline-flex items-center gap-2 px-4 py-2 bg-forest-800 text-white text-xs font-semibold rounded-xl hover:bg-forest-900"><Plus className="w-4 h-4" />Log Wastage</button>}
      />

      <div className="grid grid-cols-2 gap-4 text-xs">
        <div className="bg-red-50 rounded-2xl p-4 border border-red-200">
          <div className="text-charcoal-500">Total Volume Lost</div>
          <div className="text-xl font-bold text-red-700 mt-1">{totalVol} Liters</div>
        </div>
        <div className="bg-red-50 rounded-2xl p-4 border border-red-200">
          <div className="text-charcoal-500">Total Loss Value</div>
          <div className="text-xl font-bold text-red-700 mt-1">₹{totalLoss.toLocaleString()}</div>
        </div>
      </div>

      <div className="space-y-3 text-xs">
        {entries.map((w) => (
          <div key={w.id} className="bg-white rounded-2xl border border-cream-200 p-4 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Trash2 className="w-4 h-4 text-red-500" />
                  <span className="font-semibold text-charcoal-800">{w.product}</span>
                </div>
                <div className="text-charcoal-600">{w.reason}</div>
                <div className="text-[11px] text-charcoal-400">Stage: {w.stage} · {w.date} · Recorded by: {w.recordedBy}</div>
                <div className="text-[11px] text-forest-700 font-medium">Preventive action: {w.preventiveAction}</div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-bold text-red-600">{w.volumeLiters} L</div>
                <div className="text-[11px] text-charcoal-500">₹{w.lossValueInr.toLocaleString()} loss</div>
              </div>
            </div>
          </div>
        ))}
        {entries.length === 0 && <EmptyState icon={Trash2} title="No wastage records" description="No wastage has been logged for this period." />}
      </div>

      <Modal open={showForm} title="Log Wastage Entry" onClose={() => setShowForm(false)}>
        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Date"><input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" /></FormField>
            <FormField label="Stage"><select value={form.stage} onChange={(e) => setForm({ ...form, stage: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs bg-white"><option>Milking</option><option>Chilling & Transfer</option><option>Packaging</option><option>Transit</option></select></FormField>
            <FormField label="Product" className="col-span-2"><input value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" placeholder="e.g. Gir Cow Milk (1L Glass)" /></FormField>
            <FormField label="Volume Lost (L)"><input type="number" value={form.volumeLiters} onChange={(e) => setForm({ ...form, volumeLiters: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" /></FormField>
            <FormField label="Loss Value (₹)"><input type="number" value={form.lossValueInr} onChange={(e) => setForm({ ...form, lossValueInr: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" /></FormField>
            <FormField label="Reason" className="col-span-2"><textarea value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs resize-none h-14" /></FormField>
            <FormField label="Preventive Action" className="col-span-2"><textarea value={form.preventiveAction} onChange={(e) => setForm({ ...form, preventiveAction: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs resize-none h-14" /></FormField>
            <FormField label="Recorded By" className="col-span-2"><input value={form.recordedBy} onChange={(e) => setForm({ ...form, recordedBy: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" /></FormField>
          </div>
          <div className="flex gap-3 pt-2 border-t border-cream-200">
            <button onClick={() => setShowForm(false)} className="flex-1 px-4 py-2.5 border border-cream-300 text-xs text-charcoal-700 rounded-xl">Cancel</button>
            <button onClick={() => { showToast('Wastage entry saved', 'success'); setShowForm(false); }} className="flex-1 px-4 py-2.5 bg-forest-800 text-white text-xs font-semibold rounded-xl">Save Entry</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

// ─── Farm Feed ────────────────────────────────────────────────────────────────
export const FarmFeedEnhanced: React.FC = () => {
  const { showToast } = useNotification();
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Feed Stock Management"
        description="Monitor fodder levels, daily consumption, and reorder alerts."
        action={<button onClick={() => showToast('Procurement request sent (simulated)', 'success')} className="inline-flex items-center gap-2 px-4 py-2 bg-forest-800 text-white text-xs font-semibold rounded-xl hover:bg-forest-900"><Plus className="w-4 h-4" />Request Procurement</button>}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MOCK_FEED_STOCKS.map((feed) => {
          const pct = Math.min(100, Math.round((feed.currentStockKg / (feed.dailyConsumptionKg * 30)) * 100));
          const isLow = feed.currentStockKg <= feed.reorderLevelKg;
          return (
            <div key={feed.id} className={`bg-white rounded-2xl border p-4 shadow-sm ${isLow ? 'border-amber-300' : 'border-cream-200'}`}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Wheat className="w-4 h-4 text-amber-600" />
                    <h3 className="font-bold text-forest-950 text-xs">{feed.name}</h3>
                    {isLow && <StatusBadge status="pending" label="Low Stock" />}
                  </div>
                  <p className="text-[11px] text-charcoal-500 mt-0.5">{feed.type}</p>
                </div>
                <div className="text-right text-xs">
                  <div className="font-bold text-forest-950">{feed.currentStockKg.toLocaleString()} kg</div>
                  <div className="text-charcoal-400">in stock</div>
                </div>
              </div>
              <div className="h-2 bg-cream-200 rounded-full overflow-hidden mb-3">
                <div className={`h-full rounded-full transition-all ${pct < 30 ? 'bg-red-400' : pct < 50 ? 'bg-amber-400' : 'bg-fresh-500'}`} style={{ width: `${pct}%` }} />
              </div>
              <div className="grid grid-cols-3 gap-2 text-[11px] text-charcoal-600">
                <div><span className="text-charcoal-400 block">Daily use</span><strong>{feed.dailyConsumptionKg} kg</strong></div>
                <div><span className="text-charcoal-400 block">Days left</span><strong className={feed.daysRemaining < 7 ? 'text-red-600' : 'text-forest-900'}>{feed.daysRemaining.toFixed(1)}</strong></div>
                <div><span className="text-charcoal-400 block">Reorder at</span><strong>{feed.reorderLevelKg.toLocaleString()} kg</strong></div>
              </div>
              <div className="text-[11px] text-charcoal-400 mt-2">Supplier: {feed.supplier} · Last: {feed.lastProcuredDate}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
