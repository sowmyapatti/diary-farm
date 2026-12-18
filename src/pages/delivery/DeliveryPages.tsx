import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Bike,
  CheckSquare,
  Navigation,
  IndianRupee,
  User,
  FileCheck2,
  CheckCircle2,
  Clock,
  Phone,
  MapPin,
  Camera,
  ArrowRight,
} from 'lucide-react';
import { MOCK_DELIVERY_TASKS, DEMO_USERS } from '../../mock/data';
import { useNotification } from '../../context/NotificationContext';

export const DeliveryDashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-cream-200">
        <div>
          <span className="text-xs font-bold text-forest-700 tracking-wider uppercase font-mono">
            Rider Operations App
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 mt-1">
            Good Morning, Shiva!
          </h1>
          <p className="text-xs text-charcoal-500 mt-0.5">
            Zone: Madhapur & Kondapur Hub • Morning Shift (05:30 AM – 07:30 AM).
          </p>
        </div>

        <span className="px-3 py-1.5 rounded-full bg-fresh-100 text-fresh-800 text-xs font-bold">
          Active Shift
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-2">
          <span className="text-charcoal-500">Today's Morning Stops</span>
          <div className="text-2xl font-bold text-forest-950">42 Drops</div>
          <span className="text-fresh-700 font-semibold">38 Completed (90%)</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-2">
          <span className="text-charcoal-500">Today's Earned Payout</span>
          <div className="text-2xl font-bold text-forest-950">₹680.00</div>
          <span className="text-fresh-700 font-semibold">Base pay + drop bonus</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card space-y-2">
          <span className="text-charcoal-500">Next Stop Distance</span>
          <div className="text-2xl font-bold text-forest-950">350 meters</div>
          <span className="text-charcoal-500">Oakwood Heights Flat 402</span>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4">
        <div className="flex justify-between items-center pb-2 border-b border-cream-200">
          <h3 className="font-serif font-bold text-base text-forest-950">Pending Morning Drops</h3>
          <Link to="/delivery/tasks" className="text-xs text-forest-800 font-semibold hover:underline">
            View Full Run Manifest
          </Link>
        </div>

        <div className="space-y-3">
          {MOCK_DELIVERY_TASKS.map((task) => (
            <div
              key={task.id}
              className="p-4 rounded-2xl border border-cream-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-forest-950 text-sm">{task.customerName}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      task.deliveryStatus === 'Delivered'
                        ? 'bg-fresh-100 text-fresh-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {task.deliveryStatus}
                  </span>
                </div>
                <p className="text-charcoal-600 mt-1">{task.address}</p>
                <p className="text-[11px] text-charcoal-400 mt-0.5">{task.packetSummary}</p>
              </div>

              <Link
                to={`/delivery/tasks/${task.id}`}
                className="px-4 py-2 bg-forest-800 hover:bg-forest-900 text-white rounded-xl font-semibold"
              >
                Open Drop Task
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const DeliveryTasks: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Morning Drop Manifest</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Sequential route stops for Madhapur Cluster A.</p>
      </div>

      <div className="space-y-4">
        {MOCK_DELIVERY_TASKS.map((task, idx) => (
          <div key={task.id} className="bg-white p-5 rounded-3xl border border-cream-200 shadow-card text-xs flex justify-between items-center">
            <div className="space-y-1">
              <span className="font-bold text-forest-700">Stop #{idx + 1} • {task.timeSlot}</span>
              <h3 className="font-bold text-forest-950 text-sm">{task.customerName}</h3>
              <p className="text-charcoal-600">{task.address}</p>
              <p className="text-[11px] text-charcoal-400">{task.packetSummary}</p>
            </div>
            <Link
              to={`/delivery/tasks/${task.id}`}
              className="px-4 py-2 rounded-xl bg-forest-800 text-white font-semibold"
            >
              Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export const DeliveryTaskDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const task = MOCK_DELIVERY_TASKS.find((t) => t.id === id) || MOCK_DELIVERY_TASKS[0];
  const { showToast } = useNotification();
  const [status, setStatus] = useState(task.deliveryStatus);

  const markDelivered = () => {
    setStatus('Delivered');
    showToast('Delivery Confirmed', 'success', 'Photo proof verified & customer notified via WhatsApp.');
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <Link to="/delivery/tasks" className="text-xs text-forest-700 hover:underline">
          ← Back to Manifest
        </Link>
        <h1 className="text-2xl font-serif font-bold text-forest-950 mt-1">
          Drop Task: {task.id}
        </h1>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4 text-xs">
        <div className="flex justify-between items-center pb-3 border-b border-cream-200">
          <div>
            <h3 className="font-bold text-forest-950 text-sm">{task.customerName}</h3>
            <p className="text-charcoal-500">{task.customerPhone}</p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
              status === 'Delivered' ? 'bg-fresh-100 text-fresh-800' : 'bg-amber-100 text-amber-800'
            }`}
          >
            {status}
          </span>
        </div>

        <div className="space-y-2">
          <p className="text-charcoal-700 font-medium">
            Address: <strong className="text-forest-950">{task.address} ({task.pincode})</strong>
          </p>
          <p className="text-charcoal-700">
            Items to Drop: <strong className="text-forest-950">{task.packetSummary}</strong>
          </p>
          <div className="p-3 bg-cream-50 rounded-xl border border-cream-200">
            <strong>Customer Instruction:</strong> Leave in doorstep insulated bag on door hook. Empty glass bottle is kept outside.
          </div>
        </div>

        {status !== 'Delivered' && (
          <div className="pt-4 border-t border-cream-200 space-y-3">
            <button
              onClick={markDelivered}
              className="w-full py-3 bg-fresh-600 hover:bg-fresh-700 text-white rounded-xl font-bold text-sm shadow-card flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Mark as Delivered & Take Proof Photo</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export const DeliveryRoutes: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Assigned Cluster Routes</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Madhapur & Kondapur Hub Sub-routes.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card text-xs space-y-2">
        <h3 className="font-bold text-forest-950 text-sm">Cluster: Madhapur West (Route 3A)</h3>
        <p className="text-charcoal-600">Total Stops: 42 • Departure Time: 05:15 AM from HITEC City Cold Hub.</p>
      </div>
    </div>
  );
};

export const DeliveryEarnings: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Daily & Weekly Earnings</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Transparent payout calculation with prompt weekly bank credit.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card text-xs space-y-3">
        <div className="flex justify-between items-center pb-2 border-b border-cream-200">
          <span className="font-bold text-forest-950 text-sm">This Week Earnings: ₹4,760.00</span>
          <span className="text-fresh-700 font-bold">Scheduled for Friday</span>
        </div>
        <p className="text-charcoal-600">Base Shift Pay: ₹3,500 • On-Time 7:00 AM Bonus: ₹840 • Bottle Return Bonus: ₹420</p>
      </div>
    </div>
  );
};

export const DeliveryApplications: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Partner Fleet Onboarding</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Verification status of your onboarding documents.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card text-xs space-y-2">
        <div className="flex justify-between items-center">
          <span className="font-bold text-forest-950 text-sm">Application Status</span>
          <span className="px-2.5 py-1 rounded-full bg-fresh-100 text-fresh-800 font-bold text-[10px]">
            ACTIVE & APPROVED
          </span>
        </div>
        <p className="text-charcoal-600">KYC documents verified by Telangana Fleet Lead on 12 Sep 2023.</p>
      </div>
    </div>
  );
};

export const DeliveryProfile: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">Rider Profile & Vehicle</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Rider details, emergency contacts, and vehicle registration.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card max-w-xl text-xs space-y-3">
        <div>
          <span className="text-charcoal-500 block">Rider Name:</span>
          <span className="font-bold text-forest-950 text-sm">{DEMO_USERS.delivery_partner.name}</span>
        </div>
        <div>
          <span className="text-charcoal-500 block">Assigned Hub:</span>
          <span className="font-semibold text-charcoal-800">{DEMO_USERS.delivery_partner.assignedZone}</span>
        </div>
        <div>
          <span className="text-charcoal-500 block">Registered Vehicle:</span>
          <span className="font-mono text-charcoal-800 font-semibold">TS 09 EJ 4492 (Ather EV 450X)</span>
        </div>
      </div>
    </div>
  );
};

export const DeliveryDocuments: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-cream-200">
        <h1 className="text-2xl font-serif font-bold text-forest-950">KYC & Compliance Documents</h1>
        <p className="text-xs text-charcoal-500 mt-0.5">Verified driving license and ID proofs.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card text-xs space-y-3">
        <div className="flex justify-between items-center pb-2 border-b border-cream-200">
          <span className="font-bold text-forest-950">Driving License (Two-Wheeler with Gear)</span>
          <span className="text-fresh-700 font-bold">VERIFIED</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-bold text-forest-950">Aadhar KYC Card</span>
          <span className="text-fresh-700 font-bold">VERIFIED</span>
        </div>
      </div>
    </div>
  );
};

