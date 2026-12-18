/**
 * Quantum Dairy – Shared UI Component Library
 * Reusable, accessible, typed components for the entire platform.
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  Search, X, ChevronDown, ChevronUp, Upload, Calendar,
  AlertTriangle, CheckCircle2, Info, XCircle, Loader2,
  ChevronLeft, ChevronRight, Eye, EyeOff, ArrowUpDown,
} from 'lucide-react';

// ─── DashboardStatCard ────────────────────────────────────────────────────────
interface DashboardStatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: { value: string; up: boolean };
  icon: React.ElementType;
  iconBg?: string;
  iconColor?: string;
  highlight?: boolean;
  alert?: boolean;
  className?: string;
}

export const DashboardStatCard: React.FC<DashboardStatCardProps> = ({
  title, value, subtitle, trend, icon: Icon, iconBg = 'bg-cream-100', iconColor = 'text-forest-800',
  highlight, alert, className = '',
}) => (
  <div className={`bg-white p-5 rounded-3xl border shadow-sm space-y-2 ${alert ? 'border-amber-300' : highlight ? 'border-fresh-300' : 'border-cream-200'} ${className}`}>
    <div className="flex items-center justify-between">
      <span className="text-xs text-charcoal-500 font-medium">{title}</span>
      <span className={`p-2 rounded-xl ${iconBg}`}>
        <Icon className={`w-4 h-4 ${iconColor}`} />
      </span>
    </div>
    <div className="text-2xl font-bold text-forest-950">{value}</div>
    {subtitle && <div className="text-[11px] text-charcoal-400">{subtitle}</div>}
    {trend && (
      <div className={`flex items-center gap-1 text-[11px] font-medium ${trend.up ? 'text-fresh-700' : 'text-red-600'}`}>
        <span>{trend.up ? '▲' : '▼'}</span>
        <span>{trend.value}</span>
      </div>
    )}
    {alert && !trend && (
      <div className="flex items-center gap-1 text-[11px] font-medium text-amber-700">
        <AlertTriangle className="w-3 h-3" />
        <span>Needs attention</span>
      </div>
    )}
  </div>
);

// ─── StatusBadge ──────────────────────────────────────────────────────────────
const STATUS_COLORS: Record<string, string> = {
  active: 'bg-fresh-100 text-fresh-800',
  inactive: 'bg-cream-200 text-charcoal-600',
  pending: 'bg-yellow-100 text-yellow-800',
  approved: 'bg-fresh-100 text-fresh-800',
  rejected: 'bg-red-100 text-red-700',
  suspended: 'bg-red-100 text-red-700',
  draft: 'bg-cream-100 text-charcoal-600',
  submitted: 'bg-blue-100 text-blue-700',
  under_review: 'bg-purple-100 text-purple-700',
  completed: 'bg-blue-100 text-blue-700',
  paused: 'bg-amber-100 text-amber-800',
  cancelled: 'bg-red-100 text-red-700',
  delivered: 'bg-fresh-100 text-fresh-800',
  out_for_delivery: 'bg-blue-100 text-blue-800',
  preparing: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-indigo-100 text-indigo-800',
  paid: 'bg-fresh-100 text-fresh-800',
  refunded: 'bg-blue-100 text-blue-700',
  failed: 'bg-red-100 text-red-700',
  verified: 'bg-fresh-100 text-fresh-800',
  unverified: 'bg-amber-100 text-amber-700',
  open: 'bg-blue-100 text-blue-700',
  resolved: 'bg-fresh-100 text-fresh-800',
  in_progress: 'bg-purple-100 text-purple-700',
};

export const StatusBadge: React.FC<{ status: string; label?: string }> = ({ status, label }) => {
  const classes = STATUS_COLORS[status.toLowerCase().replace(/ /g, '_')] || 'bg-cream-100 text-charcoal-700';
  const displayLabel = label || status.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold ${classes}`}>
      {displayLabel}
    </span>
  );
};

// ─── OrderStatusBadge ─────────────────────────────────────────────────────────
export const OrderStatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const labels: Record<string, string> = {
    pending_confirmation: 'Pending',
    confirmed: 'Confirmed',
    preparing: 'Preparing',
    ready_for_dispatch: 'Ready',
    out_for_delivery: 'Out for Delivery',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
    delivery_failed: 'Failed',
    placed: 'Placed',
    packed: 'Packed',
  };
  return <StatusBadge status={status} label={labels[status] || status} />;
};

// ─── StockBadge ───────────────────────────────────────────────────────────────
export const StockBadge: React.FC<{ status: string; count?: number }> = ({ status, count }) => {
  const map: Record<string, string> = {
    in_stock: 'bg-fresh-100 text-fresh-800',
    low_stock: 'bg-amber-100 text-amber-800',
    out_of_stock: 'bg-red-100 text-red-700',
  };
  const label = status === 'in_stock' ? (count !== undefined ? `${count} in stock` : 'In Stock') :
    status === 'low_stock' ? (count !== undefined ? `Low (${count})` : 'Low Stock') : 'Out of Stock';
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${map[status] || 'bg-cream-100 text-charcoal-700'}`}>
      {label}
    </span>
  );
};

// ─── PriceDisplay ─────────────────────────────────────────────────────────────
export const PriceDisplay: React.FC<{ price: number; mrp?: number; unit?: string; size?: 'sm' | 'md' | 'lg' }> = ({
  price, mrp, unit, size = 'md',
}) => {
  const sizeClasses = { sm: 'text-sm', md: 'text-base', lg: 'text-xl' };
  return (
    <div className="flex items-baseline gap-1.5">
      <span className={`font-bold text-forest-950 ${sizeClasses[size]}`}>₹{price.toLocaleString()}</span>
      {mrp && mrp > price && (
        <span className="text-xs text-charcoal-400 line-through">₹{mrp}</span>
      )}
      {unit && <span className="text-xs text-charcoal-500">/{unit}</span>}
    </div>
  );
};

// ─── SearchBar ────────────────────────────────────────────────────────────────
export const SearchBar: React.FC<{
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
}> = ({ value, onChange, placeholder = 'Search...', className = '' }) => (
  <div className={`relative ${className}`}>
    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-charcoal-400 pointer-events-none" />
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full pl-9 pr-8 py-2 rounded-xl border border-cream-300 text-xs bg-white focus:outline-none focus:border-forest-400 transition"
      aria-label={placeholder}
    />
    {value && (
      <button
        onClick={() => onChange('')}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-charcoal-700"
        aria-label="Clear search"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    )}
  </div>
);

// ─── FilterPanel ──────────────────────────────────────────────────────────────
export const FilterSelect: React.FC<{
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  label?: string;
  className?: string;
}> = ({ value, onChange, options, label, className = '' }) => (
  <div className={className}>
    {label && <label className="block text-[10px] font-semibold text-charcoal-500 mb-1 uppercase tracking-wider">{label}</label>}
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 rounded-xl border border-cream-300 text-xs bg-white focus:outline-none focus:border-forest-400 transition"
    >
      {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  </div>
);

// ─── Modal ────────────────────────────────────────────────────────────────────
export const Modal: React.FC<{
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  footer?: React.ReactNode;
}> = ({ open, title, onClose, children, size = 'md', footer }) => {
  const sizeClasses = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl' };

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className={`bg-white rounded-3xl shadow-2xl border border-cream-200 flex flex-col max-h-[90vh] w-full ${sizeClasses[size]}`}>
        <div className="flex items-center justify-between p-5 border-b border-cream-200 shrink-0">
          <h2 id="modal-title" className="font-serif font-bold text-sm text-forest-950">{title}</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-charcoal-400 hover:bg-cream-100 transition"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
        {footer && <div className="p-5 border-t border-cream-200 shrink-0">{footer}</div>}
      </div>
    </div>
  );
};

// ─── ConfirmationDialog ───────────────────────────────────────────────────────
export const ConfirmationDialog: React.FC<{
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  children?: React.ReactNode;
}> = ({ open, title, message, confirmLabel = 'Confirm', cancelLabel = 'Cancel', danger, onConfirm, onCancel, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" role="alertdialog">
      <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-cream-200">
        <div className="flex items-start gap-3 mb-4">
          <div className={`p-2 rounded-xl shrink-0 ${danger ? 'bg-red-100' : 'bg-amber-100'}`}>
            <AlertTriangle className={`w-5 h-5 ${danger ? 'text-red-600' : 'text-amber-600'}`} />
          </div>
          <div>
            <h3 className="font-bold text-forest-950 text-sm">{title}</h3>
            <p className="text-xs text-charcoal-600 mt-1 leading-relaxed">{message}</p>
          </div>
        </div>
        {children && <div className="mb-4">{children}</div>}
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 px-4 py-2.5 rounded-xl border border-cream-300 text-xs font-semibold text-charcoal-700 hover:bg-cream-50 transition">
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            className={`flex-1 px-4 py-2.5 rounded-xl text-white text-xs font-semibold transition ${danger ? 'bg-red-600 hover:bg-red-700' : 'bg-forest-800 hover:bg-forest-900'}`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── Drawer ───────────────────────────────────────────────────────────────────
export const Drawer: React.FC<{
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  side?: 'left' | 'right';
}> = ({ open, title, onClose, children, side = 'right' }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className={`fixed inset-y-0 ${side === 'right' ? 'right-0' : 'left-0'} w-80 bg-white shadow-2xl flex flex-col z-50`}>
        <div className="flex items-center justify-between p-5 border-b border-cream-200 shrink-0">
          <h2 className="font-bold text-sm text-forest-950">{title}</h2>
          <button onClick={onClose} className="p-1.5 rounded-xl text-charcoal-400 hover:bg-cream-100 transition">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
};

// ─── FormField ────────────────────────────────────────────────────────────────
export const FormField: React.FC<{
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}> = ({ label, required, error, hint, children, className = '' }) => (
  <div className={`space-y-1 ${className}`}>
    <label className="block text-xs font-semibold text-charcoal-700">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    {children}
    {error && <p className="text-[11px] text-red-600 flex items-center gap-1"><XCircle className="w-3 h-3" />{error}</p>}
    {hint && !error && <p className="text-[11px] text-charcoal-400">{hint}</p>}
  </div>
);

// ─── PasswordInput ────────────────────────────────────────────────────────────
export const PasswordInput: React.FC<{
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  error?: string;
}> = ({ value, onChange, placeholder = 'Enter password', error }) => {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <div className="relative">
        <input
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full px-3 py-2 pr-9 rounded-xl border text-xs focus:outline-none focus:border-forest-400 transition ${error ? 'border-red-400' : 'border-cream-300'}`}
        />
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-charcoal-700"
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
      {error && <p className="text-[11px] text-red-600 mt-1">{error}</p>}
    </div>
  );
};

// ─── FileUpload ───────────────────────────────────────────────────────────────
export const FileUpload: React.FC<{
  label?: string;
  accept?: string;
  onFile?: (name: string) => void;
  uploadedFile?: string;
  required?: boolean;
}> = ({ label, accept = '.pdf,.jpg,.jpeg,.png', onFile, uploadedFile, required }) => {
  const [fileName, setFileName] = useState(uploadedFile || '');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      onFile?.(file.name);
    }
  };

  return (
    <div>
      {label && (
        <label className="block text-xs font-semibold text-charcoal-700 mb-1.5">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <input ref={inputRef} type="file" accept={accept} onChange={handleChange} className="sr-only" aria-label={label || 'File upload'} />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-dashed text-xs transition hover:bg-cream-50 ${fileName ? 'border-forest-400 bg-forest-50' : 'border-cream-300'
          }`}
      >
        <Upload className={`w-4 h-4 shrink-0 ${fileName ? 'text-forest-700' : 'text-charcoal-400'}`} />
        <div className="flex-1 text-left">
          {fileName ? (
            <span className="font-semibold text-forest-900 truncate block max-w-xs">{fileName}</span>
          ) : (
            <span className="text-charcoal-500">Click to upload • PDF, JPG, PNG</span>
          )}
        </div>
        {fileName && <CheckCircle2 className="w-4 h-4 text-fresh-600 shrink-0" />}
      </button>
    </div>
  );
};

// ─── EmptyState ───────────────────────────────────────────────────────────────
export const EmptyState: React.FC<{
  icon?: React.ElementType;
  title: string;
  description?: string;
  action?: React.ReactNode;
}> = ({ icon: Icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
    {Icon && <Icon className="w-12 h-12 text-cream-300 mb-4" aria-hidden="true" />}
    <h3 className="font-semibold text-charcoal-600 text-sm">{title}</h3>
    {description && <p className="text-xs text-charcoal-400 mt-1 max-w-xs">{description}</p>}
    {action && <div className="mt-5">{action}</div>}
  </div>
);

// ─── LoadingSkeleton ──────────────────────────────────────────────────────────
export const LoadingSkeleton: React.FC<{ rows?: number; className?: string }> = ({ rows = 3, className = '' }) => (
  <div className={`space-y-3 animate-pulse ${className}`} aria-busy="true" aria-label="Loading">
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="bg-cream-200 rounded-xl h-12" style={{ opacity: 1 - i * 0.15 }} />
    ))}
  </div>
);

// ─── ErrorState ───────────────────────────────────────────────────────────────
export const ErrorState: React.FC<{ title?: string; description?: string; onRetry?: () => void }> = ({
  title = 'Something went wrong',
  description = 'We could not load this content. Please try again.',
  onRetry,
}) => (
  <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
    <XCircle className="w-12 h-12 text-red-300 mb-4" />
    <h3 className="font-semibold text-charcoal-700 text-sm">{title}</h3>
    <p className="text-xs text-charcoal-400 mt-1">{description}</p>
    {onRetry && (
      <button onClick={onRetry} className="mt-4 px-4 py-2 text-xs font-semibold bg-forest-800 text-white rounded-xl hover:bg-forest-900 transition">
        Try Again
      </button>
    )}
  </div>
);

// ─── Breadcrumbs ─────────────────────────────────────────────────────────────
export const Breadcrumbs: React.FC<{ items: { label: string; href?: string }[] }> = ({ items }) => (
  <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-charcoal-400">
    {items.map((item, i) => (
      <React.Fragment key={i}>
        {i > 0 && <span aria-hidden="true">/</span>}
        {item.href && i < items.length - 1 ? (
          <a href={item.href} className="hover:text-forest-800 transition">{item.label}</a>
        ) : (
          <span className={i === items.length - 1 ? 'text-forest-950 font-semibold' : ''}>{item.label}</span>
        )}
      </React.Fragment>
    ))}
  </nav>
);

// ─── Pagination ───────────────────────────────────────────────────────────────
export const Pagination: React.FC<{
  page: number;
  totalPages: number;
  onPageChange: (p: number) => void;
}> = ({ page, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-center gap-1.5" role="navigation" aria-label="Pagination">
      <button
        onClick={() => onPageChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className="p-2 rounded-xl border border-cream-300 text-charcoal-600 hover:bg-cream-100 disabled:opacity-40 transition"
        aria-label="Previous page"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`w-8 h-8 rounded-xl text-xs font-semibold transition ${p === page ? 'bg-forest-800 text-white' : 'border border-cream-300 text-charcoal-700 hover:bg-cream-100'}`}
          aria-current={p === page ? 'page' : undefined}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        className="p-2 rounded-xl border border-cream-300 text-charcoal-600 hover:bg-cream-100 disabled:opacity-40 transition"
        aria-label="Next page"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};

// ─── DataTable ────────────────────────────────────────────────────────────────
export interface Column<T> {
  key: string;
  header: string;
  render?: (row: T) => React.ReactNode;
  sortable?: boolean;
  className?: string;
}

export const DataTable = <T extends { id?: string }>({
  columns, data, emptyMessage = 'No records found.',
  onRowClick,
}: {
  columns: Column<T>[];
  data: T[];
  emptyMessage?: string;
  onRowClick?: (row: T) => void;
}) => {
  const [sortKey, setSortKey] = useState('');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const handleSort = (key: string) => {
    if (sortKey === key) setSortDir((d) => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  return (
    <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs" role="table">
          <thead className="bg-cream-50/80 border-b border-cream-200 text-charcoal-600 text-[10px] font-bold tracking-wider uppercase">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`py-3 px-4 ${col.sortable ? 'cursor-pointer select-none hover:bg-cream-100' : ''} ${col.className || ''}`}
                  onClick={() => col.sortable && handleSort(col.key)}
                  aria-sort={sortKey === col.key ? (sortDir === 'asc' ? 'ascending' : 'descending') : undefined}
                >
                  <div className="flex items-center gap-1.5">
                    {col.header}
                    {col.sortable && <ArrowUpDown className="w-3 h-3 text-charcoal-400" />}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-100 text-charcoal-700">
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="py-12 text-center text-charcoal-400">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              data.map((row, i) => (
                <tr
                  key={(row as any).id || i}
                  onClick={() => onRowClick?.(row)}
                  className={`hover:bg-cream-50/40 transition ${onRowClick ? 'cursor-pointer' : ''}`}
                >
                  {columns.map((col) => (
                    <td key={col.key} className={`py-3 px-4 ${col.className || ''}`}>
                      {col.render ? col.render(row) : String((row as any)[col.key] ?? '')}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ─── AddressCard ──────────────────────────────────────────────────────────────
import { MapPin } from 'lucide-react';
import type { Address } from '../../types';

export const AddressCard: React.FC<{
  address: Address;
  onEdit?: () => void;
  onDelete?: () => void;
  onSetDefault?: () => void;
}> = ({ address, onEdit, onDelete, onSetDefault }) => (
  <div className={`bg-white rounded-2xl border p-4 text-xs ${address.isDefault ? 'border-forest-400 ring-1 ring-forest-300' : 'border-cream-200'}`}>
    <div className="flex items-center justify-between mb-2">
      <span className="font-bold text-forest-950">{address.label}</span>
      {address.isDefault && <StatusBadge status="active" label="Default" />}
    </div>
    <div className="flex items-start gap-2 text-charcoal-600">
      <MapPin className="w-3.5 h-3.5 mt-0.5 text-forest-700 shrink-0" />
      <div>
        <div className="font-medium text-charcoal-800">{address.recipientName} ({address.phone})</div>
        <div>{address.street}</div>
        <div>{address.area}, {address.city} – {address.pincode}</div>
      </div>
    </div>
    <div className="flex gap-3 mt-3 pt-3 border-t border-cream-100">
      {onEdit && <button onClick={onEdit} className="text-forest-700 font-semibold hover:underline">Edit</button>}
      {onSetDefault && !address.isDefault && (
        <button onClick={onSetDefault} className="text-charcoal-500 hover:text-forest-700">Set default</button>
      )}
      {onDelete && !address.isDefault && (
        <button onClick={onDelete} className="ml-auto text-charcoal-400 hover:text-red-600 transition">Remove</button>
      )}
    </div>
  </div>
);

// ─── SectionHeader ────────────────────────────────────────────────────────────
export const SectionHeader: React.FC<{
  title: string;
  description?: string;
  action?: React.ReactNode;
  badge?: React.ReactNode;
}> = ({ title, description, action, badge }) => (
  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-cream-200">
    <div className="flex items-start gap-3">
      <div>
        <div className="flex items-center gap-2 flex-wrap">
          <h1 className="text-2xl font-serif font-bold text-forest-950">{title}</h1>
          {badge}
        </div>
        {description && <p className="text-xs text-charcoal-500 mt-0.5">{description}</p>}
      </div>
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

// ─── InfoBanner ───────────────────────────────────────────────────────────────
export const InfoBanner: React.FC<{
  type?: 'info' | 'warning' | 'success' | 'error';
  message: string;
  className?: string;
}> = ({ type = 'info', message, className = '' }) => {
  const styles = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
    success: 'bg-fresh-50 border-fresh-200 text-fresh-800',
    error: 'bg-red-50 border-red-200 text-red-700',
  };
  const icons = {
    info: <Info className="w-3.5 h-3.5 shrink-0" />,
    warning: <AlertTriangle className="w-3.5 h-3.5 shrink-0" />,
    success: <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />,
    error: <XCircle className="w-3.5 h-3.5 shrink-0" />,
  };
  return (
    <div className={`flex items-start gap-2.5 px-4 py-3 rounded-2xl border text-xs ${styles[type]} ${className}`} role="alert">
      {icons[type]}
      <span>{message}</span>
    </div>
  );
};
