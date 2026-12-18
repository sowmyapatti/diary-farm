import React, { useState, useMemo } from 'react';
import {
  Store, User, Phone, Mail, MapPin, FileCheck2, Package, CheckCircle2,
  XCircle, Clock, Eye, Plus, Upload, AlertTriangle, Building2,
  Hash, Truck, ToggleRight, ToggleLeft, Download, FileText,
} from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';
import {
  Modal, SearchBar, FilterSelect, StatusBadge, SectionHeader,
  ConfirmationDialog, InfoBanner, FileUpload, FormField, EmptyState, DashboardStatCard,
} from '../../components/ui';

type ApplicationStatus = 'draft' | 'submitted' | 'under_review' | 'approved' | 'rejected' | 'suspended';

interface SellerApplication {
  id: string;
  businessName: string;
  contactPerson: string;
  mobile: string;
  email: string;
  address: string;
  pincode: string;
  district: string;
  productCategories: string[];
  expectedSupplyQty: string;
  fssaiLicense: string;
  gstNumber: string;
  status: ApplicationStatus;
  appliedOn: string;
  reviewedOn?: string;
  rejectionReason?: string;
  internalNotes?: string;
  documents: { name: string; type: string; status: 'uploaded' | 'verified' | 'pending' }[];
}

const MOCK_SELLER_APPLICATIONS: SellerApplication[] = [
  {
    id: 'SELL-001',
    businessName: 'Chevella Dairy Producer Society',
    contactPerson: 'Balram Yadav',
    mobile: '+91 99890 33211',
    email: 'contact@chevelladairy.org',
    address: 'Survey No. 142, Chevella Village',
    pincode: '501501',
    district: 'Rangareddy',
    productCategories: ['Milk (A2 Gir Cow)', 'Curd', 'Butter'],
    expectedSupplyQty: '650 Liters / day',
    fssaiLicense: '13623014000881',
    gstNumber: '36AAACB1234F1Z8',
    status: 'approved',
    appliedOn: '2023-05-12',
    reviewedOn: '2023-05-18',
    documents: [
      { name: 'FSSAI_Certificate.pdf', type: 'FSSAI License', status: 'verified' },
      { name: 'Society_Reg.pdf', type: 'Registration Certificate', status: 'verified' },
      { name: 'GST_Certificate.pdf', type: 'GST Certificate', status: 'verified' },
    ],
  },
  {
    id: 'SELL-002',
    businessName: 'Shankarpally Organic Dairy',
    contactPerson: 'Ravi Naidu',
    mobile: '+91 98001 55678',
    email: 'ravi@shankarpallydairy.com',
    address: 'Plot 8, Mokila Road, Shankarpally',
    pincode: '501504',
    district: 'Rangareddy',
    productCategories: ['Murrah Buffalo Milk', 'Ghee'],
    expectedSupplyQty: '400 Liters / day',
    fssaiLicense: 'Pending application',
    gstNumber: '36BCDNS9988K1Z1',
    status: 'under_review',
    appliedOn: '2026-10-15',
    reviewedOn: undefined,
    internalNotes: 'FSSAI license application submitted, awaiting Telangana FSO inspection.',
    documents: [
      { name: 'GST_Certificate.pdf', type: 'GST Certificate', status: 'verified' },
      { name: 'FSSAI_Acknowledgement.pdf', type: 'FSSAI Ack', status: 'pending' },
      { name: 'Farm_Photos.jpg', type: 'Farm Evidence', status: 'uploaded' },
    ],
  },
  {
    id: 'SELL-003',
    businessName: 'Medchal Milk Co-operative',
    contactPerson: 'Srikanth Reddy',
    mobile: '+91 95550 12345',
    email: 'medchal.milk@example.com',
    address: '23, Main Road, Medchal',
    pincode: '501401',
    district: 'Medchal-Malkajgiri',
    productCategories: ['Cow Milk', 'Buttermilk'],
    expectedSupplyQty: '280 Liters / day',
    fssaiLicense: '13623019000234',
    gstNumber: '36XYZML2233P1Z5',
    status: 'submitted',
    appliedOn: '2026-10-22',
    documents: [
      { name: 'FSSAI_License.pdf', type: 'FSSAI License', status: 'uploaded' },
      { name: 'Co-op_Reg.pdf', type: 'Registration', status: 'uploaded' },
    ],
  },
  {
    id: 'SELL-004',
    businessName: 'Vikarabad Artisan Dairy',
    contactPerson: 'Lakshmi Prasad',
    mobile: '+91 87654 99001',
    email: 'vikarabad.dairy@example.com',
    address: 'Main Bazar, Vikarabad',
    pincode: '501101',
    district: 'Vikarabad',
    productCategories: ['Paneer', 'Khoa'],
    expectedSupplyQty: '50 kg Paneer / day',
    fssaiLicense: '',
    gstNumber: '',
    status: 'rejected',
    appliedOn: '2026-09-05',
    reviewedOn: '2026-09-15',
    rejectionReason: 'FSSAI food business license not provided. Reapply after obtaining valid FBO registration.',
    documents: [],
  },
];

const STATUS_LABELS: Record<ApplicationStatus, string> = {
  draft: 'Draft',
  submitted: 'Submitted',
  under_review: 'Under Review',
  approved: 'Approved',
  rejected: 'Rejected',
  suspended: 'Suspended',
};

// ─── Application Detail Modal ─────────────────────────────────────────────────
const ApplicationDetailModal: React.FC<{
  app: SellerApplication;
  onClose: () => void;
  onApprove: (id: string) => void;
  onReject: (id: string, reason: string) => void;
}> = ({ app, onClose, onApprove, onReject }) => {
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectForm, setShowRejectForm] = useState(false);

  const docStatusColors: Record<string, string> = {
    verified: 'text-fresh-700 bg-fresh-50',
    uploaded: 'text-blue-700 bg-blue-50',
    pending: 'text-amber-700 bg-amber-50',
  };

  return (
    <Modal open title={app.businessName} onClose={onClose} size="lg">
      <div className="space-y-4 text-xs">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 p-4 bg-cream-50 rounded-2xl border border-cream-200">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-forest-950 text-sm">{app.businessName}</h3>
              <StatusBadge status={app.status} label={STATUS_LABELS[app.status]} />
            </div>
            <div className="text-charcoal-500">{app.contactPerson} · {app.mobile} · {app.email}</div>
            <div className="text-charcoal-500">{app.address}, {app.district} – {app.pincode}</div>
          </div>
          <div className="text-right text-[11px] text-charcoal-400">
            <div>Applied: {app.appliedOn}</div>
            {app.reviewedOn && <div>Reviewed: {app.reviewedOn}</div>}
          </div>
        </div>

        {/* Details */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-cream-50 rounded-xl p-3">
            <div className="text-[10px] text-charcoal-400 uppercase font-bold mb-1">FSSAI License</div>
            <div className="font-mono font-semibold text-forest-950">{app.fssaiLicense || 'Not provided'}</div>
          </div>
          <div className="bg-cream-50 rounded-xl p-3">
            <div className="text-[10px] text-charcoal-400 uppercase font-bold mb-1">GST Number</div>
            <div className="font-mono font-semibold text-forest-950">{app.gstNumber || 'Not provided'}</div>
          </div>
          <div className="bg-cream-50 rounded-xl p-3">
            <div className="text-[10px] text-charcoal-400 uppercase font-bold mb-1">Product Categories</div>
            <div className="font-semibold text-charcoal-800">{app.productCategories.join(', ')}</div>
          </div>
          <div className="bg-cream-50 rounded-xl p-3">
            <div className="text-[10px] text-charcoal-400 uppercase font-bold mb-1">Expected Supply</div>
            <div className="font-semibold text-charcoal-800">{app.expectedSupplyQty}</div>
          </div>
        </div>

        {/* Documents */}
        <div>
          <div className="font-semibold text-charcoal-700 mb-2">Uploaded Documents</div>
          {app.documents.length === 0 ? (
            <EmptyState icon={FileText} title="No documents uploaded" />
          ) : (
            <div className="space-y-2">
              {app.documents.map((doc, i) => (
                <div key={i} className="flex items-center justify-between p-2.5 bg-cream-50 rounded-xl border border-cream-200">
                  <div className="flex items-center gap-2">
                    <FileCheck2 className="w-4 h-4 text-charcoal-500" />
                    <div>
                      <div className="font-semibold text-charcoal-800">{doc.name}</div>
                      <div className="text-[10px] text-charcoal-400">{doc.type}</div>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold capitalize ${docStatusColors[doc.status]}`}>
                    {doc.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Rejection reason */}
        {app.rejectionReason && (
          <InfoBanner type="error" message={`Rejection reason: ${app.rejectionReason}`} />
        )}

        {/* Internal notes */}
        {app.internalNotes && (
          <InfoBanner type="warning" message={`Internal note: ${app.internalNotes}`} />
        )}

        {/* Actions for pending applications */}
        {(app.status === 'submitted' || app.status === 'under_review') && (
          <div className="border-t border-cream-200 pt-4 space-y-3">
            {!showRejectForm ? (
              <div className="flex gap-3">
                <button
                  onClick={() => onApprove(app.id)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-forest-800 text-white text-xs font-semibold rounded-xl hover:bg-forest-900 transition"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Approve Application
                </button>
                <button
                  onClick={() => setShowRejectForm(true)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-xl hover:bg-red-100 transition"
                >
                  <XCircle className="w-3.5 h-3.5" /> Reject Application
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <label className="text-xs font-semibold text-charcoal-700">Rejection reason (required)</label>
                <textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Explain why the application is being rejected..."
                  className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs resize-none h-20"
                />
                <div className="flex gap-2">
                  <button onClick={() => setShowRejectForm(false)} className="flex-1 px-3 py-2 rounded-xl border border-cream-300 text-xs text-charcoal-700">Cancel</button>
                  <button
                    onClick={() => rejectionReason && onReject(app.id, rejectionReason)}
                    disabled={!rejectionReason.trim()}
                    className="flex-1 px-3 py-2 rounded-xl bg-red-600 text-white text-xs font-semibold disabled:opacity-40"
                  >
                    Confirm Rejection
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
};

// ─── New Seller Application Form ──────────────────────────────────────────────
const NewApplicationModal: React.FC<{ onClose: () => void; onSubmit: (app: Partial<SellerApplication>) => void }> = ({
  onClose, onSubmit,
}) => {
  const [form, setForm] = useState({
    businessName: '',
    contactPerson: '',
    mobile: '',
    email: '',
    address: '',
    pincode: '',
    district: '',
    productCategories: [] as string[],
    expectedSupplyQty: '',
    fssaiLicense: '',
    gstNumber: '',
  });
  const [docs, setDocs] = useState<string[]>([]);
  const [step, setStep] = useState(1);

  const CATEGORIES = ['Cow Milk', 'Buffalo Milk', 'Curd', 'Buttermilk', 'Paneer', 'Ghee', 'Butter', 'Khoa/Mawa', 'Other'];
  const DISTRICTS = ['Rangareddy', 'Medchal-Malkajgiri', 'Hyderabad', 'Sangareddy', 'Vikarabad', 'Nalgonda', 'Other'];

  const toggleCategory = (cat: string) =>
    setForm((f) => ({
      ...f,
      productCategories: f.productCategories.includes(cat)
        ? f.productCategories.filter((c) => c !== cat)
        : [...f.productCategories, cat],
    }));

  const handleSubmit = () => {
    if (!form.businessName || !form.contactPerson || !form.mobile) return;
    onSubmit({ ...form, status: 'submitted' });
    onClose();
  };

  return (
    <Modal open title="New Seller / Supplier Application" onClose={onClose} size="lg"
      footer={
        <div className="flex gap-3">
          {step > 1 ? (
            <button onClick={() => setStep(step - 1)} className="flex-1 px-4 py-2.5 border border-cream-300 text-xs font-semibold text-charcoal-700 rounded-xl">Back</button>
          ) : (
            <button onClick={onClose} className="flex-1 px-4 py-2.5 border border-cream-300 text-xs font-semibold text-charcoal-700 rounded-xl">Cancel</button>
          )}
          {step < 3 ? (
            <button onClick={() => setStep(step + 1)} className="flex-1 px-4 py-2.5 bg-forest-800 text-white text-xs font-semibold rounded-xl hover:bg-forest-900 transition">
              Continue →
            </button>
          ) : (
            <button onClick={handleSubmit} className="flex-1 px-4 py-2.5 bg-forest-800 text-white text-xs font-semibold rounded-xl hover:bg-forest-900 transition">
              Submit Application
            </button>
          )}
        </div>
      }
    >
      <div className="space-y-4 text-xs">
        {/* Steps */}
        <div className="flex items-center gap-2 mb-4">
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${step >= s ? 'bg-forest-800 text-white' : 'bg-cream-200 text-charcoal-500'}`}>
                {step > s ? '✓' : s}
              </div>
              {s < 3 && <div className={`flex-1 h-0.5 ${step > s ? 'bg-fresh-500' : 'bg-cream-200'}`} />}
            </React.Fragment>
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-3">
            <p className="font-semibold text-sm text-charcoal-700">Business Information</p>
            <FormField label="Business Name" required>
              <input value={form.businessName} onChange={(e) => setForm({ ...form, businessName: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" placeholder="e.g. ABC Dairy Producer Society" />
            </FormField>
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Contact Person" required>
                <input value={form.contactPerson} onChange={(e) => setForm({ ...form, contactPerson: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" />
              </FormField>
              <FormField label="Mobile Number" required>
                <input value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" placeholder="+91 XXXXX XXXXX" />
              </FormField>
              <FormField label="Email Address">
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" />
              </FormField>
              <FormField label="PIN Code" required>
                <input value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" maxLength={6} />
              </FormField>
            </div>
            <FormField label="Business Address">
              <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" />
            </FormField>
            <FormField label="District">
              <select value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs bg-white">
                <option value="">Select district</option>
                {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </FormField>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3">
            <p className="font-semibold text-sm text-charcoal-700">Product & Supply Details</p>
            <div>
              <label className="font-semibold text-charcoal-700 block mb-2">Product Categories (select all that apply)</label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${form.productCategories.includes(cat) ? 'bg-forest-800 text-white border-forest-800' : 'border-cream-300 text-charcoal-600 hover:border-forest-400'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <FormField label="Expected Daily Supply Quantity">
              <input value={form.expectedSupplyQty} onChange={(e) => setForm({ ...form, expectedSupplyQty: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs" placeholder="e.g. 500 Liters / day" />
            </FormField>
            <FormField label="FSSAI License Number" hint="Food Business Operator registration number">
              <input value={form.fssaiLicense} onChange={(e) => setForm({ ...form, fssaiLicense: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs font-mono" placeholder="14-digit FSSAI license number" />
            </FormField>
            <FormField label="GST Number">
              <input value={form.gstNumber} onChange={(e) => setForm({ ...form, gstNumber: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs font-mono" placeholder="15-character GSTIN" />
            </FormField>
            <InfoBanner type="warning" message="The actual legal and product labelling requirements must be verified for your specific business and product categories before launch." />
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <p className="font-semibold text-sm text-charcoal-700">Document Uploads</p>
            <p className="text-charcoal-500">Upload scanned copies or clear photographs. Accepted: PDF, JPG, PNG (max 5MB each).</p>
            <FileUpload label="FSSAI Food Business License" accept=".pdf,.jpg,.jpeg,.png" onFile={(name) => setDocs([...docs, name])} />
            <FileUpload label="Society / Business Registration Certificate" accept=".pdf,.jpg,.jpeg,.png" onFile={(name) => setDocs([...docs, name])} />
            <FileUpload label="GST Certificate" accept=".pdf,.jpg,.jpeg,.png" onFile={(name) => setDocs([...docs, name])} />
            <FileUpload label="Farm or Facility Photographs (optional)" accept=".jpg,.jpeg,.png" onFile={(name) => setDocs([...docs, name])} />
            <div className="flex items-start gap-2 mt-2">
              <input type="checkbox" id="consent" className="mt-0.5 accent-forest-700" required />
              <label htmlFor="consent" className="text-charcoal-600 leading-relaxed">
                I confirm that the information provided is accurate and that uploaded documents are genuine. I understand that approval of this application constitutes a business partnership, not employment.
              </label>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

// ─── Main Seller Management Page ─────────────────────────────────────────────
export const AdminSellerManagement: React.FC = () => {
  const [applications, setApplications] = useState(MOCK_SELLER_APPLICATIONS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewApp, setViewApp] = useState<SellerApplication | null>(null);
  const [showNewForm, setShowNewForm] = useState(false);
  const { showToast } = useNotification();

  const filtered = useMemo(() => applications.filter((a) => {
    const matchSearch = !search || a.businessName.toLowerCase().includes(search.toLowerCase()) || a.contactPerson.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || a.status === statusFilter;
    return matchSearch && matchStatus;
  }), [applications, search, statusFilter]);

  const handleApprove = (id: string) => {
    setApplications((prev) => prev.map((a) => a.id === id ? { ...a, status: 'approved', reviewedOn: '2026-10-28' } : a));
    showToast('Application approved. Seller account activated.', 'success');
    setViewApp(null);
  };

  const handleReject = (id: string, reason: string) => {
    setApplications((prev) => prev.map((a) => a.id === id ? { ...a, status: 'rejected', rejectionReason: reason, reviewedOn: '2026-10-28' } : a));
    showToast('Application rejected.', 'error');
    setViewApp(null);
  };

  const handleNewSubmit = (data: Partial<SellerApplication>) => {
    const newApp: SellerApplication = {
      id: `SELL-${Date.now()}`,
      businessName: data.businessName || '',
      contactPerson: data.contactPerson || '',
      mobile: data.mobile || '',
      email: data.email || '',
      address: data.address || '',
      pincode: data.pincode || '',
      district: data.district || '',
      productCategories: data.productCategories || [],
      expectedSupplyQty: data.expectedSupplyQty || '',
      fssaiLicense: data.fssaiLicense || '',
      gstNumber: data.gstNumber || '',
      status: 'submitted',
      appliedOn: '2026-10-28',
      documents: [],
    };
    setApplications((prev) => [newApp, ...prev]);
    showToast('Seller application submitted', 'success');
  };

  const counts = {
    total: applications.length,
    pending: applications.filter((a) => ['submitted', 'under_review'].includes(a.status)).length,
    approved: applications.filter((a) => a.status === 'approved').length,
    rejected: applications.filter((a) => a.status === 'rejected').length,
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Seller & Supplier Management"
        description="Manage dairy producer and supplier applications, approvals, and verification status."
        action={
          <button
            onClick={() => setShowNewForm(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-forest-800 text-white text-xs font-semibold rounded-xl hover:bg-forest-900 transition"
          >
            <Plus className="w-4 h-4" /> Add Application
          </button>
        }
      />

      {/* KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Applications', value: counts.total },
          { label: 'Pending Review', value: counts.pending, alert: counts.pending > 0 },
          { label: 'Approved', value: counts.approved },
          { label: 'Rejected', value: counts.rejected },
        ].map(({ label, value, alert }) => (
          <div key={label} className={`bg-white rounded-2xl p-4 border shadow-sm ${alert ? 'border-amber-300 bg-amber-50/20' : 'border-cream-200'}`}>
            <div className="text-2xl font-bold text-forest-950">{value}</div>
            <div className="text-[11px] text-charcoal-500 mt-0.5">{label}</div>
            {alert && <div className="text-[10px] text-amber-700 font-semibold mt-1 flex items-center gap-1"><AlertTriangle className="w-3 h-3" />Needs attention</div>}
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by business name or contact..." className="flex-1" />
        <FilterSelect
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { value: 'all', label: 'All Status' },
            { value: 'submitted', label: 'Submitted' },
            { value: 'under_review', label: 'Under Review' },
            { value: 'approved', label: 'Approved' },
            { value: 'rejected', label: 'Rejected' },
            { value: 'suspended', label: 'Suspended' },
          ]}
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card">
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead className="bg-cream-50/80 border-b border-cream-200 text-charcoal-600 uppercase text-[10px] font-bold tracking-wider">
              <tr>
                <th className="py-3 px-4">Business</th>
                <th className="py-3 px-4">Contact</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">Products</th>
                <th className="py-3 px-4">Supply</th>
                <th className="py-3 px-4">Documents</th>
                <th className="py-3 px-4">Applied</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-100 text-charcoal-700">
              {filtered.map((app) => (
                <tr key={app.id} className="hover:bg-cream-50/40 transition">
                  <td className="py-3 px-4">
                    <div className="font-semibold text-forest-950">{app.businessName}</div>
                    <div className="text-[10px] font-mono text-charcoal-400">{app.id}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div>{app.contactPerson}</div>
                    <div className="text-[10px] text-charcoal-400">{app.mobile}</div>
                  </td>
                  <td className="py-3 px-4 text-charcoal-500">
                    {app.district}
                    <div className="text-[10px] text-charcoal-400">{app.pincode}</div>
                  </td>
                  <td className="py-3 px-4 text-charcoal-600 max-w-[120px] truncate" title={app.productCategories.join(', ')}>
                    {app.productCategories.slice(0, 2).join(', ')}{app.productCategories.length > 2 && `+${app.productCategories.length - 2}`}
                  </td>
                  <td className="py-3 px-4">{app.expectedSupplyQty}</td>
                  <td className="py-3 px-4">
                    <span className={`font-semibold ${app.documents.length > 0 ? 'text-fresh-700' : 'text-amber-600'}`}>
                      {app.documents.length} uploaded
                    </span>
                  </td>
                  <td className="py-3 px-4 text-charcoal-500">{app.appliedOn}</td>
                  <td className="py-3 px-4">
                    <StatusBadge status={app.status} label={STATUS_LABELS[app.status]} />
                  </td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => setViewApp(app)}
                      className="p-1.5 rounded-lg text-charcoal-400 hover:text-forest-700 hover:bg-forest-50 transition"
                      title="View application"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-12">
                    <EmptyState icon={Store} title="No applications found" description="Try adjusting your search or filters." />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {viewApp && (
        <ApplicationDetailModal
          app={viewApp}
          onClose={() => setViewApp(null)}
          onApprove={handleApprove}
          onReject={handleReject}
        />
      )}

      {/* New Application Form */}
      {showNewForm && (
        <NewApplicationModal
          onClose={() => setShowNewForm(false)}
          onSubmit={handleNewSubmit}
        />
      )}
    </div>
  );
};
