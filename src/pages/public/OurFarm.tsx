import React from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  Droplets,
  CheckCircle2,
  Calendar,
  Sparkles,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Wheat,
} from 'lucide-react';
import { MOCK_CATTLE } from '../../mock/data';

export const OurFarm: React.FC = () => {
  return (
    <div className="space-y-16 pb-16">
      {/* Farm Hero */}
      <section className="bg-forest-950 text-white py-16 md:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-900 text-fresh-300 border border-forest-800 text-xs font-semibold">
              <MapPin className="w-3.5 h-3.5" />
              <span>Telangana · Farm story</span>
            </span>
            <h1 className="text-4xl sm:text-5xl font-serif font-bold text-cream-50 leading-tight">
              A closer look at our farm
            </h1>
            <p className="text-base text-cream-200 leading-relaxed max-w-2xl">
              Explore the farm story and the operations tools behind the Quantum Dairy Farm experience. Operational details on this page are illustrative demo content.
            </p>
          </div>
        </div>
      </section>

      {/* Farm Principles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-forest-700 tracking-wider uppercase">
            Farm operations
          </span>
          <h2 className="text-3xl font-serif font-bold text-forest-950 mt-1">
            The work behind the experience
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-3xl p-8 border border-cream-200 shadow-card">
            <div className="w-12 h-12 rounded-2xl bg-fresh-100 text-forest-800 flex items-center justify-center mb-5">
              <Wheat className="w-6 h-6 text-forest-700" />
            </div>
            <h3 className="font-serif font-bold text-lg text-forest-950 mb-2">
              Animal management
            </h3>
            <p className="text-xs text-charcoal-600 leading-relaxed">
              The farm portal includes sample herd profiles and animal-care record interfaces for demonstration.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-cream-200 shadow-card">
            <div className="w-12 h-12 rounded-2xl bg-fresh-100 text-forest-800 flex items-center justify-center mb-5">
              <Heart className="w-6 h-6 text-forest-700" />
            </div>
            <h3 className="font-serif font-bold text-lg text-forest-950 mb-2">
              Daily production
            </h3>
            <p className="text-xs text-charcoal-600 leading-relaxed">
              Review the sample collection and production workflows available in the farm operations dashboard.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-cream-200 shadow-card">
            <div className="w-12 h-12 rounded-2xl bg-fresh-100 text-forest-800 flex items-center justify-center mb-5">
              <Droplets className="w-6 h-6 text-forest-700" />
            </div>
            <h3 className="font-serif font-bold text-lg text-forest-950 mb-2">
              Quality records
            </h3>
            <p className="text-xs text-charcoal-600 leading-relaxed">
              Quality-check pages show how inspection records can be organized; the values displayed are not verified test results.
            </p>
          </div>
        </div>
      </section>

      {/* Cattle Herd Profiles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold text-forest-700 tracking-wider uppercase">
              Meet Our Cattle
            </span>
            <h2 className="text-3xl font-serif font-bold text-forest-950 mt-1">
              Sample Cattle Herd Records
            </h2>
            <p className="text-sm text-charcoal-600 mt-1">
              Herd, yield, and health details below are sample records for the demo environment.
            </p>
          </div>
          <Link
            to="/farm/animals"
            className="inline-flex items-center gap-1.5 text-forest-800 hover:text-forest-900 font-semibold text-sm mt-3 md:mt-0"
          >
            <span>View Full Herd Registry in Farm Portal</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_CATTLE.slice(0, 6).map((cow) => (
            <div
              key={cow.tagId}
              className="bg-white rounded-2xl border border-cream-200 overflow-hidden shadow-card p-5 space-y-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={cow.image}
                  alt={cow.name}
                  className="w-16 h-16 rounded-xl object-cover ring-1 ring-cream-300"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-forest-950 text-base">{cow.name}</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cream-100 text-charcoal-700">
                      {cow.tagId}
                    </span>
                  </div>
                  <p className="text-xs text-forest-700 font-medium">{cow.breed}</p>
                  <p className="text-[11px] text-charcoal-500">{cow.barnNumber}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-cream-100">
                <div className="bg-cream-50 p-2 rounded-lg">
                  <span className="text-charcoal-500 block text-[10px]">Daily Yield:</span>
                  <span className="font-bold text-forest-900">{cow.dailyYieldLiters} Liters/day</span>
                </div>
                <div className="bg-cream-50 p-2 rounded-lg">
                  <span className="text-charcoal-500 block text-[10px]">Health Status:</span>
                  <span className="font-bold text-fresh-700">{cow.healthStatus}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Book a Farm Tour Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-cream-100 rounded-3xl p-8 sm:p-12 border border-cream-300 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <h3 className="font-serif font-bold text-2xl text-forest-950">
              Learn more about Quantum Dairy Farm
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed">
              For information about the farm story or this demonstration experience, contact our team.
            </p>
          </div>
          <Link
            to="/contact"
            className="px-6 py-3.5 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-semibold whitespace-nowrap transition shadow-card"
          >
            Contact Our Team
          </Link>
        </div>
      </section>
    </div>
  );
};

