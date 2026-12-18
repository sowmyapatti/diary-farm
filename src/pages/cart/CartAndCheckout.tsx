import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  ArrowRight,
  ShieldCheck,
  Truck,
  Tag,
  CheckCircle2,
  Clock,
  MapPin,
  CreditCard,
  QrCode,
  CalendarDays,
  Sparkles,
  AlertCircle,
  X,
  AlertTriangle,
  Lock,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useDeliveryArea } from '../../context/DeliveryAreaContext';
import { useNotification } from '../../context/NotificationContext';
import { MOCK_SAVED_ADDRESSES } from '../../mock/data';
import { PaymentMethodType, Address } from '../../types';

export const CartPage: React.FC = () => {
  const {
    items,
    updateQuantity,
    removeFromCart,
    updateVariant,
    updateFrequency,
    itemCount,
    subtotal,
    deliveryFee,
    discount,
    total,
    couponCode,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const success = applyCoupon(couponInput);
    if (success) {
      showToast('Coupon Applied!', 'success', 'Discount deducted from order total.');
      setCouponInput('');
    } else {
      showToast('Invalid Coupon Code', 'error', 'Try FARM20 (20% off) or FIRSTMILK (₹50 off).');
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-cream-100 flex items-center justify-center mx-auto text-charcoal-400">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-serif font-bold text-forest-950">Your Cart is Currently Empty</h2>
        <p className="text-xs text-charcoal-500 max-w-sm mx-auto">
          Explore our fresh unskimmed milk, cultured curd, spiced buttermilk, and artisanal paneer ready for morning doorstep delivery.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-6 py-3 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-semibold shadow-card transition"
        >
          <span>Browse Dairy Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex items-center justify-between pb-4 border-b border-cream-200">
        <div>
          <h1 className="text-3xl font-serif font-bold text-forest-950">Your Dairy Cart</h1>
          <p className="text-xs text-charcoal-500 mt-0.5">
            {itemCount} item{itemCount !== 1 ? 's' : ''} configured for morning cold-chain delivery
          </p>
        </div>
        <Link to="/products" className="text-xs font-semibold text-forest-800 hover:underline">
          + Continue Shopping
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Cart Items List */}
        <div className="lg:col-span-8 space-y-4">
          {items.map((item) => {
            const isStockLow = item.selectedVariant.stockCount <= 5;
            return (
              <div
                key={`${item.product.id}-${item.selectedVariant.id}-${item.frequency}`}
                className="bg-white rounded-3xl p-5 border border-cream-200 shadow-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-2xl object-cover bg-cream-100 shrink-0"
                  />
                  <div>
                    <h3 className="font-semibold text-forest-950 text-sm">{item.product.name}</h3>

                    {/* Variant Dropdown */}
                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-[11px] text-charcoal-500">Variant:</span>
                      {item.product.variants.length > 1 ? (
                        <select
                          value={item.selectedVariant.id}
                          onChange={(e) => {
                            const newVar = item.product.variants.find((v) => v.id === e.target.value);
                            if (newVar) updateVariant(item.product.id, item.selectedVariant.id, newVar);
                          }}
                          className="text-[11px] font-semibold text-forest-900 bg-cream-50 border border-cream-300 rounded-lg px-2 py-0.5 focus:outline-none"
                        >
                          {item.product.variants.map((v) => (
                            <option key={v.id} value={v.id} disabled={!v.inStock}>
                              {v.name} – ₹{v.price} {!v.inStock ? '(Out of stock)' : ''}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span className="text-[11px] font-semibold text-charcoal-700">
                          {item.selectedVariant.name}
                        </span>
                      )}
                    </div>

                    {/* Frequency Plan */}
                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-[11px] text-charcoal-500">Schedule:</span>
                      <select
                        value={item.frequency}
                        onChange={(e) =>
                          updateFrequency(item.product.id, item.selectedVariant.id, e.target.value as any)
                        }
                        className="text-[11px] font-semibold text-forest-800 bg-cream-50 border border-cream-300 rounded px-2 py-0.5 focus:outline-none cursor-pointer"
                      >
                        <option value="once">Buy Once (Tomorrow Morning)</option>
                        {item.product.subscriptionEligibility && (
                          <>
                            <option value="daily">Daily Morning Drop</option>
                            <option value="alternate">Alternate Days</option>
                            <option value="custom">Mon / Wed / Fri</option>
                          </>
                        )}
                      </select>
                    </div>

                    {/* Stock Warning */}
                    {isStockLow && (
                      <p className="text-[10px] text-amber-700 font-semibold mt-1">
                        Only {item.selectedVariant.stockCount} left in today's batch.
                      </p>
                    )}
                  </div>
                </div>

                {/* Quantity, Item Price and Delete */}
                <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6 border-t sm:border-t-0 pt-3 sm:pt-0 border-cream-100">
                  <div className="flex items-center border border-cream-300 rounded-xl bg-white p-0.5">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product.id,
                          item.selectedVariant.id,
                          item.quantity - 1
                        )
                      }
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-charcoal-600 hover:bg-cream-100 font-bold text-xs"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-bold text-xs text-forest-950">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => {
                        const res = updateQuantity(
                          item.product.id,
                          item.selectedVariant.id,
                          item.quantity + 1
                        );
                        if (!res.success) {
                          showToast(res.message || 'Cannot add more units', 'error');
                        }
                      }}
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-charcoal-600 hover:bg-cream-100 font-bold text-xs"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right">
                    <span className="font-bold text-sm text-forest-950">
                      ₹{item.selectedVariant.price * item.quantity}
                    </span>
                    <p className="text-[10px] text-charcoal-400">₹{item.selectedVariant.price} each</p>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.product.id, item.selectedVariant.id)}
                    className="text-charcoal-400 hover:text-red-600 p-1 transition"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}

          <div className="p-4 bg-fresh-50 rounded-2xl border border-fresh-200 text-xs text-forest-900 flex items-center gap-3">
            <Truck className="w-5 h-5 text-fresh-700 shrink-0" />
            <div>
              <strong>Order cutoff 10:00 PM:</strong> Confirmed items are chilled overnight and delivered between 5:30 AM and 7:30 AM tomorrow.
            </div>
          </div>
        </div>

        {/* Bill Summary */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4 text-xs">
            <h3 className="font-serif font-bold text-lg text-forest-950 pb-3 border-b border-cream-200">
              Bill Summary
            </h3>

            <div className="space-y-2.5 text-charcoal-600">
              <div className="flex justify-between">
                <span>Items Subtotal:</span>
                <span className="font-semibold text-charcoal-900">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Morning Delivery Fee:</span>
                <span className="font-semibold text-fresh-700">
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-fresh-700 font-medium">
                  <span>Coupon Discount ({couponCode}):</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between pt-3 border-t border-cream-200 font-bold text-forest-950 text-base">
                <span>Total Amount:</span>
                <span>₹{total}</span>
              </div>
            </div>

            {/* Coupon Code Input */}
            <div className="pt-2">
              {couponCode ? (
                <div className="p-2.5 rounded-xl bg-fresh-50 border border-fresh-200 flex items-center justify-between text-xs">
                  <span className="font-semibold text-fresh-900">Promo code {couponCode} active</span>
                  <button onClick={removeCoupon} className="text-red-600 hover:underline text-[11px]">
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Coupon (FARM20)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl border border-cream-300 text-xs uppercase"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-cream-100 hover:bg-cream-200 border border-cream-300 rounded-xl font-semibold text-forest-900 text-xs"
                  >
                    Apply
                  </button>
                </form>
              )}
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full py-3.5 bg-forest-800 hover:bg-forest-900 text-white rounded-xl font-semibold text-sm transition shadow-card flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const CheckoutPage: React.FC = () => {
  const { total, items, clearCart, deliveryFee, discount, subtotal } = useCart();
  const { user } = useAuth();
  const { checkPincode } = useDeliveryArea();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const [selectedAddressIndex, setSelectedAddressIndex] = useState(0);
  const [address, setAddress] = useState<Address>(MOCK_SAVED_ADDRESSES[0]);
  const [isEditingAddress, setIsEditingAddress] = useState(false);

  const [deliverySlot, setDeliverySlot] = useState('Early Morning (5:30 AM - 7:30 AM)');
  const [deliveryInstructions, setDeliveryInstructions] = useState('Leave in doorstep milk bag hook. Do not ring bell before 7:00 AM.');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('upi');

  // Simulation Modal States
  const [showGatewayModal, setShowGatewayModal] = useState(false);
  const [isProcessingGateway, setIsProcessingGateway] = useState(false);
  const [showUpiModal, setShowUpiModal] = useState(false);
  const [mockUpiId, setMockUpiId] = useState('anita.rao@okaxis');

  // PIN code check status
  const pinVerification = checkPincode(address.pincode);

  const handleSelectAddress = (idx: number) => {
    setSelectedAddressIndex(idx);
    setAddress(MOCK_SAVED_ADDRESSES[idx]);
    setIsEditingAddress(false);
  };

  const handleStartCheckout = (e: React.FormEvent) => {
    e.preventDefault();

    if (pinVerification.status === 'invalid' || pinVerification.status === 'not_serviceable') {
      showToast('PIN code is not serviceable for morning milk delivery', 'error', pinVerification.message);
      return;
    }

    if (paymentMethod === 'cod') {
      // Cash on delivery explicitly marks order as 'pending'
      completeOrder('pending', 'Cash on Delivery');
    } else if (paymentMethod === 'upi') {
      setShowUpiModal(true);
    } else if (paymentMethod === 'gateway') {
      setShowGatewayModal(true);
    }
  };

  const completeOrder = (paymentStatus: 'paid' | 'pending', label: string) => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });

    const mockOrderId = `QDF-2026-${Math.floor(10000 + Math.random() * 90000)}`;

    clearCart();
    setShowGatewayModal(false);
    setShowUpiModal(false);

    showToast(
      paymentStatus === 'paid' ? 'Payment Verified & Order Placed!' : 'Order Placed (Cash on Delivery)!',
      'success',
      `Order ${mockOrderId} scheduled for morning dispatch.`
    );

    navigate('/checkout/success', {
      state: {
        orderId: mockOrderId,
        paymentStatus,
        paymentMethodLabel: label,
        total,
        address,
        slot: deliverySlot,
      },
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-1 pb-4 border-b border-cream-200">
        <h1 className="text-3xl font-serif font-bold text-forest-950">Checkout & Dispatch</h1>
        <p className="text-xs text-charcoal-500">
          Verify delivery location in Telangana, choose time slot, and simulate payment.
        </p>
      </div>

      {/* Safety Notice: No Real Cards or OTPs Collected */}
      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <strong className="font-semibold">Simulated Payment Environment:</strong> Never enter real banking passwords, UPI PINs, or real card credentials. Demo flows simulate payment gateway callbacks without real monetary transactions.
        </div>
      </div>

      <form onSubmit={handleStartCheckout} className="space-y-6 text-xs">
        {/* 1. Address Section */}
        <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-cream-200">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-forest-700" />
              <h3 className="font-semibold text-sm text-forest-950">1. Delivery Address</h3>
            </div>
            <button
              type="button"
              onClick={() => setIsEditingAddress(!isEditingAddress)}
              className="text-forest-800 font-semibold text-xs hover:underline"
            >
              {isEditingAddress ? 'Use Saved Address' : 'Edit / Enter New'}
            </button>
          </div>

          {!isEditingAddress ? (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {MOCK_SAVED_ADDRESSES.map((saved, idx) => (
                  <div
                    key={saved.id}
                    onClick={() => handleSelectAddress(idx)}
                    className={`p-3 rounded-2xl border cursor-pointer transition ${
                      selectedAddressIndex === idx
                        ? 'border-forest-700 bg-forest-50/70 ring-2 ring-forest-700/20'
                        : 'border-cream-300 hover:border-cream-400 bg-white'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-forest-950">{saved.label}</span>
                      {selectedAddressIndex === idx && <CheckCircle2 className="w-3.5 h-3.5 text-forest-700" />}
                    </div>
                    <p className="text-[11px] text-charcoal-700 font-medium">{saved.recipientName}</p>
                    <p className="text-[10px] text-charcoal-500 line-clamp-2">{saved.street}, {saved.area}</p>
                    <p className="text-[10px] font-mono text-forest-800 font-bold mt-1">PIN: {saved.pincode}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">Recipient Name</label>
                  <input
                    type="text"
                    required
                    value={address.recipientName}
                    onChange={(e) => setAddress({ ...address, recipientName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">Mobile Phone (India)</label>
                  <input
                    type="tel"
                    required
                    value={address.phone}
                    onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">
                  Flat No., Building & Street Address
                </label>
                <input
                  type="text"
                  required
                  value={address.street}
                  onChange={(e) => setAddress({ ...address, street: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">Area / Suburb</label>
                  <input
                    type="text"
                    required
                    value={address.area}
                    onChange={(e) => setAddress({ ...address, area: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">City</label>
                  <input
                    type="text"
                    required
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">6-Digit PIN Code</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={address.pincode}
                    onChange={(e) =>
                      setAddress({ ...address, pincode: e.target.value.replace(/\D/g, '') })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none font-mono font-bold"
                  />
                </div>
              </div>
            </div>
          )}

          {/* PIN Code Verification Indicator */}
          <div
            className={`p-3 rounded-xl border text-xs flex items-center gap-2.5 ${
              pinVerification.status === 'serviceable'
                ? 'bg-fresh-50 border-fresh-200 text-fresh-900'
                : 'bg-red-50 border-red-200 text-red-900'
            }`}
          >
            {pinVerification.status === 'serviceable' ? (
              <CheckCircle2 className="w-4 h-4 text-fresh-700 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            )}
            <span>
              <strong>PIN {address.pincode}:</strong> {pinVerification.message}
            </span>
          </div>
        </div>

        {/* 2. Delivery Slot & Instructions */}
        <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-cream-200">
            <Clock className="w-4 h-4 text-forest-700" />
            <h3 className="font-semibold text-sm text-forest-950">2. Delivery Slot & Instructions</h3>
          </div>

          <div>
            <label className="font-semibold text-charcoal-700 block mb-1.5">
              Select Morning / Evening Slot:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label
                className={`p-3.5 rounded-2xl border flex items-center justify-between cursor-pointer ${
                  deliverySlot.includes('Early Morning')
                    ? 'border-forest-700 bg-forest-50'
                    : 'border-cream-300'
                }`}
              >
                <div>
                  <span className="font-semibold text-forest-950 block">Early Morning (5:30 AM – 7:30 AM)</span>
                  <span className="text-[11px] text-charcoal-500">Quiet doorstep drop before breakfast</span>
                </div>
                <input
                  type="radio"
                  name="slot"
                  checked={deliverySlot.includes('Early Morning')}
                  onChange={() => setDeliverySlot('Early Morning (5:30 AM - 7:30 AM)')}
                  className="text-forest-800 focus:ring-forest-700"
                />
              </label>

              <label
                className={`p-3.5 rounded-2xl border flex items-center justify-between cursor-pointer ${
                  deliverySlot.includes('Evening')
                    ? 'border-forest-700 bg-forest-50'
                    : 'border-cream-300'
                }`}
              >
                <div>
                  <span className="font-semibold text-forest-950 block">Evening Slot (4:30 PM – 6:30 PM)</span>
                  <span className="text-[11px] text-charcoal-500">Available in select Hyderabad clusters</span>
                </div>
                <input
                  type="radio"
                  name="slot"
                  checked={deliverySlot.includes('Evening')}
                  onChange={() => setDeliverySlot('Evening Slot (4:30 PM - 6:30 PM)')}
                  className="text-forest-800 focus:ring-forest-700"
                />
              </label>
            </div>
          </div>

          <div>
            <label className="font-semibold text-charcoal-700 block mb-1">
              Doorstep Delivery Notes for Rider
            </label>
            <input
              type="text"
              value={deliveryInstructions}
              onChange={(e) => setDeliveryInstructions(e.target.value)}
              placeholder="e.g. Leave in milk bag on hook, do not ring bell before 7 AM"
              className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none"
            />
          </div>
        </div>

        {/* 3. Demo Payment Method Selection */}
        <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-cream-200">
            <CreditCard className="w-4 h-4 text-forest-700" />
            <h3 className="font-semibold text-sm text-forest-950">3. Select Demo Payment Method</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setPaymentMethod('upi')}
              className={`p-4 rounded-2xl border text-center transition ${
                paymentMethod === 'upi'
                  ? 'bg-forest-800 text-white font-semibold shadow-xs ring-2 ring-forest-800/20'
                  : 'bg-cream-50 hover:bg-cream-100 border-cream-300 text-charcoal-700'
              }`}
            >
              <QrCode className="w-5 h-5 mx-auto mb-1" />
              <span>UPI Payment Simulation</span>
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod('gateway')}
              className={`p-4 rounded-2xl border text-center transition ${
                paymentMethod === 'gateway'
                  ? 'bg-forest-800 text-white font-semibold shadow-xs ring-2 ring-forest-800/20'
                  : 'bg-cream-50 hover:bg-cream-100 border-cream-300 text-charcoal-700'
              }`}
            >
              <CreditCard className="w-5 h-5 mx-auto mb-1" />
              <span>Online Gateway Simulation</span>
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod('cod')}
              className={`p-4 rounded-2xl border text-center transition ${
                paymentMethod === 'cod'
                  ? 'bg-forest-800 text-white font-semibold shadow-xs ring-2 ring-forest-800/20'
                  : 'bg-cream-50 hover:bg-cream-100 border-cream-300 text-charcoal-700'
              }`}
            >
              <Truck className="w-5 h-5 mx-auto mb-1" />
              <span>Cash on Delivery</span>
            </button>
          </div>

          <p className="text-[11px] text-charcoal-500 italic">
            *Orders paid via simulation will record status as "Paid". Cash on Delivery records status as "Pending" until delivery.
          </p>
        </div>

        {/* 4. Order Summary Banner & Submit */}
        <div className="bg-cream-100 rounded-3xl p-6 border border-cream-300 space-y-3">
          <div className="flex justify-between text-xs text-charcoal-600">
            <span>Subtotal ({items.length} items):</span>
            <span className="font-semibold text-charcoal-900">₹{subtotal}</span>
          </div>
          <div className="flex justify-between text-xs text-charcoal-600">
            <span>Delivery Fee:</span>
            <span className="font-semibold text-fresh-700">{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-xs text-fresh-700 font-medium">
              <span>Promo Discount:</span>
              <span>-₹{discount}</span>
            </div>
          )}
          <div className="flex justify-between items-baseline pt-2 border-t border-cream-300 text-forest-950 font-bold">
            <span className="text-sm">Total Payable Amount:</span>
            <span className="text-2xl">₹{total}</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={pinVerification.status === 'invalid' || pinVerification.status === 'not_serviceable'}
          className="w-full py-4 bg-forest-800 hover:bg-forest-900 text-white rounded-2xl font-bold text-sm transition shadow-card disabled:opacity-50"
        >
          {paymentMethod === 'cod'
            ? `Confirm Order with Cash on Delivery (₹${total})`
            : `Proceed to Simulated Payment (₹${total})`}
        </button>
      </form>

      {/* UPI Simulation Modal */}
      {showUpiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-elevated text-xs border border-cream-200">
            <div className="flex justify-between items-center pb-2 border-b border-cream-200">
              <h3 className="font-serif font-bold text-sm text-forest-950">UPI Autopay Simulator</h3>
              <button onClick={() => setShowUpiModal(false)} className="text-charcoal-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-center space-y-2 py-2">
              <div className="w-32 h-32 bg-cream-100 rounded-2xl mx-auto flex items-center justify-center border border-cream-300">
                <QrCode className="w-20 h-20 text-forest-900" />
              </div>
              <p className="font-mono font-bold text-forest-950 text-sm">₹{total}.00</p>
              <p className="text-[11px] text-charcoal-500">Simulated VPA: quantumdairy@icici</p>
            </div>

            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Demo UPI ID</label>
              <input
                type="text"
                value={mockUpiId}
                onChange={(e) => setMockUpiId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs font-mono"
              />
            </div>

            <button
              onClick={() => completeOrder('paid', `UPI (${mockUpiId})`)}
              className="w-full py-3 bg-forest-800 hover:bg-forest-900 text-white rounded-xl font-bold text-xs"
            >
              Simulate Successful UPI Approval
            </button>
          </div>
        </div>
      )}

      {/* Online Gateway Simulation Modal */}
      {showGatewayModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-elevated text-xs border border-cream-200">
            <div className="flex justify-between items-center pb-2 border-b border-cream-200">
              <div className="flex items-center gap-1.5 font-serif font-bold text-sm text-forest-950">
                <Lock className="w-4 h-4 text-forest-700" />
                <span>Mock Payment Gateway</span>
              </div>
              <button onClick={() => setShowGatewayModal(false)} className="text-charcoal-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 bg-cream-50 rounded-xl text-center space-y-1">
              <span className="text-charcoal-500">Payable to Quantum Dairy Farm:</span>
              <div className="text-2xl font-bold text-forest-950 font-mono">₹{total}.00</div>
              <span className="text-[10px] text-forest-800 font-semibold">Test Sandbox Environment</span>
            </div>

            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={() => completeOrder('paid', 'Online Payment Gateway')}
                className="w-full py-2.5 bg-fresh-600 hover:bg-fresh-700 text-white font-bold rounded-xl"
              >
                Simulate Successful Payment (Success)
              </button>

              <button
                type="button"
                onClick={() => {
                  showToast('Simulated Payment Failed. Try again or select COD.', 'error');
                  setShowGatewayModal(false);
                }}
                className="w-full py-2.5 bg-red-100 hover:bg-red-200 text-red-900 font-bold rounded-xl border border-red-200"
              >
                Simulate Payment Failure
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const CheckoutSuccessPage: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-6">
      <div className="w-20 h-20 rounded-full bg-fresh-100 text-fresh-700 flex items-center justify-center mx-auto shadow-card">
        <CheckCircle2 className="w-10 h-10" />
      </div>

      <div className="space-y-2">
        <span className="px-3 py-1 rounded-full bg-fresh-100 text-fresh-800 text-xs font-bold font-mono">
          ORDER #QDF-2026-10492
        </span>
        <h1 className="text-3xl font-serif font-bold text-forest-950 mt-2">
          Order Successfully Confirmed!
        </h1>
        <p className="text-xs text-charcoal-600 max-w-md mx-auto leading-relaxed">
          Your farm milk order has been queued for Chevella farm cluster packing. Morning dispatch is scheduled for tomorrow at 5:30 AM.
        </p>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-cream-200 shadow-card text-left space-y-4">
        <h3 className="font-semibold text-sm text-forest-950 border-b border-cream-200 pb-2">
          Delivery Tracking Simulation
        </h3>

        <div className="space-y-4 text-xs">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-fresh-600 text-white flex items-center justify-center shrink-0 font-bold text-[10px]">
              ✓
            </div>
            <div>
              <p className="font-semibold text-charcoal-900">Order Confirmed</p>
              <p className="text-charcoal-500 text-[11px]">Today • 08:30 AM</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-fresh-600 text-white flex items-center justify-center shrink-0 font-bold text-[10px]">
              ✓
            </div>
            <div>
              <p className="font-semibold text-charcoal-900">Chilled at Farm (3.8°C)</p>
              <p className="text-charcoal-500 text-[11px]">Chevella Farm Cluster A</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-forest-800 text-white flex items-center justify-center shrink-0 font-bold text-[10px] animate-pulse">
              ●
            </div>
            <div>
              <p className="font-semibold text-forest-900">Loading into Insulated Crates</p>
              <p className="text-charcoal-500 text-[11px]">Scheduled for 08:00 PM tonight</p>
            </div>
          </div>

          <div className="flex items-start gap-3 opacity-60">
            <div className="w-6 h-6 rounded-full bg-cream-300 text-charcoal-600 flex items-center justify-center shrink-0 font-bold text-[10px]">
              ○
            </div>
            <div>
              <p className="font-semibold text-charcoal-900">Out for Morning Delivery</p>
              <p className="text-charcoal-500 text-[11px]">Tomorrow • 05:30 AM (Rider: Shiva Kumar)</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-4 pt-4">
        <Link
          to="/customer/orders"
          className="px-6 py-3 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-semibold shadow-card transition"
        >
          View in My Orders
        </Link>
        <Link
          to="/"
          className="px-6 py-3 bg-white hover:bg-cream-100 text-forest-900 rounded-xl text-xs font-semibold border border-cream-300 transition"
        >
          Back to Store
        </Link>
      </div>
    </div>
  );
};
