import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  Layers,
  Boxes,
  Factory,
  ShoppingBag,
  Users,
  Store,
  Bike,
  MapPin,
  Navigation,
  CalendarDays,
  CreditCard,
  RotateCcw,
  TicketPercent,
  Star,
  LifeBuoy,
  BarChart3,
  ShieldCheck,
  Settings,
  ClipboardList,
  Search,
  Plus,
  Trash2,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  ArrowUpDown,
  Download,
} from 'lucide-react';
import {
  MOCK_PRODUCTS,
  MOCK_CATEGORIES,
  MOCK_ORDERS,
  MOCK_SUBSCRIPTIONS,
  TELANGANA_DELIVERY_ZONES,
  MOCK_MILK_BATCHES,
  MOCK_REVIEWS,
  DEMO_USERS,
} from '../../mock/data';
import { useNotification } from '../../context/NotificationContext';
import { Product } from '../../types';

// 1. Admin Products
export const AdminProducts: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const { showToast } = useNotification();

  const toggleStock = (id: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, inStock: !p.inStock } : p))
    );
    showToast('Product Stock Updated', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-cream-200">
        <div>
          <h1 className="text-2xl font-serif font-bold text-forest-950">Dairy Products Catalog</h1>
          <p className="text-xs text-charcoal-500 mt-0.5">Manage pricing, fat/SNF specs, and inventory availability.</p>
        </div>
        <button
          onClick={() => showToast('New product creation form simulated', 'info')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-semibold shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Dairy Item</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card text-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-cream-100/70 border-b border-cream-200 text-charcoal-700 uppercase font-semibold text-[10px]">
              <tr>
                <th className="py-3 px-4">Product</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Price / Unit</th>
                <th className="py-3 px-4">Fat / SNF</th>
                <th className="py-3 px-4">Stock Units</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-100 text-charcoal-700">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-cream-50/50">
                  <td className="py-3 px-4 flex items-center gap-3">
                    <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <span className="font-semibold text-forest-950 block">{p.name}</span>
                      <span className="text-[10px] text-charcoal-400">{p.unit}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">{p.categoryName}</td>
                  <td className="py-3 px-4 font-bold text-forest-950">₹{p.price}</td>
                  <td className="py-3 px-4">{p.fatContent || 'Natural'} / {p.snfContent || 'Standard'}</td>
                  <td className="py-3 px-4 font-mono">{p.availableQuantity}</td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => toggleStock(p.id)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase transition ${
                        p.inStock
                          ? 'bg-fresh-100 text-fresh-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {p.inStock ? 'In Stock' : 'Out of Stock'}
                    </button>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => showToast(`Edit ${p.name} modal simulated`, 'info')}
                      className="text-forest-800 font-semibold hover:underline"
                    >
                      Edit
                    </button>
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

// 2. Admin Categories
export const AdminCategories: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Product Categories</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Manage taxonomy for cow milk, buffalo milk, curd, paneer, and sweets.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_CATEGORIES.map((cat) => (
          <div key={cat.id} className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card flex items-center gap-4 text-xs">
            <img src={cat.image} alt={cat.name} className="w-16 h-16 rounded-2xl object-cover" />
            <div className="flex-1">
              <h3 className="font-bold text-forest-950 text-sm">{cat.name}</h3>
              <p className="text-charcoal-500 text-[11px] mt-0.5">{cat.description}</p>
              <span className="text-[10px] font-semibold text-forest-700 bg-forest-50 px-2 py-0.5 rounded mt-2 inline-block">
                {cat.count} Products listed
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 3. Admin Inventory
export const AdminInventory: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Cold Room Stock & Inventory</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Current chilled inventory in Chevella & Madhapur dispatch hub.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card">
          <span className="text-charcoal-500">Bulk Milk Chiller #1 (Chevella)</span>
          <div className="text-2xl font-bold text-forest-950 mt-1">1,850 Liters</div>
          <span className="text-fresh-700 font-semibold">Chilling at 3.8°C</span>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card">
          <span className="text-charcoal-500">Glass Bottles Ready (Sterilized)</span>
          <div className="text-2xl font-bold text-forest-950 mt-1">2,200 Bottles</div>
          <span className="text-forest-700 font-semibold">100% dry steamed</span>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card">
          <span className="text-charcoal-500">Paneer Cold Storage</span>
          <div className="text-2xl font-bold text-forest-950 mt-1">95 kg</div>
          <span className="text-fresh-700 font-semibold">Fresh morning batch</span>
        </div>
      </div>
    </div>
  );
};

// 4. Admin Production
export const AdminProduction: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Milk Intake & Production Records</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Automated yield logs from morning and evening milking shifts.</p>
      </div>

      <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card text-xs">
        <table className="w-full text-left">
          <thead className="bg-cream-100/70 border-b border-cream-200 uppercase font-semibold text-[10px]">
            <tr>
              <th className="py-3 px-4">Batch ID</th>
              <th className="py-3 px-4">Date / Shift</th>
              <th className="py-3 px-4">Source Herd</th>
              <th className="py-3 px-4">Volume (L)</th>
              <th className="py-3 px-4">Fat %</th>
              <th className="py-3 px-4">SNF %</th>
              <th className="py-3 px-4">Temp (°C)</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-100">
            {MOCK_MILK_BATCHES.map((b) => (
              <tr key={b.batchId} className="hover:bg-cream-50/50">
                <td className="py-3 px-4 font-mono font-bold text-forest-950">{b.batchId}</td>
                <td className="py-3 px-4">{b.date} ({b.shift})</td>
                <td className="py-3 px-4 font-medium text-forest-900">{b.sourceType}</td>
                <td className="py-3 px-4 font-bold">{b.volumeLiters} L</td>
                <td className="py-3 px-4">{b.fatPercent}%</td>
                <td className="py-3 px-4">{b.snfPercent}%</td>
                <td className="py-3 px-4 font-mono font-semibold text-fresh-700">{b.chillingTempCelsius}°C</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-fresh-100 text-fresh-800">
                    {b.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// 5. Admin Orders
export const AdminOrders: React.FC = () => {
  const [orders, setOrders] = useState(MOCK_ORDERS);
  const { showToast } = useNotification();

  const markDelivered = (id: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: 'delivered' } : o))
    );
    showToast('Order Status Updated to Delivered', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Customer & Wholesale Orders</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Filter, track, and manage dispatch statuses.</p>
      </div>

      <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card text-xs">
        <table className="w-full text-left">
          <thead className="bg-cream-100/70 border-b border-cream-200 uppercase font-semibold text-[10px]">
            <tr>
              <th className="py-3 px-4">Order No</th>
              <th className="py-3 px-4">Customer</th>
              <th className="py-3 px-4">Area & PIN</th>
              <th className="py-3 px-4">Items</th>
              <th className="py-3 px-4">Amount</th>
              <th className="py-3 px-4">Payment</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-100">
            {orders.map((o) => (
              <tr key={o.id} className="hover:bg-cream-50/50">
                <td className="py-3 px-4 font-mono font-bold text-forest-950">{o.orderNumber}</td>
                <td className="py-3 px-4 font-medium">{o.customerName}</td>
                <td className="py-3 px-4">{o.deliveryAddress.area} ({o.deliveryAddress.pincode})</td>
                <td className="py-3 px-4 text-charcoal-500">
                  {o.items.map((i) => `${i.quantity}x ${i.product.name}`).join(', ')}
                </td>
                <td className="py-3 px-4 font-bold text-forest-950">₹{o.total}</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-fresh-100 text-fresh-800">
                    {o.paymentStatus.toUpperCase()}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-cream-100 text-charcoal-700">
                    {o.status}
                  </span>
                </td>
                <td className="py-3 px-4">
                  {o.status !== 'delivered' && (
                    <button
                      onClick={() => markDelivered(o.id)}
                      className="px-2.5 py-1 rounded bg-forest-800 text-white text-[10px] font-semibold"
                    >
                      Mark Delivered
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// 6. Admin Customers
export const AdminCustomers: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Customer Directory</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Household subscribers and residential accounts in Telangana.</p>
      </div>

      <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card text-xs">
        <table className="w-full text-left">
          <thead className="bg-cream-100/70 border-b border-cream-200 uppercase font-semibold text-[10px]">
            <tr>
              <th className="py-3 px-4">Customer</th>
              <th className="py-3 px-4">Mobile</th>
              <th className="py-3 px-4">Cluster / Zone</th>
              <th className="py-3 px-4">Subscription</th>
              <th className="py-3 px-4">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-100">
            <tr className="hover:bg-cream-50/50">
              <td className="py-3 px-4 font-semibold text-forest-950 flex items-center gap-2">
                <img src={DEMO_USERS.customer.avatar} alt="User" className="w-7 h-7 rounded-full" />
                <span>{DEMO_USERS.customer.name}</span>
              </td>
              <td className="py-3 px-4 font-mono">{DEMO_USERS.customer.phone}</td>
              <td className="py-3 px-4">Madhapur (500081)</td>
              <td className="py-3 px-4">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-fresh-100 text-fresh-800">
                  Active (A2 Gir Milk Daily)
                </span>
              </td>
              <td className="py-3 px-4 text-charcoal-400">March 2024</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

// 7. Admin Sellers
export const AdminSellers: React.FC = () => {
  const { showToast } = useNotification();
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Dairy Producers & Societies</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Verified dairy farmers supplying milk to Quantum Dairy cold chain.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card text-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-cream-200">
          <div>
            <h3 className="font-bold text-forest-950 text-sm">Chevella Dairy Producer Society</h3>
            <p className="text-charcoal-500">GSTIN: 36AAACB1234F1Z8 • Rangareddy Cluster</p>
          </div>
          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-fresh-100 text-fresh-800">
            VERIFIED SUPPLIER
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-charcoal-600">
          <div>Daily Supply: <strong className="text-forest-950">650 Liters/day</strong></div>
          <div>Cattle Count: <strong className="text-forest-950">48 Desi Cows</strong></div>
          <div>Avg Quality: <strong className="text-fresh-700">4.35% Fat / 8.85% SNF</strong></div>
        </div>
      </div>
    </div>
  );
};

// 8. Admin Delivery Partners
export const AdminDeliveryPartners: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Delivery Fleet Partners</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Route drivers assigned to early morning clusters.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card text-xs flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={DEMO_USERS.delivery_partner.avatar} alt="Driver" className="w-10 h-10 rounded-xl object-cover" />
          <div>
            <h3 className="font-bold text-forest-950 text-sm">{DEMO_USERS.delivery_partner.name}</h3>
            <p className="text-charcoal-500">{DEMO_USERS.delivery_partner.phone} • Electric Scooter Fleet</p>
            <p className="text-forest-800 font-semibold">{DEMO_USERS.delivery_partner.assignedZone}</p>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full bg-fresh-100 text-fresh-800 font-bold text-[10px]">
          ACTIVE ON ROUTE
        </span>
      </div>
    </div>
  );
};

// 9. Admin Delivery Zones
export const AdminDeliveryZones: React.FC = () => {
  const [zones, setZones] = useState(TELANGANA_DELIVERY_ZONES);
  const { showToast } = useNotification();

  const toggleZone = (pincode: string) => {
    setZones((prev) =>
      prev.map((z) =>
        z.pincode === pincode
          ? { ...z, status: z.status === 'serviceable' ? 'coming_soon' : 'serviceable' }
          : z
      )
    );
    showToast('Zone Status Toggled', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Telangana Delivery Zones & Hubs</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Enable or pause postal pincode serviceability.</p>
      </div>

      <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card text-xs">
        <table className="w-full text-left">
          <thead className="bg-cream-100/70 border-b border-cream-200 uppercase font-semibold text-[10px]">
            <tr>
              <th className="py-3 px-4">PIN Code</th>
              <th className="py-3 px-4">Area Name</th>
              <th className="py-3 px-4">District</th>
              <th className="py-3 px-4">Dispatch Hub</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Toggle</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-100">
            {zones.map((z) => (
              <tr key={z.pincode} className="hover:bg-cream-50/50">
                <td className="py-3 px-4 font-mono font-bold text-forest-950">{z.pincode}</td>
                <td className="py-3 px-4 font-medium">{z.areaName}</td>
                <td className="py-3 px-4">{z.district}</td>
                <td className="py-3 px-4 text-charcoal-500">{z.hub}</td>
                <td className="py-3 px-4">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      z.status === 'serviceable' ? 'bg-fresh-100 text-fresh-800' : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {z.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <button
                    onClick={() => toggleZone(z.pincode)}
                    className="text-forest-800 font-semibold hover:underline"
                  >
                    Toggle
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// 10. Admin Routes
export const AdminRoutes: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Morning Route Optimization</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Route clusters for early morning 5:30 AM drop sequence.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-2">
          <h3 className="font-bold text-forest-950 text-sm">Route #1: Madhapur – Durgam Cheruvu</h3>
          <p className="text-charcoal-500">Assigned: Shiva Kumar M. • 42 Stops</p>
          <div className="p-2 bg-fresh-50 rounded-lg text-fresh-800 font-semibold">
            Status: On Track (95% delivered)
          </div>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-2">
          <h3 className="font-bold text-forest-950 text-sm">Route #2: Jubilee Hills & Banjara Hills</h3>
          <p className="text-charcoal-500">Assigned: K. Srinivas • 38 Stops</p>
          <div className="p-2 bg-fresh-50 rounded-lg text-fresh-800 font-semibold">
            Status: Completed 06:45 AM
          </div>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-2">
          <h3 className="font-bold text-forest-950 text-sm">Route #3: Gachibowli & Kokapet</h3>
          <p className="text-charcoal-500">Assigned: P. Mahesh • 45 Stops</p>
          <div className="p-2 bg-fresh-50 rounded-lg text-fresh-800 font-semibold">
            Status: Completed 07:10 AM
          </div>
        </div>
      </div>
    </div>
  );
};

// 11. Admin Subscriptions
export const AdminSubscriptions: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Active Milk Subscriptions</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Overview of recurring deliveries across Hyderabad.</p>
      </div>

      <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card text-xs">
        <table className="w-full text-left">
          <thead className="bg-cream-100/70 border-b border-cream-200 uppercase font-semibold text-[10px]">
            <tr>
              <th className="py-3 px-4">Sub ID</th>
              <th className="py-3 px-4">Product</th>
              <th className="py-3 px-4">Frequency</th>
              <th className="py-3 px-4">Qty</th>
              <th className="py-3 px-4">Slot</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-100">
            {MOCK_SUBSCRIPTIONS.map((s) => (
              <tr key={s.id} className="hover:bg-cream-50/50">
                <td className="py-3 px-4 font-mono font-bold text-forest-950">{s.id}</td>
                <td className="py-3 px-4 font-semibold text-forest-900">{s.product.name}</td>
                <td className="py-3 px-4 uppercase">{s.frequency}</td>
                <td className="py-3 px-4 font-bold">{s.quantity}x</td>
                <td className="py-3 px-4 text-charcoal-500">{s.deliverySlot}</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-fresh-100 text-fresh-800 uppercase">
                    {s.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// 12. Admin Payments
export const AdminPayments: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Payments & Gateway Settlements</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">UPI autopay recurring collections and gateway settlement status.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card text-xs space-y-4">
        <div className="flex justify-between items-center pb-2 border-b border-cream-200">
          <span className="font-semibold text-charcoal-700">Today's Settled Collections:</span>
          <span className="font-bold text-base text-forest-950">₹2,18,450.00</span>
        </div>
        <p className="text-charcoal-500">Gateway: Razorpay / Cashfree UPI Autopay (T+1 Settlement active to HDFC Corporate Account).</p>
      </div>
    </div>
  );
};

// 13. Admin Refunds
export const AdminRefunds: React.FC = () => {
  const { showToast } = useNotification();
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Refund Requests Queue</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Review transit bottle damage or customer dispute claims.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card text-xs flex items-center justify-between">
        <div>
          <span className="font-bold text-forest-950 text-sm">RF-2026-092 • ₹92.00</span>
          <p className="text-charcoal-600 mt-0.5">Customer: Anita Rao • Reason: Cap seal dent during transit</p>
        </div>
        <button
          onClick={() => showToast('Refund approved & credited to customer wallet (Simulated)', 'success')}
          className="px-3 py-1.5 rounded-xl bg-forest-800 text-white font-semibold"
        >
          Approve Wallet Credit
        </button>
      </div>
    </div>
  );
};

// 14. Admin Coupons
export const AdminCoupons: React.FC = () => {
  const { showToast } = useNotification();
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Promotions & Coupons</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Active discount codes for subscription onboarding.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-1">
          <span className="font-mono font-bold text-base text-forest-900">FARM20</span>
          <p className="text-charcoal-600">20% discount on first month subscription</p>
          <span className="text-[10px] text-fresh-700 font-semibold bg-fresh-50 px-2 py-0.5 rounded inline-block">
            ACTIVE • 142 Redemptions
          </span>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-1">
          <span className="font-mono font-bold text-base text-forest-900">FIRSTMILK</span>
          <p className="text-charcoal-600">Flat ₹50 off on one-time trial order</p>
          <span className="text-[10px] text-fresh-700 font-semibold bg-fresh-50 px-2 py-0.5 rounded inline-block">
            ACTIVE • 88 Redemptions
          </span>
        </div>
      </div>
    </div>
  );
};

// 15. Admin Reviews
export const AdminReviews: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Customer Reviews Moderation</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Review feedback and verify genuine consumer ratings.</p>
      </div>

      <div className="space-y-3">
        {MOCK_REVIEWS.map((r) => (
          <div key={r.id} className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card text-xs space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-bold text-forest-950">{r.author} ({r.location})</span>
              <span className="text-gold-500 font-bold">★ {r.rating}.0</span>
            </div>
            <p className="text-charcoal-700 italic">"{r.comment}"</p>
            <div className="text-[11px] text-charcoal-400">Product: {r.product} • Verified Consumer</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 16. Admin Support
export const AdminSupport: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Support Tickets Helpdesk</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Incoming subscriber inquiries and resolution times.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card text-xs space-y-2">
        <div className="flex justify-between items-center">
          <span className="font-bold text-forest-950">Ticket #SR-8821 • Bottle Ring Delay</span>
          <span className="px-2 py-0.5 rounded-full bg-fresh-100 text-fresh-800 font-bold text-[10px]">
            RESOLVED
          </span>
        </div>
        <p className="text-charcoal-600">Customer requested rider not to ring bell on Flat 402. Instruction updated in rider manifest.</p>
      </div>
    </div>
  );
};

// 17. Admin Reports
export const AdminReports: React.FC = () => {
  const { showToast } = useNotification();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-cream-200">
        <div>
          <h1 className="text-2xl font-serif font-bold text-forest-950">Analytics & Reports</h1>
          <p className="text-xs text-charcoal-500 mt-0.5">Milk collection, delivery success rates, and customer cohorts.</p>
        </div>
        <button
          onClick={() => showToast('Exporting CSV demo report...', 'info')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-forest-800 text-white rounded-xl text-xs font-semibold"
        >
          <Download className="w-4 h-4" />
          <span>Export Monthly Data</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card">
          <span className="text-charcoal-500">On-Time Delivery Rate</span>
          <div className="text-2xl font-bold text-forest-950 mt-1">99.2%</div>
          <span className="text-fresh-700">Before 07:30 AM</span>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card">
          <span className="text-charcoal-500">Average Fat Content</span>
          <div className="text-2xl font-bold text-forest-950 mt-1">5.65%</div>
          <span className="text-fresh-700">Combined Cow & Buffalo</span>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card">
          <span className="text-charcoal-500">Glass Bottle Return Rate</span>
          <div className="text-2xl font-bold text-forest-950 mt-1">96.8%</div>
          <span className="text-fresh-700">Circular packaging loop</span>
        </div>
      </div>
    </div>
  );
};

// 18. Admin Roles
export const AdminRoles: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Roles & Permissions Matrix</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Access boundaries for platform operators and partners.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card text-xs space-y-3">
        <div className="flex justify-between py-2 border-b border-cream-100">
          <span className="font-semibold text-charcoal-800">Platform Administrator</span>
          <span className="text-fresh-700 font-semibold">Full Master Access</span>
        </div>
        <div className="flex justify-between py-2 border-b border-cream-100">
          <span className="font-semibold text-charcoal-800">Farm Operations Lead</span>
          <span className="text-forest-800 font-semibold">Production, Herds, Quality & Wastage</span>
        </div>
        <div className="flex justify-between py-2 border-b border-cream-100">
          <span className="font-semibold text-charcoal-800">Delivery Route Partner</span>
          <span className="text-forest-800 font-semibold">Cluster Tasks & Drop Sign-off</span>
        </div>
        <div className="flex justify-between py-2">
          <span className="font-semibold text-charcoal-800">Seller / Producer</span>
          <span className="text-forest-800 font-semibold">Procurement Batches & Payouts</span>
        </div>
      </div>
    </div>
  );
};

// 19. Admin Settings
export const AdminSettings: React.FC = () => {
  const { showToast } = useNotification();
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Platform Operational Settings</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Configure system cutoffs and delivery thresholds.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card max-w-xl text-xs space-y-4">
        <div>
          <label className="font-semibold text-charcoal-700 block mb-1">
            Standard Daily Order Cutoff Time
          </label>
          <input
            type="text"
            defaultValue="10:00 PM IST"
            className="w-full px-4 py-2.5 rounded-xl border border-cream-300 font-mono"
          />
        </div>

        <div>
          <label className="font-semibold text-charcoal-700 block mb-1">
            Minimum Order Value for Free Delivery
          </label>
          <input
            type="text"
            defaultValue="₹200.00"
            className="w-full px-4 py-2.5 rounded-xl border border-cream-300 font-mono"
          />
        </div>

        <div>
          <label className="font-semibold text-charcoal-700 block mb-1">
            Standard Morning Delivery Window
          </label>
          <input
            type="text"
            defaultValue="05:30 AM – 07:30 AM"
            className="w-full px-4 py-2.5 rounded-xl border border-cream-300 font-mono"
          />
        </div>

        <button
          onClick={() => showToast('Platform settings saved (Simulated)', 'success')}
          className="py-2.5 px-6 rounded-xl bg-forest-800 text-white font-semibold"
        >
          Save Configuration
        </button>
      </div>
    </div>
  );
};

// 20. Admin Audit Logs
export const AdminAuditLogs: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">System Audit Trail</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Immutable record of administrative operations.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card text-xs space-y-3 font-mono">
        <div className="p-3 bg-cream-50 rounded-xl flex justify-between">
          <span>[2026-10-28 07:15 AM] BATCH-2026-1028-M2 approved by Quality Lead Dr. Swamy</span>
          <span className="text-fresh-700">SUCCESS</span>
        </div>
        <div className="p-3 bg-cream-50 rounded-xl flex justify-between">
          <span>[2026-10-28 05:30 AM] Route 1 dispatch authorized for Madhapur Cluster</span>
          <span className="text-fresh-700">DISPATCHED</span>
        </div>
        <div className="p-3 bg-cream-50 rounded-xl flex justify-between">
          <span>[2026-10-27 10:00 PM] Nightly order lock applied (2,480 Liters scheduled)</span>
          <span className="text-forest-800">LOCKED</span>
        </div>
      </div>
    </div>
  );
};

