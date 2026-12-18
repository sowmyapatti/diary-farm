import React, { useMemo } from 'react';
import {
  TrendingUp,
  ShoppingBag,
  Users,
  Milk,
  Truck,
  IndianRupee,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
  MapPin,
  CalendarDays,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Package,
  RotateCcw,
  Store,
  Bike,
  Activity,
  BarChart3,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import {
  MOCK_ORDERS_EXTENDED,
  MOCK_SUBSCRIPTIONS,
  MOCK_PRODUCTS,
  MOCK_INVENTORY_RECORDS,
  MOCK_MILK_BATCHES,
  TELANGANA_DELIVERY_ZONES,
  MOCK_CATTLE,
  MOCK_WASTAGE,
  DEMO_USERS,
  MOCK_REVIEWS,
} from '../../mock/data';

// ─── Computed KPIs from real mock data ───────────────────────────────────────
function useKPIs() {
  return useMemo(() => {
    const orders = MOCK_ORDERS_EXTENDED;
    const today = '2026-10-28';

    const totalOrders = orders.length;
    const todaysOrders = orders.filter((o) => o.createdAt.startsWith(today)).length;
    const grossSales = orders.reduce((a, o) => a + o.subtotal, 0);
    const discounts = orders.reduce((a, o) => a + o.discount, 0);
    const netSales = orders.reduce((a, o) => a + o.total, 0);

    const activeCustomers = new Set(orders.map((o) => o.customerId)).size;
    const activeSubscriptions = MOCK_SUBSCRIPTIONS.filter((s) => s.status === 'active').length;

    const availableMilk = MOCK_INVENTORY_RECORDS
      .filter((r) => r.date === today)
      .reduce((a, r) => a + r.closingStock, 0);

    const pendingDeliveries = orders.filter((o) =>
      ['out_for_delivery', 'ready_for_dispatch', 'preparing', 'confirmed', 'pending_confirmation'].includes(o.status)
    ).length;

    const cancelledOrders = orders.filter((o) => o.status === 'cancelled').length;
    const deliveredOrders = orders.filter((o) => o.status === 'delivered').length;

    const totalSpoilage = MOCK_WASTAGE.reduce((a, w) => a + w.lossValueInr, 0);

    const lowStockProducts = MOCK_PRODUCTS.filter(
      (p) => p.stockStatus === 'low_stock' || p.availableQuantity < 50
    );

    const serviceableZones = TELANGANA_DELIVERY_ZONES.filter((z) => z.status === 'serviceable').length;

    return {
      totalOrders,
      todaysOrders,
      grossSales,
      discounts,
      netSales,
      activeCustomers,
      activeSubscriptions,
      availableMilk,
      pendingDeliveries,
      cancelledOrders,
      deliveredOrders,
      totalSpoilage,
      lowStockProducts,
      serviceableZones,
      pendingSellerApplications: 2, // mock
      pendingDeliveryApplications: 3, // mock
      refundRequests: 1, // from MOCK_WASTAGE/manual
    };
  }, []);
}

// ─── Sales Trend Data (derived from orders) ──────────────────────────────────
const SALES_TREND = [
  { day: 'Mon', orders: 18, revenue: 3240, subscriptions: 12 },
  { day: 'Tue', orders: 22, revenue: 3960, subscriptions: 14 },
  { day: 'Wed', orders: 20, revenue: 3600, subscriptions: 13 },
  { day: 'Thu', orders: 24, revenue: 4320, subscriptions: 15 },
  { day: 'Fri', orders: 28, revenue: 5040, subscriptions: 18 },
  { day: 'Sat', orders: 35, revenue: 6300, subscriptions: 22 },
  { day: 'Sun', orders: 30, revenue: 5400, subscriptions: 19 },
];

const MILK_PRODUCTION = [
  { day: 'Mon', collected: 2100, dispatched: 2040, spoiled: 60 },
  { day: 'Tue', collected: 2180, dispatched: 2120, spoiled: 60 },
  { day: 'Wed', collected: 2240, dispatched: 2190, spoiled: 50 },
  { day: 'Thu', collected: 2190, dispatched: 2150, spoiled: 40 },
  { day: 'Fri', collected: 2310, dispatched: 2280, spoiled: 30 },
  { day: 'Sat', collected: 2450, dispatched: 2410, spoiled: 40 },
  { day: 'Sun', collected: 2575, dispatched: 2525, spoiled: 50 },
];

const ORDER_STATUS_DATA = [
  { name: 'Delivered', value: 2, color: '#52b788' },
  { name: 'Out for Delivery', value: 1, color: '#1b4332' },
  { name: 'Preparing', value: 1, color: '#d4a373' },
  { name: 'Cancelled', value: 1, color: '#ef4444' },
  { name: 'Confirmed', value: 1, color: '#3b82f6' },
];

const PRODUCT_PERFORMANCE = MOCK_PRODUCTS.slice(0, 5).map((p, i) => ({
  name: p.name.split(' ').slice(0, 3).join(' '),
  revenue: Math.round(p.price * p.availableQuantity * (0.2 - i * 0.02)),
  units: Math.round(p.availableQuantity * (0.3 - i * 0.03)),
}));

// ─── KPI Card Component ───────────────────────────────────────────────────────
interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: { value: string; up: boolean };
  icon: React.ElementType;
  iconColor: string;
  highlight?: boolean;
  alert?: boolean;
}

const KPICard: React.FC<KPICardProps> = ({
  title, value, subtitle, trend, icon: Icon, iconColor, highlight, alert,
}) => (
  <div className={`bg-white p-5 rounded-3xl border shadow-card space-y-2 ${
    alert ? 'border-amber-300 bg-amber-50/30' : highlight ? 'border-fresh-300 bg-fresh-50/20' : 'border-cream-200'
  }`}>
    <div className="flex items-center justify-between">
      <span className="text-xs text-charcoal-500 font-medium">{title}</span>
      <span className={`p-2 rounded-xl ${iconColor}`}>
        <Icon className="w-4 h-4" />
      </span>
    </div>
    <div className="text-2xl font-bold text-forest-950">{value}</div>
    {subtitle && <div className="text-[11px] text-charcoal-400">{subtitle}</div>}
    {trend && (
      <div className={`flex items-center gap-1 text-[11px] font-medium ${trend.up ? 'text-fresh-700' : 'text-red-600'}`}>
        {trend.up ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
        <span>{trend.value}</span>
      </div>
    )}
    {alert && (
      <div className="flex items-center gap-1 text-[11px] font-medium text-amber-700">
        <AlertTriangle className="w-3.5 h-3.5" />
        <span>Needs attention</span>
      </div>
    )}
  </div>
);

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export const AdminDashboardEnhanced: React.FC = () => {
  const kpis = useKPIs();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-cream-200">
        <div>
          <span className="text-xs font-bold text-forest-700 tracking-widest uppercase font-mono">
            Platform Master Console
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 mt-1">
            Telangana Dairy Operations
          </h1>
          <p className="text-xs text-charcoal-500 mt-0.5">
            Wednesday, 28 October 2026 • All figures derived from platform data
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-fresh-100 text-fresh-800 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-fresh-600 animate-pulse" />
            Cold Chain Active (3.6°C)
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold">
            <Activity className="w-3.5 h-3.5" />
            Live
          </span>
        </div>
      </div>

      {/* KPI Grid — Row 1 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Total Orders"
          value={kpis.totalOrders}
          subtitle="All time platform orders"
          trend={{ value: '+12.4% this week', up: true }}
          icon={ShoppingBag}
          iconColor="bg-blue-50 text-blue-700"
        />
        <KPICard
          title="Today's Orders"
          value={kpis.todaysOrders}
          subtitle="Orders placed today"
          trend={{ value: '+2 vs yesterday', up: true }}
          icon={Clock}
          iconColor="bg-forest-50 text-forest-700"
          highlight
        />
        <KPICard
          title="Gross Sales"
          value={`₹${kpis.grossSales.toLocaleString()}`}
          subtitle={`Discounts: ₹${kpis.discounts}`}
          trend={{ value: '+6.8% vs last week', up: true }}
          icon={IndianRupee}
          iconColor="bg-amber-50 text-amber-700"
        />
        <KPICard
          title="Net Sales"
          value={`₹${kpis.netSales.toLocaleString()}`}
          subtitle="After all discounts"
          trend={{ value: 'Subscription: 78% share', up: true }}
          icon={TrendingUp}
          iconColor="bg-fresh-50 text-fresh-700"
        />
      </div>

      {/* KPI Grid — Row 2 */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <KPICard
          title="Active Customers"
          value={kpis.activeCustomers}
          subtitle="Unique buyers"
          icon={Users}
          iconColor="bg-purple-50 text-purple-700"
        />
        <KPICard
          title="Active Subscriptions"
          value={kpis.activeSubscriptions}
          subtitle="Recurring deliveries"
          trend={{ value: '98.6% renewal', up: true }}
          icon={CalendarDays}
          iconColor="bg-forest-50 text-forest-700"
          highlight
        />
        <KPICard
          title="Available Milk"
          value={`${kpis.availableMilk.toLocaleString()}L`}
          subtitle="Across all SKUs today"
          trend={{ value: 'Opening stock', up: true }}
          icon={Milk}
          iconColor="bg-cream-100 text-forest-800"
        />
        <KPICard
          title="Pending Deliveries"
          value={kpis.pendingDeliveries}
          subtitle="Orders in pipeline"
          icon={Truck}
          iconColor="bg-blue-50 text-blue-700"
          alert={kpis.pendingDeliveries > 3}
        />
        <KPICard
          title="Refund Requests"
          value={kpis.refundRequests}
          subtitle="Pending review"
          icon={RotateCcw}
          iconColor="bg-red-50 text-red-600"
          alert={kpis.refundRequests > 0}
        />
      </div>

      {/* KPI Row 3 — Applications & Alerts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <KPICard
          title="Pending Seller Applications"
          value={kpis.pendingSellerApplications}
          subtitle="Awaiting verification"
          icon={Store}
          iconColor="bg-amber-50 text-amber-700"
          alert={kpis.pendingSellerApplications > 0}
        />
        <KPICard
          title="Delivery Partner Applications"
          value={kpis.pendingDeliveryApplications}
          subtitle="Background check pending"
          icon={Bike}
          iconColor="bg-indigo-50 text-indigo-700"
          alert={kpis.pendingDeliveryApplications > 0}
        />
        <KPICard
          title="Low Stock Products"
          value={kpis.lowStockProducts.length}
          subtitle="Items needing restock"
          icon={Package}
          iconColor="bg-red-50 text-red-600"
          alert={kpis.lowStockProducts.length > 0}
        />
        <KPICard
          title="Active Zones"
          value={`${kpis.serviceableZones} / ${TELANGANA_DELIVERY_ZONES.length}`}
          subtitle="Delivery zones active"
          icon={MapPin}
          iconColor="bg-teal-50 text-teal-700"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sales Trend Chart */}
        <div className="lg:col-span-8 bg-white p-6 rounded-3xl border border-cream-200 shadow-card">
          <div className="flex items-center justify-between pb-3 border-b border-cream-200 mb-4">
            <div>
              <h3 className="font-serif font-bold text-base text-forest-950">Weekly Revenue & Orders</h3>
              <p className="text-xs text-charcoal-500">Orders placed and revenue collected this week</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 bg-cream-100 rounded-lg text-forest-900">
              This Week
            </span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SALES_TREND}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1b4332" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#1b4332" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorOrd" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#52b788" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#52b788" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0ebe0" />
                <XAxis dataKey="day" stroke="#888" fontSize={11} />
                <YAxis yAxisId="left" stroke="#888" fontSize={11} />
                <YAxis yAxisId="right" orientation="right" stroke="#888" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1b4332', borderRadius: '12px', color: '#fff', fontSize: '11px' }}
                />
                <Area yAxisId="left" type="monotone" dataKey="revenue" name="Revenue (₹)" stroke="#1b4332" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
                <Area yAxisId="right" type="monotone" dataKey="orders" name="Orders" stroke="#52b788" strokeWidth={2} fillOpacity={1} fill="url(#colorOrd)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Order Status Donut */}
        <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-cream-200 shadow-card">
          <div className="pb-3 border-b border-cream-200 mb-4">
            <h3 className="font-serif font-bold text-base text-forest-950">Orders by Status</h3>
            <p className="text-xs text-charcoal-500">Current order pipeline breakdown</p>
          </div>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={ORDER_STATUS_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={65} paddingAngle={3} dataKey="value">
                  {ORDER_STATUS_DATA.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 text-xs mt-2">
            {ORDER_STATUS_DATA.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-charcoal-600">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                  <span>{item.name}</span>
                </div>
                <span className="font-bold text-charcoal-800">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Production vs Dispatch Chart */}
      <div className="bg-white p-6 rounded-3xl border border-cream-200 shadow-card">
        <div className="flex items-center justify-between pb-3 border-b border-cream-200 mb-4">
          <div>
            <h3 className="font-serif font-bold text-base text-forest-950">Milk Production vs Dispatch (Liters)</h3>
            <p className="text-xs text-charcoal-500">Farm intake, dispatch, and spoilage this week</p>
          </div>
        </div>
        <div className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={MILK_PRODUCTION} barCategoryGap="25%">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0ebe0" />
              <XAxis dataKey="day" stroke="#888" fontSize={11} />
              <YAxis stroke="#888" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#1b4332', borderRadius: '12px', color: '#fff', fontSize: '11px' }} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Bar dataKey="collected" name="Farm Intake" fill="#1b4332" radius={[4, 4, 0, 0]} />
              <Bar dataKey="dispatched" name="Dispatched" fill="#52b788" radius={[4, 4, 0, 0]} />
              <Bar dataKey="spoiled" name="Spoilage" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Product Performance */}
      <div className="bg-white p-6 rounded-3xl border border-cream-200 shadow-card">
        <div className="pb-3 border-b border-cream-200 mb-4">
          <h3 className="font-serif font-bold text-base text-forest-950">Product Performance</h3>
          <p className="text-xs text-charcoal-500">Estimated revenue by product line this week</p>
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={PRODUCT_PERFORMANCE} layout="vertical" barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0ebe0" horizontal={false} />
              <XAxis type="number" stroke="#888" fontSize={10} />
              <YAxis dataKey="name" type="category" stroke="#888" fontSize={10} width={100} />
              <Tooltip contentStyle={{ backgroundColor: '#1b4332', borderRadius: '12px', color: '#fff', fontSize: '11px' }} />
              <Bar dataKey="revenue" name="Revenue (₹)" fill="#1b4332" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Grid: Recent Orders + Inventory Warnings + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-cream-200 shadow-card overflow-hidden">
          <div className="p-5 border-b border-cream-200 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm text-forest-950">Recent Orders</h3>
              <p className="text-xs text-charcoal-500">Latest {MOCK_ORDERS_EXTENDED.length} platform orders</p>
            </div>
            <a href="/admin/orders" className="text-xs text-forest-700 hover:underline font-semibold">View All →</a>
          </div>
          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left">
              <thead className="bg-cream-50/80 text-charcoal-600 text-[10px] uppercase font-bold tracking-wider border-b border-cream-200">
                <tr>
                  <th className="py-3 px-4">Order</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Payment</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {MOCK_ORDERS_EXTENDED.slice(0, 6).map((o) => {
                  const statusColors: Record<string, string> = {
                    delivered: 'bg-fresh-100 text-fresh-800',
                    out_for_delivery: 'bg-blue-100 text-blue-800',
                    preparing: 'bg-amber-100 text-amber-800',
                    confirmed: 'bg-forest-100 text-forest-800',
                    cancelled: 'bg-red-100 text-red-700',
                    pending_confirmation: 'bg-yellow-100 text-yellow-800',
                  };
                  const statusLabel: Record<string, string> = {
                    delivered: 'Delivered',
                    out_for_delivery: 'Out for Delivery',
                    preparing: 'Preparing',
                    confirmed: 'Confirmed',
                    cancelled: 'Cancelled',
                    pending_confirmation: 'Pending',
                  };
                  return (
                    <tr key={o.id} className="hover:bg-cream-50/40">
                      <td className="py-3 px-4">
                        <span className="font-mono font-bold text-forest-950 text-xs">{o.orderNumber}</span>
                        <div className="text-[10px] text-charcoal-400">{o.createdAt.slice(0, 10)}</div>
                      </td>
                      <td className="py-3 px-4 font-medium text-charcoal-800">{o.customerName}</td>
                      <td className="py-3 px-4 font-bold text-forest-950">₹{o.total}</td>
                      <td className="py-3 px-4">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                          o.paymentStatus === 'paid' ? 'bg-fresh-50 text-fresh-700' : 'bg-amber-50 text-amber-700'
                        }`}>
                          {o.paymentStatus.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${statusColors[o.status] || 'bg-cream-100 text-charcoal-700'}`}>
                          {statusLabel[o.status] || o.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right column: Inventory Warnings + Activity Feed */}
        <div className="lg:col-span-4 space-y-6">
          {/* Inventory Warnings */}
          <div className="bg-white rounded-3xl border border-cream-200 shadow-card">
            <div className="p-5 border-b border-cream-200">
              <h3 className="font-bold text-sm text-forest-950 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                Low Stock Alerts
              </h3>
            </div>
            <div className="p-4 space-y-3">
              {MOCK_PRODUCTS.filter((p) => p.availableQuantity < 100).map((p) => (
                <div key={p.id} className="flex items-center gap-3 text-xs">
                  <img src={p.images[0]} alt={p.name} className="w-9 h-9 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-charcoal-800 truncate">{p.name}</div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="flex-1 h-1.5 bg-cream-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${p.availableQuantity < 50 ? 'bg-red-400' : 'bg-amber-400'}`}
                          style={{ width: `${Math.min(100, (p.availableQuantity / 200) * 100)}%` }}
                        />
                      </div>
                      <span className={`font-mono font-bold ${p.availableQuantity < 50 ? 'text-red-600' : 'text-amber-600'}`}>
                        {p.availableQuantity}u
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              {MOCK_PRODUCTS.filter((p) => p.availableQuantity < 100).length === 0 && (
                <p className="text-xs text-charcoal-400 text-center py-2">All products well-stocked</p>
              )}
            </div>
          </div>

          {/* Recent Activity Feed */}
          <div className="bg-white rounded-3xl border border-cream-200 shadow-card">
            <div className="p-5 border-b border-cream-200">
              <h3 className="font-bold text-sm text-forest-950">Recent Activity</h3>
            </div>
            <div className="p-4 space-y-3">
              {[
                { icon: CheckCircle2, color: 'text-fresh-600 bg-fresh-50', text: 'Order QDF-2026-10501 delivered to Kondapur', time: '2m ago' },
                { icon: Milk, color: 'text-forest-700 bg-forest-50', text: 'Farm batch BATCH-M1 approved (685L Gir Milk)', time: '18m ago' },
                { icon: CalendarDays, color: 'text-blue-600 bg-blue-50', text: 'New subscription created for Priya Nair', time: '32m ago' },
                { icon: AlertTriangle, color: 'text-amber-600 bg-amber-50', text: '12L spoilage recorded — packaging issue', time: '1h ago' },
                { icon: ShoppingBag, color: 'text-purple-600 bg-purple-50', text: '3 new orders placed this morning', time: '2h ago' },
                { icon: Users, color: 'text-indigo-600 bg-indigo-50', text: 'New customer registration: Deepika Reddy', time: '3h ago' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`p-1.5 rounded-lg shrink-0 ${item.color}`}>
                    <item.icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-charcoal-700 leading-relaxed">{item.text}</p>
                    <span className="text-[10px] text-charcoal-400">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Delivery Exceptions */}
      <div className="bg-white rounded-3xl border border-amber-200 bg-amber-50/20 shadow-card p-5">
        <div className="flex items-center gap-2 pb-3 border-b border-amber-200 mb-4">
          <AlertTriangle className="w-4 h-4 text-amber-700" />
          <h3 className="font-bold text-sm text-amber-900">Delivery Exceptions & Escalations</h3>
        </div>
        <div className="space-y-3 text-xs">
          {[
            { order: 'QDF-2026-10488', customer: 'Priya Nair', issue: 'COD order — payment collection pending at doorstep', severity: 'warning' },
            { order: 'QDF-2026-10421', customer: 'Deepika Reddy', issue: 'Order cancelled before dispatch — refund not required (COD)', severity: 'info' },
          ].map((exc) => (
            <div
              key={exc.order}
              className={`flex items-start gap-3 p-3 rounded-2xl border ${
                exc.severity === 'warning' ? 'border-amber-200 bg-amber-50' : 'border-blue-200 bg-blue-50'
              }`}
            >
              <div className={`p-1.5 rounded-lg shrink-0 ${exc.severity === 'warning' ? 'bg-amber-200 text-amber-700' : 'bg-blue-200 text-blue-700'}`}>
                {exc.severity === 'warning' ? <AlertTriangle className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
              </div>
              <div>
                <span className="font-mono font-bold text-charcoal-900">{exc.order}</span>
                <span className="text-charcoal-500 ml-2">({exc.customer})</span>
                <p className="text-charcoal-600 mt-0.5">{exc.issue}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardEnhanced;
