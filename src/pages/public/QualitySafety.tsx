import React, { useState } from 'react';
import {
  ShieldCheck,
  Droplets,
  CheckCircle2,
  FileText,
  AlertCircle,
  Thermometer,
  RotateCcw,
  Sparkles,
  Download,
} from 'lucide-react';
import { MOCK_QUALITY_TESTS } from '../../mock/data';

export const QualitySafety: React.FC = () => {
  const [selectedTest, setSelectedTest] = useState(MOCK_QUALITY_TESTS[0]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <span className="text-xs font-bold text-forest-700 tracking-wider uppercase">
          Process information
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-forest-950">
          A closer look at quality workflows
        </h1>
        <p className="text-sm text-charcoal-600 leading-relaxed">
          This page demonstrates how quality information could be presented. All displayed process descriptions and batch records are sample data—not verified test results, certifications, or claims about a product.
        </p>
      </div>

      {/* Quality workflow examples */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card">
          <div className="w-10 h-10 rounded-2xl bg-forest-50 text-forest-800 flex items-center justify-center font-bold text-sm mb-4 border border-forest-200">
            <Thermometer className="w-5 h-5 text-forest-700" />
          </div>
          <h3 className="font-semibold text-base text-forest-950 mb-2">Handling information</h3>
          <p className="text-xs text-charcoal-600 leading-relaxed">
            Review handling details associated with a product. Values shown elsewhere in the demo are illustrative.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card">
          <div className="w-10 h-10 rounded-2xl bg-forest-50 text-forest-800 flex items-center justify-center font-bold text-sm mb-4 border border-forest-200">
            <Droplets className="w-5 h-5 text-forest-700" />
          </div>
          <h3 className="font-semibold text-base text-forest-950 mb-2">Inspection records</h3>
          <p className="text-xs text-charcoal-600 leading-relaxed">
            Explore an example of how inspection information can be organized in a farm operations workflow.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card">
          <div className="w-10 h-10 rounded-2xl bg-forest-50 text-forest-800 flex items-center justify-center font-bold text-sm mb-4 border border-forest-200">
            <RotateCcw className="w-5 h-5 text-forest-700" />
          </div>
          <h3 className="font-semibold text-base text-forest-950 mb-2">Packaging details</h3>
          <p className="text-xs text-charcoal-600 leading-relaxed">
            Packaging options and specifications in this storefront are sample catalogue details.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card">
          <div className="w-10 h-10 rounded-2xl bg-forest-50 text-forest-800 flex items-center justify-center font-bold text-sm mb-4 border border-forest-200">
            <ShieldCheck className="w-5 h-5 text-forest-700" />
          </div>
          <h3 className="font-semibold text-base text-forest-950 mb-2">Farm records</h3>
          <p className="text-xs text-charcoal-600 leading-relaxed">
            The farm portal includes example records for production, animals, batches, and quality checks.
          </p>
        </div>
      </div>

      {/* Interactive sample quality record viewer */}
      <div className="bg-white rounded-3xl border border-cream-200 p-8 shadow-card space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-cream-200">
          <div>
            <span className="text-xs font-bold text-forest-700 uppercase tracking-wider">
              Demonstration records
            </span>
            <h3 className="font-serif font-bold text-2xl text-forest-950 mt-1">
              Sample quality-check record
            </h3>
            <p className="text-xs text-charcoal-500 mt-0.5">
              Select an example record. It is not a laboratory certificate or actual batch report.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {MOCK_QUALITY_TESTS.map((t) => (
              <button
                key={t.testId}
                onClick={() => setSelectedTest(t)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                  selectedTest.testId === t.testId
                    ? 'bg-forest-800 text-white'
                    : 'bg-cream-100 text-charcoal-700 hover:bg-cream-200'
                }`}
              >
                {t.batchId}
              </button>
            ))}
          </div>
        </div>

        {/* Certificate Display */}
        <div className="bg-[#FAF8F5] rounded-2xl p-6 border border-cream-300 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cream-200 pb-4">
            <div>
              <div className="text-xs text-charcoal-500">Sample record ID:</div>
              <div className="font-mono font-bold text-forest-950 text-sm">{selectedTest.testId}</div>
            </div>
            <div>
              <div className="text-xs text-charcoal-500">Sample Date & Shift:</div>
              <div className="font-medium text-charcoal-800 text-xs">{selectedTest.date}</div>
            </div>
            <div>
              <div className="text-xs text-charcoal-500">Sample Product:</div>
              <div className="font-semibold text-forest-800 text-xs">{selectedTest.sampleType}</div>
            </div>
            <div>
              <span className="px-3 py-1 rounded-full bg-fresh-100 text-fresh-800 text-xs font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Sample data</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
            <div className="bg-white p-4 rounded-xl border border-cream-200">
              <span className="text-charcoal-500 block">Gerber Fat Percentage:</span>
              <span className="font-bold text-xl text-forest-950 mt-1 block">
                {selectedTest.fatActual}%
              </span>
              <span className="text-[11px] text-charcoal-500">Illustrative value</span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-cream-200">
              <span className="text-charcoal-500 block">Solids Not Fat (SNF):</span>
              <span className="font-bold text-xl text-forest-950 mt-1 block">
                {selectedTest.snfActual > 0 ? `${selectedTest.snfActual}%` : 'Conforming'}
              </span>
              <span className="text-[11px] text-charcoal-500">Illustrative value</span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-cream-200">
              <span className="text-charcoal-500 block">Adulteration Screening:</span>
              <span className="font-bold text-sm text-fresh-700 mt-2 block">
                {selectedTest.adulterationCheck}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2 border-t border-cream-200 text-charcoal-600">
            <div>
              <span className="font-semibold text-charcoal-800">Alcohol Heat Stability:</span>{' '}
              {selectedTest.alcoholTest} (No coagulation on boiling)
            </div>
            <div>
              <span className="font-semibold text-charcoal-800">Microbial Bacterial Count:</span>{' '}
              {selectedTest.bacterialPlateCount}
            </div>
            <div className="md:col-span-2 text-[11px] text-charcoal-500">
              Demo record entry: <strong className="text-charcoal-700">{selectedTest.testerStaff}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

