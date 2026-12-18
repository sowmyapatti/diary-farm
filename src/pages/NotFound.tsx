import React from 'react';
import { Link } from 'react-router-dom';
import { Droplets, ArrowLeft, Home, ShoppingBag, MapPin } from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-[75vh] flex items-center justify-center py-16 px-4">
      <div className="max-w-md w-full text-center space-y-6 bg-white p-8 rounded-3xl border border-cream-200 shadow-card">
        <div className="w-16 h-16 rounded-full bg-cream-100 flex items-center justify-center mx-auto text-forest-800">
          <Droplets className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="font-mono text-xs font-bold text-forest-700 bg-forest-50 px-2.5 py-1 rounded-full">
            ERROR 404
          </span>
          <h1 className="text-3xl font-serif font-bold text-forest-950 mt-2">
            Page Not Found
          </h1>
          <p className="text-xs text-charcoal-600 leading-relaxed">
            The page you are looking for does not exist or may have been moved. Let's get you back to fresh farm dairy.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2 pt-2 text-xs">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 py-3 px-4 bg-forest-800 hover:bg-forest-900 text-white rounded-xl font-semibold transition shadow-xs"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>
          <Link
            to="/products"
            className="flex items-center justify-center gap-2 py-3 px-4 bg-cream-100 hover:bg-cream-200 text-forest-900 rounded-xl font-semibold border border-cream-300 transition"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Browse Products</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

