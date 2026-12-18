import React from 'react';
import {
  TrendingUp,
  ShoppingBag,
  Users,
  Milk,
  Truck,
  IndianRupee,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  MapPin,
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
} from 'recharts';
import { MOCK_ORDERS, MOCK_MILK_BATCHES, TELANGANA_DELIVERY_ZONES } from '../../mock/data';

const dispatchData = [
  { day: 'Mon', collected: 2100, dispatched: 2040 },
  { day: 'Tue', collected: 2180, dispatched: 2120 },
  { day: 'Wed', collected: 2240, dispatched: 2190 },
  { day: 'Thu', collected: 2190, dispatched: 2150 },
  { day: 'Fri', collected: 2310, dispatched: 2280 },
  { day: 'Sat', collected: 2450, dispatched: 2410 },
  { day: 'Sun', collected: 2520, dispatched: 2480 },
];

const categoryDistribution = [
  { name: 'A2 Gir Cow Milk', value: 44, color: '#1b4332' },
  { name: 'Buffalo Whole Milk', value: 32, color: '#52b788' },
  { name: 'Curd & Yogurt', value: 14, color: '#d4a373' },
  { name: 'Paneer & Ghee', value: 10, color: '#2b2d42' },
];

export const AdminDashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-cream-200">
        <div>
          <span className="text-xs font-bold text-forest-700 tracking-wider uppercase font-mono">
            Platform Master Console
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 mt-1">
            Telangana Dairy Operations Overview
          </h1>
          <p className="text-xs text-charcoal-500 mt-0.5">
            Real-time farm intake, cold-chain chilling, and morning dispatches.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-fresh-100 text-fresh-800 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-fresh-600 animate-pulse"></span>
            Cold Chain Active (3.6°C)
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-2">
          <div className="flex items-center justify-between text-xs text-charcoal-500">
            <span>Today's Morning Dispatch</span>
            <span className="p-2 bg-fresh-50 rounded-xl text-fresh-700">
              <Milk className="w-4 h-4" />
            </span>
          </div>
          <div className="text-2xl font-bold text-forest-950">2,480 Liters</div>
          <div className="flex items-center gap-1 text-[11px] text-fresh-700 font-medium">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+6.2% vs last week</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-2">
          <div className="flex items-center justify-between text-xs text-charcoal-500">
            <span>Active Subscriptions</span>
            <span className="p-2 bg-forest-50 rounded-xl text-forest-800">
              <Users className="w-4 h-4" />
            </span>
          </div>
          <div className="text-2xl font-bold text-forest-950">2,418 Families</div>
          <div className="flex items-center gap-1 text-[11px] text-fresh-700 font-medium">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>98.6% renewal rate</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-2">
          <div className="flex items-center justify-between text-xs text-charcoal-500">
            <span>Daily GMV Revenue</span>
            <span className="p-2 bg-amber-50 rounded-xl text-amber-800">
              <IndianRupee className="w-4 h-4" />
            </span>
          </div>
          <div className="text-2xl font-bold text-forest-950">₹2,18,450</div>
          <div className="flex items-center gap-1 text-[11px] text-fresh-700 font-medium">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Recurring monthly run</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-2">
          <div className="flex items-center justify-between text-xs text-charcoal-500">
            <span>Active Delivery Clusters</span>
            <span className="p-2 bg-cream-100 rounded-xl text-forest-900">
              <MapPin className="w-4 h-4" />
            </span>
          </div>
          <div className="text-2xl font-bold text-forest-950">14 Hubs</div>
          <div className="text-[11px] text-charcoal-500 font-medium">
            Hyderabad & Rangareddy
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Production vs Dispatch Volume Area Chart */}
        <div className="lg:col-span-8 bg-white p-6 rounded-3xl border border-cream-200 shadow-card space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-cream-200">
            <div>
              <h3 className="font-serif font-bold text-base text-forest-950">
                Weekly Milk Reception vs Delivery Dispatch (Liters)
              </h3>
              <p className="text-xs text-charcoal-500">Intake from Chevella farm cluster vs urban doorstep orders</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 bg-cream-100 rounded-lg text-forest-900">
              Current Week
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dispatchData}>
                <defs>
                  <linearGradient id="colorCollected" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1b4332" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#1b4332" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorDispatched" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#52b788" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#52b788" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0ebe0" />
                <XAxis dataKey="day" stroke="#888" fontSize={11} />
                <YAxis stroke="#888" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1b4332',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Area type="monotone" dataKey="collected" name="Farm Intake" stroke="#1b4332" strokeWidth={2} fillOpacity={1} fill="url(#colorCollected)" />
                <Area type="monotone" dataKey="dispatched" name="Doorstep Delivery" stroke="#52b788" strokeWidth={2} fillOpacity={1} fill="url(#colorDispatched)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Product Category Mix */}
        <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-cream-200 shadow-card space-y-4">
          <div className="pb-2 border-b border-cream-200">
            <h3 className="font-serif font-bold text-base text-forest-950">
              Product Demand Share
            </h3>
            <p className="text-xs text-charcoal-500">Volume breakdown by dairy line</p>
          </div>

          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={65}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 text-xs">
            {categoryDistribution.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-charcoal-600">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span>{item.name}</span>
                </div>
                <span className="font-semibold text-charcoal-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Dispatches Table */}
      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-cream-200">
          <div>
            <h3 className="font-serif font-bold text-base text-forest-950">
              Live Morning Route Dispatches
            </h3>
            <p className="text-xs text-charcoal-500">Orders currently out with delivery fleet</p>
          </div>
        </div>

        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead className="bg-cream-100/70 border-b border-cream-200 font-semibold text-charcoal-700 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Cluster / Hub</th>
                <th className="py-3 px-4">Pack Summary</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Rider</th>
                <th className="py-3 px-4">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-100 text-charcoal-700">
              {MOCK_ORDERS.map((o) => (
                <tr key={o.id} className="hover:bg-cream-50/50">
                  <td className="py-3 px-4 font-mono font-bold text-forest-950">{o.orderNumber}</td>
                  <td className="py-3 px-4 font-semibold text-forest-900">{o.customerName}</td>
                  <td className="py-3 px-4">{o.deliveryAddress.area} ({o.deliveryAddress.pincode})</td>
                  <td className="py-3 px-4 text-charcoal-500">
                    {o.items.map((i) => `${i.quantity}x ${i.product.name}`).join(', ')}
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-fresh-100 text-fresh-800 uppercase">
                      {o.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-medium">{o.deliveryPartnerName || 'Assigned'}</td>
                  <td className="py-3 px-4 font-bold text-forest-950">₹{o.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

