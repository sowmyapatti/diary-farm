import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CalendarDays,
  ShoppingBag,
  MapPin,
  CreditCard,
  Heart,
  HelpCircle,
  Pause,
  Play,
  Plus,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Trash2,
  Edit2,
  FileText,
  User,
  ExternalLink,
  X,
  Send,
  MessageSquare,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useSubscriptions } from '../../context/SubscriptionContext';
import { useNotification } from '../../context/NotificationContext';
import { useDeliveryArea } from '../../context/DeliveryAreaContext';
import {
  MOCK_ORDERS,
  MOCK_PRODUCTS,
  MOCK_SAVED_ADDRESSES,
  MOCK_PAYMENTS,
  MOCK_TICKETS,
} from '../../mock/data';
import { Address, SupportTicket, DeliveryFrequency, Product } from '../../types';
import { readSavedProductIds, writeSavedProductIds } from '../../utils/savedProducts';

export const CustomerDashboard: React.FC = () => {
  const { user } = useAuth();
  const { subscriptions, pauseSubscription, resumeSubscription, totalMonthlyBurn } = useSubscriptions();
  const { showToast } = useNotification();

  const activeSubs = subscriptions.filter((s) => s.status === 'active');
  const recentOrders = MOCK_ORDERS.slice(0, 2);

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-forest-900 to-forest-950 rounded-3xl p-6 sm:p-8 text-white shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="px-3 py-1 rounded-full bg-forest-800 text-fresh-300 text-xs font-semibold">
            Member Since {user?.memberSince || 'March 2024'}
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-2">
            Welcome back, {user?.name || 'Anita'}!
          </h1>
          <p className="text-xs text-cream-200 mt-1 max-w-md">
            Next morning milk dispatch scheduled for tomorrow before 7:00 AM at Madhapur.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-forest-800/80 p-4 rounded-2xl border border-forest-700">
          <Clock className="w-8 h-8 text-fresh-400" />
          <div className="text-left">
            <span className="text-[11px] text-cream-300">Daily cutoff for tomorrow's changes:</span>
            <div className="font-mono font-bold text-sm text-white">Tonight 10:00 PM</div>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-cream-200 shadow-card">
          <span className="text-xs text-charcoal-500">Active Subscriptions</span>
          <div className="text-2xl font-bold text-forest-950 mt-1">{activeSubs.length} Items</div>
          <span className="text-[11px] text-fresh-700 font-medium">Daily & Alternate drops</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-cream-200 shadow-card">
          <span className="text-xs text-charcoal-500">Est. Monthly Subscription</span>
          <div className="text-2xl font-bold text-forest-950 mt-1">₹{totalMonthlyBurn}</div>
          <span className="text-[11px] text-charcoal-500">AutoPay via UPI</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-cream-200 shadow-card">
          <span className="text-xs text-charcoal-500">Total Deliveries Received</span>
          <div className="text-2xl font-bold text-forest-950 mt-1">112 Days</div>
          <span className="text-[11px] text-fresh-700 font-medium">100% on-time record</span>
        </div>
      </div>

      {/* Subscriptions Card */}
      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-cream-200">
          <div>
            <h2 className="font-serif font-bold text-lg text-forest-950">Active Milk Subscriptions</h2>
            <p className="text-xs text-charcoal-500">Manage daily quantities and delivery frequencies</p>
          </div>
          <Link
            to="/customer/subscriptions"
            className="text-xs font-semibold text-forest-800 hover:underline"
          >
            Manage All
          </Link>
        </div>

        <div className="space-y-3">
          {subscriptions.map((sub) => (
            <div
              key={sub.id}
              className="p-4 rounded-2xl bg-cream-50/70 border border-cream-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={sub.product.images[0]}
                  alt={sub.product.name}
                  className="w-14 h-14 rounded-xl object-cover bg-white"
                />
                <div>
                  <h4 className="font-semibold text-forest-950 text-sm">{sub.product.name}</h4>
                  <p className="text-xs text-charcoal-500">{sub.quantity}x {sub.selectedVariant.name} • {sub.frequency.toUpperCase()}</p>
                  <span className="text-[10px] text-fresh-700 bg-fresh-50 px-2 py-0.5 rounded font-medium mt-1 inline-block">
                    Next Drop: {sub.nextDeliveryDate} by 7:00 AM
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {sub.status === 'active' ? (
                  <button
                    onClick={() => {
                      pauseSubscription(sub.id);
                      showToast(`Paused subscription for ${sub.product.name}`, 'info');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-cream-300 bg-white hover:bg-cream-100 text-charcoal-700 text-xs font-medium transition"
                  >
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      resumeSubscription(sub.id);
                      showToast(`Resumed subscription for ${sub.product.name}`, 'success');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-forest-800 hover:bg-forest-900 text-white text-xs font-medium transition"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Resume</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-cream-200">
          <h2 className="font-serif font-bold text-lg text-forest-950">Recent Orders</h2>
          <Link to="/customer/orders" className="text-xs font-semibold text-forest-800 hover:underline">
            View All Orders
          </Link>
        </div>

        <div className="space-y-3">
          {recentOrders.map((order) => (
            <div
              key={order.id}
              className="p-4 rounded-2xl border border-cream-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-forest-950">{order.orderNumber}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-fresh-100 text-fresh-800 uppercase">
                    {order.status}
                  </span>
                </div>
                <p className="text-charcoal-500 mt-1">
                  {order.items.map((i) => `${i.quantity}x ${i.product.name} (${i.variant.name})`).join(', ')}
                </p>
                <p className="text-[11px] text-charcoal-400 mt-0.5">Delivery on {order.deliveryDate} ({order.deliverySlot})</p>
              </div>

              <div className="flex items-center gap-4">
                <span className="font-bold text-sm text-forest-950">₹{order.total}</span>
                <Link
                  to={`/customer/orders/${order.id}`}
                  className="px-3 py-1.5 rounded-xl bg-cream-100 hover:bg-cream-200 text-forest-900 font-semibold"
                >
                  Track Order
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const CustomerSubscriptions: React.FC = () => {
  const {
    subscriptions,
    pauseSubscription,
    resumeSubscription,
    cancelSubscription,
    updateSubscriptionQuantity,
  } = useSubscriptions();
  const { showToast } = useNotification();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-cream-200">
        <div>
          <h1 className="text-2xl font-serif font-bold text-forest-950">My Milk Subscriptions</h1>
          <p className="text-xs text-charcoal-500 mt-0.5">
            Modify schedules, pause deliveries for vacation, or adjust bottle quantities before 10:00 PM.
          </p>
        </div>
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-forest-800 hover:bg-forest-900 text-white text-xs font-semibold rounded-xl shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </Link>
      </div>

      <div className="space-y-4">
        {subscriptions.map((sub) => (
          <div
            key={sub.id}
            className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          >
            <div className="flex items-start gap-4">
              <img
                src={sub.product.images[0]}
                alt={sub.product.name}
                className="w-20 h-20 rounded-2xl object-cover bg-cream-100"
              />
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-forest-950 text-base">{sub.product.name}</h3>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      sub.status === 'active'
                        ? 'bg-fresh-100 text-fresh-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {sub.status}
                  </span>
                </div>
                <p className="text-charcoal-600">Pack: {sub.selectedVariant.name} • ₹{sub.selectedVariant.price} each</p>
                <p className="text-charcoal-600">
                  Frequency: <strong className="text-forest-900 uppercase font-semibold">{sub.frequency}</strong>
                </p>
                <p className="text-charcoal-500">Slot: {sub.deliverySlot}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full md:w-auto justify-between border-t md:border-t-0 pt-4 md:pt-0 border-cream-200">
              {/* Quantity Changer */}
              <div className="flex items-center border border-cream-300 rounded-xl bg-white p-1">
                <button
                  onClick={() => updateSubscriptionQuantity(sub.id, Math.max(1, sub.quantity - 1))}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-charcoal-600 hover:bg-cream-100 font-bold"
                >
                  -
                </button>
                <span className="w-8 text-center font-bold text-xs text-forest-950">{sub.quantity}</span>
                <button
                  onClick={() => updateSubscriptionQuantity(sub.id, sub.quantity + 1)}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-charcoal-600 hover:bg-cream-100 font-bold"
                >
                  +
                </button>
              </div>

              <div className="text-right">
                <span className="text-base font-bold text-forest-950 block">₹{sub.monthlyEstimate}</span>
                <span className="text-[10px] text-charcoal-400">Monthly Est.</span>
              </div>

              <div className="flex items-center gap-2">
                {sub.status === 'active' ? (
                  <button
                    onClick={() => {
                      pauseSubscription(sub.id);
                      showToast(`Subscription paused`, 'info');
                    }}
                    className="px-3 py-1.5 rounded-xl border border-cream-300 bg-white hover:bg-cream-100 text-charcoal-700 text-xs font-semibold"
                  >
                    Pause
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      resumeSubscription(sub.id);
                      showToast(`Subscription resumed`, 'success');
                    }}
                    className="px-3 py-1.5 rounded-xl bg-forest-800 text-white text-xs font-semibold"
                  >
                    Resume
                  </button>
                )}

                <button
                  onClick={() => {
                    cancelSubscription(sub.id);
                    showToast('Subscription cancelled', 'error');
                  }}
                  className="p-1.5 text-charcoal-400 hover:text-red-600"
                  title="Cancel subscription"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const CustomerOrders: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Orders & Dispatches</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">
          View full history of morning dispatches and delivery statuses.
        </p>
      </div>

      <div className="space-y-4">
        {MOCK_ORDERS.map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-cream-200 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-forest-950 text-sm">{order.orderNumber}</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-fresh-100 text-fresh-800 uppercase">
                  {order.status}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-cream-100 text-charcoal-600">
                  Payment: {order.paymentStatus.toUpperCase()} ({order.paymentMethodLabel})
                </span>
              </div>
              <div className="text-charcoal-500">
                Placed: {order.createdAt}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
              <div className="md:col-span-8 space-y-2">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-12 h-12 rounded-xl object-cover bg-cream-50"
                    />
                    <div>
                      <h4 className="font-semibold text-charcoal-900">{item.product.name}</h4>
                      <p className="text-charcoal-500 text-[11px]">{item.quantity}x {item.variant.name} • ₹{item.price} each</p>
                    </div>
                  </div>
                ))}
                <p className="text-[11px] text-charcoal-500 pt-1">
                  Deliver to: {order.deliveryAddress.street}, {order.deliveryAddress.area} ({order.deliveryAddress.pincode})
                </p>
              </div>

              <div className="md:col-span-4 flex flex-col justify-between items-start md:items-end">
                <div className="text-left md:text-right">
                  <span className="text-xs text-charcoal-500 block">Total Paid:</span>
                  <span className="text-xl font-bold text-forest-950">₹{order.total}</span>
                  <span className="text-[11px] text-fresh-700 block">{order.paymentMethodLabel}</span>
                </div>

                <Link
                  to={`/customer/orders/${order.id}`}
                  className="mt-3 px-4 py-2 rounded-xl bg-forest-800 hover:bg-forest-900 text-white font-semibold text-xs transition"
                >
                  Track Dispatch
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const CustomerOrderDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const order = MOCK_ORDERS.find((o) => o.id === id) || MOCK_ORDERS[0];
  const { showToast } = useNotification();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-cream-200">
        <div>
          <div className="flex items-center gap-2">
            <Link to="/customer/orders" className="text-xs text-forest-700 hover:underline">
              ← Back to Orders
            </Link>
          </div>
          <h1 className="text-2xl font-serif font-bold text-forest-950 mt-1">
            Order {order.orderNumber}
          </h1>
        </div>
        <button
          onClick={() => showToast(`Invoice downloaded for Order ${order.orderNumber}`, 'success')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-cream-300 bg-white hover:bg-cream-50 text-xs font-semibold text-forest-900 shadow-xs transition"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Download Invoice</span>
        </button>
      </div>

      {/* Tracking Milestones */}
      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4">
        <h3 className="font-semibold text-sm text-forest-950 pb-2 border-b border-cream-200">
          Delivery Tracking Simulation
        </h3>

        <div className="space-y-6 pt-2">
          {order.trackingSteps.map((step, idx) => (
            <div key={idx} className="flex items-start gap-4 text-xs">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                  step.completed
                    ? 'bg-fresh-600 text-white'
                    : step.current
                    ? 'bg-forest-800 text-white animate-pulse'
                    : 'bg-cream-200 text-charcoal-400'
                }`}
              >
                {step.completed ? '✓' : idx + 1}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-baseline">
                  <h4 className="font-semibold text-forest-950 text-sm">{step.title}</h4>
                  <span className="text-[11px] text-charcoal-400">{step.timestamp}</span>
                </div>
                <p className="text-charcoal-600 text-xs mt-0.5">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Assigned Delivery Driver Details */}
      {order.deliveryPartnerName && (
        <div className="bg-fresh-50/80 rounded-3xl p-5 border border-fresh-200 flex items-center justify-between text-xs">
          <div>
            <span className="text-[10px] font-bold uppercase text-fresh-800">Assigned Delivery Partner:</span>
            <h4 className="font-bold text-forest-950 text-sm mt-0.5">{order.deliveryPartnerName}</h4>
            <p className="text-charcoal-600">{order.deliveryPartnerPhone}</p>
          </div>
          <div className="text-right">
            <span className="text-[11px] text-charcoal-500">Early Morning Route</span>
            <div className="font-semibold text-forest-900">Madhapur Hub Delivery Van</div>
          </div>
        </div>
      )}
    </div>
  );
};

export const CustomerAddresses: React.FC = () => {
  const [addresses, setAddresses] = useState<Address[]>(MOCK_SAVED_ADDRESSES);
  const [showModal, setShowModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);

  const { checkPincode } = useDeliveryArea();
  const { showToast } = useNotification();

  const [form, setForm] = useState<Partial<Address>>({
    label: 'Home',
    recipientName: '',
    phone: '',
    street: '',
    area: '',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500081',
    isDefault: false,
  });

  const handleOpenAdd = () => {
    setEditingAddress(null);
    setForm({
      label: 'Home',
      recipientName: '',
      phone: '',
      street: '',
      area: '',
      city: 'Hyderabad',
      state: 'Telangana',
      pincode: '500081',
      isDefault: false,
    });
    setShowModal(true);
  };

  const handleOpenEdit = (addr: Address) => {
    setEditingAddress(addr);
    setForm(addr);
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    showToast('Address removed', 'info');
  };

  const handleSetDefault = (id: string) => {
    setAddresses((prev) =>
      prev.map((a) => ({
        ...a,
        isDefault: a.id === id,
      }))
    );
    showToast('Default delivery address updated', 'success');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.recipientName || !form.phone || !form.street || !form.pincode) {
      showToast('Please fill all required fields', 'error');
      return;
    }

    const pinCheck = checkPincode(form.pincode);
    if (pinCheck.status === 'invalid') {
      showToast('Invalid 6-digit postal code', 'error');
      return;
    }

    if (editingAddress) {
      setAddresses((prev) =>
        prev.map((a) => (a.id === editingAddress.id ? ({ ...a, ...form } as Address) : a))
      );
      showToast('Address updated successfully', 'success');
    } else {
      const { id: _unusedId, ...formData } = form as Address;
      const newAddr: Address = {
        ...formData,
        id: `addr_${Date.now()}`,
      };
      setAddresses((prev) => [...prev, newAddr]);
      showToast('New address saved', 'success');
    }
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-cream-200">
        <div>
          <h1 className="text-2xl font-serif font-bold text-forest-950">Saved Delivery Addresses</h1>
          <p className="text-xs text-charcoal-500 mt-0.5">
            Addresses serviced by our morning dairy delivery vans across Telangana.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-1.5 px-3 py-2 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-semibold shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Address</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {addresses.map((addr) => (
          <div
            key={addr.id}
            className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-3 text-xs flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-2 border-b border-cream-200">
                <span className="font-bold text-forest-950 text-sm">{addr.label}</span>
                {addr.isDefault && (
                  <span className="px-2 py-0.5 rounded-full bg-fresh-100 text-fresh-800 font-semibold text-[10px]">
                    Default Delivery Address
                  </span>
                )}
              </div>

              <p className="text-charcoal-800 font-medium mt-2">{addr.recipientName} ({addr.phone})</p>
              <p className="text-charcoal-600 leading-relaxed">
                {addr.street}, {addr.area}, {addr.city} – {addr.pincode}
              </p>
            </div>

            <div className="pt-3 border-t border-cream-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleOpenEdit(addr)}
                  className="text-forest-800 font-semibold hover:underline flex items-center gap-1"
                >
                  <Edit2 className="w-3 h-3" />
                  <span>Edit</span>
                </button>
                {!addr.isDefault && (
                  <button
                    onClick={() => handleSetDefault(addr.id)}
                    className="text-charcoal-600 hover:text-forest-800 font-medium"
                  >
                    Set as Default
                  </button>
                )}
              </div>

              {!addr.isDefault && (
                <button
                  onClick={() => handleDelete(addr.id)}
                  className="text-charcoal-400 hover:text-red-600 p-1"
                  title="Delete address"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Address Form Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-elevated text-xs border border-cream-200">
            <div className="flex justify-between items-center pb-2 border-b border-cream-200">
              <h3 className="font-serif font-bold text-base text-forest-950">
                {editingAddress ? 'Edit Address' : 'Add New Delivery Address'}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-charcoal-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">Label</label>
                <select
                  value={form.label}
                  onChange={(e) => setForm({ ...form, label: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs bg-cream-50"
                >
                  <option value="Home">Home</option>
                  <option value="Office">Office</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">Recipient Name *</label>
                  <input
                    type="text"
                    required
                    value={form.recipientName}
                    onChange={(e) => setForm({ ...form, recipientName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs"
                  />
                </div>
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">Flat / Building & Street *</label>
                <input
                  type="text"
                  required
                  value={form.street}
                  onChange={(e) => setForm({ ...form, street: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">Area *</label>
                  <input
                    type="text"
                    required
                    value={form.area}
                    onChange={(e) => setForm({ ...form, area: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs"
                  />
                </div>
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs"
                  />
                </div>
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">PIN Code *</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value.replace(/\D/g, '') })}
                    className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs font-mono font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">
                  Landmark / Doorstep Delivery Instructions
                </label>
                <input
                  type="text"
                  placeholder="e.g. Near Community Park, hang bag on gate hook"
                  value={form.landmark || ''}
                  onChange={(e) => setForm({ ...form, landmark: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="defaultAddressCheckbox"
                  checked={form.isDefault || false}
                  onChange={(e) => setForm({ ...form, isDefault: e.target.checked })}
                  className="rounded text-forest-800 focus:ring-forest-700"
                />
                <label htmlFor="defaultAddressCheckbox" className="text-charcoal-700 font-medium cursor-pointer">
                  Set as default delivery address for morning milk runs
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-forest-800 hover:bg-forest-900 text-white rounded-xl font-bold text-xs mt-2"
              >
                Save Address
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export const CustomerPayments: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Payment Methods & Transaction History</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">
          Manage UPI recurring mandates and inspect simulated payment records.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4 text-xs">
        <h3 className="font-semibold text-sm text-forest-950">Active Recurring AutoPay</h3>
        <div className="p-4 rounded-2xl bg-cream-50 border border-cream-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-forest-800 text-white flex items-center justify-center font-bold">
              UPI
            </div>
            <div>
              <p className="font-semibold text-forest-950">anita.rao@okaxis</p>
              <p className="text-charcoal-500 text-[11px]">AutoPay Mandate active • Up to ₹4,000 monthly</p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-fresh-100 text-fresh-800 text-[10px] font-bold">
            ACTIVE
          </span>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4 text-xs">
        <h3 className="font-semibold text-sm text-forest-950">Recent Simulated Payments</h3>
        <div className="space-y-3">
          {MOCK_PAYMENTS.map((pay) => (
            <div key={pay.id} className="p-3 rounded-2xl border border-cream-200 flex justify-between items-center">
              <div>
                <span className="font-mono font-bold text-forest-950">{pay.orderNumber}</span>
                <p className="text-charcoal-500 text-[11px]">{pay.date} • {pay.method}</p>
                <p className="text-[10px] text-charcoal-400">Ref: {pay.referenceId}</p>
              </div>
              <div className="text-right">
                <span className="font-bold text-forest-950 text-sm">₹{pay.amount}</span>
                <span className="text-fresh-700 text-[10px] font-bold block">{pay.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const CustomerWishlist: React.FC = () => {
  const [wishlist, setWishlist] = useState(() => {
    const savedProductIds = readSavedProductIds();
    return savedProductIds === null
      ? MOCK_PRODUCTS.slice(3, 6)
      : MOCK_PRODUCTS.filter((product) => savedProductIds.includes(product.id));
  });
  const { addToCart } = useCart();
  const { showToast } = useNotification();

  useEffect(() => {
    writeSavedProductIds(wishlist.map((product) => product.id));
  }, [wishlist]);

  const handleRemove = (id: string) => {
    setWishlist((prev) => prev.filter((p) => p.id !== id));
    showToast('Removed from saved items', 'info');
  };

  const handleMoveToCart = (product: Product) => {
    const result = addToCart(product, 1, 'once');
    showToast(
      result.success ? `Added ${product.name} to cart` : result.message || 'Could not add to cart',
      result.success ? 'success' : 'error'
    );
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Saved Wishlist</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">
          Favorite items you may want to add to your next morning delivery.
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div className="p-8 text-center bg-white rounded-3xl border border-cream-200">
          <Heart className="w-10 h-10 text-charcoal-300 mx-auto mb-2" />
          <p className="text-xs text-charcoal-500">Your wishlist is currently empty.</p>
          <Link
            to="/products"
            className="mt-4 inline-flex items-center justify-center rounded-xl bg-forest-800 px-4 py-2 text-xs font-semibold text-white hover:bg-forest-900"
          >
            Explore products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {wishlist.map((p) => (
            <div key={p.id} className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card flex gap-4 text-xs">
              <img src={p.images[0]} alt={p.name} className="w-20 h-20 rounded-2xl object-cover bg-cream-50" />
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-forest-950 text-sm">{p.name}</h4>
                  <p className="text-charcoal-500">{p.unit} • ₹{p.price}</p>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() => handleMoveToCart(p)}
                    className="py-1.5 px-3 rounded-xl bg-forest-800 text-white font-semibold text-xs"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => handleRemove(p.id)}
                    className="p-1.5 text-charcoal-400 hover:text-red-600"
                    title="Remove"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const CustomerProfile: React.FC = () => {
  const { user, updateUserProfile } = useAuth();
  const { showToast } = useNotification();

  const [name, setName] = useState(user?.name || 'Anita Rao');
  const [phone, setPhone] = useState(user?.phone || '+91 98490 12345');
  const [email, setEmail] = useState(user?.email || 'anita.rao@example.com');
  const [whatsappUpdates, setWhatsappUpdates] = useState(true);
  const [doorstepBagProvided, setDoorstepBagProvided] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name,
      phone,
      email,
      preferences: {
        whatsappUpdates,
        smsAlerts: true,
        doorstepBagProvided,
      },
    });
    showToast('Profile and preferences updated successfully', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Profile & Preferences</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">
          Manage your personal details and WhatsApp morning delivery alerts.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card max-w-xl text-xs">
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="font-semibold text-charcoal-700 block mb-1">Full Legal Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800"
            />
          </div>

          <div>
            <label className="font-semibold text-charcoal-700 block mb-1">Registered Mobile Number (India)</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 font-mono"
            />
          </div>

          <div>
            <label className="font-semibold text-charcoal-700 block mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800"
            />
          </div>

          <div className="pt-2 border-t border-cream-200 space-y-3">
            <h4 className="font-bold text-forest-950">Notification & Doorstep Setup</h4>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={whatsappUpdates}
                onChange={(e) => setWhatsappUpdates(e.target.checked)}
                className="rounded text-forest-800 focus:ring-forest-700"
              />
              <span className="text-charcoal-700 font-medium">Send 6:00 AM WhatsApp Drop Notification with Photo</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={doorstepBagProvided}
                onChange={(e) => setDoorstepBagProvided(e.target.checked)}
                className="rounded text-forest-800 focus:ring-forest-700"
              />
              <span className="text-charcoal-700 font-medium">Insulated Doorstep Milk Bag Hung on Hook</span>
            </label>
          </div>

          <button
            type="submit"
            className="py-2.5 px-6 rounded-xl bg-forest-800 hover:bg-forest-900 text-white font-semibold"
          >
            Save Profile Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export const CustomerSupport: React.FC = () => {
  const [tickets, setTickets] = useState<SupportTicket[]>(MOCK_TICKETS);
  const [ticketSubject, setTicketSubject] = useState('Delivery Preference');
  const [ticketMessage, setTicketMessage] = useState('');
  const { showToast } = useNotification();

  const handleTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketMessage.trim()) return;

    const newTicket: SupportTicket = {
      id: `TICK-${Date.now()}`,
      ticketNumber: `SR-${Math.floor(1000 + Math.random() * 9000)}`,
      subject: ticketSubject,
      category: ticketSubject,
      message: ticketMessage,
      status: 'Open',
      createdAt: 'Just now',
      updatedAt: 'Just now',
      responses: [
        {
          sender: 'support',
          text: 'Thank you for reaching out. We have logged your request and our route coordinator will update your manifest shortly.',
          timestamp: 'Just now',
        },
      ],
    };

    setTickets([newTicket, ...tickets]);
    showToast(`Support Ticket ${newTicket.ticketNumber} Created`, 'success');
    setTicketMessage('');
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Helpdesk & Support Tickets</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">
          Raise issues with morning deliveries, bottle returns, or request custom delivery instructions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Ticket Form */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-cream-200 shadow-card">
          <h3 className="font-serif font-bold text-sm text-forest-950 mb-3">Create New Support Ticket</h3>
          <form onSubmit={handleTicket} className="space-y-3 text-xs">
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Issue Category</label>
              <select
                value={ticketSubject}
                onChange={(e) => setTicketSubject(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-charcoal-800 bg-cream-50"
              >
                <option value="Delivery Preference">Delivery Preference / Gate Instructions</option>
                <option value="Morning Delay">Morning Delivery Delay / Timing Query</option>
                <option value="Packaging & Bottle">Glass Bottle Return / Damage</option>
                <option value="Billing & AutoPay">Subscription Billing & AutoPay Query</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Message Details</label>
              <textarea
                rows={4}
                required
                value={ticketMessage}
                onChange={(e) => setTicketMessage(e.target.value)}
                placeholder="Explain your delivery concern or query..."
                className="w-full px-3 py-2 rounded-xl border border-cream-300 text-charcoal-800"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-forest-800 hover:bg-forest-900 text-white rounded-xl font-bold text-xs"
            >
              Submit Ticket
            </button>
          </form>
        </div>

        {/* Existing Tickets */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="font-serif font-bold text-sm text-forest-950">Your Active & Resolved Tickets</h3>
          {tickets.map((t) => (
            <div key={t.id} className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card text-xs space-y-2">
              <div className="flex justify-between items-center pb-2 border-b border-cream-200">
                <span className="font-mono font-bold text-forest-950">Ticket #{t.ticketNumber} • {t.subject}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    t.status === 'Resolved' ? 'bg-fresh-100 text-fresh-800' : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {t.status}
                </span>
              </div>
              <p className="text-charcoal-700 font-medium">"{t.message}"</p>

              {t.responses && t.responses.length > 0 && (
                <div className="mt-2 p-3 bg-cream-50 rounded-xl border border-cream-200 space-y-1">
                  <div className="flex justify-between text-[10px] text-charcoal-500 font-semibold">
                    <span>Quantum Dairy Support Team:</span>
                    <span>{t.responses[0].timestamp}</span>
                  </div>
                  <p className="text-forest-900 text-xs">{t.responses[0].text}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
