import React, { useState, useMemo } from 'react';
import {
  User, Mail, Phone, MapPin, ShoppingBag, CalendarDays, MessageSquare,
  Shield, ShieldOff, FileText, Eye, EyeOff, Plus, Star,
  Clock, TrendingUp, AlertTriangle, CheckCircle2, X,
} from 'lucide-react';
import { MOCK_ORDERS_EXTENDED, MOCK_SUBSCRIPTIONS, MOCK_TICKETS, MOCK_PAYMENTS, DEMO_USERS, MOCK_SAVED_ADDRESSES } from '../../mock/data';
import { useNotification } from '../../context/NotificationContext';
import { Modal, SearchBar, FilterSelect, StatusBadge, SectionHeader, ConfirmationDialog, InfoBanner, DataTable, EmptyState } from '../../components/ui';

// ─── Mock extended customer list ─────────────────────────────────────────────
const MOCK_CUSTOMERS = [
  {
    id: 'usr_cust_01',
    name: 'Anita Rao',
    email: 'anita.rao@example.com',
    phone: '+91 98490 12345',
    area: 'Madhapur, Hyderabad',
    pincode: '500081',
    status: 'active' as const,
    memberSince: 'March 2024',
    totalOrders: 112,
    activeSubscriptions: 2,
    totalSpend: 28450,
    lastOrderDate: '2026-10-28',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    internalNotes: '',
  },
  {
    id: 'usr_cust_02',
    name: 'Suresh Chandra',
    email: 'suresh.c@example.com',
    phone: '+91 94411 98765',
    area: 'Kondapur, Hyderabad',
    pincode: '500084',
    status: 'active' as const,
    memberSince: 'June 2024',
    totalOrders: 64,
    activeSubscriptions: 1,
    totalSpend: 14200,
    lastOrderDate: '2026-10-28',
    avatar: '',
    internalNotes: '',
  },
  {
    id: 'usr_cust_03',
    name: 'Priya Nair',
    email: 'priya.nair@example.com',
    phone: '+91 97011 22334',
    area: 'Banjara Hills, Hyderabad',
    pincode: '500033',
    status: 'active' as const,
    memberSince: 'August 2024',
    totalOrders: 38,
    activeSubscriptions: 0,
    totalSpend: 8900,
    lastOrderDate: '2026-10-27',
    avatar: '',
    internalNotes: '',
  },
  {
    id: 'usr_cust_04',
    name: 'Arjun Krishnamurthy',
    email: 'arjun.k@example.com',
    phone: '+91 91001 44556',
    area: 'Gachibowli, Hyderabad',
    pincode: '500032',
    status: 'active' as const,
    memberSince: 'September 2024',
    totalOrders: 22,
    activeSubscriptions: 1,
    totalSpend: 6600,
    lastOrderDate: '2026-10-25',
    avatar: '',
    internalNotes: '',
  },
  {
    id: 'usr_cust_05',
    name: 'Deepika Reddy',
    email: 'deepika.r@example.com',
    phone: '+91 96009 11223',
    area: 'Kukatpally, Hyderabad',
    pincode: '500072',
    status: 'suspended' as const,
    memberSince: 'July 2024',
    totalOrders: 5,
    activeSubscriptions: 0,
    totalSpend: 1380,
    lastOrderDate: '2026-10-26',
    avatar: '',
    internalNotes: 'Account suspended due to repeated fraudulent refund claims. Awaiting review.',
  },
];

type Customer = typeof MOCK_CUSTOMERS[0];

const CustomerDetailModal: React.FC<{
  customer: Customer;
  onClose: () => void;
  onStatusChange: (id: string, status: 'active' | 'suspended') => void;
  onSaveNote: (id: string, note: string) => void;
}> = ({ customer, onClose, onStatusChange, onSaveNote }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'subscriptions' | 'support' | 'addresses' | 'notes'>('overview');
  const [note, setNote] = useState(customer.internalNotes);
  const [showAddresses, setShowAddresses] = useState(false);
  const { showToast } = useNotification();

  const customerOrders = MOCK_ORDERS_EXTENDED.filter((o) => o.customerId === customer.id);
  const customerSubs = MOCK_SUBSCRIPTIONS.filter((s) => s.customerId === customer.id);
  const customerAddresses = customer.id === 'usr_cust_01' ? MOCK_SAVED_ADDRESSES : [];

  const TABS = [
    { id: 'overview', label: 'Overview' },
    { id: 'orders', label: `Orders (${customerOrders.length})` },
    { id: 'subscriptions', label: `Subscriptions (${customerSubs.length})` },
    { id: 'support', label: 'Support' },
    { id: 'addresses', label: 'Addresses' },
    { id: 'notes', label: 'Notes' },
  ] as const;

  return (
    <Modal open title={`Customer: ${customer.name}`} onClose={onClose} size="xl">
      <div className="space-y-4">
        {/* Customer header */}
        <div className="flex items-start gap-4 p-4 bg-cream-50 rounded-2xl border border-cream-200">
          <div className="w-12 h-12 rounded-2xl bg-forest-800 text-white flex items-center justify-center font-bold text-lg shrink-0">
            {customer.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-bold text-forest-950 text-sm">{customer.name}</h3>
              <StatusBadge status={customer.status} />
            </div>
            <div className="text-xs text-charcoal-500 mt-0.5 space-y-0.5">
              <div className="flex items-center gap-1"><Mail className="w-3 h-3" /> {customer.email}</div>
              <div className="flex items-center gap-1"><Phone className="w-3 h-3" /> {customer.phone}</div>
              <div className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {customer.area} ({customer.pincode})</div>
            </div>
          </div>
          <div className="text-right text-xs shrink-0">
            <div className="font-bold text-forest-950 text-base">₹{customer.totalSpend.toLocaleString()}</div>
            <div className="text-charcoal-400">Lifetime spend</div>
            <div className="text-charcoal-400 mt-1">Since {customer.memberSince}</div>
          </div>
        </div>

        {/* Security notice */}
        <InfoBanner
          type="info"
          message="Passwords, authentication tokens, and full payment credentials are never stored or displayed here. Address details are shown only for authorized operational use."
        />

        {/* Status action */}
        <div className="flex gap-3">
          {customer.status === 'active' ? (
            <button
              onClick={() => { onStatusChange(customer.id, 'suspended'); onClose(); }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold hover:bg-red-100 transition"
            >
              <ShieldOff className="w-3.5 h-3.5" /> Suspend Account
            </button>
          ) : (
            <button
              onClick={() => { onStatusChange(customer.id, 'active'); onClose(); }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-fresh-50 border border-fresh-200 text-fresh-700 text-xs font-semibold hover:bg-fresh-100 transition"
            >
              <Shield className="w-3.5 h-3.5" /> Reactivate Account
            </button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 overflow-x-auto border-b border-cream-200 pb-0">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-2 text-xs font-semibold whitespace-nowrap border-b-2 transition ${
                activeTab === tab.id ? 'border-forest-800 text-forest-900' : 'border-transparent text-charcoal-500 hover:text-charcoal-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {[
              { label: 'Total Orders', value: customer.totalOrders, icon: ShoppingBag },
              { label: 'Active Subscriptions', value: customer.activeSubscriptions, icon: CalendarDays },
              { label: 'Total Spend', value: `₹${customer.totalSpend.toLocaleString()}`, icon: TrendingUp },
              { label: 'Last Order', value: customer.lastOrderDate, icon: Clock },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="bg-cream-50 rounded-2xl p-3 border border-cream-200">
                <div className="flex items-center gap-1.5 text-charcoal-500 mb-1"><Icon className="w-3.5 h-3.5" />{label}</div>
                <div className="font-bold text-forest-950">{value}</div>
              </div>
            ))}
          </div>
        )}

        {/* Orders */}
        {activeTab === 'orders' && (
          customerOrders.length === 0 ? (
            <EmptyState icon={ShoppingBag} title="No orders yet" description="This customer hasn't placed any orders." />
          ) : (
            <div className="space-y-2 text-xs">
              {customerOrders.map((o) => (
                <div key={o.id} className="flex items-center justify-between p-3 bg-cream-50 rounded-2xl border border-cream-200">
                  <div>
                    <div className="font-mono font-bold text-forest-950">{o.orderNumber}</div>
                    <div className="text-charcoal-500">{o.createdAt.slice(0, 10)} • ₹{o.total} • {o.paymentMethodLabel}</div>
                  </div>
                  <StatusBadge status={o.status} />
                </div>
              ))}
            </div>
          )
        )}

        {/* Subscriptions */}
        {activeTab === 'subscriptions' && (
          customerSubs.length === 0 ? (
            <EmptyState icon={CalendarDays} title="No subscriptions" description="This customer has no active subscriptions." />
          ) : (
            <div className="space-y-2 text-xs">
              {customerSubs.map((s) => (
                <div key={s.id} className="flex items-center justify-between p-3 bg-cream-50 rounded-2xl border border-cream-200">
                  <div>
                    <div className="font-semibold text-forest-950">{s.product.name}</div>
                    <div className="text-charcoal-500">{s.frequency} • {s.selectedVariant.name} • ₹{s.monthlyEstimate}/month</div>
                  </div>
                  <StatusBadge status={s.status} />
                </div>
              ))}
            </div>
          )
        )}

        {/* Support */}
        {activeTab === 'support' && (
          MOCK_TICKETS.length === 0 ? (
            <EmptyState icon={MessageSquare} title="No support tickets" />
          ) : (
            <div className="space-y-2 text-xs">
              {MOCK_TICKETS.map((t) => (
                <div key={t.id} className="p-3 bg-cream-50 rounded-2xl border border-cream-200">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono font-semibold">{t.ticketNumber}</span>
                    <StatusBadge status={t.status.toLowerCase().replace(' ', '_')} />
                  </div>
                  <div className="font-semibold text-charcoal-800">{t.subject}</div>
                  <div className="text-charcoal-500 mt-0.5 truncate">{t.message}</div>
                </div>
              ))}
            </div>
          )
        )}

        {/* Addresses — gated */}
        {activeTab === 'addresses' && (
          <div className="space-y-3">
            {!showAddresses ? (
              <div className="p-5 bg-amber-50 rounded-2xl border border-amber-200 text-center">
                <EyeOff className="w-8 h-8 text-amber-600 mx-auto mb-2" />
                <p className="text-xs font-semibold text-amber-800">Address details are hidden by default</p>
                <p className="text-xs text-amber-700 mt-1">Only reveal for authorized delivery or support operations.</p>
                <button
                  onClick={() => setShowAddresses(true)}
                  className="mt-3 px-4 py-2 bg-amber-600 text-white text-xs font-semibold rounded-xl hover:bg-amber-700 transition"
                >
                  <Eye className="w-3.5 h-3.5 inline mr-1.5" />
                  View Addresses
                </button>
              </div>
            ) : (
              <>
                <InfoBanner type="warning" message="Address data shown for authorized operational use only. Do not copy or share this data outside this system." />
                <div className="space-y-2 text-xs">
                  {customerAddresses.map((addr) => (
                    <div key={addr.id} className="p-3 bg-cream-50 rounded-2xl border border-cream-200">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-forest-950">{addr.label}</span>
                        {addr.isDefault && <StatusBadge status="active" label="Default" />}
                      </div>
                      <div className="text-charcoal-700">{addr.recipientName} · {addr.phone}</div>
                      <div className="text-charcoal-500">{addr.street}, {addr.area}, {addr.city} – {addr.pincode}</div>
                    </div>
                  ))}
                  {customerAddresses.length === 0 && <EmptyState icon={MapPin} title="No addresses on file" />}
                </div>
                <button onClick={() => setShowAddresses(false)} className="text-xs text-charcoal-500 hover:underline">Hide addresses</button>
              </>
            )}
          </div>
        )}

        {/* Internal Notes */}
        {activeTab === 'notes' && (
          <div className="space-y-3 text-xs">
            <InfoBanner type="warning" message="Internal notes are for platform staff only and are never visible to customers." />
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add internal operational notes about this customer..."
              className="w-full px-3 py-2.5 rounded-xl border border-cream-300 text-xs resize-none h-28 focus:outline-none focus:border-forest-400"
            />
            <button
              onClick={() => {
                onSaveNote(customer.id, note);
                showToast('Internal note saved', 'success');
                onClose();
              }}
              className="px-4 py-2 rounded-xl bg-forest-800 text-white text-xs font-semibold hover:bg-forest-900 transition"
            >
              Save Note
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
};

export const AdminCustomerManagement: React.FC = () => {
  const [customers, setCustomers] = useState(MOCK_CUSTOMERS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewCustomer, setViewCustomer] = useState<Customer | null>(null);
  const [confirmSuspend, setConfirmSuspend] = useState<{ id: string; action: 'active' | 'suspended' } | null>(null);
  const { showToast } = useNotification();

  const filtered = useMemo(() => {
    return customers.filter((c) => {
      const matchSearch = search === '' ||
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.email.toLowerCase().includes(search.toLowerCase()) ||
        c.phone.includes(search);
      const matchStatus = statusFilter === 'all' || c.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [customers, search, statusFilter]);

  const handleStatusChange = (id: string, status: 'active' | 'suspended') => {
    setCustomers((prev) => prev.map((c) => c.id === id ? { ...c, status } : c));
    showToast(status === 'suspended' ? 'Account suspended' : 'Account reactivated', status === 'suspended' ? 'error' : 'success');
    setConfirmSuspend(null);
  };

  const handleSaveNote = (id: string, note: string) => {
    setCustomers((prev) => prev.map((c) => c.id === id ? { ...c, internalNotes: note } : c));
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Customer Management"
        description="View order history, subscriptions, support requests, and manage account status. Passwords and credentials are never exposed."
      />

      {/* KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        {[
          { label: 'Total Customers', value: customers.length },
          { label: 'Active', value: customers.filter((c) => c.status === 'active').length },
          { label: 'Suspended', value: customers.filter((c) => c.status === 'suspended').length },
          { label: 'Active Subscribers', value: customers.filter((c) => c.activeSubscriptions > 0).length },
        ].map(({ label, value }) => (
          <div key={label} className="bg-white rounded-2xl p-4 border border-cream-200 shadow-sm">
            <div className="text-2xl font-bold text-forest-950">{value}</div>
            <div className="text-[11px] text-charcoal-500 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name, email, or phone..." className="flex-1" />
        <FilterSelect
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { value: 'all', label: 'All Status' },
            { value: 'active', label: 'Active' },
            { value: 'suspended', label: 'Suspended' },
          ]}
        />
        <span className="text-xs text-charcoal-500 self-center">{filtered.length} customers</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card">
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead className="bg-cream-50/80 border-b border-cream-200 text-charcoal-600 uppercase text-[10px] font-bold tracking-wider">
              <tr>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Contact</th>
                <th className="py-3 px-4">Area</th>
                <th className="py-3 px-4 text-right">Orders</th>
                <th className="py-3 px-4 text-right">Lifetime Spend</th>
                <th className="py-3 px-4 text-center">Subscriptions</th>
                <th className="py-3 px-4">Since</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-100 text-charcoal-700">
              {filtered.map((c) => (
                <tr key={c.id} className={`hover:bg-cream-50/40 transition ${c.status === 'suspended' ? 'opacity-70' : ''}`}>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-forest-800 text-white flex items-center justify-center font-bold text-xs shrink-0">
                        {c.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-forest-950">{c.name}</div>
                        {c.internalNotes && (
                          <div className="text-[10px] text-amber-600 flex items-center gap-1">
                            <AlertTriangle className="w-2.5 h-2.5" /> Has internal note
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div>{c.phone}</div>
                    <div className="text-[10px] text-charcoal-400 truncate max-w-[160px]">{c.email}</div>
                  </td>
                  <td className="py-3 px-4 text-charcoal-500">{c.area}</td>
                  <td className="py-3 px-4 text-right font-mono font-bold">{c.totalOrders}</td>
                  <td className="py-3 px-4 text-right font-bold text-forest-950">₹{c.totalSpend.toLocaleString()}</td>
                  <td className="py-3 px-4 text-center">
                    {c.activeSubscriptions > 0 ? (
                      <span className="inline-flex items-center gap-1 text-fresh-700 font-semibold">
                        <CalendarDays className="w-3 h-3" />{c.activeSubscriptions}
                      </span>
                    ) : (
                      <span className="text-charcoal-400">—</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-charcoal-500">{c.memberSince}</td>
                  <td className="py-3 px-4"><StatusBadge status={c.status} /></td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setViewCustomer(c)}
                        className="p-1.5 rounded-lg text-charcoal-400 hover:text-forest-700 hover:bg-forest-50 transition"
                        title="View customer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      {c.status === 'active' ? (
                        <button
                          onClick={() => setConfirmSuspend({ id: c.id, action: 'suspended' })}
                          className="p-1.5 rounded-lg text-charcoal-400 hover:text-red-600 hover:bg-red-50 transition"
                          title="Suspend account"
                        >
                          <ShieldOff className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <button
                          onClick={() => handleStatusChange(c.id, 'active')}
                          className="p-1.5 rounded-lg text-charcoal-400 hover:text-fresh-700 hover:bg-fresh-50 transition"
                          title="Reactivate account"
                        >
                          <Shield className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-12 text-center">
                    <EmptyState icon={User} title="No customers found" description="Try adjusting your search or filters." />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Detail Modal */}
      {viewCustomer && (
        <CustomerDetailModal
          customer={viewCustomer}
          onClose={() => setViewCustomer(null)}
          onStatusChange={handleStatusChange}
          onSaveNote={handleSaveNote}
        />
      )}

      {/* Suspend Confirm */}
      <ConfirmationDialog
        open={!!confirmSuspend}
        title={confirmSuspend?.action === 'suspended' ? 'Suspend Account' : 'Reactivate Account'}
        message={confirmSuspend?.action === 'suspended'
          ? 'This will prevent the customer from logging in or placing orders. Active subscriptions will be paused.'
          : 'This will restore full access to the customer account.'}
        confirmLabel={confirmSuspend?.action === 'suspended' ? 'Suspend' : 'Reactivate'}
        danger={confirmSuspend?.action === 'suspended'}
        onConfirm={() => confirmSuspend && handleStatusChange(confirmSuspend.id, confirmSuspend.action)}
        onCancel={() => setConfirmSuspend(null)}
      />
    </div>
  );
};
