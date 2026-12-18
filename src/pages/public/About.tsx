import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Heart, Users, Sparkles, MapPin, Award, CheckCircle2 } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Hero */}
      <div className="max-w-3xl space-y-4">
        <span className="text-xs font-bold text-forest-700 tracking-wider uppercase">
          About Quantum Dairy Farm
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-forest-950 leading-tight">
          A modern dairy experience, rooted in connection
        </h1>
        <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
          Quantum Dairy Farm brings together a storefront, farm story, and practical tools for customers, producers, delivery teams, and business buyers.
        </p>
      </div>

      {/* Story Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-4 text-xs sm:text-sm text-charcoal-700 leading-relaxed">
          <h2 className="font-serif font-bold text-2xl text-forest-950">
            From farm to family
          </h2>
          <p>
            The experience is designed to make it easier to explore dairy products and learn about the farm context behind them. Visit the farm pages to see the sample operations interface.
          </p>
          <p>
            Product, farm, and service details on this site are illustrative demo content and should not be read as verified operating claims.
          </p>
          <div className="pt-2 grid grid-cols-2 gap-4">
            <div className="p-4 bg-cream-100 rounded-2xl border border-cream-200">
              <span className="text-2xl font-serif font-bold text-forest-950 block">6</span>
              <span className="text-xs text-charcoal-600">Role-based demo portals</span>
            </div>
            <div className="p-4 bg-cream-100 rounded-2xl border border-cream-200">
              <span className="text-2xl font-serif font-bold text-forest-950 block">One</span>
              <span className="text-xs text-charcoal-600">Connected experience</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <img
            src="https://images.unsplash.com/photo-1546445317-29f4545e9d53?auto=format&fit=crop&w=900&q=80"
            alt="Quantum Dairy Farm Herd"
            className="w-full h-80 object-cover rounded-3xl shadow-card"
          />
        </div>
      </div>

      {/* Values */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-cream-200 shadow-card space-y-8">
        <h3 className="font-serif font-bold text-2xl text-forest-950 text-center">
          Designed around four principles
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center font-bold">
              1
            </div>
            <h4 className="font-semibold text-sm text-forest-950">Clarity</h4>
            <p className="text-xs text-charcoal-600 leading-relaxed">
              Clear product information and an easy way to check service availability.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center font-bold">
              2
            </div>
            <h4 className="font-semibold text-sm text-forest-950">Connection</h4>
            <p className="text-xs text-charcoal-600 leading-relaxed">
              A shared space for customers, producers, farm teams, and delivery partners.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center font-bold">
              3
            </div>
            <h4 className="font-semibold text-sm text-forest-950">Convenience</h4>
            <p className="text-xs text-charcoal-600 leading-relaxed">
              Product browsing, cart, subscriptions, and account tools in one experience.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center font-bold">
              4
            </div>
            <h4 className="font-semibold text-sm text-forest-950">Transparency</h4>
            <p className="text-xs text-charcoal-600 leading-relaxed">
              Demo content is identified as illustrative instead of being presented as verified business data.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

