import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarDays,
  Plus,
  Pause,
  Play,
  SkipForward,
  Trash2,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertTriangle,
  Clock,
  X,
  Info,
  History,
  ArrowRight,
  RefreshCw,
  Milk,
  Package,
  IndianRupee,
} from 'lucide-react';
import { useSubscriptions } from '../../context/SubscriptionContext';
import { useNotification } from '../../context/NotificationContext';
import { MOCK_PRODUCTS, MOCK_SAVED_ADDRESSES, MOCK_SUBSCRIPTION_HISTORY } from '../../mock/data';
import { Subscription, Product, ProductVariant, DeliveryFrequency } from '../../types';
import { format, addDays } from 'date-fns';

// ─── Status Badge ────────────────────────────────────────────────────────────
const StatusBadge: React.FC<{ status: Subscription['status'] }> = ({ status }) => {
  const map: Record<string, string> = {
    active: 'bg-fresh-100 text-fresh-800',
    paused: 'bg-amber-100 text-amber-800',
    cancelled: 'bg-red-100 text-red-700',
    completed: 'bg-blue-100 text-blue-700',
    pending: 'bg-yellow-100 text-yellow-800',
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${map[status] || 'bg-cream-100 text-charcoal-700'}`}>
      {status}
    </span>
  );
};

// ─── Confirmation Dialog ─────────────────────────────────────────────────────
interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  confirmClassName?: string;
  onConfirm: () => void;
  onCancel: () => void;
  children?: React.ReactNode;
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open, title, message, confirmLabel, confirmClassName, onConfirm, onCancel, children,
}) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-cream-200">
        <div className="flex items-start gap-3 mb-4">
          <div className="p-2 bg-amber-100 rounded-xl shrink-0">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <h3 className="font-bold text-forest-950 text-sm">{title}</h3>
            <p className="text-xs text-charcoal-600 mt-1 leading-relaxed">{message}</p>
          </div>
        </div>
        {children}
        <div className="flex gap-3 mt-5">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2.5 rounded-xl border border-cream-300 bg-white text-charcoal-700 text-xs font-semibold hover:bg-cream-50 transition"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={`flex-1 px-4 py-2.5 rounded-xl text-white text-xs font-semibold transition ${confirmClassName || 'bg-forest-800 hover:bg-forest-900'}`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── Subscription Card ────────────────────────────────────────────────────────
interface SubCardProps {
  sub: Subscription;
  onPause: () => void;
  onResume: () => void;
  onSkip: () => void;
  onCancel: () => void;
  onQtyChange: (q: number) => void;
}

const SubscriptionCard: React.FC<SubCardProps> = ({
  sub, onPause, onResume, onSkip, onCancel, onQtyChange,
}) => {
  const [expanded, setExpanded] = useState(false);

  const freqLabel: Record<DeliveryFrequency, string> = {
    once: 'One-time',
    daily: 'Daily',
    alternate: 'Alternate Days',
    custom: 'Custom Days',
  };

  const maxQty = sub.selectedVariant.stockCount;

  return (
    <div className={`bg-white rounded-3xl border shadow-card overflow-hidden transition-all ${
      sub.status === 'cancelled' ? 'border-cream-200 opacity-60' : 'border-cream-200 hover:border-forest-200'
    }`}>
      {/* Main Row */}
      <div className="p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          {/* Product Image + Info */}
          <div className="flex items-start gap-4 flex-1 min-w-0">
            <div className="relative shrink-0">
              <img
                src={sub.product.images[0]}
                alt={sub.product.name}
                className="w-16 h-16 rounded-2xl object-cover bg-cream-100"
              />
              {sub.status === 'active' && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-fresh-500 border-2 border-white animate-pulse" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-bold text-forest-950 text-sm truncate">{sub.product.name}</h3>
                <StatusBadge status={sub.status} />
              </div>
              <p className="text-xs text-charcoal-500 mt-0.5">
                {sub.selectedVariant.name} • ₹{sub.selectedVariant.price}/unit
              </p>
              <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                <span className="inline-flex items-center gap-1 text-[11px] bg-forest-50 text-forest-800 px-2 py-0.5 rounded-lg font-medium">
                  <RefreshCw className="w-3 h-3" />
                  {freqLabel[sub.frequency]}
                </span>
                {sub.frequency === 'custom' && sub.deliveryDays && (
                  <span className="text-[11px] text-charcoal-500">
                    {sub.deliveryDays.join(', ')}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-[11px] text-charcoal-500">
                  <Clock className="w-3 h-3" />
                  {sub.deliverySlot}
                </span>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4 shrink-0 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-4 sm:pt-0 border-cream-100">
            {/* Quantity Stepper */}
            {sub.status !== 'cancelled' && sub.status !== 'completed' && (
              <div className="flex items-center gap-1 border border-cream-300 rounded-xl p-1 bg-cream-50">
                <button
                  onClick={() => onQtyChange(Math.max(1, sub.quantity - 1))}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-charcoal-600 hover:bg-white font-bold text-base"
                >
                  −
                </button>
                <span className="w-8 text-center font-bold text-xs text-forest-950">{sub.quantity}</span>
                <button
                  onClick={() => onQtyChange(Math.min(maxQty, sub.quantity + 1))}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-charcoal-600 hover:bg-white font-bold text-base"
                >
                  +
                </button>
              </div>
            )}

            {/* Monthly Estimate */}
            <div className="text-right">
              <div className="text-sm font-bold text-forest-950">₹{sub.monthlyEstimate.toLocaleString()}</div>
              <div className="text-[10px] text-charcoal-400">est./month</div>
            </div>

            {/* Action Buttons */}
            {sub.status !== 'cancelled' && sub.status !== 'completed' && (
              <div className="flex items-center gap-1.5">
                {sub.status === 'active' ? (
                  <>
                    <button
                      onClick={onSkip}
                      title="Skip next delivery"
                      className="p-2 rounded-xl border border-cream-200 bg-white hover:bg-amber-50 text-charcoal-500 hover:text-amber-700 transition"
                    >
                      <SkipForward className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={onPause}
                      className="px-3 py-1.5 rounded-xl border border-cream-200 bg-white hover:bg-amber-50 text-charcoal-700 text-xs font-semibold flex items-center gap-1.5 transition"
                    >
                      <Pause className="w-3 h-3" />
                      Pause
                    </button>
                  </>
                ) : sub.status === 'paused' ? (
                  <button
                    onClick={onResume}
                    className="px-3 py-1.5 rounded-xl bg-forest-800 hover:bg-forest-900 text-white text-xs font-semibold flex items-center gap-1.5 transition"
                  >
                    <Play className="w-3 h-3" />
                    Resume
                  </button>
                ) : null}
                <button
                  onClick={onCancel}
                  title="Cancel subscription"
                  className="p-2 rounded-xl text-charcoal-400 hover:text-red-600 hover:bg-red-50 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Next Delivery + Upcoming dates */}
        {sub.status === 'active' && sub.upcomingDates && sub.upcomingDates.length > 0 && (
          <div className="mt-4 pt-4 border-t border-cream-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CalendarDays className="w-4 h-4 text-forest-700" />
                <span className="text-xs font-semibold text-forest-900">
                  Next delivery: {sub.nextDeliveryDate}
                </span>
                <span className="text-[10px] text-charcoal-400">by 7:00 AM</span>
              </div>
              <button
                onClick={() => setExpanded((e) => !e)}
                className="text-xs text-forest-700 hover:underline flex items-center gap-1"
              >
                {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                {expanded ? 'Hide' : 'View'} upcoming
              </button>
            </div>

            {expanded && (
              <div className="mt-3 grid grid-cols-3 sm:grid-cols-5 gap-2">
                {sub.upcomingDates.slice(0, 5).map((d, i) => (
                  <div
                    key={d}
                    className={`rounded-xl p-2 text-center text-[11px] border ${
                      i === 0
                        ? 'bg-forest-800 text-white border-forest-800 font-bold'
                        : 'bg-cream-50 text-charcoal-700 border-cream-200'
                    }`}
                  >
                    <div className="font-semibold">
                      {new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </div>
                    <div className="text-[10px] opacity-70">
                      {new Date(d).toLocaleDateString('en-IN', { weekday: 'short' })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {sub.status === 'paused' && (
          <div className="mt-3 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 flex items-center gap-2">
            <Info className="w-3.5 h-3.5 shrink-0" />
            Subscription paused. No deliveries until you resume.
            {sub.pausedAt && (
              <span className="text-[10px] text-amber-600 ml-auto">
                Paused: {new Date(sub.pausedAt).toLocaleDateString('en-IN')}
              </span>
            )}
          </div>
        )}

        {sub.status === 'cancelled' && (
          <div className="mt-3 px-3 py-2 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
            <X className="w-3.5 h-3.5 shrink-0" />
            Cancelled.{sub.cancellationReason ? ` Reason: ${sub.cancellationReason}` : ''}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── New Subscription Form ────────────────────────────────────────────────────
const NewSubscriptionModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { addSubscription, canAddSubscription } = useSubscriptions();
  const { showToast } = useNotification();

  const eligibleProducts = MOCK_PRODUCTS.filter((p) => p.subscriptionEligibility && p.inStock);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [frequency, setFrequency] = useState<DeliveryFrequency>('daily');
  const [startDate, setStartDate] = useState(() => format(addDays(new Date(), 1), 'yyyy-MM-dd'));
  const [deliveryDays, setDeliveryDays] = useState<string[]>(['Mon', 'Wed', 'Fri']);
  const [slot, setSlot] = useState('Early Morning (05:30 AM - 07:00 AM)');
  const [addressId, setAddressId] = useState<string>(MOCK_SAVED_ADDRESSES[0]?.id || 'addr_1');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const minDate = format(addDays(new Date(), 1), 'yyyy-MM-dd');

  const toggleDay = (day: string) => {
    setDeliveryDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const daysPerMonth =
    frequency === 'daily' ? 30 : frequency === 'alternate' ? 15 : frequency === 'custom' ? Math.round((deliveryDays.length / 7) * 30) : 1;

  const estimatedMonthly = selectedVariant ? selectedVariant.price * quantity * daysPerMonth : 0;

  const handleSubmit = () => {
    if (!selectedProduct || !selectedVariant) return;
    if (frequency === 'custom' && deliveryDays.length === 0) {
      showToast('Please select at least one delivery day', 'error');
      return;
    }

    const check = canAddSubscription(selectedProduct.id, selectedVariant.id);
    if (!check.allowed) {
      showToast(check.reason || 'Duplicate subscription', 'error');
      return;
    }

    const result = addSubscription({
      product: selectedProduct,
      quantity,
      frequency,
      startDate,
      deliveryDays: frequency === 'custom' ? deliveryDays : undefined,
      slot,
      variant: selectedVariant,
      addressId,
    });

    if (result.success) {
      showToast(result.message, 'success');
      onClose();
    } else {
      showToast(result.message, 'error');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-cream-200 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-cream-200">
          <div>
            <h2 className="font-serif font-bold text-base text-forest-950">New Subscription</h2>
            <p className="text-[11px] text-charcoal-500">Step {step} of 3</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-xl text-charcoal-400 hover:bg-cream-100 transition">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step Progress */}
        <div className="px-5 pt-4 flex items-center gap-2">
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <div className={`flex items-center justify-center w-6 h-6 rounded-full text-[11px] font-bold transition ${
                step === s ? 'bg-forest-800 text-white' : step > s ? 'bg-fresh-500 text-white' : 'bg-cream-200 text-charcoal-500'
              }`}>
                {step > s ? '✓' : s}
              </div>
              {s < 3 && <div className={`h-0.5 flex-1 rounded ${step > s ? 'bg-fresh-400' : 'bg-cream-200'}`} />}
            </React.Fragment>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
          {/* ── Step 1: Choose Product ─── */}
          {step === 1 && (
            <div className="space-y-3">
              <h3 className="font-semibold text-charcoal-700 text-sm">Choose a product</h3>
              {eligibleProducts.map((product) => {
                const isSelected = selectedProduct?.id === product.id;
                const dupeCheck = canAddSubscription(product.id, product.variants[0].id);
                return (
                  <button
                    key={product.id}
                    onClick={() => {
                      setSelectedProduct(product);
                      setSelectedVariant(product.variants[0]);
                    }}
                    disabled={!dupeCheck.allowed}
                    className={`w-full flex items-center gap-3 p-3 rounded-2xl border text-left transition ${
                      isSelected
                        ? 'border-forest-600 bg-forest-50'
                        : dupeCheck.allowed
                        ? 'border-cream-200 bg-white hover:border-forest-300'
                        : 'border-cream-100 bg-cream-50 opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <img src={product.images[0]} alt={product.name} className="w-12 h-12 rounded-xl object-cover" />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-forest-950 text-xs truncate">{product.name}</div>
                      <div className="text-[11px] text-charcoal-500">From ₹{product.price} / {product.unit}</div>
                      {!dupeCheck.allowed && (
                        <div className="text-[10px] text-amber-600 mt-0.5">Already subscribed</div>
                      )}
                    </div>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-forest-700 shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}

          {/* ── Step 2: Variant, Quantity, Frequency ─── */}
          {step === 2 && selectedProduct && (
            <div className="space-y-4">
              <h3 className="font-semibold text-charcoal-700 text-sm">{selectedProduct.name}</h3>

              {/* Variant */}
              <div>
                <label className="font-semibold text-charcoal-700 block mb-2">Select Pack Size</label>
                <div className="grid grid-cols-2 gap-2">
                  {selectedProduct.variants.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariant(v)}
                      disabled={!v.inStock}
                      className={`p-3 rounded-xl border text-left transition ${
                        selectedVariant?.id === v.id
                          ? 'border-forest-600 bg-forest-50'
                          : 'border-cream-200 hover:border-forest-300'
                      } ${!v.inStock ? 'opacity-40 cursor-not-allowed' : ''}`}
                    >
                      <div className="font-semibold text-forest-950">{v.name}</div>
                      <div className="text-[11px] text-charcoal-500">₹{v.price}</div>
                      {!v.inStock && <div className="text-[10px] text-red-500">Out of stock</div>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <label className="font-semibold text-charcoal-700 block mb-2">
                  Quantity <span className="text-charcoal-400 font-normal">(max {selectedVariant?.stockCount || 10})</span>
                </label>
                <div className="flex items-center gap-3 border border-cream-200 rounded-xl p-2 w-fit">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-lg bg-cream-100 hover:bg-cream-200 font-bold text-base flex items-center justify-center"
                  >−</button>
                  <span className="w-10 text-center font-bold text-base text-forest-950">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(selectedVariant?.stockCount || 10, q + 1))}
                    className="w-8 h-8 rounded-lg bg-cream-100 hover:bg-cream-200 font-bold text-base flex items-center justify-center"
                  >+</button>
                </div>
              </div>

              {/* Frequency */}
              <div>
                <label className="font-semibold text-charcoal-700 block mb-2">Delivery Frequency</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['daily', 'alternate', 'custom'] as DeliveryFrequency[]).map((f) => (
                    <button
                      key={f}
                      onClick={() => setFrequency(f)}
                      className={`p-2.5 rounded-xl border text-center capitalize font-semibold transition ${
                        frequency === f ? 'border-forest-600 bg-forest-800 text-white' : 'border-cream-200 text-charcoal-700 hover:border-forest-300'
                      }`}
                    >
                      {f === 'alternate' ? 'Alt. Days' : f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom days picker */}
              {frequency === 'custom' && (
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-2">Select delivery days</label>
                  <div className="flex flex-wrap gap-2">
                    {DAYS.map((d) => (
                      <button
                        key={d}
                        onClick={() => toggleDay(d)}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${
                          deliveryDays.includes(d)
                            ? 'bg-forest-800 text-white border-forest-800'
                            : 'border-cream-300 text-charcoal-600 hover:border-forest-400'
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── Step 3: Date, Slot, Summary ─── */}
          {step === 3 && selectedProduct && selectedVariant && (
            <div className="space-y-4">
              <h3 className="font-semibold text-charcoal-700 text-sm">Confirm Schedule & Review</h3>

              {/* Start Date & Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1.5">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    min={minDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs focus:outline-none focus:border-forest-500"
                  />
                </div>

                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1.5">Delivery Slot</label>
                  <select
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs bg-white focus:outline-none focus:border-forest-500"
                  >
                    <option>Early Morning (05:30 AM - 07:00 AM)</option>
                    <option>Morning (06:30 AM - 08:00 AM)</option>
                  </select>
                </div>
              </div>

              {/* Delivery Address Selection */}
              <div>
                <label className="font-semibold text-charcoal-700 block mb-1.5">Delivery Address</label>
                <select
                  value={addressId}
                  onChange={(e) => setAddressId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs bg-white focus:outline-none focus:border-forest-500"
                >
                  {MOCK_SAVED_ADDRESSES.map((addr) => (
                    <option key={addr.id} value={addr.id}>
                      {addr.label} — {addr.street}, {addr.area} ({addr.pincode})
                    </option>
                  ))}
                </select>
              </div>

              {/* Delivery Instructions */}
              <div>
                <label className="font-semibold text-charcoal-700 block mb-1.5">
                  Doorstep Delivery Instructions <span className="text-charcoal-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  placeholder="e.g. Leave in milk bag on door hook, do not ring bell before 6:30 AM"
                  className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs focus:outline-none focus:border-forest-500"
                />
              </div>

              {/* Summary Box */}
              <div className="bg-forest-50 rounded-2xl border border-forest-200 p-4 space-y-2">
                <div className="font-semibold text-forest-900 text-sm pb-2 border-b border-forest-200">
                  Order Summary
                </div>
                <div className="space-y-1.5 text-xs text-charcoal-700">
                  <div className="flex justify-between">
                    <span>Product</span>
                    <span className="font-semibold text-forest-950 text-right max-w-[60%] truncate">{selectedProduct.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pack</span>
                    <span className="font-semibold">{selectedVariant.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Quantity</span>
                    <span className="font-semibold">{quantity}x</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Frequency</span>
                    <span className="font-semibold capitalize">{frequency === 'alternate' ? 'Alternate Days' : frequency}</span>
                  </div>
                  {frequency === 'custom' && (
                    <div className="flex justify-between">
                      <span>Days</span>
                      <span className="font-semibold">{deliveryDays.join(', ')}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Starts</span>
                    <span className="font-semibold">{startDate}</span>
                  </div>
                  <div className="flex justify-between border-t border-forest-200 pt-2 mt-1">
                    <span>Price per delivery</span>
                    <span className="font-semibold">₹{(selectedVariant.price * quantity).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-bold">Estimated monthly</span>
                    <span className="font-bold text-forest-900 text-sm">₹{estimatedMonthly.toLocaleString()}</span>
                  </div>
                </div>
                <p className="text-[10px] text-charcoal-400 pt-1">
                  Recurring payments are simulated. No real charge will occur in this demo.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-cream-200 flex justify-between gap-3">
          {step > 1 ? (
            <button
              onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)}
              className="px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-700 text-xs font-semibold hover:bg-cream-50 transition"
            >
              Back
            </button>
          ) : (
            <button onClick={onClose} className="px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-700 text-xs font-semibold hover:bg-cream-50 transition">
              Cancel
            </button>
          )}
          {step < 3 ? (
            <button
              onClick={() => {
                if (step === 1 && !selectedProduct) {
                  return;
                }
                setStep((s) => (s + 1) as 2 | 3);
              }}
              disabled={step === 1 && !selectedProduct}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-forest-800 hover:bg-forest-900 text-white text-xs font-semibold flex items-center gap-2 justify-center transition disabled:opacity-40"
            >
              Continue
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-forest-800 hover:bg-forest-900 text-white text-xs font-semibold flex items-center gap-2 justify-center transition"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Confirm Subscription
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── Main Subscription Manager Page ─────────────────────────────────────────
export const CustomerSubscriptionsEnhanced: React.FC = () => {
  const {
    subscriptions,
    pauseSubscription,
    resumeSubscription,
    cancelSubscription,
    skipNextDelivery,
    updateSubscriptionQuantity,
  } = useSubscriptions();
  const { showToast } = useNotification();

  const [showNewModal, setShowNewModal] = useState(false);
  const [filter, setFilter] = useState<'all' | 'active' | 'paused' | 'cancelled'>('all');
  const [pendingAction, setPendingAction] = useState<{
    type: 'pause' | 'cancel' | 'skip' | 'resume';
    id: string;
  } | null>(null);
  const [cancelReason, setCancelReason] = useState('');
  const [showHistory, setShowHistory] = useState(false);

  const filtered = useMemo(() => {
    if (filter === 'all') return subscriptions;
    return subscriptions.filter((s) => s.status === filter);
  }, [subscriptions, filter]);

  const activeCount = subscriptions.filter((s) => s.status === 'active').length;
  const pausedCount = subscriptions.filter((s) => s.status === 'paused').length;
  const totalMonthly = subscriptions
    .filter((s) => s.status === 'active')
    .reduce((a, s) => a + s.monthlyEstimate, 0);

  const handleConfirmAction = () => {
    if (!pendingAction) return;
    const { type, id } = pendingAction;
    let result: { success: boolean; message: string };

    if (type === 'pause') result = pauseSubscription(id);
    else if (type === 'resume') result = resumeSubscription(id);
    else if (type === 'cancel') result = cancelSubscription(id, cancelReason || undefined);
    else result = skipNextDelivery(id);

    showToast(result.message, result.success ? (type === 'cancel' ? 'error' : 'success') : 'error');
    setPendingAction(null);
    setCancelReason('');
  };

  const actionLabel = {
    pause: 'Pause Subscription',
    resume: 'Resume Subscription',
    cancel: 'Cancel Subscription',
    skip: 'Skip Next Delivery',
  };

  const actionMessages: Record<string, string> = {
    pause: 'This will pause all deliveries until you resume. You can resume any time from this page.',
    resume: 'This will restart your subscription deliveries from the next available day.',
    cancel: 'This will permanently cancel this subscription. You can always create a new one.',
    skip: 'The next scheduled delivery will be skipped. The following date will become the next delivery.',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-cream-200">
        <div>
          <h1 className="text-2xl font-serif font-bold text-forest-950">My Milk Subscriptions</h1>
          <p className="text-xs text-charcoal-500 mt-0.5">
            Manage schedules, pause vacations, skip deliveries — changes before 10:00 PM apply to tomorrow.
          </p>
        </div>
        <button
          onClick={() => setShowNewModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-forest-800 hover:bg-forest-900 text-white text-xs font-semibold rounded-xl shadow-sm transition"
        >
          <Plus className="w-4 h-4" />
          Add Subscription
        </button>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Active', value: activeCount, icon: CheckCircle2, color: 'text-fresh-700 bg-fresh-50' },
          { label: 'Paused', value: pausedCount, icon: Pause, color: 'text-amber-700 bg-amber-50' },
          { label: 'Monthly Est.', value: `₹${totalMonthly.toLocaleString()}`, icon: IndianRupee, color: 'text-forest-700 bg-forest-50' },
          { label: 'Total Active', value: subscriptions.filter((s) => s.status !== 'cancelled').length, icon: Milk, color: 'text-blue-700 bg-blue-50' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl p-4 border border-cream-200 shadow-sm flex items-center gap-3">
            <div className={`p-2 rounded-xl ${color}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-charcoal-500">{label}</div>
              <div className="font-bold text-forest-950 text-sm">{value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {(['all', 'active', 'paused', 'cancelled'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
              filter === f
                ? 'bg-forest-800 text-white'
                : 'bg-cream-100 text-charcoal-600 hover:bg-cream-200'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
            {f === 'active' && activeCount > 0 && (
              <span className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full bg-fresh-500 text-white text-[9px] font-bold">
                {activeCount}
              </span>
            )}
          </button>
        ))}

        <button
          onClick={() => setShowHistory(!showHistory)}
          className="ml-auto px-4 py-1.5 rounded-full text-xs font-semibold border border-cream-300 text-charcoal-600 hover:bg-cream-100 flex items-center gap-1.5 whitespace-nowrap"
        >
          <History className="w-3.5 h-3.5" />
          Delivery History
        </button>
      </div>

      {/* Subscription History */}
      {showHistory && (
        <div className="bg-white rounded-3xl border border-cream-200 shadow-card overflow-hidden">
          <div className="p-5 border-b border-cream-200">
            <h2 className="font-bold text-sm text-forest-950">Subscription Delivery History</h2>
            <p className="text-xs text-charcoal-500 mt-0.5">Pure Desi Gir Cow Milk — Last 10 entries</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-cream-50 border-b border-cream-200 text-charcoal-600 uppercase text-[10px] font-bold tracking-wider">
                <tr>
                  <th className="py-3 px-4 text-left">Date</th>
                  <th className="py-3 px-4 text-left">Action</th>
                  <th className="py-3 px-4 text-right">Qty</th>
                  <th className="py-3 px-4 text-right">Amount</th>
                  <th className="py-3 px-4 text-left">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {MOCK_SUBSCRIPTION_HISTORY.map((entry, i) => (
                  <tr key={i} className="hover:bg-cream-50/50">
                    <td className="py-3 px-4 font-mono text-charcoal-600">{entry.date}</td>
                    <td className="py-3 px-4 text-charcoal-700">{entry.action}</td>
                    <td className="py-3 px-4 text-right font-semibold">{entry.qty > 0 ? `${entry.qty}x` : '—'}</td>
                    <td className="py-3 px-4 text-right font-semibold text-forest-950">
                      {entry.amount > 0 ? `₹${entry.amount}` : '—'}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        entry.status === 'Completed' ? 'bg-fresh-100 text-fresh-800' :
                        entry.status === 'Skipped' ? 'bg-amber-100 text-amber-700' :
                        'bg-cream-100 text-charcoal-600'
                      }`}>
                        {entry.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Subscription Cards */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl border border-cream-200 p-12 text-center">
          <Milk className="w-12 h-12 text-cream-300 mx-auto mb-3" />
          <h3 className="font-semibold text-charcoal-600 text-sm">No subscriptions found</h3>
          <p className="text-xs text-charcoal-400 mt-1">
            {filter === 'all' ? 'Create your first subscription to get started.' : `No ${filter} subscriptions.`}
          </p>
          {filter === 'all' && (
            <button
              onClick={() => setShowNewModal(true)}
              className="mt-4 px-5 py-2.5 bg-forest-800 text-white text-xs font-semibold rounded-xl hover:bg-forest-900 transition"
            >
              <Plus className="w-3.5 h-3.5 inline mr-1.5" />
              Add Subscription
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((sub) => (
            <SubscriptionCard
              key={sub.id}
              sub={sub}
              onPause={() => setPendingAction({ type: 'pause', id: sub.id })}
              onResume={() => setPendingAction({ type: 'resume', id: sub.id })}
              onSkip={() => setPendingAction({ type: 'skip', id: sub.id })}
              onCancel={() => setPendingAction({ type: 'cancel', id: sub.id })}
              onQtyChange={(q) => updateSubscriptionQuantity(sub.id, q)}
            />
          ))}
        </div>
      )}

      {/* Confirm Dialog */}
      <ConfirmDialog
        open={!!pendingAction}
        title={pendingAction ? actionLabel[pendingAction.type] : ''}
        message={pendingAction ? actionMessages[pendingAction.type] : ''}
        confirmLabel={pendingAction ? actionLabel[pendingAction.type] : 'Confirm'}
        confirmClassName={pendingAction?.type === 'cancel' ? 'bg-red-600 hover:bg-red-700' : 'bg-forest-800 hover:bg-forest-900'}
        onConfirm={handleConfirmAction}
        onCancel={() => { setPendingAction(null); setCancelReason(''); }}
      >
        {pendingAction?.type === 'cancel' && (
          <div className="mt-3">
            <label className="text-xs font-semibold text-charcoal-700 block mb-1.5">
              Cancellation reason (optional)
            </label>
            <textarea
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              placeholder="Why are you cancelling?"
              className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs resize-none h-16 focus:outline-none focus:border-forest-400"
            />
          </div>
        )}
      </ConfirmDialog>

      {/* New Subscription Modal */}
      {showNewModal && <NewSubscriptionModal onClose={() => setShowNewModal(false)} />}
    </div>
  );
};

export default CustomerSubscriptionsEnhanced;
