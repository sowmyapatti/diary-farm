import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  ShieldCheck,
  Lock,
  Mail,
  Phone,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Users,
  AlertCircle,
  KeyRound,
} from 'lucide-react';
import { BrandLogo } from '../../components/common/BrandLogo';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { UserRole } from '../../types';

export const Login: React.FC = () => {
  const [authMethod, setAuthMethod] = useState<'otp' | 'password'>('otp');
  const [phone, setPhone] = useState('+91 98490 12345');
  const [email, setEmail] = useState('anita.rao@example.com');
  const [password, setPassword] = useState('password123');

  const { loginAs } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const handleQuickLogin = (role: UserRole, targetPath: string) => {
    loginAs(role);
    showToast(`Logged in as ${role.replace('_', ' ').toUpperCase()}`, 'success', 'Demo role session active.');
    navigate(targetPath);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authMethod === 'otp') {
      navigate('/verify-otp');
    } else {
      loginAs('customer');
      showToast('Welcome back, Anita Rao!', 'success');
      navigate('/customer/dashboard');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-3xl border border-cream-200 shadow-card">
        <div className="text-center">
          <BrandLogo size="md" className="justify-center mb-4" />
          <h2 className="text-2xl font-serif font-bold text-forest-950">
            Sign In to Quantum Dairy
          </h2>
          <p className="text-xs text-charcoal-500 mt-1">
            Access your milk subscriptions, orders, and Telangana delivery preferences.
          </p>
        </div>

        {/* Quick Demo Switcher Card for Evaluators */}
        <div className="p-4 bg-cream-100/90 rounded-2xl border border-cream-300 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-forest-900">
            <Sparkles className="w-4 h-4 text-forest-700" />
            <span>Instant Demo Role Switcher:</span>
          </div>
          <p className="text-[11px] text-charcoal-600 leading-tight">
            Click any role button below to evaluate that portal experience instantly:
          </p>
          <div className="grid grid-cols-2 gap-1.5 text-[11px]">
            <button
              onClick={() => handleQuickLogin('customer', '/customer/dashboard')}
              className="p-2 bg-white hover:bg-forest-50 border border-cream-300 rounded-lg text-left font-semibold text-forest-900 transition flex items-center gap-1.5"
            >
              <User className="w-3.5 h-3.5 text-forest-700" />
              <span>Customer</span>
            </button>
            <button
              onClick={() => handleQuickLogin('admin', '/admin/dashboard')}
              className="p-2 bg-white hover:bg-forest-50 border border-cream-300 rounded-lg text-left font-semibold text-forest-900 transition flex items-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-forest-700" />
              <span>Admin Portal</span>
            </button>
            <button
              onClick={() => handleQuickLogin('farm_manager', '/farm/dashboard')}
              className="p-2 bg-white hover:bg-forest-50 border border-cream-300 rounded-lg text-left font-semibold text-forest-900 transition flex items-center gap-1.5"
            >
              <Users className="w-3.5 h-3.5 text-forest-700" />
              <span>Farm Operations</span>
            </button>
            <button
              onClick={() => handleQuickLogin('delivery_partner', '/delivery/dashboard')}
              className="p-2 bg-white hover:bg-forest-50 border border-cream-300 rounded-lg text-left font-semibold text-forest-900 transition flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-forest-700" />
              <span>Delivery Fleet</span>
            </button>
            <button
              onClick={() => handleQuickLogin('seller', '/seller/dashboard')}
              className="p-2 bg-white hover:bg-forest-50 border border-cream-300 rounded-lg text-left font-semibold text-forest-900 transition flex items-center gap-1.5"
            >
              <Users className="w-3.5 h-3.5 text-forest-700" />
              <span>Dairy Seller</span>
            </button>
            <button
              onClick={() => handleQuickLogin('business_buyer', '/business/dashboard')}
              className="p-2 bg-white hover:bg-forest-50 border border-cream-300 rounded-lg text-left font-semibold text-forest-900 transition flex items-center gap-1.5"
            >
              <Users className="w-3.5 h-3.5 text-forest-700" />
              <span>B2B Hotel Buyer</span>
            </button>
          </div>
        </div>

        {/* Regular Login Form */}
        <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
          <div className="flex border-b border-cream-200">
            <button
              type="button"
              onClick={() => setAuthMethod('otp')}
              className={`flex-1 pb-2 font-semibold text-center transition ${
                authMethod === 'otp'
                  ? 'border-b-2 border-forest-800 text-forest-950'
                  : 'text-charcoal-400 hover:text-charcoal-600'
              }`}
            >
              Mobile OTP
            </button>
            <button
              type="button"
              onClick={() => setAuthMethod('password')}
              className={`flex-1 pb-2 font-semibold text-center transition ${
                authMethod === 'password'
                  ? 'border-b-2 border-forest-800 text-forest-950'
                  : 'text-charcoal-400 hover:text-charcoal-600'
              }`}
            >
              Email & Password
            </button>
          </div>

          {authMethod === 'otp' ? (
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">
                Enter Mobile Number (India)
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 absolute left-3 top-3 text-charcoal-400" />
                <input
                  type="tel"
                  required
                  placeholder="+91 98490 12345"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-forest-700/30"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-3 text-charcoal-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="font-semibold text-charcoal-700">Password</label>
                  <Link to="/forgot-password" className="text-forest-700 hover:underline text-[11px]">
                    Forgot Password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-3 text-charcoal-400" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-forest-800 hover:bg-forest-900 text-white rounded-xl font-semibold text-xs transition shadow-card flex items-center justify-center gap-2"
          >
            <span>{authMethod === 'otp' ? 'Request 6-Digit OTP' : 'Sign In with Password'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center text-xs text-charcoal-600 pt-2 border-t border-cream-200">
          New to Quantum Dairy?{' '}
          <Link to="/register" className="text-forest-800 font-semibold hover:underline">
            Create an Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    pincode: '500081',
    password: '',
  });

  const { loginAs } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    loginAs('customer');
    showToast('Registration Successful', 'success', 'Welcome to Quantum Dairy Farm!');
    navigate('/customer/dashboard');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-6 bg-white p-8 rounded-3xl border border-cream-200 shadow-card">
        <div className="text-center">
          <BrandLogo size="md" className="justify-center mb-4" />
          <h2 className="text-2xl font-serif font-bold text-forest-950">
            Create Your Account
          </h2>
          <p className="text-xs text-charcoal-500 mt-1">
            Sign up for pure morning milk delivery in Telangana.
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-3.5 text-xs">
          <div>
            <label className="font-semibold text-charcoal-700 block mb-1">Full Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Anita Rao"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none"
            />
          </div>

          <div>
            <label className="font-semibold text-charcoal-700 block mb-1">Mobile Number (India) *</label>
            <input
              type="tel"
              required
              placeholder="+91 98490 12345"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none"
            />
          </div>

          <div>
            <label className="font-semibold text-charcoal-700 block mb-1">Email Address *</label>
            <input
              type="email"
              required
              placeholder="anita@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none"
            />
          </div>

          <div>
            <label className="font-semibold text-charcoal-700 block mb-1">Delivery PIN Code *</label>
            <input
              type="text"
              required
              maxLength={6}
              placeholder="e.g. 500081"
              value={formData.pincode}
              onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none font-mono"
            />
          </div>

          <div>
            <label className="font-semibold text-charcoal-700 block mb-1">Create Password *</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-forest-800 hover:bg-forest-900 text-white rounded-xl font-semibold text-xs transition shadow-card mt-2"
          >
            Register & Continue
          </button>
        </form>

        <div className="text-center text-xs text-charcoal-600 pt-2 border-t border-cream-200">
          Already registered?{' '}
          <Link to="/login" className="text-forest-800 font-semibold hover:underline">
            Sign In here
          </Link>
        </div>
      </div>
    </div>
  );
};

export const VerifyOtp: React.FC = () => {
  const [otp, setOtp] = useState(['1', '2', '3', '4', '5', '6']);
  const { loginAs } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    loginAs('customer');
    showToast('OTP Verified (Simulated Demo)', 'success', 'Logged in as Anita Rao');
    navigate('/customer/dashboard');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-6 bg-white p-8 rounded-3xl border border-cream-200 shadow-card text-center">
        <KeyRound className="w-12 h-12 text-forest-700 mx-auto" />
        <h2 className="text-2xl font-serif font-bold text-forest-950">Verify 6-Digit OTP</h2>
        <p className="text-xs text-charcoal-500">
          We have sent a demonstration verification code to <strong>+91 98490 12345</strong>.
        </p>

        <form onSubmit={handleVerify} className="space-y-6">
          <div className="flex justify-center gap-2">
            {otp.map((digit, idx) => (
              <input
                key={idx}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => {
                  const copy = [...otp];
                  copy[idx] = e.target.value;
                  setOtp(copy);
                }}
                className="w-11 h-12 rounded-xl border border-cream-300 text-center font-bold text-lg text-forest-950 focus:outline-none focus:ring-2 focus:ring-forest-700"
              />
            ))}
          </div>

          <div className="text-xs text-charcoal-500">
            Didn't receive code?{' '}
            <button
              type="button"
              onClick={() => showToast('New Demo OTP sent: 123456', 'info')}
              className="text-forest-800 font-semibold hover:underline"
            >
              Resend OTP
            </button>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-forest-800 hover:bg-forest-900 text-white rounded-xl font-semibold text-xs transition shadow-card"
          >
            Confirm & Enter Portal
          </button>
        </form>
      </div>
    </div>
  );
};

export const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useNotification();

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Reset Link Sent (Simulated Demo)', 'success');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-6 bg-white p-8 rounded-3xl border border-cream-200 shadow-card">
        <div className="text-center">
          <h2 className="text-2xl font-serif font-bold text-forest-950">Forgot Password</h2>
          <p className="text-xs text-charcoal-500 mt-1">
            Enter your registered email address to receive password reset instructions.
          </p>
        </div>

        {submitted ? (
          <div className="p-4 bg-fresh-50 border border-fresh-200 rounded-xl text-center text-xs text-forest-900">
            A password reset simulation link has been sent to <strong>{email}</strong>.
            <div className="mt-4">
              <Link to="/login" className="text-forest-800 font-bold underline">
                Return to Login
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleReset} className="space-y-4 text-xs">
            <div>
              <label className="font-semibold text-charcoal-700 block mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="anita.rao@example.com"
                className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-forest-800 hover:bg-forest-900 text-white rounded-xl font-semibold text-xs transition shadow-card"
            >
              Send Password Reset Link
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const ResetPassword: React.FC = () => {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Password Updated Successfully', 'success');
    navigate('/login');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-6 bg-white p-8 rounded-3xl border border-cream-200 shadow-card">
        <div className="text-center">
          <h2 className="text-2xl font-serif font-bold text-forest-950">Reset Your Password</h2>
          <p className="text-xs text-charcoal-500 mt-1">Create a new secure password.</p>
        </div>

        <form onSubmit={handleUpdate} className="space-y-4 text-xs">
          <div>
            <label className="font-semibold text-charcoal-700 block mb-1">New Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none"
            />
          </div>
          <div>
            <label className="font-semibold text-charcoal-700 block mb-1">Confirm New Password</label>
            <input
              type="password"
              required
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-forest-800 hover:bg-forest-900 text-white rounded-xl font-semibold text-xs transition shadow-card"
          >
            Update Password & Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export const AccessDenied: React.FC = () => {
  const { role, loginAs } = useAuth();
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full text-center space-y-4 bg-white p-8 rounded-3xl border border-cream-200 shadow-card">
        <AlertCircle className="w-16 h-16 text-amber-600 mx-auto" />
        <h2 className="text-2xl font-serif font-bold text-forest-950">Access Restricted</h2>
        <p className="text-xs text-charcoal-600 leading-relaxed">
          Your current active role is <strong className="text-forest-900 uppercase font-mono">{role}</strong>. This section requires elevated portal privileges.
        </p>

        <div className="pt-2 text-xs space-y-2">
          <p className="font-semibold text-charcoal-700">Switch role for testing:</p>
          <div className="flex justify-center gap-2 flex-wrap">
            <button
              onClick={() => loginAs('admin')}
              className="px-3 py-1.5 rounded-lg bg-forest-800 text-white text-xs font-semibold"
            >
              Switch to Admin
            </button>
            <button
              onClick={() => loginAs('customer')}
              className="px-3 py-1.5 rounded-lg bg-cream-100 text-charcoal-800 border border-cream-300 text-xs font-semibold"
            >
              Switch to Customer
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-cream-200">
          <Link to="/" className="text-forest-800 font-semibold text-xs hover:underline">
            Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
};

