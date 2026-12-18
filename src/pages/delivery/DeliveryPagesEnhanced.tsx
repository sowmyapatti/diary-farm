import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Bike, CheckSquare, Navigation, IndianRupee, User, FileCheck2,
  CheckCircle2, Clock, Phone, MapPin, Camera, ArrowRight, Package,
  AlertTriangle, Play, Truck, RotateCcw, Star, History, TrendingUp,
} from 'lucide-react';
import { MOCK_DELIVERY_TASKS, DEMO_USERS } from '../../mock/data';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { StatusBadge, Modal, InfoBanner, EmptyState } from '../../components/ui';

// ─── Simulated delivery task with full action flow ────────────────────────────
type TaskStatus = 'Pending' | 'Accepted' | 'Pickup Started' | 'Picked Up' | 'Out for Delivery' | 'Delivered' | 'Delivery Failed';

const TASK_FLOW: TaskStatus[] = ['Pending', 'Accepted', 'Pickup Started', 'Picked Up', 'Out for Delivery', 'Delivered'];
const TASK_ACTIONS: Record<string, { label: string; next: TaskStatus; color: string }> = {
  Pending: { label: 'Accept Task', next: 'Accepted', color: 'bg-blue-600 hover:bg-blue-700' },
  Accepted: { label: 'Start Pickup', next: 'Pickup Started', color: 'bg-amber-600 hover:bg-amber-700' },
  'Pickup Started': { label: 'Confirm Picked Up', next: 'Picked Up', color: 'bg-purple-600 hover:bg-purple-700' },
  'Picked Up': { label: 'Out for Delivery', next: 'Out for Delivery', color: 'bg-indigo-600 hover:bg-indigo-700' },
  'Out for Delivery': { label: 'Mark Delivered', next: 'Delivered', color: 'bg-fresh-600 hover:bg-fresh-700' },
};

const DELIVERY_HISTORY = [
  { date: '2026-10-28', drops: 42, completed: 41, earnings: 680, rating: 4.9 },
  { date: '2026-10-27', drops: 40, completed: 40, earnings: 650, rating: 5.0 },
  { date: '2026-10-26', drops: 44, completed: 43, earnings: 710, rating: 4.8 },
  { date: '2026-10-25', drops: 38, completed: 37, earnings: 610, rating: 4.9 },
  { date: '2026-10-24', drops: 41, completed: 41, earnings: 665, rating: 5.0 },
];

// ─── Delivery Dashboard ───────────────────────────────────────────────────────
export const DeliveryDashboardEnhanced: React.FC = () => {
  const { user } = useAuth();
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-cream-200">
        <div>
          <span className="text-xs font-bold text-forest-700 tracking-widest uppercase font-mono">Rider Operations App</span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 mt-1">
            Good Morning, {user?.name?.split(' ')[0] || 'Shiva'}!
          </h1>
          <p className="text-xs text-charcoal-500 mt-0.5">Zone: Madhapur & Kondapur Hub · Morning Shift (05:30 AM – 07:30 AM)</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="px-3 py-1.5 rounded-full bg-fresh-100 text-fresh-800 text-xs font-bold">Active Shift</span>
          <span className="text-[11px] text-charcoal-500">Today, 28 Oct 2026</span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Today's Drops", value: '42', sub: '38 Completed (90%)', color: 'text-forest-700 bg-forest-50' },
          { label: "Today's Earnings", value: '₹680', sub: 'Base + drop bonus', color: 'text-amber-700 bg-amber-50' },
          { label: 'On-time Rate', value: '98.6%', sub: 'All-time average', color: 'text-fresh-700 bg-fresh-50' },
          { label: 'Rating', value: '4.9 ★', sub: 'Last 30 days avg', color: 'text-blue-700 bg-blue-50' },
        ].map(({ label, value, sub, color }) => (
          <div key={label} className="bg-white rounded-2xl p-4 border border-cream-200 shadow-sm">
            <div className="font-bold text-forest-950 text-lg">{value}</div>
            <div className="text-[11px] text-charcoal-500">{label}</div>
            <div className="text-[10px] text-charcoal-400 mt-0.5">{sub}</div>
          </div>
        ))}
      </div>

      <InfoBanner type="info" message="Live GPS tracking is not available in this frontend-only demo. Route guidance and real-time location require backend integration with a maps service." />

      {/* Today's tasks preview */}
      <div className="bg-white rounded-3xl border border-cream-200 p-5 shadow-card">
        <div className="flex items-center justify-between pb-3 border-b border-cream-200 mb-3">
          <h3 className="font-bold text-sm text-forest-950">Morning Run Manifest</h3>
          <Link to="/delivery/tasks" className="text-xs text-forest-700 font-semibold hover:underline">View all stops →</Link>
        </div>
        <div className="space-y-3 text-xs">
          {MOCK_DELIVERY_TASKS.map((task) => (
            <div key={task.id} className="flex items-center gap-3 p-3 rounded-2xl border border-cream-200 hover:bg-cream-50/40 transition">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${task.deliveryStatus === 'Delivered' ? 'bg-fresh-100 text-fresh-700' : 'bg-amber-100 text-amber-700'}`}>
                {task.deliveryStatus === 'Delivered' ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-forest-950">{task.customerName}</div>
                <div className="truncate text-charcoal-500">{task.address}</div>
                <div className="text-[10px] text-charcoal-400">{task.packetSummary}</div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <StatusBadge status={task.deliveryStatus === 'Delivered' ? 'active' : 'pending'} label={task.deliveryStatus} />
                <Link to={`/delivery/tasks/${task.id}`} className="p-1.5 rounded-lg bg-forest-50 text-forest-700 hover:bg-forest-100 transition">
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── Delivery Tasks List ──────────────────────────────────────────────────────
export const DeliveryTasksEnhanced: React.FC = () => (
  <div className="space-y-6">
    <div className="pb-4 border-b border-cream-200">
      <h1 className="text-2xl font-serif font-bold text-forest-950">Morning Drop Manifest</h1>
      <p className="text-xs text-charcoal-500 mt-0.5">All stops for Madhapur Cluster A · 28 Oct 2026</p>
    </div>
    <div className="space-y-3">
      {MOCK_DELIVERY_TASKS.map((task, idx) => (
        <div key={task.id} className="bg-white rounded-2xl border border-cream-200 p-4 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-full bg-forest-800 text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                {idx + 1}
              </div>
              <div className="text-xs space-y-0.5">
                <div className="font-bold text-forest-950">{task.customerName}</div>
                <div className="text-charcoal-600">{task.address}</div>
                <div className="text-charcoal-500">{task.packetSummary}</div>
                <div className="flex items-center gap-3 text-[11px] text-charcoal-400">
                  <span><Clock className="w-3 h-3 inline mr-1" />{task.timeSlot}</span>
                  <span><MapPin className="w-3 h-3 inline mr-1" />{task.cluster}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2 shrink-0">
              <StatusBadge status={task.deliveryStatus === 'Delivered' ? 'active' : task.deliveryStatus === 'En Route' ? 'submitted' : 'pending'} label={task.deliveryStatus} />
              <Link to={`/delivery/tasks/${task.id}`} className="px-3 py-1.5 rounded-xl bg-forest-800 text-white text-xs font-semibold hover:bg-forest-900">
                Open Task
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ─── Delivery Task Detail with full action flow ───────────────────────────────
export const DeliveryTaskDetailEnhanced: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const task = MOCK_DELIVERY_TASKS.find((t) => t.id === id) || MOCK_DELIVERY_TASKS[0];
  const { showToast } = useNotification();
  const [status, setStatus] = useState<TaskStatus>(
    task.deliveryStatus === 'Delivered' ? 'Delivered' :
    task.deliveryStatus === 'En Route' ? 'Out for Delivery' : 'Pending'
  );
  const [proofText, setProofText] = useState('');
  const [proofUploaded, setProofUploaded] = useState(false);
  const [failReason, setFailReason] = useState('');
  const [showFailForm, setShowFailForm] = useState(false);

  const currentStep = TASK_FLOW.indexOf(status);
  const nextAction = TASK_ACTIONS[status];

  const handleAction = () => {
    if (!nextAction) return;
    if (nextAction.next === 'Delivered' && !proofText && !proofUploaded) {
      showToast('Please add proof of delivery (text note or photo) before marking as delivered.', 'error');
      return;
    }
    setStatus(nextAction.next);
    showToast(`Status updated: ${nextAction.next}`, 'success');
  };

  const handleFail = () => {
    setStatus('Delivery Failed');
    showToast('Delivery marked as failed. Supervisor notified.', 'error');
    setShowFailForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <Link to="/delivery/tasks" className="text-xs text-forest-700 hover:underline">← Back to Manifest</Link>
        <h1 className="text-xl font-serif font-bold text-forest-950 mt-1">Task {task.id}</h1>
      </div>

      {/* Customer Info */}
      <div className="bg-white rounded-3xl border border-cream-200 p-5 shadow-card text-xs">
        <div className="flex items-start justify-between pb-3 border-b border-cream-200 mb-3">
          <div>
            <h3 className="font-bold text-forest-950 text-sm">{task.customerName}</h3>
            <a href={`tel:${task.customerPhone}`} className="text-forest-700 flex items-center gap-1 mt-0.5 hover:underline">
              <Phone className="w-3.5 h-3.5" /> {task.customerPhone}
            </a>
          </div>
          <StatusBadge status={status === 'Delivered' ? 'active' : status === 'Delivery Failed' ? 'rejected' : 'pending'} label={status} />
        </div>
        <div className="space-y-2">
          <div className="flex items-start gap-2"><MapPin className="w-3.5 h-3.5 text-forest-700 mt-0.5 shrink-0" /><span className="text-charcoal-700">{task.address} – PIN: {task.pincode}</span></div>
          <div className="flex items-start gap-2"><Package className="w-3.5 h-3.5 text-forest-700 mt-0.5 shrink-0" /><span className="text-charcoal-700">{task.packetSummary}</span></div>
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-800">
            <strong>Customer instruction:</strong> Leave in doorstep insulated bag on door hook. Empty glass bottles are kept outside.
          </div>
          <div className="text-charcoal-400">ETA: {task.eta} · Cluster: {task.cluster}</div>
        </div>
      </div>

      {/* Progress tracker */}
      <div className="bg-white rounded-3xl border border-cream-200 p-5 shadow-card">
        <h3 className="font-bold text-sm text-forest-950 mb-4">Delivery Progress</h3>
        <div className="space-y-3">
          {TASK_FLOW.map((step, i) => {
            const done = i < currentStep;
            const curr = i === currentStep;
            const fail = status === 'Delivery Failed';
            return (
              <div key={step} className="flex items-center gap-3 text-xs">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-[11px] font-bold ${done ? 'bg-fresh-500 text-white' : curr && !fail ? 'bg-forest-800 text-white animate-pulse' : fail && i === currentStep ? 'bg-red-500 text-white' : 'bg-cream-200 text-charcoal-400'}`}>
                  {done ? '✓' : i + 1}
                </div>
                <span className={`${done ? 'text-charcoal-500 line-through' : curr ? 'font-semibold text-forest-950' : 'text-charcoal-400'}`}>{step}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Proof of delivery */}
      {status === 'Out for Delivery' && (
        <div className="bg-white rounded-3xl border border-cream-200 p-5 shadow-card space-y-3 text-xs">
          <h3 className="font-bold text-sm text-forest-950">Proof of Delivery</h3>
          <p className="text-charcoal-500">Add a note or simulate photo upload before marking as delivered.</p>
          <textarea
            value={proofText}
            onChange={(e) => setProofText(e.target.value)}
            placeholder="e.g. Bottle placed in door hook bag. Customer confirmed via message."
            className="w-full px-3 py-2 rounded-xl border border-cream-300 resize-none h-16"
          />
          <button
            onClick={() => { setProofUploaded(true); showToast('Photo upload simulated', 'success'); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-semibold transition ${proofUploaded ? 'border-fresh-400 bg-fresh-50 text-fresh-700' : 'border-cream-300 text-charcoal-700 hover:bg-cream-50'}`}
          >
            <Camera className="w-3.5 h-3.5" />
            {proofUploaded ? '✓ Photo uploaded (simulated)' : 'Simulate Photo Upload'}
          </button>
        </div>
      )}

      {/* Action buttons */}
      {status !== 'Delivered' && status !== 'Delivery Failed' && (
        <div className="space-y-3">
          {nextAction && (
            <button
              onClick={handleAction}
              className={`w-full py-3 text-white rounded-xl font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition ${nextAction.color}`}
            >
              <CheckCircle2 className="w-5 h-5" />
              {nextAction.label}
            </button>
          )}

          {status !== 'Pending' && (
            !showFailForm ? (
              <button onClick={() => setShowFailForm(true)} className="w-full py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold hover:bg-red-100 transition">
                Report Delivery Failure
              </button>
            ) : (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-4 space-y-2 text-xs">
                <p className="font-semibold text-red-800">Reason for failure:</p>
                <select value={failReason} onChange={(e) => setFailReason(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-red-200 bg-white text-xs">
                  <option value="">Select reason...</option>
                  <option>Door locked — customer not at home</option>
                  <option>Customer refused delivery</option>
                  <option>Wrong address</option>
                  <option>Product damaged in transit</option>
                  <option>Other</option>
                </select>
                <div className="flex gap-2">
                  <button onClick={() => setShowFailForm(false)} className="flex-1 px-3 py-2 border border-cream-300 text-charcoal-700 rounded-xl text-xs">Cancel</button>
                  <button onClick={handleFail} disabled={!failReason} className="flex-1 px-3 py-2 bg-red-600 text-white rounded-xl text-xs font-semibold disabled:opacity-40">Confirm</button>
                </div>
              </div>
            )
          )}
        </div>
      )}

      {status === 'Delivered' && (
        <div className="bg-fresh-50 border border-fresh-200 rounded-2xl p-4 text-center">
          <CheckCircle2 className="w-8 h-8 text-fresh-600 mx-auto mb-2" />
          <p className="font-bold text-fresh-800 text-sm">Delivery Confirmed!</p>
          <p className="text-xs text-fresh-700 mt-1">Customer notification sent (simulated). Proof recorded.</p>
        </div>
      )}

      {status === 'Delivery Failed' && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-center">
          <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
          <p className="font-bold text-red-800 text-sm">Delivery Failed</p>
          <p className="text-xs text-red-700 mt-1">Supervisor and customer notified. Order flagged for follow-up.</p>
        </div>
      )}
    </div>
  );
};

// ─── Delivery Earnings ────────────────────────────────────────────────────────
export const DeliveryEarningsEnhanced: React.FC = () => (
  <div className="space-y-6">
    <div className="pb-4 border-b border-cream-200">
      <h1 className="text-2xl font-serif font-bold text-forest-950">Earnings & Payouts</h1>
      <p className="text-xs text-charcoal-500 mt-0.5">Daily earnings summary based on completed drops and bonuses.</p>
    </div>
    <InfoBanner type="info" message="Real payout processing requires backend integration with a payment service. Bank details are stored only in masked format. Earnings shown here are simulated demo values." />

    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
      {[
        { label: "Today's Earnings", value: '₹680' },
        { label: 'This Week', value: '₹3,420' },
        { label: 'This Month', value: '₹14,280' },
      ].map(({ label, value }) => (
        <div key={label} className="bg-white rounded-2xl p-4 border border-cream-200 shadow-sm">
          <div className="text-xl font-bold text-forest-950">{value}</div>
          <div className="text-charcoal-500 mt-0.5">{label}</div>
        </div>
      ))}
    </div>

    <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card">
      <div className="p-4 border-b border-cream-200"><h3 className="font-bold text-sm text-forest-950">Delivery History</h3></div>
      <div className="overflow-x-auto text-xs">
        <table className="w-full text-left">
          <thead className="bg-cream-50/80 border-b border-cream-200 text-[10px] font-bold text-charcoal-600 uppercase tracking-wider">
            <tr>
              <th className="py-3 px-4">Date</th>
              <th className="py-3 px-4 text-right">Drops</th>
              <th className="py-3 px-4 text-right">Completed</th>
              <th className="py-3 px-4 text-right">Earnings</th>
              <th className="py-3 px-4 text-right">Rating</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-100">
            {DELIVERY_HISTORY.map((d) => (
              <tr key={d.date} className="hover:bg-cream-50/40">
                <td className="py-3 px-4 font-mono">{d.date}</td>
                <td className="py-3 px-4 text-right">{d.drops}</td>
                <td className="py-3 px-4 text-right">
                  <span className={d.completed === d.drops ? 'text-fresh-700 font-bold' : 'text-amber-700'}>{d.completed}</span>
                </td>
                <td className="py-3 px-4 text-right font-bold text-forest-950">₹{d.earnings}</td>
                <td className="py-3 px-4 text-right">
                  <span className="flex items-center justify-end gap-1">
                    <Star className="w-3 h-3 text-amber-500" fill="#f59e0b" />
                    {d.rating}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

    <div className="bg-cream-50 rounded-2xl border border-cream-200 p-4 text-xs">
      <p className="font-semibold text-charcoal-700 mb-1">Payout Account (Masked)</p>
      <p className="font-mono text-charcoal-600">HDFC Bank ••••8821 · IFSC: HDFC0001***</p>
      <p className="text-[11px] text-charcoal-400 mt-1">Full account details are not stored in the frontend. Changes must be made through the secure partner portal.</p>
    </div>
  </div>
);

// Re-export unchanged components from original file
export { DeliveryApplications, DeliveryRoutes, DeliveryProfile, DeliveryDocuments } from './DeliveryPages';
