import React, { useState } from 'react';
import { Search, ChevronDown, HelpCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export const FAQ: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const categories = ['all', 'Subscriptions', 'Quality & Purity', 'Delivery & Cutoffs', 'Bottles & Packaging', 'Payments'];

  const allFaqs = [
    {
      cat: 'Subscriptions',
      q: 'How do subscriptions work in this demo?',
      a: 'The customer portal demonstrates subscription controls and schedules. These are sample interactions and do not create a real delivery.',
    },
    {
      cat: 'Subscriptions',
      q: 'How can I pause or change my delivery if I go out of town?',
      a: 'You can explore the pause and update controls in the customer portal. Any cutoff times or delivery schedule shown are illustrative demo data.',
    },
    {
      cat: 'Quality & Purity',
      q: 'Are the product details and quality information verified?',
      a: 'No. Product specifications, sample quality records, and review content in this frontend are illustrative and are not verified claims.',
    },
    {
      cat: 'Quality & Purity',
      q: 'Where can I see product information?',
      a: 'Open a product listing to view its sample details, variants, and demo stock status.',
    },
    {
      cat: 'Delivery & Cutoffs',
      q: 'How do I check whether an area is covered?',
      a: 'Use the PIN checker on the homepage or Delivery Areas page. The displayed zones are configured demo data and do not confirm active service.',
    },
    {
      cat: 'Bottles & Packaging',
      q: 'Are packaging options available?',
      a: 'Some product pages and the customizer show example packaging choices. Confirm availability and terms with the business before ordering.',
    },
    {
      cat: 'Payments',
      q: 'What payment options do you support for subscriptions?',
      a: 'Payment options shown in the interface are simulations. No payment is processed by this frontend demo.',
    },
  ];

  const filtered = allFaqs.filter((f) => {
    const matchesCat = selectedCategory === 'all' || f.cat === selectedCategory;
    const matchesSearch =
      f.q.toLowerCase().includes(search.toLowerCase()) ||
      f.a.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="text-center space-y-3">
        <span className="text-xs font-bold text-forest-700 tracking-wider uppercase">
          Help & Answers
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-forest-950">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-charcoal-600 max-w-xl mx-auto leading-relaxed">
          Answers about the demo storefront, customer tools, product information, and service-area lookup.
        </p>

        {/* Search */}
        <div className="relative max-w-md mx-auto pt-4">
          <Search className="w-4 h-4 absolute left-3 top-7 text-charcoal-400" />
          <input
            type="text"
            placeholder="Search questions (e.g. pause, bottles, timing)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-cream-300 text-xs text-charcoal-800 bg-white focus:outline-none focus:ring-2 focus:ring-forest-700/30"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setSelectedCategory(c)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
              selectedCategory === c
                ? 'bg-forest-800 text-white shadow-xs'
                : 'bg-white hover:bg-cream-100 text-charcoal-700 border border-cream-300'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* FAQ Accordion */}
      <div className="space-y-3">
        {filtered.map((faq, idx) => {
          const isOpen = activeFaq === idx;
          return (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-cream-200 shadow-xs overflow-hidden transition"
            >
              <button
                onClick={() => setActiveFaq(isOpen ? null : idx)}
                className="w-full flex items-center justify-between p-5 text-left font-semibold text-sm text-forest-950 hover:text-forest-700 transition"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-charcoal-400 transform transition-transform duration-200 shrink-0 ${
                    isOpen ? 'rotate-180 text-forest-700' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-5 text-xs text-charcoal-600 leading-relaxed border-t border-cream-100 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Still Need Help Box */}
      <div className="bg-cream-100/80 rounded-3xl p-8 border border-cream-300 text-center space-y-3">
        <h3 className="font-serif font-bold text-lg text-forest-950">Still Have Questions?</h3>
        <p className="text-xs text-charcoal-600 max-w-sm mx-auto">
          Our customer support lines in Hyderabad are open from 5:00 AM to 9:00 PM every day.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-semibold transition"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Contact Customer Support</span>
        </Link>
      </div>
    </div>
  );
};

