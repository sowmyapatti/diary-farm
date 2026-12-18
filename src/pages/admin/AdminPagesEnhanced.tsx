import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Package, Boxes, Factory, ShoppingBag, Users, Store, Bike, MapPin, Navigation,
  CalendarDays, CreditCard, RotateCcw, TicketPercent, Star, LifeBuoy, BarChart3,
  ShieldCheck, Settings, ClipboardList, Search, Plus, Trash2, CheckCircle2,
  XCircle, AlertTriangle, Clock, Edit2, Eye, X, ChevronDown, ArrowUpDown,
  Download, Filter, RefreshCw, TrendingUp, Milk, Activity, FileText, MoreVertical,
  ToggleLeft, ToggleRight, IndianRupee,
} from 'lucide-react';
import {
  MOCK_PRODUCTS, MOCK_CATEGORIES, MOCK_ORDERS_EXTENDED, MOCK_SUBSCRIPTIONS,
  TELANGANA_DELIVERY_ZONES, MOCK_MILK_BATCHES, MOCK_REVIEWS, DEMO_USERS,
  MOCK_INVENTORY_RECORDS, MOCK_INVENTORY_MOVEMENTS, MOCK_PRODUCTION_RECORDS,
  MOCK_CATTLE, MOCK_HEALTH_EVENTS, MOCK_FEEDING_RECORDS, MOCK_VET_VISITS,
  MOCK_FEED_STOCKS, MOCK_WASTAGE, MOCK_PAYMENTS,
} from '../../mock/data';
import { useNotification } from '../../context/NotificationContext';
import { Product, Order, OrderStatus, VALID_ORDER_TRANSITIONS } from '../../types';

// ─── Shared UI Components ─────────────────────────────────────────────────────
const SectionHeader: React.FC<{
  title: string;
  description?: string;
  action?: React.ReactNode;
}> = ({ title, description, action }) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-cream-200">
    <div>
      <h1 className="text-2xl font-serif font-bold text-forest-950">{title}</h1>
      {description && <p className="text-xs text-charcoal-500 mt-0.5">{description}</p>}
    </div>
    {action}
  </div>
);

const StatusBadge: React.FC<{ status: string; map?: Record<string, string> }> = ({ status, map }) => {
  const defaultMap: Record<string, string> = {
    active: 'bg-fresh-100 text-fresh-800',
    inactive: 'bg-cream-200 text-charcoal-600',
    in_stock: 'bg-fresh-100 text-fresh-800',
    low_stock: 'bg-amber-100 text-amber-800',
    out_of_stock: 'bg-red-100 text-red-700',
    delivered: 'bg-fresh-100 text-fresh-800',
    out_for_delivery: 'bg-blue-100 text-blue-800',
    preparing: 'bg-amber-100 text-amber-800',
    confirmed: 'bg-indigo-100 text-indigo-800',
    pending_confirmation: 'bg-yellow-100 text-yellow-800',
    cancelled: 'bg-red-100 text-red-700',
    delivery_failed: 'bg-red-100 text-red-700',
    ready_for_dispatch: 'bg-purple-100 text-purple-800',
    placed: 'bg-yellow-100 text-yellow-800',
    packed: 'bg-amber-100 text-amber-800',
    paid: 'bg-fresh-100 text-fresh-800',
    pending: 'bg-amber-100 text-amber-800',
    refunded: 'bg-blue-100 text-blue-800',
    failed: 'bg-red-100 text-red-700',
  };
  const colorMap = map || defaultMap;
  const classes = colorMap[status] || 'bg-cream-100 text-charcoal-700';
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${classes}`}>
      {status.replace(/_/g, ' ')}
    </span>
  );
};

// ─── Modal Wrapper ────────────────────────────────────────────────────────────
const Modal: React.FC<{ open: boolean; title: string; onClose: () => void; children: React.ReactNode; wide?: boolean }> = ({
  open, title, onClose, children, wide,
}) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className={`bg-white rounded-3xl shadow-2xl border border-cream-200 flex flex-col max-h-[90vh] ${wide ? 'max-w-3xl w-full' : 'max-w-lg w-full'}`}>
        <div className="flex items-center justify-between p-5 border-b border-cream-200 shrink-0">
          <h2 className="font-serif font-bold text-base text-forest-950">{title}</h2>
          <button onClick={onClose} className="p-1.5 rounded-xl text-charcoal-400 hover:bg-cream-100 transition">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          {children}
        </div>
      </div>
    </div>
  );
};

// ─── Confirm Dialog ───────────────────────────────────────────────────────────
const Confirm: React.FC<{
  open: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  danger?: boolean;
}> = ({ open, title, message, onConfirm, onCancel, danger }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-cream-200">
        <div className="flex items-start gap-3 mb-5">
          <div className={`p-2 rounded-xl shrink-0 ${danger ? 'bg-red-100' : 'bg-amber-100'}`}>
            <AlertTriangle className={`w-5 h-5 ${danger ? 'text-red-600' : 'text-amber-600'}`} />
          </div>
          <div>
            <h3 className="font-bold text-forest-950">{title}</h3>
            <p className="text-xs text-charcoal-600 mt-1">{message}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 px-4 py-2.5 rounded-xl border border-cream-300 text-xs font-semibold text-charcoal-700 hover:bg-cream-50">
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={`flex-1 px-4 py-2.5 rounded-xl text-xs font-semibold text-white ${danger ? 'bg-red-600 hover:bg-red-700' : 'bg-forest-800 hover:bg-forest-900'}`}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// 1. ADMIN PRODUCTS — Full CRUD with form, validation, search, filter
// ═══════════════════════════════════════════════════════════════════════════════
export const AdminProductsEnhanced: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showFormModal, setShowFormModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [viewProduct, setViewProduct] = useState<Product | null>(null);
  const [confirmDeactivate, setConfirmDeactivate] = useState<string | null>(null);
  const { showToast } = useNotification();

  const [form, setForm] = useState<Partial<Product>>({});

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchSearch = search === '' || p.name.toLowerCase().includes(search.toLowerCase()) || p.category.includes(search.toLowerCase());
      const matchCat = categoryFilter === 'all' || p.category === categoryFilter;
      const matchStatus = statusFilter === 'all' || (statusFilter === 'active' ? p.isActive : !p.isActive);
      return matchSearch && matchCat && matchStatus;
    });
  }, [products, search, categoryFilter, statusFilter]);

  const handleToggleActive = (id: string) => {
    setProducts((prev) =>
      prev.map((p) => p.id === id ? { ...p, isActive: !p.isActive, inStock: p.isActive ? false : p.inStock } : p)
    );
    showToast('Product status updated', 'success');
    setConfirmDeactivate(null);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setForm({ ...p });
    setShowFormModal(true);
  };

  const handleOpenCreate = () => {
    setEditingProduct(null);
    setForm({ name: '', category: 'milk', categoryName: 'Milk', price: 0, unit: '', isActive: true, inStock: true, subscriptionEligibility: false, variants: [] });
    setShowFormModal(true);
  };

  const handleSave = () => {
    if (!form.name || !form.price || !form.unit) {
      showToast('Please fill all required fields', 'error');
      return;
    }
    if (editingProduct) {
      setProducts((prev) => prev.map((p) => p.id === editingProduct.id ? { ...p, ...form } as Product : p));
      showToast(`${form.name} updated successfully`, 'success');
    } else {
      const newProduct: Product = {
        id: `QDF-PROD-${Date.now()}`,
        slug: form.name!.toLowerCase().replace(/\s+/g, '-'),
        name: form.name!,
        teluguName: '',
        category: (form.category as any) || 'other',
        categoryName: form.categoryName || 'Other',
        tagline: form.tagline || '',
        description: form.description || '',
        price: form.price!,
        unit: form.unit!,
        variants: [],
        stockStatus: 'in_stock',
        availableQuantity: 50,
        inStock: true,
        images: ['https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?auto=format&fit=crop&w=800&q=80'],
        storageInstructions: '',
        shelfLife: '',
        deliveryRestrictions: '',
        subscriptionEligibility: form.subscriptionEligibility || false,
        isActive: true,
        farmOrigin: 'Chevella Farm',
        rating: 4.5,
        reviewCount: 0,
      };
      setProducts((prev) => [newProduct, ...prev]);
      showToast(`${form.name} created successfully`, 'success');
    }
    setShowFormModal(false);
  };

  const categories = ['all', 'milk', 'curd', 'buttermilk', 'paneer', 'ghee', 'butter', 'other'];

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Products Catalog"
        description="Manage product listings, pricing, variants, stock, and activation status."
        action={
          <button
            onClick={handleOpenCreate}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-semibold transition shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Add Product
          </button>
        }
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-charcoal-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-cream-300 text-xs bg-white focus:outline-none focus:border-forest-400"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-cream-300 text-xs bg-white focus:outline-none focus:border-forest-400"
        >
          {categories.map((c) => <option key={c} value={c}>{c === 'all' ? 'All Categories' : c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-cream-300 text-xs bg-white focus:outline-none focus:border-forest-400"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <span className="text-xs text-charcoal-500 self-center">{filtered.length} of {products.length} products</span>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card">
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead className="bg-cream-50/80 border-b border-cream-200 text-charcoal-600 uppercase text-[10px] font-bold tracking-wider">
              <tr>
                <th className="py-3 px-4">Product</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Price</th>
                <th className="py-3 px-4">Fat / SNF</th>
                <th className="py-3 px-4">Stock</th>
                <th className="py-3 px-4">Sub. Eligible</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-100 text-charcoal-700">
              {filtered.map((p) => (
                <tr key={p.id} className={`hover:bg-cream-50/40 transition ${!p.isActive ? 'opacity-60' : ''}`}>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded-xl object-cover shrink-0" />
                      <div>
                        <div className="font-semibold text-forest-950">{p.name}</div>
                        <div className="text-[10px] text-charcoal-400">{p.unit}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 capitalize">{p.categoryName}</td>
                  <td className="py-3 px-4 font-bold text-forest-950">₹{p.price}
                    {p.mrp && <span className="line-through text-charcoal-400 font-normal ml-1 text-[10px]">₹{p.mrp}</span>}
                  </td>
                  <td className="py-3 px-4 text-charcoal-500">
                    {p.fatContent || 'N/A'} / {p.snfContent || 'N/A'}
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-mono font-bold">{p.availableQuantity}</div>
                    <StatusBadge status={p.stockStatus} />
                  </td>
                  <td className="py-3 px-4">
                    <span className={`text-[11px] font-semibold ${p.subscriptionEligibility ? 'text-fresh-700' : 'text-charcoal-400'}`}>
                      {p.subscriptionEligibility ? '✓ Yes' : '✗ No'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => setConfirmDeactivate(p.id)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase cursor-pointer transition ${
                        p.isActive ? 'bg-fresh-100 text-fresh-800 hover:bg-fresh-200' : 'bg-cream-200 text-charcoal-600 hover:bg-cream-300'
                      }`}
                    >
                      {p.isActive ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setViewProduct(p)}
                        className="p-1.5 rounded-lg text-charcoal-400 hover:text-forest-700 hover:bg-forest-50 transition"
                        title="View product"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleOpenEdit(p)}
                        className="p-1.5 rounded-lg text-charcoal-400 hover:text-forest-700 hover:bg-forest-50 transition"
                        title="Edit product"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirm Deactivate */}
      <Confirm
        open={!!confirmDeactivate}
        title={confirmDeactivate ? (products.find(p => p.id === confirmDeactivate)?.isActive ? 'Deactivate Product' : 'Activate Product') : ''}
        message="This will change the product's active status. Customers won't see deactivated products on the storefront."
        onConfirm={() => confirmDeactivate && handleToggleActive(confirmDeactivate)}
        onCancel={() => setConfirmDeactivate(null)}
      />

      {/* Product Form Modal */}
      <Modal open={showFormModal} title={editingProduct ? `Edit: ${editingProduct.name}` : 'Add New Product'} onClose={() => setShowFormModal(false)} wide>
        <div className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="font-semibold text-charcoal-700 block mb-1">Product Name *</label>
              <input
                value={form.name || ''}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs focus:outline-none focus:border-forest-400"
                placeholder="e.g. Pure Desi Gir Cow Milk"
              />
            </div>
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Category *</label>
              <select
                value={form.category || 'milk'}
                onChange={(e) => setForm({ ...form, category: e.target.value as any })}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs bg-white focus:outline-none focus:border-forest-400"
              >
                {['milk', 'curd', 'buttermilk', 'paneer', 'ghee', 'butter', 'other'].map((c) => (
                  <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Base Unit *</label>
              <input
                value={form.unit || ''}
                onChange={(e) => setForm({ ...form, unit: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs focus:outline-none focus:border-forest-400"
                placeholder="e.g. 1 Liter Glass Bottle"
              />
            </div>
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Selling Price (₹) *</label>
              <input
                type="number"
                value={form.price || ''}
                onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs focus:outline-none focus:border-forest-400"
              />
            </div>
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">MRP (₹)</label>
              <input
                type="number"
                value={form.mrp || ''}
                onChange={(e) => setForm({ ...form, mrp: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs focus:outline-none focus:border-forest-400"
              />
            </div>
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Fat Content</label>
              <input
                value={form.fatContent || ''}
                onChange={(e) => setForm({ ...form, fatContent: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs focus:outline-none focus:border-forest-400"
                placeholder="e.g. 4.2% – 4.5%"
              />
            </div>
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">SNF Content</label>
              <input
                value={form.snfContent || ''}
                onChange={(e) => setForm({ ...form, snfContent: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs focus:outline-none focus:border-forest-400"
                placeholder="e.g. 8.8% Min"
              />
            </div>
            <div className="col-span-2">
              <label className="font-semibold text-charcoal-700 block mb-1">Tagline</label>
              <input
                value={form.tagline || ''}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs focus:outline-none focus:border-forest-400"
                placeholder="Short product tagline..."
              />
            </div>
            <div className="col-span-2">
              <label className="font-semibold text-charcoal-700 block mb-1">Description</label>
              <textarea
                value={form.description || ''}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs resize-none h-20 focus:outline-none focus:border-forest-400"
              />
            </div>
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Farm Origin</label>
              <input
                value={form.farmOrigin || ''}
                onChange={(e) => setForm({ ...form, farmOrigin: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs focus:outline-none focus:border-forest-400"
                placeholder="e.g. Chevella, Rangareddy"
              />
            </div>
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Shelf Life</label>
              <input
                value={form.shelfLife || ''}
                onChange={(e) => setForm({ ...form, shelfLife: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs focus:outline-none focus:border-forest-400"
                placeholder="e.g. 48 Hours (Refrigerated)"
              />
            </div>
            <div className="flex items-center gap-3">
              <label className="font-semibold text-charcoal-700">Subscription Eligible</label>
              <input
                type="checkbox"
                checked={form.subscriptionEligibility || false}
                onChange={(e) => setForm({ ...form, subscriptionEligibility: e.target.checked })}
                className="w-4 h-4 accent-forest-700"
              />
            </div>
            <div className="flex items-center gap-3">
              <label className="font-semibold text-charcoal-700">Active / Listed</label>
              <input
                type="checkbox"
                checked={form.isActive !== false}
                onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                className="w-4 h-4 accent-forest-700"
              />
            </div>
          </div>
          <div className="flex gap-3 pt-3 border-t border-cream-200">
            <button onClick={() => setShowFormModal(false)} className="flex-1 px-4 py-2.5 rounded-xl border border-cream-300 text-xs font-semibold text-charcoal-700">
              Cancel
            </button>
            <button onClick={handleSave} className="flex-1 px-4 py-2.5 rounded-xl bg-forest-800 hover:bg-forest-900 text-white text-xs font-semibold transition">
              {editingProduct ? 'Save Changes' : 'Create Product'}
            </button>
          </div>
        </div>
      </Modal>

      {/* View Product Modal */}
      <Modal open={!!viewProduct} title={viewProduct?.name || 'Product Detail'} onClose={() => setViewProduct(null)} wide>
        {viewProduct && (
          <div className="space-y-4 text-xs">
            <div className="flex gap-4">
              <img src={viewProduct.images[0]} alt={viewProduct.name} className="w-24 h-24 rounded-2xl object-cover" />
              <div className="flex-1 space-y-1">
                <h2 className="font-bold text-forest-950 text-base">{viewProduct.name}</h2>
                <p className="text-charcoal-500">{viewProduct.tagline}</p>
                <div className="flex gap-2 flex-wrap mt-1">
                  <StatusBadge status={viewProduct.stockStatus} />
                  <StatusBadge status={viewProduct.isActive ? 'active' : 'inactive'} />
                  {viewProduct.subscriptionEligibility && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800">Subscription Eligible</span>
                  )}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                ['Category', viewProduct.categoryName],
                ['Price', `₹${viewProduct.price}${viewProduct.mrp ? ` (MRP ₹${viewProduct.mrp})` : ''}`],
                ['Unit', viewProduct.unit],
                ['Stock', `${viewProduct.availableQuantity} units`],
                ['Fat Content', viewProduct.fatContent || 'N/A'],
                ['SNF Content', viewProduct.snfContent || 'N/A'],
                ['Shelf Life', viewProduct.shelfLife],
                ['Farm Origin', viewProduct.farmOrigin],
                ['Rating', `${viewProduct.rating} ★ (${viewProduct.reviewCount} reviews)`],
              ].map(([label, value]) => (
                <div key={label} className="bg-cream-50 rounded-xl p-3">
                  <div className="text-[10px] text-charcoal-400 uppercase font-bold">{label}</div>
                  <div className="font-semibold text-charcoal-900 mt-0.5">{value}</div>
                </div>
              ))}
            </div>
            <div>
              <div className="font-semibold text-charcoal-700 mb-2">Variants</div>
              <div className="space-y-2">
                {viewProduct.variants.map((v) => (
                  <div key={v.id} className="flex items-center justify-between bg-cream-50 rounded-xl px-3 py-2">
                    <span className="font-semibold text-forest-950">{v.name}</span>
                    <span className="font-bold text-forest-800">₹{v.price}</span>
                    <span className="font-mono text-charcoal-500">{v.stockCount} in stock</span>
                    <StatusBadge status={v.inStock ? 'in_stock' : 'out_of_stock'} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// 2. ADMIN INVENTORY — Full inventory tracking
// ═══════════════════════════════════════════════════════════════════════════════
export const AdminInventoryEnhanced: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'records' | 'movements' | 'alerts'>('records');
  const { showToast } = useNotification();

  const totalClosingStock = MOCK_INVENTORY_RECORDS
    .filter((r) => r.date === '2026-10-28')
    .reduce((a, r) => a + r.closingStock, 0);

  const totalSpoiled = MOCK_INVENTORY_RECORDS.reduce((a, r) => a + r.spoiled, 0);
  const totalSold = MOCK_INVENTORY_RECORDS.filter((r) => r.date === '2026-10-28').reduce((a, r) => a + r.sold, 0);

  const lowStockItems = MOCK_PRODUCTS.filter((p) => p.availableQuantity < 100);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Stock & Inventory"
        description="Track opening stock, received, processed, reserved, sold, and spoiled quantities."
        action={
          <button
            onClick={() => showToast('Export inventory report (simulated)', 'success')}
            className="inline-flex items-center gap-1.5 px-3 py-2 border border-cream-300 bg-white rounded-xl text-xs font-semibold text-charcoal-700 hover:bg-cream-50 transition"
          >
            <Download className="w-3.5 h-3.5" />
            Export
          </button>
        }
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Available Stock (Today)', value: `${totalClosingStock.toLocaleString()} units`, color: 'text-forest-700', bg: 'bg-forest-50' },
          { label: 'Sold Today', value: `${totalSold} units`, color: 'text-fresh-700', bg: 'bg-fresh-50' },
          { label: 'Spoilage (all records)', value: `${totalSpoiled} units`, color: 'text-red-600', bg: 'bg-red-50' },
          { label: 'Low Stock Alerts', value: `${lowStockItems.length} products`, color: 'text-amber-700', bg: 'bg-amber-50' },
        ].map(({ label, value, color, bg }) => (
          <div key={label} className="bg-white rounded-2xl p-4 border border-cream-200 shadow-sm">
            <div className={`inline-flex items-center justify-center w-8 h-8 rounded-xl ${bg} mb-2`}>
              <Boxes className={`w-4 h-4 ${color}`} />
            </div>
            <div className={`text-sm font-bold ${color}`}>{value}</div>
            <div className="text-[10px] text-charcoal-400 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-cream-200 pb-0">
        {(['records', 'movements', 'alerts'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-xs font-semibold border-b-2 transition capitalize ${
              activeTab === tab ? 'border-forest-800 text-forest-900' : 'border-transparent text-charcoal-500 hover:text-charcoal-700'
            }`}
          >
            {tab === 'records' ? 'Inventory Records' : tab === 'movements' ? 'Stock Movements' : 'Low Stock Alerts'}
          </button>
        ))}
      </div>

      {/* Records Tab */}
      {activeTab === 'records' && (
        <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card">
          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left">
              <thead className="bg-cream-50/80 border-b border-cream-200 text-charcoal-600 uppercase text-[10px] font-bold tracking-wider">
                <tr>
                  <th className="py-3 px-4">Date / Product</th>
                  <th className="py-3 px-4 text-right">Opening</th>
                  <th className="py-3 px-4 text-right">Received</th>
                  <th className="py-3 px-4 text-right">Processed</th>
                  <th className="py-3 px-4 text-right">Reserved (Sub.)</th>
                  <th className="py-3 px-4 text-right">Allocated (Orders)</th>
                  <th className="py-3 px-4 text-right">Sold</th>
                  <th className="py-3 px-4 text-right">Spoiled</th>
                  <th className="py-3 px-4 text-right">Closing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-100 text-charcoal-700">
                {MOCK_INVENTORY_RECORDS.map((r) => (
                  <tr key={r.id} className="hover:bg-cream-50/40">
                    <td className="py-3 px-4">
                      <div className="font-semibold text-forest-950">{r.productName}</div>
                      <div className="text-[10px] text-charcoal-400">{r.date} • {r.unit}</div>
                      {r.batchRef && <div className="text-[10px] text-charcoal-400 font-mono">{r.batchRef}</div>}
                    </td>
                    <td className="py-3 px-4 text-right font-mono">{r.openingStock}</td>
                    <td className="py-3 px-4 text-right font-mono text-fresh-700 font-semibold">+{r.received}</td>
                    <td className="py-3 px-4 text-right font-mono">{r.processed}</td>
                    <td className="py-3 px-4 text-right font-mono text-blue-600">{r.reservedForSubscriptions}</td>
                    <td className="py-3 px-4 text-right font-mono text-purple-600">{r.allocatedToOrders}</td>
                    <td className="py-3 px-4 text-right font-mono text-forest-700 font-semibold">{r.sold}</td>
                    <td className="py-3 px-4 text-right font-mono text-red-600">{r.spoiled}</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-forest-950">{r.closingStock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Movements Tab */}
      {activeTab === 'movements' && (
        <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card">
          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left">
              <thead className="bg-cream-50/80 border-b border-cream-200 text-charcoal-600 uppercase text-[10px] font-bold tracking-wider">
                <tr>
                  <th className="py-3 px-4">Date & Time</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Product</th>
                  <th className="py-3 px-4 text-right">Qty</th>
                  <th className="py-3 px-4">Reason</th>
                  <th className="py-3 px-4">Performed By</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {MOCK_INVENTORY_MOVEMENTS.map((m) => (
                  <tr key={m.id} className="hover:bg-cream-50/40">
                    <td className="py-3 px-4 font-mono text-charcoal-500 text-[11px]">{m.date}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        m.type === 'IN' ? 'bg-fresh-100 text-fresh-800' :
                        m.type === 'SPOILAGE' ? 'bg-red-100 text-red-700' :
                        m.type === 'ADJUSTMENT' ? 'bg-blue-100 text-blue-700' :
                        'bg-amber-100 text-amber-800'
                      }`}>
                        {m.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-semibold text-forest-950">{m.productName}</td>
                    <td className="py-3 px-4 text-right font-mono font-bold">
                      <span className={m.type === 'IN' ? 'text-fresh-700' : 'text-red-600'}>
                        {m.type === 'IN' ? '+' : '−'}{m.quantity} {m.unit}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-charcoal-600 max-w-xs">{m.reason}</td>
                    <td className="py-3 px-4 text-charcoal-500">{m.performedBy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Alerts Tab */}
      {activeTab === 'alerts' && (
        <div className="space-y-3">
          {lowStockItems.length === 0 ? (
            <div className="bg-fresh-50 rounded-3xl p-8 text-center border border-fresh-200">
              <CheckCircle2 className="w-10 h-10 text-fresh-600 mx-auto mb-2" />
              <p className="text-sm font-semibold text-fresh-800">All products are well-stocked</p>
            </div>
          ) : (
            lowStockItems.map((p) => (
              <div key={p.id} className="bg-white rounded-2xl border border-amber-200 p-4 flex items-center gap-4 text-xs">
                <img src={p.images[0]} alt={p.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                <div className="flex-1">
                  <div className="font-semibold text-forest-950">{p.name}</div>
                  <div className="flex items-center gap-3 mt-1">
                    <div className="w-32 h-2 bg-cream-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${p.availableQuantity < 50 ? 'bg-red-400' : 'bg-amber-400'}`}
                        style={{ width: `${Math.min(100, (p.availableQuantity / 200) * 100)}%` }}
                      />
                    </div>
                    <span className={`font-bold font-mono ${p.availableQuantity < 50 ? 'text-red-600' : 'text-amber-600'}`}>
                      {p.availableQuantity} units remaining
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <StatusBadge status={p.stockStatus} />
                  <div className="text-[10px] text-charcoal-400 mt-1">{p.categoryName}</div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// 3. ADMIN PRODUCTION — Farm production records + animals + feeding + vet
// ═══════════════════════════════════════════════════════════════════════════════
export const AdminProductionEnhanced: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'records' | 'batches' | 'animals' | 'feeding' | 'vet'>('records');
  const { showToast } = useNotification();
  const [showRecordModal, setShowRecordModal] = useState(false);
  const [recordForm, setRecordForm] = useState({
    date: '2026-10-28',
    shift: 'Morning' as 'Morning' | 'Evening',
    quantityProduced: '',
    quantityChilled: '',
    qualityStatus: 'Passed' as 'Passed' | 'Attention' | 'Rejected',
    quantityRejected: '',
    batchRef: '',
    notes: '',
  });

  const totalProduced = MOCK_PRODUCTION_RECORDS.reduce((a, r) => a + r.quantityProduced, 0);
  const totalRejected = MOCK_PRODUCTION_RECORDS.reduce((a, r) => a + r.quantityRejected, 0);

  const handleSaveRecord = () => {
    if (!recordForm.quantityProduced || !recordForm.batchRef) {
      showToast('Please fill required fields', 'error');
      return;
    }
    showToast('Production record saved (simulated)', 'success');
    setShowRecordModal(false);
  };

  const qStatusColor: Record<string, string> = {
    Passed: 'bg-fresh-100 text-fresh-800',
    Attention: 'bg-amber-100 text-amber-800',
    Rejected: 'bg-red-100 text-red-700',
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Farm Production Management"
        description="Record milk production, quality checks, and animal management."
        action={
          <button
            onClick={() => setShowRecordModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-forest-800 text-white rounded-xl text-xs font-semibold hover:bg-forest-900 transition"
          >
            <Plus className="w-4 h-4" />
            Log Production
          </button>
        }
      />

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Produced (records)', value: `${totalProduced.toLocaleString()} L`, icon: Milk, color: 'text-forest-700 bg-forest-50' },
          { label: 'Total Rejected', value: `${totalRejected} L`, icon: XCircle, color: 'text-red-600 bg-red-50' },
          { label: 'Herd Size', value: `${MOCK_CATTLE.length} Animals`, icon: Activity, color: 'text-amber-700 bg-amber-50' },
          { label: 'Batches Logged', value: MOCK_PRODUCTION_RECORDS.length, icon: ClipboardList, color: 'text-blue-700 bg-blue-50' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl p-4 border border-cream-200 shadow-sm flex items-center gap-3">
            <div className={`p-2 rounded-xl ${color}`}><Icon className="w-4 h-4" /></div>
            <div>
              <div className="text-xs text-charcoal-500">{label}</div>
              <div className="font-bold text-forest-950 text-sm">{value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-cream-200 overflow-x-auto pb-0">
        {(['records', 'batches', 'animals', 'feeding', 'vet'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-xs font-semibold border-b-2 transition whitespace-nowrap capitalize ${
              activeTab === tab ? 'border-forest-800 text-forest-900' : 'border-transparent text-charcoal-500 hover:text-charcoal-700'
            }`}
          >
            {tab === 'records' ? 'Production Records' : tab === 'batches' ? 'Milk Batches' : tab === 'animals' ? 'Animal Records' : tab === 'feeding' ? 'Feeding Logs' : 'Vet Visits'}
          </button>
        ))}
      </div>

      {/* Production Records */}
      {activeTab === 'records' && (
        <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card">
          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left">
              <thead className="bg-cream-50/80 border-b border-cream-200 text-charcoal-600 uppercase text-[10px] font-bold tracking-wider">
                <tr>
                  <th className="py-3 px-4">Date / Shift</th>
                  <th className="py-3 px-4">Batch Ref</th>
                  <th className="py-3 px-4 text-right">Produced (L)</th>
                  <th className="py-3 px-4 text-right">Chilled (L)</th>
                  <th className="py-3 px-4 text-right">Rejected (L)</th>
                  <th className="py-3 px-4">Quality</th>
                  <th className="py-3 px-4">Recorded By</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {MOCK_PRODUCTION_RECORDS.map((r) => (
                  <tr key={r.id} className="hover:bg-cream-50/40">
                    <td className="py-3 px-4">
                      <div className="font-semibold text-forest-950">{r.date}</div>
                      <div className="text-[10px] text-charcoal-400">{r.shift}</div>
                    </td>
                    <td className="py-3 px-4 font-mono text-charcoal-500 text-[11px]">{r.batchRef}</td>
                    <td className="py-3 px-4 text-right font-bold font-mono text-forest-950">{r.quantityProduced}</td>
                    <td className="py-3 px-4 text-right font-mono text-fresh-700">{r.quantityChilled}</td>
                    <td className="py-3 px-4 text-right font-mono text-red-600">{r.quantityRejected}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${qStatusColor[r.qualityStatus]}`}>
                        {r.qualityStatus}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-charcoal-500 text-[11px]">{r.recordedBy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Milk Batches */}
      {activeTab === 'batches' && (
        <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card">
          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left">
              <thead className="bg-cream-50/80 border-b border-cream-200 text-charcoal-600 uppercase text-[10px] font-bold tracking-wider">
                <tr>
                  <th className="py-3 px-4">Batch ID</th>
                  <th className="py-3 px-4">Date / Shift</th>
                  <th className="py-3 px-4">Source</th>
                  <th className="py-3 px-4 text-right">Volume (L)</th>
                  <th className="py-3 px-4 text-right">Fat %</th>
                  <th className="py-3 px-4 text-right">SNF %</th>
                  <th className="py-3 px-4 text-right">pH</th>
                  <th className="py-3 px-4 text-right">Temp (°C)</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {MOCK_MILK_BATCHES.map((b) => (
                  <tr key={b.batchId} className="hover:bg-cream-50/40">
                    <td className="py-3 px-4 font-mono font-bold text-forest-950 text-[11px]">{b.batchId}</td>
                    <td className="py-3 px-4">
                      <div className="font-semibold">{b.date}</div>
                      <div className="text-[10px] text-charcoal-400">{b.shift}</div>
                    </td>
                    <td className="py-3 px-4 font-medium text-forest-900">{b.sourceType}</td>
                    <td className="py-3 px-4 text-right font-bold">{b.volumeLiters}</td>
                    <td className="py-3 px-4 text-right">{b.fatPercent}%</td>
                    <td className="py-3 px-4 text-right">{b.snfPercent}%</td>
                    <td className="py-3 px-4 text-right">{b.acidityPh}</td>
                    <td className="py-3 px-4 text-right font-mono text-fresh-700 font-semibold">{b.chillingTempCelsius}°C</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-fresh-100 text-fresh-800">{b.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Animal Records */}
      {activeTab === 'animals' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {MOCK_CATTLE.map((animal) => (
              <div key={animal.tagId} className="bg-white rounded-3xl border border-cream-200 shadow-card overflow-hidden">
                <div className="h-24 bg-gradient-to-r from-forest-900 to-forest-800 relative">
                  <img
                    src={animal.image}
                    alt={animal.name}
                    className="absolute inset-0 w-full h-full object-cover opacity-30"
                  />
                  <div className="absolute inset-0 p-4 flex items-end justify-between">
                    <div>
                      <div className="font-mono text-xs text-fresh-300">{animal.tagId}</div>
                      <h3 className="font-bold text-white text-lg font-serif">{animal.name}</h3>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      animal.healthStatus === 'Healthy' ? 'bg-fresh-400 text-forest-950' :
                      animal.healthStatus === 'Vaccinated' ? 'bg-blue-400 text-white' :
                      'bg-amber-400 text-white'
                    }`}>
                      {animal.healthStatus}
                    </span>
                  </div>
                </div>
                <div className="p-4 text-xs space-y-2">
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-charcoal-600">
                    <div><span className="text-charcoal-400">Breed:</span> <strong className="text-forest-950">{animal.breed}</strong></div>
                    <div><span className="text-charcoal-400">Age:</span> <strong className="text-forest-950">{animal.ageYears} yrs</strong></div>
                    <div><span className="text-charcoal-400">Phase:</span> <strong className="text-forest-950">{animal.lactationPhase}</strong></div>
                    <div><span className="text-charcoal-400">Barn:</span> <strong className="text-forest-950">{animal.barnNumber}</strong></div>
                  </div>
                  <div className="pt-2 border-t border-cream-200 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-charcoal-400">Daily Yield</div>
                      <div className="font-bold text-forest-900">{animal.dailyYieldLiters} L</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-charcoal-400">Morning / Evening</div>
                      <div className="font-semibold text-charcoal-700">{animal.morningYield}L / {animal.eveningYield}L</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-charcoal-400">Feed Ration</div>
                      <div className="font-semibold text-charcoal-700">{animal.feedRationKg} kg/day</div>
                    </div>
                  </div>
                  <div className="text-[10px] text-charcoal-400">
                    Last health check: <strong className="text-charcoal-600">{animal.lastHealthCheck}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Health Events */}
          <div className="bg-white rounded-3xl border border-cream-200 shadow-card">
            <div className="p-5 border-b border-cream-200">
              <h3 className="font-bold text-sm text-forest-950">Health Event Logs</h3>
              <p className="text-xs text-charcoal-500 mt-0.5">
                Operational records only — not a substitute for professional veterinary management.
              </p>
            </div>
            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left">
                <thead className="bg-cream-50/80 border-b border-cream-200 text-charcoal-600 uppercase text-[10px] font-bold tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Animal</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Description</th>
                    <th className="py-3 px-4">Vet</th>
                    <th className="py-3 px-4">Follow-up</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-100">
                  {MOCK_HEALTH_EVENTS.map((e) => {
                    const animal = MOCK_CATTLE.find((a) => a.tagId === e.animalTagId);
                    return (
                      <tr key={e.id} className="hover:bg-cream-50/40">
                        <td className="py-3 px-4">
                          <div className="font-semibold text-forest-950">{animal?.name || e.animalTagId}</div>
                          <div className="text-[10px] text-charcoal-400 font-mono">{e.animalTagId}</div>
                        </td>
                        <td className="py-3 px-4 font-mono text-charcoal-500">{e.date}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                            e.type === 'Vaccination' ? 'bg-blue-100 text-blue-800' :
                            e.type === 'Treatment' ? 'bg-red-100 text-red-700' :
                            e.type === 'Routine Check' ? 'bg-fresh-100 text-fresh-800' :
                            'bg-amber-100 text-amber-800'
                          }`}>{e.type}</span>
                        </td>
                        <td className="py-3 px-4 text-charcoal-600 max-w-xs text-[11px]">{e.description}</td>
                        <td className="py-3 px-4 text-charcoal-500 text-[11px]">{e.vetName}</td>
                        <td className="py-3 px-4 text-charcoal-500">{e.followUpDate || '—'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Feeding Records */}
      {activeTab === 'feeding' && (
        <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card">
          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left">
              <thead className="bg-cream-50/80 border-b border-cream-200 text-charcoal-600 uppercase text-[10px] font-bold tracking-wider">
                <tr>
                  <th className="py-3 px-4">Animal / Date</th>
                  <th className="py-3 px-4">Shift</th>
                  <th className="py-3 px-4 text-right">Green Fodder (kg)</th>
                  <th className="py-3 px-4 text-right">Dry Fodder (kg)</th>
                  <th className="py-3 px-4 text-right">Concentrate (kg)</th>
                  <th className="py-3 px-4 text-right">Mineral (g)</th>
                  <th className="py-3 px-4 text-right">Water (L)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {MOCK_FEEDING_RECORDS.map((f) => {
                  const animal = MOCK_CATTLE.find((a) => a.tagId === f.animalTagId);
                  return (
                    <tr key={f.id} className="hover:bg-cream-50/40">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-forest-950">{animal?.name}</div>
                        <div className="text-[10px] font-mono text-charcoal-400">{f.date}</div>
                      </td>
                      <td className="py-3 px-4">{f.shift}</td>
                      <td className="py-3 px-4 text-right font-mono">{f.greenFodderKg}</td>
                      <td className="py-3 px-4 text-right font-mono">{f.dryFodderKg}</td>
                      <td className="py-3 px-4 text-right font-mono">{f.concentrateKg}</td>
                      <td className="py-3 px-4 text-right font-mono">{f.mineralMixtureGms}</td>
                      <td className="py-3 px-4 text-right font-mono">{f.waterLiters}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Vet Visits */}
      {activeTab === 'vet' && (
        <div className="space-y-4">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 text-xs text-amber-800 flex items-start gap-2">
            <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
            <span>Veterinary visit records are operational logs only and are not a substitute for professional veterinary advice or management. Always consult a licensed veterinarian for health decisions.</span>
          </div>
          {MOCK_VET_VISITS.map((v) => (
            <div key={v.id} className="bg-white rounded-3xl border border-cream-200 shadow-card p-5 text-xs">
              <div className="flex items-start justify-between gap-4 pb-3 border-b border-cream-200 mb-3">
                <div>
                  <div className="font-bold text-forest-950 text-sm">{v.vetName}</div>
                  <div className="text-charcoal-500">{v.clinic}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono font-semibold text-charcoal-700">{v.date}</div>
                  {v.followUpDue && <div className="text-[10px] text-charcoal-400">Follow-up: {v.followUpDue}</div>}
                </div>
              </div>
              <div className="space-y-2">
                <div>
                  <span className="font-semibold text-charcoal-700">Animals Examined:</span>{' '}
                  <span className="text-charcoal-600">{v.animalsExamined.map((id) => {
                    const a = MOCK_CATTLE.find((c) => c.tagId === id);
                    return a ? `${a.name} (${id})` : id;
                  }).join(', ')}</span>
                </div>
                <div>
                  <span className="font-semibold text-charcoal-700">Findings:</span>{' '}
                  <span className="text-charcoal-600">{v.findings}</span>
                </div>
                <div>
                  <span className="font-semibold text-charcoal-700">Recommendations:</span>{' '}
                  <span className="text-charcoal-600">{v.recommendations}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Production Log Modal */}
      <Modal open={showRecordModal} title="Log Production Record" onClose={() => setShowRecordModal(false)}>
        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Production Date *</label>
              <input
                type="date"
                value={recordForm.date}
                max="2026-10-28"
                onChange={(e) => setRecordForm({ ...recordForm, date: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs"
              />
            </div>
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Shift *</label>
              <select
                value={recordForm.shift}
                onChange={(e) => setRecordForm({ ...recordForm, shift: e.target.value as any })}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs bg-white"
              >
                <option>Morning</option>
                <option>Evening</option>
              </select>
            </div>
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Quantity Produced (L) *</label>
              <input
                type="number"
                value={recordForm.quantityProduced}
                onChange={(e) => setRecordForm({ ...recordForm, quantityProduced: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs"
                placeholder="e.g. 685"
              />
            </div>
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Quantity Chilled (L)</label>
              <input
                type="number"
                value={recordForm.quantityChilled}
                onChange={(e) => setRecordForm({ ...recordForm, quantityChilled: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs"
              />
            </div>
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Quality Check Status *</label>
              <select
                value={recordForm.qualityStatus}
                onChange={(e) => setRecordForm({ ...recordForm, qualityStatus: e.target.value as any })}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs bg-white"
              >
                <option>Passed</option>
                <option>Attention</option>
                <option>Rejected</option>
              </select>
            </div>
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Quantity Rejected (L)</label>
              <input
                type="number"
                value={recordForm.quantityRejected}
                onChange={(e) => setRecordForm({ ...recordForm, quantityRejected: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs"
              />
            </div>
            <div className="col-span-2">
              <label className="font-semibold text-charcoal-700 block mb-1">Batch Reference *</label>
              <input
                value={recordForm.batchRef}
                onChange={(e) => setRecordForm({ ...recordForm, batchRef: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs"
                placeholder="e.g. BATCH-2026-1028-M1"
              />
            </div>
            <div className="col-span-2">
              <label className="font-semibold text-charcoal-700 block mb-1">Notes</label>
              <textarea
                value={recordForm.notes}
                onChange={(e) => setRecordForm({ ...recordForm, notes: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs resize-none h-16"
                placeholder="Additional observations..."
              />
            </div>
          </div>
          <div className="flex gap-3 pt-2 border-t border-cream-200">
            <button onClick={() => setShowRecordModal(false)} className="flex-1 px-4 py-2.5 rounded-xl border border-cream-300 text-xs font-semibold text-charcoal-700">
              Cancel
            </button>
            <button onClick={handleSaveRecord} className="flex-1 px-4 py-2.5 rounded-xl bg-forest-800 text-white text-xs font-semibold hover:bg-forest-900 transition">
              Save Record
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// 4. ADMIN ORDERS — Full order management with status transitions
// ═══════════════════════════════════════════════════════════════════════════════
export const AdminOrdersEnhanced: React.FC = () => {
  const [orders, setOrders] = useState(MOCK_ORDERS_EXTENDED);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [viewOrder, setViewOrder] = useState<Order | null>(null);
  const [statusUpdate, setStatusUpdate] = useState<{ orderId: string; newStatus: string } | null>(null);
  const [cancelRequest, setCancelRequest] = useState<string | null>(null);
  const { showToast } = useNotification();

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchSearch = search === '' ||
        o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
        o.customerName.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'all' || o.status === statusFilter;
      const matchPayment = paymentFilter === 'all' || o.paymentStatus === paymentFilter;
      return matchSearch && matchStatus && matchPayment;
    });
  }, [orders, search, statusFilter, paymentFilter]);

  const handleStatusUpdate = () => {
    if (!statusUpdate) return;
    setOrders((prev) =>
      prev.map((o) => o.id === statusUpdate.orderId
        ? { ...o, status: statusUpdate.newStatus as OrderStatus }
        : o
      )
    );
    showToast(`Order status updated to ${statusUpdate.newStatus.replace(/_/g, ' ')}`, 'success');
    setStatusUpdate(null);
    setViewOrder(null);
  };

  const handleCancelOrder = () => {
    if (!cancelRequest) return;
    setOrders((prev) =>
      prev.map((o) => o.id === cancelRequest ? { ...o, status: 'cancelled' as OrderStatus } : o)
    );
    showToast('Order cancelled', 'error');
    setCancelRequest(null);
  };

  const STATUS_OPTIONS = [
    'all', 'pending_confirmation', 'confirmed', 'preparing', 'ready_for_dispatch',
    'out_for_delivery', 'delivered', 'cancelled', 'delivery_failed',
  ];

  const statusColors: Record<string, string> = {
    delivered: 'bg-fresh-100 text-fresh-800',
    out_for_delivery: 'bg-blue-100 text-blue-800',
    preparing: 'bg-amber-100 text-amber-800',
    confirmed: 'bg-indigo-100 text-indigo-800',
    pending_confirmation: 'bg-yellow-100 text-yellow-800',
    cancelled: 'bg-red-100 text-red-700',
    delivery_failed: 'bg-red-100 text-red-700',
    ready_for_dispatch: 'bg-purple-100 text-purple-800',
    placed: 'bg-yellow-100 text-yellow-800',
    packed: 'bg-amber-100 text-amber-800',
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Order Management"
        description="Search, filter, update status, assign delivery, and manage refund requests."
        action={
          <button
            onClick={() => showToast('Export orders CSV (simulated)', 'success')}
            className="inline-flex items-center gap-1.5 px-3 py-2 border border-cream-300 bg-white rounded-xl text-xs font-semibold text-charcoal-700 hover:bg-cream-50 transition"
          >
            <Download className="w-3.5 h-3.5" />
            Export
          </button>
        }
      />

      {/* Summary Row */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { label: 'Total', value: orders.length, color: 'text-charcoal-700' },
          { label: 'Delivered', value: orders.filter((o) => o.status === 'delivered').length, color: 'text-fresh-700' },
          { label: 'In Progress', value: orders.filter((o) => ['preparing', 'out_for_delivery', 'ready_for_dispatch', 'confirmed'].includes(o.status)).length, color: 'text-blue-700' },
          { label: 'Cancelled', value: orders.filter((o) => o.status === 'cancelled').length, color: 'text-red-600' },
          { label: 'Revenue', value: `₹${orders.filter((o) => o.paymentStatus === 'paid').reduce((a, o) => a + o.total, 0).toLocaleString()}`, color: 'text-forest-800' },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-white rounded-2xl p-3 border border-cream-200 shadow-sm text-center">
            <div className={`font-bold text-lg ${color}`}>{value}</div>
            <div className="text-[10px] text-charcoal-400">{label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-charcoal-400" />
          <input
            type="text"
            placeholder="Search by order number or customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-cream-300 text-xs bg-white focus:outline-none focus:border-forest-400"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-cream-300 text-xs bg-white focus:outline-none focus:border-forest-400"
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>{s === 'all' ? 'All Statuses' : s.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}</option>
          ))}
        </select>
        <select
          value={paymentFilter}
          onChange={(e) => setPaymentFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-cream-300 text-xs bg-white focus:outline-none focus:border-forest-400"
        >
          <option value="all">All Payments</option>
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
          <option value="refunded">Refunded</option>
        </select>
        <span className="text-xs text-charcoal-500 self-center whitespace-nowrap">{filtered.length} orders</span>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card">
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead className="bg-cream-50/80 border-b border-cream-200 text-charcoal-600 uppercase text-[10px] font-bold tracking-wider">
              <tr>
                <th className="py-3 px-4">Order</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Area</th>
                <th className="py-3 px-4">Items</th>
                <th className="py-3 px-4 text-right">Amount</th>
                <th className="py-3 px-4">Payment</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-100 text-charcoal-700">
              {filtered.map((o) => (
                <tr key={o.id} className="hover:bg-cream-50/40 transition">
                  <td className="py-3 px-4">
                    <div className="font-mono font-bold text-forest-950">{o.orderNumber}</div>
                    <div className="text-[10px] text-charcoal-400">{o.createdAt.slice(0, 10)}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-forest-950">{o.customerName}</div>
                    <div className="text-[10px] text-charcoal-400">{o.customerPhone}</div>
                  </td>
                  <td className="py-3 px-4 text-charcoal-500">
                    {o.deliveryAddress.area}
                    <div className="text-[10px] text-charcoal-400">PIN: {o.deliveryAddress.pincode}</div>
                  </td>
                  <td className="py-3 px-4 text-charcoal-600 max-w-[140px]">
                    {o.items.map((i) => `${i.quantity}x ${i.product.name.split(' ').slice(0, 2).join(' ')}`).join(', ')}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="font-bold text-forest-950">₹{o.total}</div>
                    <div className="text-[10px] text-charcoal-400">{o.paymentMethodLabel.split(' ')[0]}</div>
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={o.paymentStatus} />
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={o.status} />
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setViewOrder(o)}
                        className="p-1.5 rounded-lg text-charcoal-400 hover:text-forest-700 hover:bg-forest-50 transition"
                        title="View details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      {o.status !== 'delivered' && o.status !== 'cancelled' && (
                        <button
                          onClick={() => setCancelRequest(o.id)}
                          className="p-1.5 rounded-lg text-charcoal-400 hover:text-red-600 hover:bg-red-50 transition"
                          title="Cancel order"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      <Modal open={!!viewOrder} title={viewOrder ? `Order ${viewOrder.orderNumber}` : ''} onClose={() => setViewOrder(null)} wide>
        {viewOrder && (
          <div className="space-y-4 text-xs">
            {/* Customer + Status */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-cream-50 rounded-2xl p-3 space-y-1">
                <div className="font-bold text-xs text-charcoal-600 uppercase tracking-wider">Customer</div>
                <div className="font-semibold text-forest-950">{viewOrder.customerName}</div>
                <div className="text-charcoal-500">{viewOrder.customerPhone}</div>
                <div className="text-charcoal-400">{viewOrder.customerEmail}</div>
              </div>
              <div className="bg-cream-50 rounded-2xl p-3 space-y-1">
                <div className="font-bold text-xs text-charcoal-600 uppercase tracking-wider">Delivery</div>
                <div className="text-charcoal-700">{viewOrder.deliveryAddress.street}</div>
                <div className="text-charcoal-500">{viewOrder.deliveryAddress.area}, {viewOrder.deliveryAddress.pincode}</div>
                <div className="text-charcoal-400">{viewOrder.deliverySlot}</div>
              </div>
            </div>

            {/* Items */}
            <div>
              <div className="font-semibold text-charcoal-700 mb-2">Order Items</div>
              {viewOrder.items.map((item, i) => (
                <div key={i} className="flex items-center gap-3 py-2 border-b border-cream-100 last:border-b-0">
                  <img src={item.product.images[0]} alt={item.product.name} className="w-10 h-10 rounded-xl object-cover" />
                  <div className="flex-1">
                    <div className="font-semibold text-forest-950">{item.product.name}</div>
                    <div className="text-charcoal-500">{item.quantity}x {item.variant.name} • ₹{item.price} each</div>
                  </div>
                  <div className="font-bold text-forest-950">₹{item.quantity * item.price}</div>
                </div>
              ))}
            </div>

            {/* Financials */}
            <div className="bg-cream-50 rounded-2xl p-3 space-y-1.5">
              <div className="flex justify-between"><span>Subtotal</span><span className="font-semibold">₹{viewOrder.subtotal}</span></div>
              <div className="flex justify-between"><span>Delivery Fee</span><span className="font-semibold">{viewOrder.deliveryFee === 0 ? 'Free' : `₹${viewOrder.deliveryFee}`}</span></div>
              {viewOrder.discount > 0 && <div className="flex justify-between text-fresh-700"><span>Discount</span><span className="font-semibold">−₹{viewOrder.discount}</span></div>}
              <div className="flex justify-between border-t border-cream-200 pt-1.5 font-bold text-sm">
                <span>Total</span><span className="text-forest-950">₹{viewOrder.total}</span>
              </div>
              <div className="flex justify-between text-charcoal-500">
                <span>Payment</span><span>{viewOrder.paymentMethodLabel} • <StatusBadge status={viewOrder.paymentStatus} /></span>
              </div>
            </div>

            {/* Status Update */}
            {viewOrder.status !== 'delivered' && viewOrder.status !== 'cancelled' && (
              <div>
                <div className="font-semibold text-charcoal-700 mb-2">Update Order Status</div>
                <div className="flex flex-wrap gap-2">
                  {(VALID_ORDER_TRANSITIONS[viewOrder.status] || []).map((nextStatus) => (
                    <button
                      key={nextStatus}
                      onClick={() => setStatusUpdate({ orderId: viewOrder.id, newStatus: nextStatus })}
                      className="px-3 py-1.5 rounded-xl bg-forest-50 border border-forest-200 text-forest-800 text-xs font-semibold hover:bg-forest-100 transition capitalize"
                    >
                      → {nextStatus.replace(/_/g, ' ')}
                    </button>
                  ))}
                  {(viewOrder.status as string) !== 'cancelled' && (
                    <button
                      onClick={() => setCancelRequest(viewOrder.id)}
                      className="px-3 py-1.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold hover:bg-red-100 transition"
                    >
                      Cancel Order
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Tracking */}
            <div>
              <div className="font-semibold text-charcoal-700 mb-2">Tracking Steps</div>
              <div className="space-y-2">
                {viewOrder.trackingSteps.map((step, i) => (
                  <div key={i} className={`flex items-start gap-3 p-2.5 rounded-xl ${step.current ? 'bg-forest-50 border border-forest-200' : ''}`}>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold ${
                      step.completed ? 'bg-fresh-500 text-white' : step.current ? 'bg-forest-800 text-white animate-pulse' : 'bg-cream-200 text-charcoal-400'
                    }`}>
                      {step.completed ? '✓' : i + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-baseline">
                        <span className="font-semibold text-charcoal-800">{step.title}</span>
                        <span className="text-[10px] text-charcoal-400">{step.timestamp}</span>
                      </div>
                      <p className="text-charcoal-500 text-[11px]">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Print */}
            <button
              onClick={() => showToast('Printable order summary opened (simulated)', 'info')}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-cream-300 text-xs font-semibold text-charcoal-700 hover:bg-cream-50 transition"
            >
              <FileText className="w-3.5 h-3.5" />
              Print Order Summary
            </button>
          </div>
        )}
      </Modal>

      {/* Status Update Confirm */}
      <Confirm
        open={!!statusUpdate}
        title="Update Order Status"
        message={`Change status to "${statusUpdate?.newStatus?.replace(/_/g, ' ')}"? This action follows the allowed transition workflow.`}
        onConfirm={handleStatusUpdate}
        onCancel={() => setStatusUpdate(null)}
      />

      {/* Cancel Confirm */}
      <Confirm
        open={!!cancelRequest}
        title="Cancel Order"
        message="This will cancel the order. If payment was received, a refund request will need to be initiated separately."
        onConfirm={handleCancelOrder}
        onCancel={() => setCancelRequest(null)}
        danger
      />
    </div>
  );
};

// ─── Admin Subscriptions Enhanced ────────────────────────────────────────────
export const AdminSubscriptionsEnhanced: React.FC = () => {
  const { showToast } = useNotification();
  const [subs, setSubs] = useState(MOCK_SUBSCRIPTIONS);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filtered = subs.filter((s) => {
    const matchSearch = search === '' || s.product.name.toLowerCase().includes(search.toLowerCase()) || s.id.includes(search);
    const matchFilter = filter === 'all' || s.status === filter;
    return matchSearch && matchFilter;
  });

  const activeCount = subs.filter((s) => s.status === 'active').length;
  const totalRecurring = subs.filter((s) => s.status === 'active').reduce((a, s) => a + s.monthlyEstimate, 0);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Milk Subscriptions"
        description="Monitor all active recurring delivery subscriptions across customers."
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-cream-200 shadow-sm">
          <div className="text-xs text-charcoal-500">Active Subscriptions</div>
          <div className="text-2xl font-bold text-forest-950 mt-1">{activeCount}</div>
          <div className="text-[11px] text-fresh-700">Recurring daily + alternate</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-cream-200 shadow-sm">
          <div className="text-xs text-charcoal-500">Monthly Recurring Revenue</div>
          <div className="text-2xl font-bold text-forest-950 mt-1">₹{totalRecurring.toLocaleString()}</div>
          <div className="text-[11px] text-charcoal-500">Est. from active subs</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-cream-200 shadow-sm">
          <div className="text-xs text-charcoal-500">Total Subscriptions</div>
          <div className="text-2xl font-bold text-forest-950 mt-1">{subs.length}</div>
          <div className="text-[11px] text-charcoal-500">All statuses</div>
        </div>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-charcoal-400" />
          <input
            type="text"
            placeholder="Search subscriptions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-cream-300 text-xs bg-white"
          />
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-cream-300 text-xs bg-white"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="paused">Paused</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card">
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead className="bg-cream-50/80 border-b border-cream-200 text-charcoal-600 uppercase text-[10px] font-bold tracking-wider">
              <tr>
                <th className="py-3 px-4">Sub ID</th>
                <th className="py-3 px-4">Product / Pack</th>
                <th className="py-3 px-4">Frequency</th>
                <th className="py-3 px-4 text-right">Qty</th>
                <th className="py-3 px-4">Next Delivery</th>
                <th className="py-3 px-4 text-right">Monthly Est.</th>
                <th className="py-3 px-4">Slot</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-100">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-cream-50/40">
                  <td className="py-3 px-4 font-mono text-[11px] text-charcoal-500">{s.id}</td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-forest-950">{s.product.name}</div>
                    <div className="text-[10px] text-charcoal-400">{s.selectedVariant.name}</div>
                  </td>
                  <td className="py-3 px-4 uppercase font-semibold text-charcoal-700">{s.frequency}</td>
                  <td className="py-3 px-4 text-right font-bold">{s.quantity}x</td>
                  <td className="py-3 px-4 font-mono text-charcoal-600">{s.nextDeliveryDate}</td>
                  <td className="py-3 px-4 text-right font-bold text-forest-950">₹{s.monthlyEstimate.toLocaleString()}</td>
                  <td className="py-3 px-4 text-charcoal-500 text-[11px]">{s.deliverySlot}</td>
                  <td className="py-3 px-4">
                    <StatusBadge status={s.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
