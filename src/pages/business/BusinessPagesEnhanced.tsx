import React, { useState } from 'react';
import {
  UtensilsCrossed, Package, FileSpreadsheet, ShoppingBag, Receipt,
  CreditCard, User, CheckCircle2, Clock, Download, Plus, Send,
  AlertTriangle, TrendingUp, IndianRupee, Building2,
} from 'lucide-react';
import { DEMO_USERS, MOCK_PRODUCTS } from '../../mock/data';
import { useNotification } from '../../context/NotificationContext';
import { StatusBadge, Modal, FormField, InfoBanner, EmptyState, SectionHeader } from '../../components/ui';

// ─── Mock B2B Quote Requests ──────────────────────────────────────────────────
interface QuoteRequest {
  id: string;
  productName: string;
  quantity: string;
  frequency: string;
  deliveryAddress: string;
  targetPrice?: string;
  notes?: string;
  status: 'pending' | 'under_review' | 'approved' | 'rejected';
  submittedOn: string;
  approvedPrice?: number;
}

const MOCK_QUOTES: QuoteRequest[] = [
  {
    id: 'QT-B2B-001',
    productName: 'Bulk Whole Buffalo Milk (10L Can)',
    quantity: '3 cans / day (30L)',
    frequency: 'Daily (Mon-Sat)',
    deliveryAddress: 'Sri Krishna Grand, Cyber Towers, Gachibowli',
    targetPrice: '₹75/L',
    notes: 'Require early morning delivery before 5:30 AM for kitchen prep.',
    status: 'approved',
    submittedOn: '2026-09-15',
    approvedPrice: 78,
  },
  {
    id: 'QT-B2B-002',
    productName: 'Handcrafted Soft Malai Paneer (5kg block)',
    quantity: '5kg × 3 times per week',
    frequency: 'Mon, Wed, Fri',
    deliveryAddress: 'Sri Krishna Grand, Cyber Towers, Gachibowli',
    targetPrice: '₹380/kg',
    status: 'under_review',
    submittedOn: '2026-10-20',
  },
];

const MOCK_B2B_ORDERS = [
  { id: 'B2B-1028', date: '2026-10-28 05:40 AM', product: 'Bulk Whole Buffalo Milk (10L Can)', qty: '3 cans (30L)', amount: 2340, status: 'delivered', signedBy: 'Head Chef Mohan' },
  { id: 'B2B-1027', date: '2026-10-27 05:35 AM', product: 'Bulk Whole Buffalo Milk (10L Can)', qty: '3 cans (30L)', amount: 2340, status: 'delivered', signedBy: 'Head Chef Mohan' },
  { id: 'B2B-1026', date: '2026-10-26 05:42 AM', product: 'Bulk Whole Buffalo Milk (10L Can)', qty: '3 cans (30L)', amount: 2340, status: 'delivered', signedBy: 'Kitchen Supervisor Priya' },
];

const MOCK_B2B_INVOICES = [
  { id: 'INV-2026-B2B-089', period: 'Oct 01–15, 2026', amount: 35100, gst: 1755, status: 'paid' },
  { id: 'INV-2026-B2B-076', period: 'Sep 16–30, 2026', amount: 34200, gst: 1710, status: 'paid' },
  { id: 'INV-2026-B2B-090', period: 'Oct 16–31, 2026', amount: 35100, gst: 1755, status: 'pending' },
];

// ─── Business Dashboard ───────────────────────────────────────────────────────
export const BusinessDashboardEnhanced: React.FC = () => {
  const user = DEMO_USERS.business_buyer;
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-cream-200">
        <div>
          <span className="text-xs font-bold text-forest-700 tracking-widest uppercase font-mono">HoReCa Wholesale Account</span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 mt-1">{user.businessName}</h1>
          <p className="text-xs text-charcoal-500 mt-0.5">GSTIN: {user.gstin} · Daily 05:00 AM Commercial Dispatch</p>
        </div>
        <span className="px-3 py-1.5 rounded-full bg-forest-100 text-forest-800 text-xs font-bold">Tier 1 Gold HoReCa Partner</span>
      </div>

      <InfoBanner type="warning" message="Credit facilities and negotiated prices are only available when formally configured and approved in writing. This demo shows a pre-configured example account." />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Daily Intake', value: '30 L / day', sub: '3× 10L insulated cans' },
          { label: 'Next Delivery', value: 'Tomorrow 5:00 AM', sub: 'Gachibowli kitchen' },
          { label: 'Active Contracts', value: '1', sub: 'Fixed rate ₹78/L' },
          { label: 'Open Invoice', value: '₹35,100', sub: 'Oct 16–31, pending' },
        ].map(({ label, value, sub }) => (
          <div key={label} className="bg-white rounded-2xl p-4 border border-cream-200 shadow-sm text-xs">
            <div className="font-bold text-forest-950 text-sm">{value}</div>
            <div className="text-charcoal-500 mt-0.5">{label}</div>
            <div className="text-[10px] text-charcoal-400 mt-0.5">{sub}</div>
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <div className="bg-white rounded-3xl border border-cream-200 p-5 shadow-card">
        <h3 className="font-bold text-sm text-forest-950 pb-3 border-b border-cream-200 mb-3">Recent Bulk Supply Orders</h3>
        <div className="space-y-2 text-xs">
          {MOCK_B2B_ORDERS.map((o) => (
            <div key={o.id} className="flex items-center justify-between p-3 bg-cream-50 rounded-2xl border border-cream-200">
              <div>
                <div className="font-mono font-bold text-forest-950">{o.id}</div>
                <div className="text-charcoal-600">{o.product} · {o.qty}</div>
                <div className="text-[11px] text-charcoal-400">{o.date} · Signed: {o.signedBy}</div>
              </div>
              <div className="text-right">
                <div className="font-bold text-forest-950">₹{o.amount.toLocaleString()}</div>
                <StatusBadge status={o.status} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── Business Catalogue ───────────────────────────────────────────────────────
export const BusinessCatalogueEnhanced: React.FC = () => {
  const { showToast } = useNotification();
  const bulkProducts = MOCK_PRODUCTS.filter((p) => p.subscriptionEligibility || p.category === 'other');

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Wholesale Product Catalogue"
        description="Bulk packs configured for cafes, restaurants, sweet shops, and institutional buyers."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
        {bulkProducts.map((p) => (
          <div key={p.id} className="bg-white rounded-2xl border border-cream-200 p-4 shadow-sm flex gap-3">
            <img src={p.images[0]} alt={p.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
            <div className="flex-1">
              <div className="font-bold text-forest-950 text-sm">{p.name}</div>
              <div className="text-charcoal-500 mt-0.5">{p.tagline}</div>
              <div className="flex items-center justify-between mt-2">
                <div>
                  <span className="font-bold text-forest-950">₹{p.price}</span>
                  <span className="text-charcoal-400"> / {p.unit}</span>
                </div>
                <button
                  onClick={() => showToast(`${p.name} added to quote request`, 'success')}
                  className="px-3 py-1.5 rounded-xl bg-forest-800 text-white font-semibold hover:bg-forest-900 transition"
                >
                  Request Quote
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Business Quotes ──────────────────────────────────────────────────────────
export const BusinessQuotesEnhanced: React.FC = () => {
  const { showToast } = useNotification();
  const [quotes, setQuotes] = useState(MOCK_QUOTES);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ productName: '', quantity: '', frequency: '', deliveryAddress: '', targetPrice: '', notes: '' });

  const handleSubmit = () => {
    if (!form.productName || !form.quantity) { showToast('Fill required fields', 'error'); return; }
    setQuotes((prev) => [{
      id: `QT-B2B-${Date.now()}`,
      ...form,
      status: 'pending',
      submittedOn: '2026-10-28',
    } as QuoteRequest, ...prev]);
    showToast('Quotation request submitted. Our team will respond within 1 business day.', 'success');
    setShowForm(false);
    setForm({ productName: '', quantity: '', frequency: '', deliveryAddress: '', targetPrice: '', notes: '' });
  };

  const STATUS_INFO: Record<string, { label: string; desc: string }> = {
    pending: { label: 'Pending', desc: 'Awaiting review by our commercial team.' },
    under_review: { label: 'Under Review', desc: 'Our team is reviewing your request.' },
    approved: { label: 'Approved', desc: 'Quotation accepted. Contract is active.' },
    rejected: { label: 'Rejected', desc: 'Not approved at this time.' },
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Quotation Requests"
        description="Submit bulk pricing requests. Negotiated prices are confirmed only in writing."
        action={<button onClick={() => setShowForm(true)} className="inline-flex items-center gap-2 px-4 py-2 bg-forest-800 text-white text-xs font-semibold rounded-xl hover:bg-forest-900"><Plus className="w-4 h-4" />New Request</button>}
      />

      <InfoBanner type="warning" message="Negotiated prices and credit terms are only valid when formally confirmed by Quantum Dairy in a signed contract. Quoted prices shown here are for simulation only." />

      <div className="space-y-4 text-xs">
        {quotes.map((q) => {
          const info = STATUS_INFO[q.status];
          return (
            <div key={q.id} className="bg-white rounded-2xl border border-cream-200 p-4 shadow-sm">
              <div className="flex items-start justify-between gap-4 pb-3 border-b border-cream-200 mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-forest-950">{q.id}</span>
                    <StatusBadge status={q.status} label={info.label} />
                  </div>
                  <div className="font-semibold text-charcoal-800 mt-1">{q.productName}</div>
                </div>
                <div className="text-right text-charcoal-400">{q.submittedOn}</div>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-charcoal-600">
                <div><span className="text-charcoal-400">Quantity:</span> <strong>{q.quantity}</strong></div>
                <div><span className="text-charcoal-400">Frequency:</span> <strong>{q.frequency}</strong></div>
                {q.targetPrice && <div><span className="text-charcoal-400">Target Price:</span> <strong>{q.targetPrice}</strong></div>}
                {q.approvedPrice && <div><span className="text-charcoal-400">Approved Price:</span> <strong className="text-fresh-700">₹{q.approvedPrice}/L</strong></div>}
              </div>
              <p className="text-[11px] text-charcoal-400 mt-2 italic">{info.desc}</p>
              {q.notes && <p className="text-[11px] text-charcoal-500 mt-1">Note: {q.notes}</p>}
              {q.status === 'approved' && (
                <button onClick={() => showToast('Contract PDF downloaded (simulated)', 'success')} className="mt-3 flex items-center gap-1.5 text-forest-700 hover:underline font-semibold">
                  <Download className="w-3 h-3" /> Download Contract PDF
                </button>
              )}
            </div>
          );
        })}
        {quotes.length === 0 && <EmptyState icon={FileSpreadsheet} title="No quote requests" description="Submit a bulk pricing request to get started." />}
      </div>

      <Modal open={showForm} title="Request a Quotation" onClose={() => setShowForm(false)}>
        <div className="space-y-3 text-xs">
          <FormField label="Product Name" required><input value={form.productName} onChange={(e) => setForm({ ...form, productName: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" placeholder="e.g. Bulk Buffalo Milk 10L" /></FormField>
          <FormField label="Required Quantity" required><input value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" placeholder="e.g. 30 Liters / day" /></FormField>
          <FormField label="Delivery Frequency"><input value={form.frequency} onChange={(e) => setForm({ ...form, frequency: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" placeholder="e.g. Daily, Mon-Sat" /></FormField>
          <FormField label="Delivery Address"><input value={form.deliveryAddress} onChange={(e) => setForm({ ...form, deliveryAddress: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" /></FormField>
          <FormField label="Target Price (optional)" hint="This is a reference — final pricing is confirmed by our team."><input value={form.targetPrice} onChange={(e) => setForm({ ...form, targetPrice: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" placeholder="e.g. ₹75/L" /></FormField>
          <FormField label="Notes"><textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs resize-none h-14" /></FormField>
          <div className="flex gap-3 pt-2 border-t border-cream-200">
            <button onClick={() => setShowForm(false)} className="flex-1 px-4 py-2.5 border border-cream-300 text-xs text-charcoal-700 rounded-xl">Cancel</button>
            <button onClick={handleSubmit} className="flex-1 px-4 py-2.5 bg-forest-800 text-white text-xs font-semibold rounded-xl hover:bg-forest-900">Submit Request</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

// ─── Business Orders ──────────────────────────────────────────────────────────
export const BusinessOrdersEnhanced: React.FC = () => (
  <div className="space-y-6">
    <SectionHeader title="Bulk Supply Orders" description="Daily commercial dispatches to your kitchen and outlet locations." />
    <div className="space-y-3 text-xs">
      {MOCK_B2B_ORDERS.map((o) => (
        <div key={o.id} className="bg-white rounded-2xl border border-cream-200 p-4 shadow-sm flex items-center justify-between gap-4">
          <div>
            <div className="font-mono font-bold text-forest-950">{o.id}</div>
            <div className="text-charcoal-700 mt-0.5">{o.product} · {o.qty}</div>
            <div className="text-[11px] text-charcoal-400">{o.date} · Signed by: {o.signedBy}</div>
          </div>
          <div className="text-right shrink-0">
            <div className="font-bold text-forest-950">₹{o.amount.toLocaleString()}</div>
            <StatusBadge status={o.status} />
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ─── Business Invoices ────────────────────────────────────────────────────────
export const BusinessInvoicesEnhanced: React.FC = () => {
  const { showToast } = useNotification();
  return (
    <div className="space-y-6">
      <SectionHeader title="GST Tax Invoices" description="B2B invoices with HSN codes and input tax credit eligibility." />
      <div className="space-y-3 text-xs">
        {MOCK_B2B_INVOICES.map((inv) => (
          <div key={inv.id} className="bg-white rounded-2xl border border-cream-200 p-4 shadow-sm flex items-center justify-between gap-4">
            <div>
              <div className="font-mono font-bold text-forest-950">{inv.id}</div>
              <div className="text-charcoal-600">{inv.period}</div>
              <div className="text-[11px] text-charcoal-400">Amount: ₹{inv.amount.toLocaleString()} + GST ₹{inv.gst.toLocaleString()}</div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <StatusBadge status={inv.status === 'paid' ? 'active' : 'pending'} label={inv.status === 'paid' ? 'Paid' : 'Pending'} />
              <button onClick={() => showToast('GST invoice PDF downloaded (simulated)', 'info')} className="p-1.5 rounded-xl border border-cream-200 text-charcoal-500 hover:text-forest-700 hover:bg-cream-50">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Business Payments ────────────────────────────────────────────────────────
export const BusinessPaymentsEnhanced: React.FC = () => (
  <div className="space-y-6">
    <SectionHeader title="Payments & Credit Ledger" description="Net-15 credit terms and RTGS settlement history." />
    <InfoBanner type="info" message="Full banking credentials and credit agreements are managed through secure offline channels. RTGS details shown here are masked for demo purposes." />
    <div className="bg-white rounded-2xl border border-cream-200 p-4 shadow-sm text-xs">
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-cream-50 rounded-xl p-3"><div className="text-charcoal-400">Credit Terms</div><div className="font-bold text-forest-950">Net 15 Days</div></div>
        <div className="bg-cream-50 rounded-xl p-3"><div className="text-charcoal-400">Payment Mode</div><div className="font-bold text-forest-950">RTGS / NEFT</div></div>
        <div className="bg-cream-50 rounded-xl p-3"><div className="text-charcoal-400">Bank (Masked)</div><div className="font-bold font-mono text-forest-950">HDFC ••••0120</div></div>
        <div className="bg-cream-50 rounded-xl p-3"><div className="text-charcoal-400">IFSC (Masked)</div><div className="font-bold font-mono text-forest-950">HDFC0001***</div></div>
      </div>
    </div>
  </div>
);

// ─── Business Profile ─────────────────────────────────────────────────────────
export const BusinessProfileEnhanced: React.FC = () => {
  const user = DEMO_USERS.business_buyer;
  return (
    <div className="space-y-6">
      <SectionHeader title="Corporate Buyer Profile" description="Business registration details and delivery preferences." />
      <div className="bg-white rounded-2xl border border-cream-200 p-5 shadow-sm text-xs space-y-3 max-w-lg">
        {[
          ['Establishment', user.businessName || 'Sri Krishna Grand Hotels'],
          ['Contact Person', user.name],
          ['Email', user.email],
          ['Phone', user.phone],
          ['GSTIN', user.gstin || '36BBVPS8892L1Z4'],
          ['Member Since', user.memberSince],
          ['Account Type', 'HoReCa B2B Wholesale'],
        ].map(([label, value]) => (
          <div key={label} className="flex items-start gap-3">
            <span className="text-charcoal-400 w-28 shrink-0">{label}:</span>
            <span className="font-semibold text-charcoal-800 font-mono">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
