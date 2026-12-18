import React, { useState, useMemo } from 'react';
import {
  Bike, User, Phone, Mail, MapPin, FileCheck2, CheckCircle2, XCircle,
  Clock, Eye, Plus, AlertTriangle, Shield, ShieldOff, CreditCard, Navigation,
  IndianRupee, Package,
} from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';
import {
  Modal, SearchBar, FilterSelect, StatusBadge, SectionHeader,
  ConfirmationDialog, InfoBanner, FileUpload, FormField, EmptyState,
} from '../../components/ui';

type PartnerStatus = 'application_submitted' | 'under_review' | 'approved' | 'rejected' | 'active' | 'inactive' | 'suspended';

interface DeliveryPartner {
  id: string;
  name: string;
  mobile: string;
  email: string;
  serviceAreas: string[];
  vehicleType: string;
  vehicleNumber?: string;
  vehicleModel?: string;
  availability: string;
  status: PartnerStatus;
  appliedOn: string;
  activatedOn?: string;
  totalDeliveries: number;
  successRate: number;
  todayEarnings: number;
  weeklyEarnings: number;
  bankAccountMasked: string;
  ifscMasked: string;
  documents: { name: string; type: string; status: 'uploaded' | 'verified' | 'pending' }[];
  rejectionReason?: string;
}

const MOCK_DELIVERY_PARTNERS: DeliveryPartner[] = [
  {
    id: 'DEL-001',
    name: 'Shiva Kumar M.',
    mobile: '+91 88970 44556',
    email: 'shiva.k@quantumfleet.com',
    serviceAreas: ['Madhapur', 'Kondapur', 'Hitec City'],
    vehicleType: 'Electric Scooter',
    vehicleNumber: 'TS09EV7821',
    vehicleModel: 'Ather 450X',
    availability: 'Morning (4:30 AM – 8:00 AM)',
    status: 'active',
    appliedOn: '2023-08-15',
    activatedOn: '2023-09-01',
    totalDeliveries: 2840,
    successRate: 98.6,
    todayEarnings: 680,
    weeklyEarnings: 3420,
    bankAccountMasked: 'HDFC ••••8821',
    ifscMasked: 'HDFC0001***',
    documents: [
      { name: 'Aadhaar_Shiva.pdf', type: 'Aadhaar Card', status: 'verified' },
      { name: 'DL_Shiva.pdf', type: 'Driving Licence', status: 'verified' },
      { name: 'RC_Shiva.pdf', type: 'Vehicle RC', status: 'verified' },
      { name: 'Bank_Statement.pdf', type: 'Bank Proof', status: 'verified' },
    ],
  },
  {
    id: 'DEL-002',
    name: 'K. Srinivas',
    mobile: '+91 90001 22334',
    email: 'k.srinivas@quantumfleet.com',
    serviceAreas: ['Jubilee Hills', 'Banjara Hills'],
    vehicleType: 'Petrol Scooter',
    vehicleNumber: 'TS10BK3344',
    vehicleModel: 'Honda Activa 6G',
    availability: 'Morning (4:30 AM – 8:00 AM)',
    status: 'active',
    appliedOn: '2023-10-05',
    activatedOn: '2023-10-20',
    totalDeliveries: 1920,
    successRate: 97.2,
    todayEarnings: 560,
    weeklyEarnings: 2800,
    bankAccountMasked: 'SBI ••••4490',
    ifscMasked: 'SBIN0001***',
    documents: [
      { name: 'Aadhaar_Srinivas.pdf', type: 'Aadhaar Card', status: 'verified' },
      { name: 'DL_Srinivas.pdf', type: 'Driving Licence', status: 'verified' },
      { name: 'RC_Srinivas.pdf', type: 'Vehicle RC', status: 'verified' },
    ],
  },
  {
    id: 'DEL-003',
    name: 'Roja Reddy',
    mobile: '+91 93001 88776',
    email: 'roja.r@quantumfleet.com',
    serviceAreas: ['Gachibowli', 'Nanakramguda'],
    vehicleType: 'Electric Scooter',
    vehicleNumber: 'TS09EV9012',
    vehicleModel: 'Ola S1 Pro',
    availability: 'Morning (5:00 AM – 8:30 AM)',
    status: 'under_review',
    appliedOn: '2026-10-20',
    totalDeliveries: 0,
    successRate: 0,
    todayEarnings: 0,
    weeklyEarnings: 0,
    bankAccountMasked: 'ICICI ••••2211',
    ifscMasked: 'ICIC0001***',
    documents: [
      { name: 'Aadhaar_Roja.pdf', type: 'Aadhaar Card', status: 'uploaded' },
      { name: 'DL_Roja.pdf', type: 'Driving Licence', status: 'uploaded' },
      { name: 'RC_Roja.pdf', type: 'Vehicle RC', status: 'pending' },
    ],
  },
  {
    id: 'DEL-004',
    name: 'Mahesh Babu T.',
    mobile: '+91 87901 44556',
    email: 'mahesh.t@example.com',
    serviceAreas: ['Kukatpally', 'KPHB'],
    vehicleType: 'Bicycle',
    availability: 'Flexible (6:00 AM – 9:00 AM)',
    status: 'application_submitted',
    appliedOn: '2026-10-26',
    totalDeliveries: 0,
    successRate: 0,
    todayEarnings: 0,
    weeklyEarnings: 0,
    bankAccountMasked: 'Andhra Bank ••••6678',
    ifscMasked: 'ANDB0001***',
    documents: [
      { name: 'Aadhaar_Mahesh.pdf', type: 'Aadhaar Card', status: 'uploaded' },
    ],
  },
];

const STATUS_LABELS: Record<PartnerStatus, string> = {
  application_submitted: 'Application Submitted',
  under_review: 'Under Review',
  approved: 'Approved',
  rejected: 'Rejected',
  active: 'Active',
  inactive: 'Inactive',
  suspended: 'Suspended',
};

// ─── Partner Detail Modal ─────────────────────────────────────────────────────
const PartnerDetailModal: React.FC<{
  partner: DeliveryPartner;
  onClose: () => void;
  onApprove: (id: string) => void;
  onReject: (id: string, reason: string) => void;
  onToggleStatus: (id: string) => void;
}> = ({ partner, onClose, onApprove, onReject, onToggleStatus }) => {
  const [rejReason, setRejReason] = useState('');
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'documents' | 'payout'>('overview');

  const docStatusColors: Record<string, string> = {
    verified: 'text-fresh-700 bg-fresh-50',
    uploaded: 'text-blue-700 bg-blue-50',
    pending: 'text-amber-700 bg-amber-50',
  };

  return (
    <Modal open title={partner.name} onClose={onClose} size="lg">
      <div className="space-y-4 text-xs">
        {/* Header */}
        <div className="p-4 bg-cream-50 rounded-2xl border border-cream-200">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold text-forest-950 text-sm">{partner.name}</h3>
                <StatusBadge status={partner.status} label={STATUS_LABELS[partner.status]} />
              </div>
              <div className="text-charcoal-500 space-y-0.5">
                <div className="flex items-center gap-1"><Phone className="w-3 h-3" /> {partner.mobile}</div>
                <div className="flex items-center gap-1"><Mail className="w-3 h-3" /> {partner.email}</div>
                <div className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {partner.serviceAreas.join(', ')}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-bold text-forest-950">{partner.vehicleType}</div>
              {partner.vehicleNumber && <div className="font-mono text-charcoal-500">{partner.vehicleNumber}</div>}
              <div className="text-charcoal-400">{partner.availability}</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-cream-200">
          {(['overview', 'documents', 'payout'] as const).map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-3 py-2 text-xs font-semibold border-b-2 capitalize transition ${activeTab === tab ? 'border-forest-800 text-forest-900' : 'border-transparent text-charcoal-500'}`}>
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Total Deliveries', value: partner.totalDeliveries.toLocaleString() },
              { label: 'Success Rate', value: `${partner.successRate}%` },
              { label: "Today's Earnings", value: `₹${partner.todayEarnings}` },
              { label: 'Weekly Earnings', value: `₹${partner.weeklyEarnings.toLocaleString()}` },
              { label: 'Vehicle', value: partner.vehicleModel || partner.vehicleType },
              { label: 'Applied On', value: partner.appliedOn },
            ].map(({ label, value }) => (
              <div key={label} className="bg-cream-50 rounded-xl p-3">
                <div className="text-[10px] text-charcoal-400 uppercase font-bold">{label}</div>
                <div className="font-bold text-forest-950 mt-0.5">{value}</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'documents' && (
          <div className="space-y-2">
            {partner.documents.length === 0 ? (
              <EmptyState icon={FileCheck2} title="No documents uploaded" />
            ) : (
              partner.documents.map((doc, i) => (
                <div key={i} className="flex items-center justify-between p-2.5 bg-cream-50 rounded-xl border border-cream-200">
                  <div className="flex items-center gap-2">
                    <FileCheck2 className="w-4 h-4 text-charcoal-400" />
                    <div>
                      <div className="font-semibold text-charcoal-800">{doc.name}</div>
                      <div className="text-[10px] text-charcoal-400">{doc.type}</div>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold capitalize ${docStatusColors[doc.status]}`}>{doc.status}</span>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'payout' && (
          <div className="space-y-3">
            <InfoBanner type="info" message="Bank payout details are shown in masked format only. Full credentials are never stored in the frontend." />
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-cream-50 rounded-xl p-3">
                <div className="text-[10px] text-charcoal-400 uppercase font-bold">Bank Account (Masked)</div>
                <div className="font-mono font-bold text-forest-950 mt-0.5">{partner.bankAccountMasked}</div>
              </div>
              <div className="bg-cream-50 rounded-xl p-3">
                <div className="text-[10px] text-charcoal-400 uppercase font-bold">IFSC (Masked)</div>
                <div className="font-mono font-bold text-forest-950 mt-0.5">{partner.ifscMasked}</div>
              </div>
            </div>
            <p className="text-[11px] text-charcoal-400">Real payout execution requires a secure backend payment service. This display is for demo reference only.</p>
          </div>
        )}

        {/* Action buttons */}
        {(partner.status === 'application_submitted' || partner.status === 'under_review') && (
          <div className="border-t border-cream-200 pt-4 space-y-3">
            {!showRejectForm ? (
              <div className="flex gap-3">
                <button onClick={() => onApprove(partner.id)} className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-forest-800 text-white text-xs font-semibold rounded-xl hover:bg-forest-900 transition">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Approve Partner
                </button>
                <button onClick={() => setShowRejectForm(true)} className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-xl hover:bg-red-100 transition">
                  <XCircle className="w-3.5 h-3.5" /> Reject
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <textarea value={rejReason} onChange={(e) => setRejReason(e.target.value)} placeholder="Reason for rejection..." className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs resize-none h-16" />
                <div className="flex gap-2">
                  <button onClick={() => setShowRejectForm(false)} className="flex-1 px-3 py-2 border border-cream-300 text-xs text-charcoal-700 rounded-xl">Cancel</button>
                  <button onClick={() => rejReason && onReject(partner.id, rejReason)} disabled={!rejReason.trim()} className="flex-1 px-3 py-2 bg-red-600 text-white text-xs font-semibold rounded-xl disabled:opacity-40">Reject</button>
                </div>
              </div>
            )}
          </div>
        )}

        {(partner.status === 'active' || partner.status === 'inactive') && (
          <div className="border-t border-cream-200 pt-4">
            <button onClick={() => { onToggleStatus(partner.id); onClose(); }} className={`w-full flex items-center justify-center gap-2 py-2.5 text-xs font-semibold rounded-xl transition ${partner.status === 'active' ? 'bg-amber-50 border border-amber-200 text-amber-700 hover:bg-amber-100' : 'bg-fresh-50 border border-fresh-200 text-fresh-700 hover:bg-fresh-100'}`}>
              {partner.status === 'active' ? (<><ShieldOff className="w-3.5 h-3.5" /> Set Inactive</>) : (<><Shield className="w-3.5 h-3.5" /> Set Active</>)}
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
};

// ─── New Partner Registration Form ───────────────────────────────────────────
const NewPartnerModal: React.FC<{ onClose: () => void; onSubmit: (data: Partial<DeliveryPartner>) => void }> = ({ onClose, onSubmit }) => {
  const [form, setForm] = useState({ name: '', mobile: '', email: '', serviceAreas: '', vehicleType: 'Electric Scooter', vehicleNumber: '', availability: '' });
  const [step, setStep] = useState(1);

  const VEHICLE_TYPES = ['Electric Scooter', 'Petrol Scooter', 'Bicycle', 'Electric Cycle', 'Mini Truck'];
  const AREAS = ['Madhapur', 'Kondapur', 'Gachibowli', 'Jubilee Hills', 'Banjara Hills', 'Kukatpally', 'Secunderabad', 'Begumpet'];

  return (
    <Modal open title="Register Delivery Partner" onClose={onClose} size="lg"
      footer={
        <div className="flex gap-3">
          {step > 1 ? <button onClick={() => setStep(s => s - 1)} className="flex-1 px-4 py-2.5 border border-cream-300 text-xs text-charcoal-700 rounded-xl">Back</button>
            : <button onClick={onClose} className="flex-1 px-4 py-2.5 border border-cream-300 text-xs text-charcoal-700 rounded-xl">Cancel</button>}
          {step < 3 ? <button onClick={() => setStep(s => s + 1)} className="flex-1 px-4 py-2.5 bg-forest-800 text-white text-xs font-semibold rounded-xl hover:bg-forest-900">Continue →</button>
            : <button onClick={() => { onSubmit({ ...form, serviceAreas: form.serviceAreas.split(',').map(s => s.trim()), status: 'application_submitted' }); onClose(); }} className="flex-1 px-4 py-2.5 bg-forest-800 text-white text-xs font-semibold rounded-xl">Submit Application</button>}
        </div>
      }
    >
      <div className="space-y-4 text-xs">
        <div className="flex items-center gap-2 mb-2">
          {[1, 2, 3].map((s) => (<React.Fragment key={s}><div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${step >= s ? 'bg-forest-800 text-white' : 'bg-cream-200 text-charcoal-500'}`}>{step > s ? '✓' : s}</div>{s < 3 && <div className={`flex-1 h-0.5 ${step > s ? 'bg-fresh-500' : 'bg-cream-200'}`} />}</React.Fragment>))}
        </div>

        {step === 1 && (
          <div className="space-y-3">
            <p className="font-semibold text-sm text-charcoal-700">Personal Information</p>
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Full Name" required><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" /></FormField>
              <FormField label="Mobile Number" required><input value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" placeholder="+91 XXXXX XXXXX" /></FormField>
              <FormField label="Email" className="col-span-2"><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" /></FormField>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3">
            <p className="font-semibold text-sm text-charcoal-700">Vehicle & Service Area</p>
            <FormField label="Vehicle Type"><select value={form.vehicleType} onChange={(e) => setForm({ ...form, vehicleType: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs bg-white">{VEHICLE_TYPES.map(v => <option key={v}>{v}</option>)}</select></FormField>
            <FormField label="Vehicle Registration Number" hint="Required for scooters and motorised vehicles"><input value={form.vehicleNumber} onChange={(e) => setForm({ ...form, vehicleNumber: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs font-mono" placeholder="TS09EV0000" /></FormField>
            <FormField label="Service Areas" hint="Enter comma-separated area names"><input value={form.serviceAreas} onChange={(e) => setForm({ ...form, serviceAreas: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" placeholder="e.g. Madhapur, Kondapur" /></FormField>
            <FormField label="Availability"><input value={form.availability} onChange={(e) => setForm({ ...form, availability: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" placeholder="e.g. Morning 4:30 AM – 8:00 AM" /></FormField>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3">
            <p className="font-semibold text-sm text-charcoal-700">Identity & Document Upload</p>
            <InfoBanner type="info" message="Documents are uploaded for KYC verification. Bank details should be provided separately through a secure channel." />
            <FileUpload label="Aadhaar Card (both sides)" required />
            <FileUpload label="Driving Licence (if applicable for motorised vehicle)" />
            <FileUpload label="Vehicle Registration Certificate (RC)" />
            <InfoBanner type="warning" message="Bank payout details (account number, IFSC) will be collected through a separate secure onboarding process. Do not share full bank credentials in this form." />
            <div className="flex items-start gap-2">
              <input type="checkbox" id="terms-del" className="mt-0.5 accent-forest-700" required />
              <label htmlFor="terms-del" className="text-charcoal-600">I confirm all information is accurate. I understand this is an application and not a guaranteed offer of work or employment.</label>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

// ─── Main Page ────────────────────────────────────────────────────────────────
export const AdminDeliveryManagement: React.FC = () => {
  const [partners, setPartners] = useState(MOCK_DELIVERY_PARTNERS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewPartner, setViewPartner] = useState<DeliveryPartner | null>(null);
  const [showNewForm, setShowNewForm] = useState(false);
  const { showToast } = useNotification();

  const filtered = useMemo(() => partners.filter((p) => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.mobile.includes(search);
    const matchStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchSearch && matchStatus;
  }), [partners, search, statusFilter]);

  const handleApprove = (id: string) => {
    setPartners((prev) => prev.map((p) => p.id === id ? { ...p, status: 'active', activatedOn: '2026-10-28' } : p));
    showToast('Delivery partner approved and activated.', 'success');
    setViewPartner(null);
  };

  const handleReject = (id: string, reason: string) => {
    setPartners((prev) => prev.map((p) => p.id === id ? { ...p, status: 'rejected', rejectionReason: reason } : p));
    showToast('Partner application rejected.', 'error');
    setViewPartner(null);
  };

  const handleToggleStatus = (id: string) => {
    setPartners((prev) => prev.map((p) => p.id === id ? { ...p, status: p.status === 'active' ? 'inactive' : 'active' } : p));
    showToast('Partner status updated.', 'info');
  };

  const handleNewSubmit = (data: Partial<DeliveryPartner>) => {
    setPartners((prev) => [{
      id: `DEL-${Date.now()}`,
      name: data.name || '',
      mobile: data.mobile || '',
      email: data.email || '',
      serviceAreas: (data as any).serviceAreas || [],
      vehicleType: (data as any).vehicleType || 'Electric Scooter',
      availability: (data as any).availability || '',
      status: 'application_submitted',
      appliedOn: '2026-10-28',
      totalDeliveries: 0,
      successRate: 0,
      todayEarnings: 0,
      weeklyEarnings: 0,
      bankAccountMasked: '••••••',
      ifscMasked: '••••••',
      documents: [],
    }, ...prev]);
    showToast('Delivery partner application submitted.', 'success');
  };

  const counts = {
    total: partners.length,
    active: partners.filter((p) => p.status === 'active').length,
    pending: partners.filter((p) => ['application_submitted', 'under_review'].includes(p.status)).length,
    totalDeliveries: partners.reduce((a, p) => a + p.totalDeliveries, 0),
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Delivery Partner Management"
        description="Manage partner registrations, approvals, status, and performance."
        action={
          <button onClick={() => setShowNewForm(true)} className="inline-flex items-center gap-2 px-4 py-2 bg-forest-800 text-white text-xs font-semibold rounded-xl hover:bg-forest-900 transition">
            <Plus className="w-4 h-4" /> Add Partner
          </button>
        }
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Partners', value: counts.total },
          { label: 'Active', value: counts.active },
          { label: 'Pending Review', value: counts.pending, alert: counts.pending > 0 },
          { label: 'Total Deliveries', value: counts.totalDeliveries.toLocaleString() },
        ].map(({ label, value, alert }) => (
          <div key={label} className={`bg-white rounded-2xl p-4 border shadow-sm ${alert ? 'border-amber-300 bg-amber-50/20' : 'border-cream-200'}`}>
            <div className="text-2xl font-bold text-forest-950">{value}</div>
            <div className="text-[11px] text-charcoal-500 mt-0.5">{label}</div>
            {alert && <div className="text-[10px] text-amber-700 font-semibold mt-1 flex items-center gap-1"><AlertTriangle className="w-3 h-3" />Needs attention</div>}
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name or mobile..." className="flex-1" />
        <FilterSelect value={statusFilter} onChange={setStatusFilter} options={[
          { value: 'all', label: 'All Status' },
          { value: 'application_submitted', label: 'Application Submitted' },
          { value: 'under_review', label: 'Under Review' },
          { value: 'active', label: 'Active' },
          { value: 'inactive', label: 'Inactive' },
          { value: 'rejected', label: 'Rejected' },
          { value: 'suspended', label: 'Suspended' },
        ]} />
      </div>

      <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card">
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead className="bg-cream-50/80 border-b border-cream-200 text-charcoal-600 uppercase text-[10px] font-bold tracking-wider">
              <tr>
                <th className="py-3 px-4">Partner</th>
                <th className="py-3 px-4">Contact</th>
                <th className="py-3 px-4">Service Areas</th>
                <th className="py-3 px-4">Vehicle</th>
                <th className="py-3 px-4 text-right">Deliveries</th>
                <th className="py-3 px-4 text-right">Success %</th>
                <th className="py-3 px-4">Applied</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">View</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-100 text-charcoal-700">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-cream-50/40 transition">
                  <td className="py-3 px-4">
                    <div className="font-semibold text-forest-950">{p.name}</div>
                    <div className="text-[10px] font-mono text-charcoal-400">{p.id}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div>{p.mobile}</div>
                    <div className="text-[10px] text-charcoal-400 truncate max-w-[140px]">{p.email}</div>
                  </td>
                  <td className="py-3 px-4 text-charcoal-500">{p.serviceAreas.join(', ')}</td>
                  <td className="py-3 px-4">
                    <div>{p.vehicleType}</div>
                    {p.vehicleNumber && <div className="text-[10px] font-mono text-charcoal-400">{p.vehicleNumber}</div>}
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-bold">{p.totalDeliveries.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right">
                    <span className={p.successRate >= 95 ? 'text-fresh-700 font-bold' : p.successRate > 0 ? 'text-amber-700' : 'text-charcoal-400'}>
                      {p.successRate > 0 ? `${p.successRate}%` : '—'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-charcoal-500">{p.appliedOn}</td>
                  <td className="py-3 px-4"><StatusBadge status={p.status} label={STATUS_LABELS[p.status]} /></td>
                  <td className="py-3 px-4">
                    <button onClick={() => setViewPartner(p)} className="p-1.5 rounded-lg text-charcoal-400 hover:text-forest-700 hover:bg-forest-50 transition">
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={9} className="py-12"><EmptyState icon={Bike} title="No partners found" /></td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {viewPartner && (
        <PartnerDetailModal
          partner={viewPartner}
          onClose={() => setViewPartner(null)}
          onApprove={handleApprove}
          onReject={handleReject}
          onToggleStatus={handleToggleStatus}
        />
      )}

      {showNewForm && <NewPartnerModal onClose={() => setShowNewForm(false)} onSubmit={handleNewSubmit} />}
    </div>
  );
};
