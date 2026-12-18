import React, { useState } from 'react';
import {
  Store,
  Package,
  Boxes,
  ShoppingBag,
  IndianRupee,
  User,
  FileCheck2,
  CheckCircle2,
  TrendingUp,
  Clock,
  Upload,
  Plus,
  ArrowRight,
  Filter,
  Check,
  Building,
  FileText,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';

export const SellerDashboard: React.FC = () => {
  const { user } = useAuth();
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-cream-200">
        <div>
          <span className="text-xs font-bold text-forest-700 tracking-wider uppercase font-mono">
            Producer Organization Console
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 mt-1">
            {user?.businessName || 'Balram Milk Society (Chevella Cluster)'}
          </h1>
          <p className="text-xs text-charcoal-500 mt-0.5">
            Daily collection logs, Fat-based pricing rates, and scheduled payouts.
          </p>
        </div>

        <span className="px-3 py-1.5 rounded-full bg-fresh-100 text-fresh-800 text-xs font-bold">
          Verified Tier-1 Producer Society
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-2">
          <span className="text-charcoal-500">Weekly Milk Supplied</span>
          <div className="text-2xl font-bold text-forest-950">4,550 Liters</div>
          <span className="text-fresh-700 font-semibold">Avg 650L / day</span>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-2">
          <span className="text-charcoal-500">Scheduled Weekly Payout</span>
          <div className="text-2xl font-bold text-forest-950">₹2,82,100</div>
          <span className="text-forest-700 font-semibold">Credited every Tuesday</span>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-2">
          <span className="text-charcoal-500">Average Payout Rate</span>
          <div className="text-2xl font-bold text-forest-950">₹62.00 / L</div>
          <span className="text-fresh-700 font-semibold">Fat 4.3% + SNF 8.8% Base</span>
        </div>
      </div>

      {/* Quick Intake Submission Card */}
      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4">
        <h3 className="font-serif font-bold text-base text-forest-950 border-b border-cream-200 pb-2">
          Today's Procurement Intake Status
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-cream-50 border border-cream-200 space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-bold text-forest-950">Morning Intake #COL-1028-A</span>
              <span className="px-2 py-0.5 rounded-full bg-fresh-100 text-fresh-800 text-[10px] font-bold">
                COMPLETED
              </span>
            </div>
            <p className="text-charcoal-600">380L Cow Milk • 4.4% Fat • Chilled to 3.7°C at BMC #2</p>
          </div>
          <div className="p-4 rounded-2xl bg-cream-50 border border-cream-200 space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-bold text-forest-950">Evening Intake #COL-1028-B</span>
              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                SCHEDULED 05:30 PM
              </span>
            </div>
            <p className="text-charcoal-600">Estimated 270L • Insulated Tanker #TS-07-UA-8821 Assigned</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const SellerProducts: React.FC = () => {
  const { showToast } = useNotification();
  const [showAddModal, setShowAddModal] = useState(false);
  const [products, setProducts] = useState([
    {
      id: 'stream-1',
      name: 'A2 Desi Gir Cow Raw Milk Stream',
      breed: 'Gir Cow',
      rate: '₹64.00 / Liter',
      fatAvg: '4.4% Fat • 8.9% SNF',
      status: 'Active',
      description: 'Single-source raw milk from free-grazing indigenous herds in Chevella cluster.',
    },
    {
      id: 'stream-2',
      name: 'Murrah Buffalo High-Fat Milk Stream',
      breed: 'Murrah Buffalo',
      rate: '₹72.50 / Liter',
      fatAvg: '7.1% Fat • 9.4% SNF',
      status: 'Active',
      description: 'Rich buffalo milk supplied in sanitized stainless cans for premium curd and ghee.',
    },
  ]);

  const [form, setForm] = useState({
    name: '',
    breed: 'Gir Cow',
    rate: '',
    fatAvg: '',
    description: '',
  });

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.rate) {
      showToast('Please fill all required stream fields', 'error');
      return;
    }
    const newEntry = {
      id: `stream-${Date.now()}`,
      name: form.name,
      breed: form.breed,
      rate: `₹${form.rate} / Liter`,
      fatAvg: form.fatAvg || '4.0% Fat Standard',
      status: 'Pending Lab Approval',
      description: form.description || 'Raw dairy milk supply stream.',
    };
    setProducts([...products, newEntry]);
    showToast('New milk stream submitted for dairy board inspection', 'success');
    setShowAddModal(false);
    setForm({ name: '', breed: 'Gir Cow', rate: '', fatAvg: '', description: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-cream-200">
        <div>
          <h1 className="text-2xl font-serif font-bold text-forest-950">Producer Product Catalog</h1>
          <p className="text-xs text-charcoal-500 mt-0.5">Raw milk streams and dairy products supplied to Quantum Dairy.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-1.5 px-3 py-2 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-semibold shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Register New Milk Stream</span>
        </button>
      </div>

      <div className="space-y-4">
        {products.map((p) => (
          <div key={p.id} className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card text-xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-cream-200">
              <div>
                <h3 className="font-bold text-forest-950 text-base">{p.name}</h3>
                <p className="text-charcoal-500">{p.description}</p>
              </div>
              <div className="text-left sm:text-right">
                <span className="font-bold text-forest-950 text-base block">{p.rate}</span>
                <span className="text-[10px] text-charcoal-400">Fixed Procurement Base</span>
              </div>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-charcoal-600 font-mono text-[11px]">{p.fatAvg}</span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  p.status === 'Active' ? 'bg-fresh-100 text-fresh-800' : 'bg-amber-100 text-amber-800'
                }`}
              >
                {p.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-elevated text-xs border border-cream-200">
            <h3 className="font-serif font-bold text-base text-forest-950 pb-2 border-b border-cream-200">
              Register Milk Stream
            </h3>
            <form onSubmit={handleAddProduct} className="space-y-3">
              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">Stream Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Pure Desi A2 Cow Milk (Barn B)"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">Cattle Breed</label>
                  <select
                    value={form.breed}
                    onChange={(e) => setForm({ ...form, breed: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs bg-cream-50"
                  >
                    <option value="Gir Cow">Gir Cow (A2)</option>
                    <option value="Sahiwal Cow">Sahiwal Cow (A2)</option>
                    <option value="Murrah Buffalo">Murrah Buffalo</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">Proposed Base Rate (₹/L) *</label>
                  <input
                    type="number"
                    required
                    placeholder="65"
                    value={form.rate}
                    onChange={(e) => setForm({ ...form, rate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">Fat & SNF Specification</label>
                <input
                  type="text"
                  placeholder="e.g. 4.5% Fat • 9.0% SNF"
                  value={form.fatAvg}
                  onChange={(e) => setForm({ ...form, fatAvg: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs"
                />
              </div>

              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">Description</label>
                <textarea
                  rows={2}
                  placeholder="Fodder regimen, morning milking schedule..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2 border border-cream-300 rounded-xl font-semibold text-charcoal-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-forest-800 hover:bg-forest-900 text-white rounded-xl font-semibold"
                >
                  Submit Stream
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export const SellerInventory: React.FC = () => {
  const { showToast } = useNotification();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-cream-200">
        <div>
          <h1 className="text-2xl font-serif font-bold text-forest-950">Milk Collection Cans & Tanks</h1>
          <p className="text-xs text-charcoal-500 mt-0.5">Inventory of sanitised 40L milk cans allocated to your society.</p>
        </div>
        <button
          onClick={() => showToast('Disinfection audit certificate downloaded', 'success')}
          className="px-3 py-1.5 rounded-xl border border-cream-300 text-xs font-semibold text-forest-900 bg-white hover:bg-cream-50"
        >
          Download Audit Log
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card">
          <span className="text-charcoal-500">Total Allocated Cans</span>
          <div className="text-2xl font-bold text-forest-950 mt-1">25 Cans</div>
          <span className="text-[11px] text-charcoal-500">40L Food-grade Stainless Steel 304</span>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card">
          <span className="text-charcoal-500">Cans in Chilling Room</span>
          <div className="text-2xl font-bold text-forest-950 mt-1">18 Cans</div>
          <span className="text-[11px] text-fresh-700 font-semibold">Chilled below 4°C</span>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card">
          <span className="text-charcoal-500">Empty Sanitized Cans</span>
          <div className="text-2xl font-bold text-forest-950 mt-1">7 Cans</div>
          <span className="text-[11px] text-charcoal-500">Ready for evening milking</span>
        </div>
      </div>
    </div>
  );
};

export const SellerOrders: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Procurement Collection Orders</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Daily pickup schedule by Quantum Dairy insulated tanker fleet.</p>
      </div>

      <div className="space-y-3 text-xs">
        {[
          { id: 'PO-2026-1028-M', shift: 'Morning', liters: 650, fat: '4.35%', snf: '8.82%', time: '06:15 AM', status: 'Collected & Logged' },
          { id: 'PO-2026-1027-E', shift: 'Evening', liters: 580, fat: '4.40%', snf: '8.85%', time: '05:45 PM', status: 'Collected & Logged' },
          { id: 'PO-2026-1027-M', shift: 'Morning', liters: 640, fat: '4.32%', snf: '8.80%', time: '06:10 AM', status: 'Collected & Logged' },
        ].map((o) => (
          <div key={o.id} className="bg-white rounded-3xl p-5 border border-cream-200 shadow-card flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-forest-950 text-sm">{o.id}</span>
                <span className="text-[11px] px-2 py-0.5 rounded bg-cream-100 text-charcoal-700 font-semibold">
                  {o.shift} Shift
                </span>
              </div>
              <p className="text-charcoal-500 text-[11px] mt-0.5">
                Volume: <strong>{o.liters} Liters</strong> • Fat: {o.fat} • SNF: {o.snf}
              </p>
            </div>
            <div className="text-right">
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-fresh-100 text-fresh-800">
                {o.status}
              </span>
              <p className="text-[10px] text-charcoal-400 mt-1">{o.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const SellerPayouts: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Disbursements & Bank Payouts</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Weekly electronic bank transfers based on verified fat metrics.</p>
      </div>

      <div className="space-y-4 text-xs">
        <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-cream-200">
            <div>
              <span className="font-mono font-bold text-forest-950 text-sm">UTR: HDFC202610220049</span>
              <p className="text-charcoal-500 text-[11px]">Period: 14 Oct – 20 Oct 2026 (4,550 Liters)</p>
            </div>
            <span className="font-bold text-lg text-forest-950">₹2,82,100.00</span>
          </div>
          <p className="text-fresh-700 font-semibold">Credited to: State Bank of India (A/C: *******8821 • IFSC: SBIN0020188)</p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-cream-200">
            <div>
              <span className="font-mono font-bold text-forest-950 text-sm">UTR: HDFC202610150098</span>
              <p className="text-charcoal-500 text-[11px]">Period: 07 Oct – 13 Oct 2026 (4,480 Liters)</p>
            </div>
            <span className="font-bold text-lg text-forest-950">₹2,77,760.00</span>
          </div>
          <p className="text-fresh-700 font-semibold">Credited to: State Bank of India (A/C: *******8821 • IFSC: SBIN0020188)</p>
        </div>
      </div>
    </div>
  );
};

export const SellerProfile: React.FC = () => {
  const { user } = useAuth();
  const { showToast } = useNotification();
  const [societyName, setSocietyName] = useState(user?.businessName || 'Balram Milk Farmers Society');
  const [gstin, setGstin] = useState(user?.gstin || '36AAACB1234F1Z8');
  const [contactPerson, setContactPerson] = useState('Balram Reddy (President)');
  const [phone, setPhone] = useState('+91 99890 33211');
  const [village, setVillage] = useState('Chevella Mandal, Rangareddy District');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Producer society credentials updated', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Dairy Producer Society Profile</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Cooperative credentials, village mandal location, and farmer roster.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card max-w-xl text-xs">
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="font-semibold text-charcoal-700 block mb-1">Producer Society Name</label>
            <input
              type="text"
              required
              value={societyName}
              onChange={(e) => setSocietyName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">GSTIN / Registration Number</label>
              <input
                type="text"
                required
                value={gstin}
                onChange={(e) => setGstin(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 font-mono"
              />
            </div>
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Contact Person</label>
              <input
                type="text"
                required
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Society Contact Phone</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 font-mono"
              />
            </div>
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Registered Village Mandal</label>
              <input
                type="text"
                required
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800"
              />
            </div>
          </div>

          <button
            type="submit"
            className="py-2.5 px-6 rounded-xl bg-forest-800 hover:bg-forest-900 text-white font-semibold"
          >
            Save Society Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export const SellerDocuments: React.FC = () => {
  const { showToast } = useNotification();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-cream-200">
        <div>
          <h1 className="text-2xl font-serif font-bold text-forest-950">Compliance & Regulatory Documents</h1>
          <p className="text-xs text-charcoal-500 mt-0.5">FSSAI food business registration, cooperative bylaws, and water test reports.</p>
        </div>
        <button
          onClick={() => showToast('Document upload dialog simulated', 'info')}
          className="inline-flex items-center gap-1.5 px-3 py-2 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-semibold shadow-xs"
        >
          <Upload className="w-4 h-4" />
          <span>Upload Document</span>
        </button>
      </div>

      <div className="space-y-3 text-xs">
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card flex items-center justify-between">
          <div>
            <h4 className="font-bold text-forest-950 text-sm">FSSAI Registration Certificate</h4>
            <p className="text-charcoal-500">Lic No: 13623014000881 • Valid through Dec 2027</p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-fresh-100 text-fresh-800 font-bold text-[10px]">
            VERIFIED
          </span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card flex items-center justify-between">
          <div>
            <h4 className="font-bold text-forest-950 text-sm">Telangana Co-operative Society Bylaws</h4>
            <p className="text-charcoal-500">Registered with District Registrar Rangareddy</p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-fresh-100 text-fresh-800 font-bold text-[10px]">
            VERIFIED
          </span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card flex items-center justify-between">
          <div>
            <h4 className="font-bold text-forest-950 text-sm">Quarterly Water & Borewell Heavy Metal Test</h4>
            <p className="text-charcoal-500">Certified by Telangana State Pollution Control Lab</p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-fresh-100 text-fresh-800 font-bold text-[10px]">
            PASSED & RECENT
          </span>
        </div>
      </div>
    </div>
  );
};
