import React, { useState, useMemo } from 'react';
import {
  IndianRupee, RotateCcw, TicketPercent, BarChart3, Download,
  CheckCircle2, XCircle, Clock, Search, Plus, AlertTriangle,
  Image, FileText, Calendar, Filter, TrendingUp, Tag,
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import {
  MOCK_ORDERS_EXTENDED, MOCK_PAYMENTS, MOCK_SUBSCRIPTIONS, MOCK_INVENTORY_RECORDS,
  MOCK_PRODUCTION_RECORDS, MOCK_INVENTORY_MOVEMENTS,
} from '../../mock/data';
import { useNotification } from '../../context/NotificationContext';
import { Modal, SearchBar, FilterSelect, StatusBadge, SectionHeader, ConfirmationDialog, InfoBanner, EmptyState, FormField } from '../../components/ui';

// ─── PAYMENTS PAGE ────────────────────────────────────────────────────────────
const MOCK_ALL_PAYMENTS = [
  ...MOCK_PAYMENTS,
  { id: 'TXN-9902', orderId: 'ord_3', orderNumber: 'QDF-2026-10501', date: '2026-10-28 07:00 AM', amount: 176, method: 'UPI Autopay (suresh.c@okicici)', status: 'Successful', referenceId: 'UPI-REF-9921340' },
  { id: 'TXN-9903', orderId: 'ord_4', orderNumber: 'QDF-2026-10488', date: '2026-10-27 10:15 PM', amount: 162, method: 'Cash on Delivery', status: 'Pending', referenceId: 'COD-COLLECT-PENDING' },
  { id: 'TXN-9904', orderId: 'ord_5', orderNumber: 'QDF-2026-10450', date: '2026-10-25 05:30 PM', amount: 490, method: 'Online Payment (Razorpay)', status: 'Successful', referenceId: 'RZPY-7820091' },
  { id: 'TXN-9905', orderId: 'ord_6', orderNumber: 'QDF-2026-10421', date: '2026-10-26 09:00 PM', amount: 0, method: 'UPI Autopay (deepika.r@okhdfc)', status: 'Refunded', referenceId: 'REFUND-AUTO-CANCELLED' },
];

export const AdminPaymentsPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = useMemo(() => MOCK_ALL_PAYMENTS.filter((p) => {
    const matchSearch = !search || p.orderNumber.toLowerCase().includes(search.toLowerCase()) || p.referenceId.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || p.status.toLowerCase() === statusFilter;
    return matchSearch && matchStatus;
  }), [search, statusFilter]);

  const totals = {
    successful: MOCK_ALL_PAYMENTS.filter((p) => p.status === 'Successful').reduce((a, p) => a + p.amount, 0),
    pending: MOCK_ALL_PAYMENTS.filter((p) => p.status === 'Pending').reduce((a, p) => a + p.amount, 0),
    refunded: MOCK_ALL_PAYMENTS.filter((p) => p.status === 'Refunded').length,
  };

  return (
    <div className="space-y-6">
      <SectionHeader title="Payments & Gateway Settlements" description="View mock transactions, payment status, and settlement records. No real credentials are stored or displayed." />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-fresh-200 shadow-sm">
          <div className="text-xs text-charcoal-500">Collected (Successful)</div>
          <div className="text-2xl font-bold text-fresh-700 mt-1">₹{totals.successful.toLocaleString()}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-amber-200 shadow-sm">
          <div className="text-xs text-charcoal-500">Pending Collection</div>
          <div className="text-2xl font-bold text-amber-700 mt-1">₹{totals.pending.toLocaleString()}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-blue-200 shadow-sm">
          <div className="text-xs text-charcoal-500">Refunds Processed</div>
          <div className="text-2xl font-bold text-blue-700 mt-1">{totals.refunded}</div>
        </div>
      </div>

      <InfoBanner type="info" message="Gateway: Razorpay / Cashfree UPI Autopay (T+1 settlement simulated). Transaction references shown are mock data only." />

      <div className="flex flex-col sm:flex-row gap-3">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by order number or reference..." className="flex-1" />
        <FilterSelect value={statusFilter} onChange={setStatusFilter} options={[
          { value: 'all', label: 'All Status' },
          { value: 'successful', label: 'Successful' },
          { value: 'pending', label: 'Pending' },
          { value: 'refunded', label: 'Refunded' },
        ]} />
      </div>

      <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card">
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead className="bg-cream-50/80 border-b border-cream-200 text-charcoal-600 uppercase text-[10px] font-bold tracking-wider">
              <tr>
                <th className="py-3 px-4">Transaction ID</th>
                <th className="py-3 px-4">Order Number</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Payment Method</th>
                <th className="py-3 px-4">Reference</th>
                <th className="py-3 px-4 text-right">Amount</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-100 text-charcoal-700">
              {filtered.map((txn) => (
                <tr key={txn.id} className="hover:bg-cream-50/40">
                  <td className="py-3 px-4 font-mono font-bold text-forest-950">{txn.id}</td>
                  <td className="py-3 px-4 font-mono text-charcoal-700">{txn.orderNumber}</td>
                  <td className="py-3 px-4 text-charcoal-500">{txn.date}</td>
                  <td className="py-3 px-4">{txn.method}</td>
                  <td className="py-3 px-4 font-mono text-[11px] text-charcoal-400">{txn.referenceId}</td>
                  <td className="py-3 px-4 text-right font-bold text-forest-950">₹{txn.amount.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <StatusBadge status={txn.status.toLowerCase()} label={txn.status} />
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={7} className="py-10 text-center text-charcoal-400">No transactions found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ─── REFUNDS PAGE ─────────────────────────────────────────────────────────────
interface RefundRequest {
  id: string;
  orderId: string;
  orderNumber: string;
  customer: string;
  amount: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  requestedOn: string;
  resolvedOn?: string;
}

const MOCK_REFUND_REQUESTS: RefundRequest[] = [
  { id: 'RF-001', orderId: 'ord_6', orderNumber: 'QDF-2026-10421', customer: 'Deepika Reddy', amount: 0, reason: 'Order cancelled before dispatch (COD)', status: 'approved', requestedOn: '2026-10-26', resolvedOn: '2026-10-26' },
  { id: 'RF-002', orderId: 'ord_1', orderNumber: 'QDF-2026-10492', customer: 'Anita Rao', amount: 92, reason: 'Cap seal dented during transit — glass bottle quality issue', status: 'pending', requestedOn: '2026-10-28' },
];

export const AdminRefundsPage: React.FC = () => {
  const [refunds, setRefunds] = useState(MOCK_REFUND_REQUESTS);
  const [confirmAction, setConfirmAction] = useState<{ id: string; action: 'approved' | 'rejected' } | null>(null);
  const { showToast } = useNotification();

  const handleAction = () => {
    if (!confirmAction) return;
    setRefunds((prev) => prev.map((r) => r.id === confirmAction.id ? { ...r, status: confirmAction.action, resolvedOn: '2026-10-28' } : r));
    showToast(confirmAction.action === 'approved' ? 'Refund approved and credited to customer wallet (simulated).' : 'Refund request rejected.', confirmAction.action === 'approved' ? 'success' : 'error');
    setConfirmAction(null);
  };

  return (
    <div className="space-y-6">
      <SectionHeader title="Refund Requests" description="Review, approve, or reject customer refund claims." />
      <InfoBanner type="info" message="Refund processing is simulated. Real refunds require integration with a payment gateway's refund API via a secure backend." />

      <div className="space-y-4">
        {refunds.map((r) => (
          <div key={r.id} className={`bg-white rounded-3xl border p-5 shadow-card ${r.status === 'pending' ? 'border-amber-200' : 'border-cream-200'}`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-forest-950">{r.id}</span>
                  <span className="font-mono text-charcoal-500">→ {r.orderNumber}</span>
                  <StatusBadge status={r.status} />
                </div>
                <div className="font-semibold text-charcoal-800">{r.customer}</div>
                <div className="text-charcoal-600">{r.reason}</div>
                <div className="text-[11px] text-charcoal-400">Requested: {r.requestedOn}{r.resolvedOn && ` • Resolved: ${r.resolvedOn}`}</div>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <div className="text-right">
                  <div className="text-lg font-bold text-forest-950">₹{r.amount}</div>
                  <div className="text-[10px] text-charcoal-400">Refund amount</div>
                </div>
                {r.status === 'pending' && (
                  <div className="flex gap-2">
                    <button onClick={() => setConfirmAction({ id: r.id, action: 'approved' })} className="px-3 py-1.5 rounded-xl bg-forest-800 text-white font-semibold hover:bg-forest-900 transition">Approve</button>
                    <button onClick={() => setConfirmAction({ id: r.id, action: 'rejected' })} className="px-3 py-1.5 rounded-xl bg-red-50 border border-red-200 text-red-700 font-semibold hover:bg-red-100 transition">Reject</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        {refunds.length === 0 && <EmptyState icon={RotateCcw} title="No refund requests" />}
      </div>

      <ConfirmationDialog
        open={!!confirmAction}
        title={confirmAction?.action === 'approved' ? 'Approve Refund' : 'Reject Refund'}
        message={confirmAction?.action === 'approved' ? 'This will credit the refund amount to the customer\'s account wallet (simulated).' : 'This will reject the refund request and notify the customer.'}
        danger={confirmAction?.action === 'rejected'}
        onConfirm={handleAction}
        onCancel={() => setConfirmAction(null)}
      />
    </div>
  );
};

// ─── COUPONS / MARKETING PAGE ─────────────────────────────────────────────────
interface Coupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'flat';
  discountValue: number;
  minOrderAmount: number;
  maxDiscount?: number;
  productSpecific: boolean;
  productName?: string;
  startDate: string;
  expiryDate: string;
  usageCount: number;
  usageLimit: number;
  isActive: boolean;
  description: string;
}

const MOCK_COUPONS: Coupon[] = [
  { id: 'CPN-001', code: 'FARM20', discountType: 'percentage', discountValue: 20, minOrderAmount: 100, maxDiscount: 100, productSpecific: false, startDate: '2026-10-01', expiryDate: '2026-12-31', usageCount: 142, usageLimit: 500, isActive: true, description: '20% off first month subscription' },
  { id: 'CPN-002', code: 'FIRSTMILK', discountType: 'flat', discountValue: 50, minOrderAmount: 80, productSpecific: false, startDate: '2026-10-01', expiryDate: '2026-11-30', usageCount: 88, usageLimit: 200, isActive: true, description: 'Flat ₹50 off first one-time order' },
  { id: 'CPN-003', code: 'GHEE100', discountType: 'flat', discountValue: 100, minOrderAmount: 950, productSpecific: true, productName: 'Vedic Bilona Desi Cow Ghee', startDate: '2026-10-20', expiryDate: '2026-11-20', usageCount: 12, usageLimit: 50, isActive: true, description: '₹100 off on Bilona Ghee 500ml' },
  { id: 'CPN-004', code: 'DIWALI25', discountType: 'percentage', discountValue: 25, minOrderAmount: 500, maxDiscount: 250, productSpecific: false, startDate: '2026-10-15', expiryDate: '2026-10-25', usageCount: 334, usageLimit: 1000, isActive: false, description: 'Diwali 25% off (expired)' },
];

export const AdminCouponsPage: React.FC = () => {
  const [coupons, setCoupons] = useState(MOCK_COUPONS);
  const [showForm, setShowForm] = useState(false);
  const [editCoupon, setEditCoupon] = useState<Coupon | null>(null);
  const { showToast } = useNotification();

  const [form, setForm] = useState<Partial<Coupon>>({ discountType: 'flat', isActive: true, productSpecific: false });

  const handleToggle = (id: string) => {
    setCoupons((prev) => prev.map((c) => c.id === id ? { ...c, isActive: !c.isActive } : c));
    showToast('Coupon status updated', 'success');
  };

  const handleSave = () => {
    if (!form.code || !form.discountValue) { showToast('Please fill required fields', 'error'); return; }
    if (editCoupon) {
      setCoupons((prev) => prev.map((c) => c.id === editCoupon.id ? { ...c, ...form } as Coupon : c));
    } else {
      setCoupons((prev) => [{ id: `CPN-${Date.now()}`, code: form.code!, discountType: form.discountType || 'flat', discountValue: form.discountValue!, minOrderAmount: form.minOrderAmount || 0, productSpecific: form.productSpecific || false, startDate: form.startDate || '2026-10-28', expiryDate: form.expiryDate || '2026-12-31', usageCount: 0, usageLimit: form.usageLimit || 100, isActive: true, description: form.description || '', productName: form.productName }, ...prev]);
    }
    showToast('Coupon saved', 'success');
    setShowForm(false);
    setEditCoupon(null);
    setForm({ discountType: 'flat', isActive: true, productSpecific: false });
  };

  const today = '2026-10-28';

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Promotions & Coupons"
        description="Manage discount codes, validate rules, and track redemptions."
        action={<button onClick={() => setShowForm(true)} className="inline-flex items-center gap-2 px-4 py-2 bg-forest-800 text-white text-xs font-semibold rounded-xl hover:bg-forest-900"><Plus className="w-4 h-4" />New Coupon</button>}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {coupons.map((c) => {
          const isExpired = c.expiryDate < today;
          return (
            <div key={c.id} className={`bg-white rounded-2xl border shadow-sm p-4 space-y-2 ${isExpired ? 'opacity-60 border-cream-200' : c.isActive ? 'border-forest-200' : 'border-cream-200'}`}>
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-forest-950 text-base">{c.code}</span>
                <div className="flex items-center gap-1.5">
                  {isExpired && <StatusBadge status="inactive" label="Expired" />}
                  {!isExpired && <StatusBadge status={c.isActive ? 'active' : 'inactive'} />}
                  {!isExpired && (
                    <button onClick={() => handleToggle(c.id)} className="text-xs text-charcoal-400 hover:text-forest-700 px-2 py-1 rounded-lg hover:bg-cream-100 transition">
                      {c.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                  )}
                </div>
              </div>
              <p className="text-xs text-charcoal-600">{c.description}</p>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div><span className="text-charcoal-400">Discount:</span> <strong>{c.discountType === 'percentage' ? `${c.discountValue}%` : `₹${c.discountValue}`}</strong></div>
                <div><span className="text-charcoal-400">Min order:</span> <strong>₹{c.minOrderAmount}</strong></div>
                <div><span className="text-charcoal-400">Used:</span> <strong>{c.usageCount}/{c.usageLimit}</strong></div>
                <div><span className="text-charcoal-400">Expires:</span> <strong>{c.expiryDate}</strong></div>
              </div>
              <div className="h-1.5 bg-cream-200 rounded-full overflow-hidden">
                <div className="h-full bg-forest-600 rounded-full" style={{ width: `${Math.min(100, (c.usageCount / c.usageLimit) * 100)}%` }} />
              </div>
              {c.productSpecific && c.productName && (
                <div className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-semibold inline-block">
                  Product-specific: {c.productName}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <Modal open={showForm} title={editCoupon ? 'Edit Coupon' : 'Create Coupon'} onClose={() => { setShowForm(false); setEditCoupon(null); }} size="md">
        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Coupon Code" required>
              <input value={form.code || ''} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} className="w-full px-3 py-2 rounded-xl border border-cream-300 font-mono text-xs" placeholder="SAVE20" />
            </FormField>
            <FormField label="Discount Type">
              <select value={form.discountType} onChange={(e) => setForm({ ...form, discountType: e.target.value as any })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs bg-white">
                <option value="flat">Flat (₹)</option>
                <option value="percentage">Percentage (%)</option>
              </select>
            </FormField>
            <FormField label="Discount Value" required>
              <input type="number" value={form.discountValue || ''} onChange={(e) => setForm({ ...form, discountValue: Number(e.target.value) })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" />
            </FormField>
            <FormField label="Min Order Amount (₹)">
              <input type="number" value={form.minOrderAmount || ''} onChange={(e) => setForm({ ...form, minOrderAmount: Number(e.target.value) })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" />
            </FormField>
            <FormField label="Start Date">
              <input type="date" value={form.startDate || ''} onChange={(e) => setForm({ ...form, startDate: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" />
            </FormField>
            <FormField label="Expiry Date">
              <input type="date" value={form.expiryDate || ''} onChange={(e) => setForm({ ...form, expiryDate: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" />
            </FormField>
            <FormField label="Usage Limit">
              <input type="number" value={form.usageLimit || ''} onChange={(e) => setForm({ ...form, usageLimit: Number(e.target.value) })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" />
            </FormField>
          </div>
          <FormField label="Description">
            <input value={form.description || ''} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" />
          </FormField>
          <div className="flex items-center gap-2">
            <input type="checkbox" checked={form.productSpecific || false} onChange={(e) => setForm({ ...form, productSpecific: e.target.checked })} className="accent-forest-700" />
            <label className="text-charcoal-700 font-semibold">Product-specific offer</label>
          </div>
          {form.productSpecific && (
            <FormField label="Product Name">
              <input value={form.productName || ''} onChange={(e) => setForm({ ...form, productName: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" />
            </FormField>
          )}
          <div className="flex gap-3 pt-2 border-t border-cream-200">
            <button onClick={() => { setShowForm(false); }} className="flex-1 px-4 py-2.5 border border-cream-300 text-xs font-semibold text-charcoal-700 rounded-xl">Cancel</button>
            <button onClick={handleSave} className="flex-1 px-4 py-2.5 bg-forest-800 text-white text-xs font-semibold rounded-xl hover:bg-forest-900">Save Coupon</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

// ─── REPORTS PAGE ─────────────────────────────────────────────────────────────
const SALES_DATA = [
  { date: 'Oct 22', orders: 18, revenue: 3240, subscriptions: 12 },
  { date: 'Oct 23', orders: 22, revenue: 3960, subscriptions: 14 },
  { date: 'Oct 24', orders: 20, revenue: 3600, subscriptions: 13 },
  { date: 'Oct 25', orders: 24, revenue: 4320, subscriptions: 15 },
  { date: 'Oct 26', orders: 28, revenue: 5040, subscriptions: 18 },
  { date: 'Oct 27', orders: 35, revenue: 6300, subscriptions: 22 },
  { date: 'Oct 28', orders: 6, revenue: 1228, subscriptions: 2 },
];

export const AdminReportsPage: React.FC = () => {
  const [reportType, setReportType] = useState('sales');
  const [dateFrom, setDateFrom] = useState('2026-10-22');
  const [dateTo, setDateTo] = useState('2026-10-28');
  const { showToast } = useNotification();

  const handleExportCSV = () => {
    const data = reportType === 'sales'
      ? 'Date,Orders,Revenue,Subscriptions\n' + SALES_DATA.map((r) => `${r.date},${r.orders},${r.revenue},${r.subscriptions}`).join('\n')
      : 'Report,Value\nTotal Orders,' + MOCK_ORDERS_EXTENDED.length + '\nActive Subscriptions,' + MOCK_SUBSCRIPTIONS.filter((s) => s.status === 'active').length;
    const blob = new Blob([data], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quantum-dairy-${reportType}-report-${dateTo}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('CSV report exported successfully', 'success');
  };

  const REPORT_TYPES = [
    { value: 'sales', label: 'Sales Report' },
    { value: 'orders', label: 'Order Report' },
    { value: 'inventory', label: 'Inventory Movements' },
    { value: 'production', label: 'Milk Production' },
    { value: 'subscriptions', label: 'Subscription Activity' },
    { value: 'delivery', label: 'Delivery Completion' },
    { value: 'refunds', label: 'Refund Report' },
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Analytics & Reports"
        description="Date-filtered reports with CSV export for sales, orders, production, and inventory."
        action={
          <button onClick={handleExportCSV} className="inline-flex items-center gap-2 px-4 py-2 border border-cream-300 bg-white text-xs font-semibold text-charcoal-700 rounded-xl hover:bg-cream-50 transition">
            <Download className="w-4 h-4" /> Export CSV
          </button>
        }
      />

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <FilterSelect value={reportType} onChange={setReportType} options={REPORT_TYPES} label="Report Type" className="flex-1 min-w-[160px]" />
        <div className="flex-1 min-w-[140px]">
          <label className="block text-[10px] font-semibold text-charcoal-500 mb-1 uppercase tracking-wider">From Date</label>
          <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs bg-white" />
        </div>
        <div className="flex-1 min-w-[140px]">
          <label className="block text-[10px] font-semibold text-charcoal-500 mb-1 uppercase tracking-wider">To Date</label>
          <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs bg-white" />
        </div>
      </div>

      {/* Sales Chart */}
      {reportType === 'sales' && (
        <div className="bg-white rounded-3xl border border-cream-200 p-6 shadow-card">
          <h3 className="font-bold text-sm text-forest-950 mb-4">Daily Revenue & Orders ({dateFrom} to {dateTo})</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SALES_DATA}>
                <defs>
                  <linearGradient id="rv" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#1b4332" stopOpacity={0.4}/><stop offset="95%" stopColor="#1b4332" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0ebe0" />
                <XAxis dataKey="date" fontSize={10} />
                <YAxis fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: '#1b4332', borderRadius: '12px', color: '#fff', fontSize: '11px' }} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Area type="monotone" dataKey="revenue" name="Revenue (₹)" stroke="#1b4332" strokeWidth={2} fill="url(#rv)" />
                <Bar dataKey="orders" name="Orders" fill="#52b788" radius={[4,4,0,0]} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Orders Report */}
      {reportType === 'orders' && (
        <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card">
          <div className="p-4 border-b border-cream-200"><h3 className="font-bold text-sm text-forest-950">All Orders ({dateFrom} to {dateTo})</h3></div>
          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left">
              <thead className="bg-cream-50/80 border-b border-cream-200 text-[10px] font-bold text-charcoal-600 uppercase tracking-wider">
                <tr><th className="py-3 px-4">Order No</th><th className="py-3 px-4">Customer</th><th className="py-3 px-4">Date</th><th className="py-3 px-4 text-right">Amount</th><th className="py-3 px-4">Status</th></tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {MOCK_ORDERS_EXTENDED.map((o) => (
                  <tr key={o.id} className="hover:bg-cream-50/40">
                    <td className="py-3 px-4 font-mono font-bold text-forest-950">{o.orderNumber}</td>
                    <td className="py-3 px-4">{o.customerName}</td>
                    <td className="py-3 px-4 text-charcoal-500">{o.createdAt.slice(0, 10)}</td>
                    <td className="py-3 px-4 text-right font-bold">₹{o.total}</td>
                    <td className="py-3 px-4"><StatusBadge status={o.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Inventory Report */}
      {reportType === 'inventory' && (
        <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card">
          <div className="p-4 border-b border-cream-200"><h3 className="font-bold text-sm text-forest-950">Inventory Movements</h3></div>
          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left">
              <thead className="bg-cream-50/80 border-b border-cream-200 text-[10px] font-bold text-charcoal-600 uppercase">
                <tr><th className="py-3 px-4">Date</th><th className="py-3 px-4">Type</th><th className="py-3 px-4">Product</th><th className="py-3 px-4 text-right">Qty</th><th className="py-3 px-4">Reason</th></tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {MOCK_INVENTORY_MOVEMENTS.map((m) => (
                  <tr key={m.id} className="hover:bg-cream-50/40">
                    <td className="py-3 px-4 font-mono text-[11px]">{m.date}</td>
                    <td className="py-3 px-4"><StatusBadge status={m.type === 'IN' ? 'active' : m.type === 'SPOILAGE' ? 'rejected' : 'pending'} label={m.type} /></td>
                    <td className="py-3 px-4 font-semibold">{m.productName}</td>
                    <td className="py-3 px-4 text-right font-mono">{m.quantity} {m.unit}</td>
                    <td className="py-3 px-4 text-charcoal-500 max-w-xs truncate">{m.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Production Report */}
      {reportType === 'production' && (
        <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card">
          <div className="p-4 border-b border-cream-200"><h3 className="font-bold text-sm text-forest-950">Milk Production Records</h3></div>
          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left">
              <thead className="bg-cream-50/80 border-b border-cream-200 text-[10px] font-bold text-charcoal-600 uppercase">
                <tr><th className="py-3 px-4">Date</th><th className="py-3 px-4">Shift</th><th className="py-3 px-4 text-right">Produced (L)</th><th className="py-3 px-4 text-right">Chilled (L)</th><th className="py-3 px-4 text-right">Rejected (L)</th><th className="py-3 px-4">Quality</th></tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {MOCK_PRODUCTION_RECORDS.map((r) => (
                  <tr key={r.id} className="hover:bg-cream-50/40">
                    <td className="py-3 px-4 font-mono">{r.date}</td>
                    <td className="py-3 px-4">{r.shift}</td>
                    <td className="py-3 px-4 text-right font-bold">{r.quantityProduced}</td>
                    <td className="py-3 px-4 text-right text-fresh-700">{r.quantityChilled}</td>
                    <td className="py-3 px-4 text-right text-red-600">{r.quantityRejected}</td>
                    <td className="py-3 px-4"><StatusBadge status={r.qualityStatus.toLowerCase()} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Default for other report types */}
      {!['sales', 'orders', 'inventory', 'production'].includes(reportType) && (
        <div className="bg-white rounded-3xl border border-cream-200 p-12 text-center shadow-card">
          <BarChart3 className="w-12 h-12 text-cream-300 mx-auto mb-3" />
          <p className="text-sm font-semibold text-charcoal-600">{REPORT_TYPES.find(r => r.value === reportType)?.label}</p>
          <p className="text-xs text-charcoal-400 mt-1">Report data for {dateFrom} to {dateTo}</p>
          <button onClick={handleExportCSV} className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-forest-800 text-white text-xs font-semibold rounded-xl hover:bg-forest-900">
            <Download className="w-3.5 h-3.5" /> Export CSV
          </button>
        </div>
      )}
    </div>
  );
};

// ─── AUDIT LOGS PAGE ──────────────────────────────────────────────────────────
const MOCK_AUDIT_LOGS = [
  { id: 'AUD-001', timestamp: '2026-10-28 09:15 AM', actor: 'Rajesh Varma (admin)', action: 'PRODUCT_STATUS_CHANGE', target: 'Pure Desi Gir Cow Milk', detail: 'Product activated (inStock: false → true)', ip: '192.168.1.101' },
  { id: 'AUD-002', timestamp: '2026-10-28 09:02 AM', actor: 'Rajesh Varma (admin)', action: 'ORDER_STATUS_UPDATE', target: 'QDF-2026-10501', detail: 'Status changed: confirmed → preparing', ip: '192.168.1.101' },
  { id: 'AUD-003', timestamp: '2026-10-28 08:45 AM', actor: 'System AutoReserve', action: 'INVENTORY_RESERVE', target: 'Pure Desi Gir Cow Milk', detail: 'Reserved 88L for daily subscriptions', ip: 'System' },
  { id: 'AUD-004', timestamp: '2026-10-28 08:30 AM', actor: 'B. Ramesh (farm tech)', action: 'BATCH_LOGGED', target: 'BATCH-2026-1028-M1', detail: 'Morning batch 685L approved for processing', ip: '10.0.0.12' },
  { id: 'AUD-005', timestamp: '2026-10-28 08:00 AM', actor: 'Rajesh Varma (admin)', action: 'COUPON_CREATED', target: 'GHEE100', detail: 'New product-specific coupon created (₹100 off, exp 2026-11-20)', ip: '192.168.1.101' },
  { id: 'AUD-006', timestamp: '2026-10-27 06:45 PM', actor: 'Rajesh Varma (admin)', action: 'SELLER_APPLICATION_REVIEWED', target: 'SELL-003 (Medchal Milk)', detail: 'Status changed: submitted → under_review', ip: '192.168.1.101' },
  { id: 'AUD-007', timestamp: '2026-10-27 05:30 PM', actor: 'Rajesh Varma (admin)', action: 'ZONE_STATUS_TOGGLE', target: 'PIN 501504 (Shankarpally)', detail: 'Delivery zone status: serviceable → coming_soon', ip: '192.168.1.101' },
];

const ACTION_COLORS: Record<string, string> = {
  PRODUCT_STATUS_CHANGE: 'text-blue-700 bg-blue-50',
  ORDER_STATUS_UPDATE: 'text-forest-700 bg-forest-50',
  INVENTORY_RESERVE: 'text-purple-700 bg-purple-50',
  BATCH_LOGGED: 'text-fresh-700 bg-fresh-50',
  COUPON_CREATED: 'text-amber-700 bg-amber-50',
  SELLER_APPLICATION_REVIEWED: 'text-indigo-700 bg-indigo-50',
  ZONE_STATUS_TOGGLE: 'text-red-700 bg-red-50',
};

export const AdminAuditLogsPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const filtered = MOCK_AUDIT_LOGS.filter((l) =>
    !search || l.action.includes(search.toUpperCase()) || l.actor.toLowerCase().includes(search.toLowerCase()) || l.target.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <SectionHeader title="System Audit Logs" description="Recorded administrator actions and system events for compliance and debugging." />
      <InfoBanner type="info" message="Audit logs record platform administrator actions. In production, these would be stored in an immutable append-only log. Shown here as simulated demo records." />

      <SearchBar value={search} onChange={setSearch} placeholder="Search by action, actor, or target..." className="max-w-sm" />

      <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card">
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead className="bg-cream-50/80 border-b border-cream-200 text-[10px] font-bold text-charcoal-600 uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Actor</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Target</th>
                <th className="py-3 px-4">Detail</th>
                <th className="py-3 px-4">IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-100 font-mono text-charcoal-700">
              {filtered.map((log) => (
                <tr key={log.id} className="hover:bg-cream-50/40">
                  <td className="py-3 px-4 text-[11px]">{log.timestamp}</td>
                  <td className="py-3 px-4 font-semibold text-forest-950">{log.actor}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${ACTION_COLORS[log.action] || 'bg-cream-100 text-charcoal-700'}`}>{log.action}</span>
                  </td>
                  <td className="py-3 px-4 text-charcoal-600">{log.target}</td>
                  <td className="py-3 px-4 text-charcoal-500 max-w-xs">{log.detail}</td>
                  <td className="py-3 px-4 text-charcoal-400 text-[11px]">{log.ip}</td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={6} className="py-10 text-center text-charcoal-400">No logs found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
