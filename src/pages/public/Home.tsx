import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Truck,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Heart,
  Droplets,
  Award,
  ChevronDown,
  Building2,
  Bike,
  Star,
  Users,
  Send,
  Plus,
  Sliders,
  Check,
  Package,
  Layers,
  Flame,
  Info,
  FlaskConical,
  Sprout,
  PackageCheck,
  MapPin,
} from 'lucide-react';
import { PinCodeChecker } from '../../components/common/PinCodeChecker';
import { MOCK_PRODUCTS, MOCK_CATEGORIES, MOCK_REVIEWS } from '../../mock/data';
import { useCart } from '../../context/CartContext';
import { useNotification } from '../../context/NotificationContext';
import { Product, ProductVariant, DeliveryFrequency } from '../../types';

interface CustomizerOptions {
  fatLevel: 'standard' | 'high_cream' | 'low_fat';
  packaging: 'glass_bottle' | 'eco_pouch' | 'clay_matka' | 'tin_cask';
  frequency: DeliveryFrequency;
  quantity: number;
  deliverySlot: string;
}

export const Home: React.FC = () => {
  const { addToCart } = useCart();
  const { showToast } = useNotification();

  // Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  // FAQ State
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  // Filter Tabs in Product Catalog Section
  const [selectedCategoryTab, setSelectedCategoryTab] = useState<string>('all');

  // Interactive Live Dairy Customizer State
  const customizableProducts = useMemo(
    () => MOCK_PRODUCTS.filter((p) => ['milk', 'ghee', 'curd', 'butter', 'cheese', 'sweets'].includes(p.category)),
    []
  );

  const [activeCustomProduct, setActiveCustomProduct] = useState<Product>(
    customizableProducts[0] || MOCK_PRODUCTS[0]
  );

  const [customVariant, setCustomVariant] = useState<ProductVariant>(
    activeCustomProduct.variants[0]
  );

  const [customConfig, setCustomConfig] = useState<CustomizerOptions>({
    fatLevel: 'standard',
    packaging: 'glass_bottle',
    frequency: 'daily',
    quantity: 1,
    deliverySlot: 'Early Morning (05:30 AM - 07:00 AM)',
  });

  // When active customizable product changes, reset variant
  const handleSelectCustomProduct = (prod: Product) => {
    setActiveCustomProduct(prod);
    setCustomVariant(prod.variants[0]);
  };

  // Filtered products for catalog showcase
  const filteredShowcaseProducts = useMemo(() => {
    if (selectedCategoryTab === 'all') return MOCK_PRODUCTS;
    return MOCK_PRODUCTS.filter((p) => p.category === selectedCategoryTab);
  }, [selectedCategoryTab]);

  const handleAddToCart = (product: Product, variant?: ProductVariant, frequency: DeliveryFrequency = 'once', qty = 1) => {
    const chosenVariant = variant || product.variants[0];
    addToCart(product, qty, frequency, chosenVariant);
    showToast(
      `Added ${qty}x ${product.name} (${chosenVariant.name}) to cart`,
      'success',
      frequency === 'once' ? 'Ready for morning checkout' : 'Scheduled as recurring delivery'
    );
  };

  const handleCustomizerAddToCart = () => {
    handleAddToCart(
      activeCustomProduct,
      customVariant,
      customConfig.frequency,
      customConfig.quantity
    );
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    if (!newsletterConsent) {
      showToast('Please check the consent box to receive farm updates', 'error');
      return;
    }
    setNewsletterSubmitted(true);
    showToast('Demo signup complete', 'success', 'Newsletter registration is simulated in this experience.');
  };

  // Calculated custom estimate
  const basePrice = customVariant.price;
  const packagingAddon =
    customConfig.packaging === 'clay_matka'
      ? 20
      : customConfig.packaging === 'tin_cask'
      ? 35
      : customConfig.packaging === 'glass_bottle'
      ? 10
      : 0;

  const unitTotal = basePrice + packagingAddon;
  const deliveryMultiplier =
    customConfig.frequency === 'daily'
      ? 30
      : customConfig.frequency === 'alternate'
      ? 15
      : 1;
  const monthlyTotal = unitTotal * customConfig.quantity * (customConfig.frequency === 'once' ? 1 : deliveryMultiplier);

  const faqs = [
    {
      q: 'How can I check whether delivery is available in my area?',
      a: 'Use the PIN code checker on this page or visit Delivery Areas. Availability shown here is based on the configured demonstration zones.',
    },
    {
      q: 'Are the product details and prices live?',
      a: 'No. This storefront currently displays sample catalogue, price, stock, and review data for demonstration. Please confirm product details before making a purchase decision.',
    },
    {
      q: 'Can I manage a recurring order?',
      a: 'The demo customer portal includes subscription controls. Any schedule or order shown there is illustrative and does not create a real delivery.',
    },
    {
      q: 'Can I choose different product sizes?',
      a: 'Where product variants are available in the sample catalogue, you can review them on the product page and in the product customizer.',
    },
    {
      q: 'Are customer reviews verified?',
      a: 'Reviews on this page are sample demonstration content, not verified customer feedback.',
    },
  ];

  return (
    <div className="home-page space-y-20 pb-16">
      {/* ─────────────────────────────────────────────────────────────────────────────
          1. HERO SECTION
         ───────────────────────────────────────────────────────────────────────────── */}
      <section className="home-hero relative overflow-hidden py-12 text-white md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-cream-100 backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-gold-300" />
                <span>Quantum Dairy Farm · Telangana</span>
              </div>

              <h1 className="max-w-3xl font-serif text-4xl font-medium leading-[1.08] text-white sm:text-5xl lg:text-7xl">
                Pure Goodness. Straight From Our Farm.
              </h1>

              <p className="max-w-2xl text-base font-normal leading-relaxed text-cream-100 sm:text-lg">
                Bringing fresh milk and wholesome dairy products from our farms to homes across Telangana.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-cream-100 px-6 py-3.5 text-sm font-bold text-forest-900 transition hover:bg-white"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Explore Our Products</span>
                </Link>

                <Link
                  to="/our-farm"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <span>Discover Our Farm</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Embedded PIN Checker */}
              <div className="max-w-xl pt-2">
                <PinCodeChecker />
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 border-t border-white/15 pt-4 text-cream-100">
                <div className="flex items-center gap-2">
                  <Droplets className="h-4 w-4 shrink-0 text-fresh-200" />
                  <span className="text-xs font-medium">Dairy essentials</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-fresh-200" />
                  <span className="text-xs font-medium">Telangana focused</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-fresh-200" />
                  <span className="text-xs font-medium">Service-area lookup</span>
                </div>
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto overflow-hidden rounded-[2rem] border border-white/15 bg-cream-100 shadow-elevated">
                <img
                  src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1200&q=80"
                  alt="Sunlit green pasture and countryside"
                  className="home-hero-image h-[400px] w-full object-cover object-center transition-transform duration-700 hover:scale-105 sm:h-[500px]"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-forest-950/80 via-transparent to-transparent p-6 text-white sm:p-8">
                  <span className="w-max rounded-full border border-white/30 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-cream-100 backdrop-blur">
                    From farm to home
                  </span>
                  <p className="mt-2 font-serif text-2xl font-medium">A closer connection to dairy</p>
                  <p className="mt-1 text-sm text-cream-100">Explore our farm story and the people behind it.</p>
                </div>
              </div>

              {/* Floating Stat Badge */}
              <div className="absolute -bottom-6 -left-6 hidden items-center gap-3 rounded-2xl border border-cream-200 bg-white p-4 shadow-card sm:flex">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-100 text-forest-800">
                  <Sprout className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xs font-bold text-forest-950">Rooted in the region</div>
                  <div className="text-[11px] text-charcoal-600">Discover the Quantum farm story</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto -mt-2 grid max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {[
          {
            icon: Sprout,
            title: 'Farm to home',
            detail: 'A closer look at the people and places behind dairy.',
          },
          {
            icon: FlaskConical,
            title: 'Quality information',
            detail: 'Review the product and process details shown in each listing.',
          },
          {
            icon: PackageCheck,
            title: 'Thoughtful selection',
            detail: 'Explore a varied catalogue of everyday dairy essentials.',
          },
          {
            icon: MapPin,
            title: 'Regional availability',
            detail: 'Check the configured service areas with your PIN code.',
          },
        ].map(({ icon: Icon, title, detail }) => (
          <div
            key={title}
            className="group rounded-2xl border border-cream-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-forest-200 hover:shadow-card"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-forest-50 text-forest-700 transition group-hover:bg-forest-100">
              <Icon className="h-5 w-5" />
            </div>
            <h2 className="text-sm font-bold text-forest-950">{title}</h2>
            <p className="mt-1.5 text-xs leading-5 text-charcoal-600">{detail}</p>
          </div>
        ))}
      </section>

      {/* ─────────────────────────────────────────────────────────────────────────────
          2. WHAT WE PROVIDE & WHAT WE SELL (8 DISTINCT DAIRY PILLARS)
         ───────────────────────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold text-forest-700 tracking-wider uppercase">
            Explore the catalogue
          </span>
          <h2 className="text-3xl font-serif font-bold text-forest-950">
            Everyday dairy, thoughtfully brought together
          </h2>
          <p className="text-sm text-charcoal-600 leading-relaxed">
            Browse the sample catalogue by category. Product descriptions and availability are illustrative demo data.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {MOCK_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="bg-white rounded-3xl p-5 border border-cream-200 shadow-card hover:shadow-elevated transition flex flex-col justify-between group"
            >
              <div>
                <div className="w-full h-36 rounded-2xl overflow-hidden mb-4 border border-cream-200 group-hover:border-forest-600 transition">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <h3 className="font-bold text-base text-forest-950 group-hover:text-forest-700 transition">
                  {cat.name}
                </h3>
                <p className="text-xs text-charcoal-600 mt-1.5 leading-relaxed">
                  Browse sample {cat.name.toLowerCase()} listings and their available variants.
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-cream-100 flex items-center justify-between">
                <span className="text-[11px] text-charcoal-500 font-medium">{cat.count} sample items</span>
                <Link
                  to={`/products?category=${cat.id}`}
                  className="text-xs font-semibold text-forest-800 hover:text-forest-900 inline-flex items-center gap-1"
                >
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────────────
          3. INTERACTIVE DAIRY PRODUCT CUSTOMIZER (SWEETS, GHEE, CURD, BUTTER, CHEESE)
         ───────────────────────────────────────────────────────────────────────────── */}
      <section id="customizer" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-cream-300 shadow-elevated overflow-hidden">
          {/* Customizer Header */}
          <div className="bg-gradient-to-r from-forest-900 via-forest-950 to-forest-900 p-8 sm:p-10 text-white">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-800 text-fresh-300 text-xs font-bold uppercase tracking-wider mb-2">
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Custom Dairy Studio</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  Customize Your Dairy Products
                </h2>
                <p className="text-xs sm:text-sm text-cream-200 mt-1 max-w-2xl leading-relaxed">
                  Explore example pack, packaging, and schedule options. Product configurations, availability, and calculated prices are demo data.
                </p>
              </div>

              {/* Live Price Pill */}
              <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/20 text-right">
                <span className="text-[11px] text-cream-200 block uppercase tracking-wider">Sample estimate</span>
                <div className="text-3xl font-bold text-white font-mono">
                  ₹{monthlyTotal.toLocaleString()}
                </div>
                <span className="text-[10px] text-fresh-300">
                  {customConfig.frequency === 'once' ? 'One-time delivery' : `${customConfig.frequency} subscription drop`}
                </span>
              </div>
            </div>
          </div>

          {/* Customizer Body Grid */}
          <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Step 1: Select Product */}
            <div className="lg:col-span-4 space-y-4">
              <label className="text-xs font-bold uppercase tracking-wider text-charcoal-500 block">
                1. Select Dairy Product to Customize
              </label>

              <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
                {customizableProducts.map((prod) => {
                  const isSelected = activeCustomProduct.id === prod.id;
                  return (
                    <button
                      key={prod.id}
                      onClick={() => handleSelectCustomProduct(prod)}
                      className={`w-full flex items-center gap-3 p-3 rounded-2xl border text-left transition-all ${
                        isSelected
                          ? 'border-forest-700 bg-forest-50/80 shadow-xs'
                          : 'border-cream-200 bg-white hover:border-forest-200'
                      }`}
                    >
                      <img
                        src={prod.images[0]}
                        alt={prod.name}
                        className="w-14 h-14 rounded-xl object-cover shrink-0 bg-cream-100"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-bold uppercase text-forest-700 block">
                          {prod.categoryName}
                        </span>
                        <div className="font-semibold text-xs text-forest-950 truncate">
                          {prod.name}
                        </div>
                        <div className="text-[11px] text-charcoal-500 mt-0.5">
                          Base ₹{prod.price} / {prod.unit}
                        </div>
                      </div>
                      {isSelected && (
                        <div className="w-6 h-6 rounded-full bg-forest-800 text-white flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Configure Options & Dropdowns */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center gap-4 pb-4 border-b border-cream-200">
                <img
                  src={activeCustomProduct.images[0]}
                  alt={activeCustomProduct.name}
                  className="w-16 h-16 rounded-2xl object-cover border border-cream-200"
                />
                <div>
                  <h3 className="font-serif font-bold text-lg text-forest-950">
                    {activeCustomProduct.name}
                  </h3>
                  <p className="text-xs text-charcoal-500">
                    Origin: {activeCustomProduct.farmOrigin} • {activeCustomProduct.shelfLife} shelf life
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
                {/* Pack Size / Variant Dropdown */}
                <div>
                  <label className="font-bold text-charcoal-700 block mb-1.5">
                    Select Pack Size / Quantity Variant
                  </label>
                  <select
                    value={customVariant.id}
                    onChange={(e) => {
                      const v = activeCustomProduct.variants.find((item) => item.id === e.target.value);
                      if (v) setCustomVariant(v);
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 bg-white font-medium text-forest-950 focus:outline-none focus:border-forest-600 cursor-pointer"
                  >
                    {activeCustomProduct.variants.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.name} — ₹{v.price} ({v.inStock ? `${v.stockCount} in stock` : 'Out of stock'})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Packaging Preference Dropdown */}
                <div>
                  <label className="font-bold text-charcoal-700 block mb-1.5">
                    Preferred Packaging Style
                  </label>
                  <select
                    value={customConfig.packaging}
                    onChange={(e) =>
                      setCustomConfig({
                        ...customConfig,
                        packaging: e.target.value as CustomizerOptions['packaging'],
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 bg-white font-medium text-forest-950 focus:outline-none focus:border-forest-600 cursor-pointer"
                  >
                    <option value="glass_bottle">Sterilized Glass Bottle / Jar (+₹10 refundable)</option>
                    <option value="eco_pouch">Eco Recyclable Food Pouch (Standard)</option>
                    <option value="clay_matka">Traditional Clay Matka (+₹20 artisanal)</option>
                    <option value="tin_cask">Sealed Vintage Tin Cask (+₹35 for Ghee)</option>
                  </select>
                </div>

                {/* Delivery Frequency Dropdown */}
                <div>
                  <label className="font-bold text-charcoal-700 block mb-1.5">
                    Delivery Frequency
                  </label>
                  <select
                    value={customConfig.frequency}
                    onChange={(e) =>
                      setCustomConfig({
                        ...customConfig,
                        frequency: e.target.value as DeliveryFrequency,
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 bg-white font-medium text-forest-950 focus:outline-none focus:border-forest-600 cursor-pointer"
                  >
                    <option value="daily">Daily Morning Drop (Every morning)</option>
                    <option value="alternate">Alternate Days (Mon / Wed / Fri / Sun)</option>
                    <option value="once">One-Time Trial Delivery</option>
                  </select>
                </div>

                {/* Delivery Slot Dropdown */}
                <div>
                  <label className="font-bold text-charcoal-700 block mb-1.5">
                    Morning Delivery Time Slot
                  </label>
                  <select
                    value={customConfig.deliverySlot}
                    onChange={(e) => setCustomConfig({ ...customConfig, deliverySlot: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 bg-white font-medium text-forest-950 focus:outline-none focus:border-forest-600 cursor-pointer"
                  >
                    <option value="Early Morning (05:30 AM - 07:00 AM)">
                      Early Morning (05:30 AM – 07:00 AM) [Recommended]
                    </option>
                    <option value="Morning (06:30 AM - 08:00 AM)">
                      Morning (06:30 AM – 08:00 AM)
                    </option>
                  </select>
                </div>
              </div>

              {/* Quantity Stepper & Fat Selection */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
                <div>
                  <label className="font-bold text-charcoal-700 block mb-1.5">
                    Daily / Order Quantity
                  </label>
                  <div className="flex items-center gap-3 border border-cream-300 rounded-xl p-2 w-fit bg-cream-50/50">
                    <button
                      onClick={() =>
                        setCustomConfig({
                          ...customConfig,
                          quantity: Math.max(1, customConfig.quantity - 1),
                        })
                      }
                      className="w-8 h-8 rounded-lg bg-white border border-cream-200 hover:bg-cream-100 font-bold text-base flex items-center justify-center transition"
                    >
                      −
                    </button>
                    <span className="w-10 text-center font-bold text-base text-forest-950">
                      {customConfig.quantity}
                    </span>
                    <button
                      onClick={() =>
                        setCustomConfig({
                          ...customConfig,
                          quantity: Math.min(10, customConfig.quantity + 1),
                        })
                      }
                      className="w-8 h-8 rounded-lg bg-white border border-cream-200 hover:bg-cream-100 font-bold text-base flex items-center justify-center transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-cream-100/70 border border-cream-200">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-charcoal-600">Unit Price:</span>
                    <span className="font-bold text-forest-950">₹{unitTotal}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs mt-1">
                    <span className="text-charcoal-600">Packaging Addon:</span>
                    <span className="text-charcoal-700">₹{packagingAddon}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold text-forest-900 border-t border-cream-300 pt-1.5 mt-1.5">
                    <span>Selected Plan:</span>
                    <span className="capitalize">{customConfig.frequency} Schedule</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-3 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleCustomizerAddToCart}
                  className="flex-1 py-3.5 px-6 rounded-xl bg-forest-800 hover:bg-forest-900 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-card transition"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    Add Customized {activeCustomProduct.name} to Cart • ₹{unitTotal * customConfig.quantity}
                  </span>
                </button>

                <Link
                  to={`/products/${activeCustomProduct.id}`}
                  className="py-3.5 px-6 rounded-xl border border-cream-300 hover:bg-cream-100 text-forest-900 font-semibold text-xs sm:text-sm text-center transition"
                >
                  View Full Product Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────────────
          4. FEATURED PRODUCTS SHOWCASE WITH CATEGORY TABS
         ───────────────────────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold text-forest-700 tracking-wider uppercase">
              Farm Fresh Catalog
            </span>
            <h2 className="text-3xl font-serif font-bold text-forest-950 mt-1">
                Discover the dairy range
            </h2>
            <p className="text-sm text-charcoal-600 mt-1">
                Explore milk and dairy favourites in our demonstration catalogue. Prices and stock are sample data.
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-forest-800 hover:text-forest-900 font-semibold text-sm mt-3 md:mt-0"
          >
            <span>Browse Full Store ({MOCK_PRODUCTS.length} Items)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
          {[
            { id: 'all', label: 'All Products' },
            { id: 'milk', label: 'Milk' },
            { id: 'curd', label: 'Curd & Dahi' },
            { id: 'ghee', label: 'Vedic Ghee' },
            { id: 'butter', label: 'Butter' },
            { id: 'cheese', label: 'Cheese' },
            { id: 'sweets', label: 'Sweets & Mawa' },
            { id: 'paneer', label: 'Paneer' },
            { id: 'buttermilk', label: 'Buttermilk' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategoryTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategoryTab === tab.id
                  ? 'bg-forest-800 text-white shadow-xs'
                  : 'bg-white border border-cream-200 text-charcoal-700 hover:border-forest-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredShowcaseProducts.map((product) => (
            <div
              key={product.id}
              className="product-card bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card hover:shadow-elevated transition flex flex-col justify-between group"
            >
              <div>
                {/* Product Image */}
                <div className="relative h-48 bg-cream-100 overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="product-card-image w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex flex-col gap-1">
                    <span className="px-2 py-0.5 rounded-full bg-forest-800 text-fresh-300 text-[10px] font-bold tracking-wide">
                      Sample listing
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-0.5 rounded-full bg-white text-forest-900 text-xs font-bold flex items-center gap-1 shadow-xs" aria-label={`Sample rating ${product.rating} out of 5`}>
                      <Star className="w-3 h-3 text-gold-500 fill-gold-500" />
                      <span>{product.rating}</span>
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5">
                  <div className="text-[11px] font-semibold text-forest-700 uppercase tracking-wide">
                    {product.categoryName}
                  </div>
                  <Link
                    to={`/products/${product.id}`}
                    className="font-semibold text-forest-950 text-base mt-1 hover:text-forest-700 transition line-clamp-1 block"
                  >
                    {product.name}
                  </Link>

                  <p className="text-xs text-charcoal-600 mt-2 line-clamp-2 leading-relaxed">
                    {product.tagline}
                  </p>

                  <div className="mt-3 flex items-center justify-between text-xs text-charcoal-500">
                    <span>Pack: <strong className="text-charcoal-800">{product.unit}</strong></span>
                    <span className="text-charcoal-600 font-medium">
                      Demo stock: {product.inStock ? 'Available' : 'Unavailable'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Price & Action Buttons */}
              <div className="p-5 pt-0">
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-xl font-bold text-forest-950">₹{product.price}</span>
                  {product.mrp && product.mrp > product.price && (
                    <span className="text-xs text-charcoal-400 line-through">₹{product.mrp}</span>
                  )}
                  <span className="text-[11px] text-charcoal-500 ml-auto">Sample price</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleAddToCart(product, undefined, 'once', 1)}
                    className="w-full py-2.5 rounded-xl bg-cream-100 hover:bg-cream-200 text-forest-900 font-semibold text-xs border border-cream-300 transition"
                  >
                    Buy Once
                  </button>

                  <button
                    onClick={() => handleAddToCart(product, undefined, 'daily', 1)}
                    className="w-full py-2.5 rounded-xl bg-forest-800 hover:bg-forest-900 text-white font-semibold text-xs transition shadow-xs"
                  >
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────────────
          5. HOW IT WORKS (FOUR STREAMLINED STEPS)
         ───────────────────────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold text-forest-700 tracking-wider uppercase">
            Transparent Farm-to-Home Journey
          </span>
          <h2 className="text-3xl font-serif font-bold text-forest-950">
            How Fresh Dairy Reaches Your Kitchen
          </h2>
          <p className="text-sm text-charcoal-600">
            A simple look at the steps represented in the farm-to-home experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center font-bold text-sm mb-4 border border-forest-200">
                01
              </div>
              <h3 className="font-semibold text-base text-forest-950 mb-2">Select your products</h3>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                Browse the catalogue, compare listed variants, and choose what suits your household.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-cream-100 text-[11px] text-forest-700 font-medium">
              Review your selections
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center font-bold text-sm mb-4 border border-forest-200">
                02
              </div>
              <h3 className="font-semibold text-base text-forest-950 mb-2">Place your order</h3>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                Add products to your cart and follow the checkout steps in this demonstration experience.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-cream-100 text-[11px] text-forest-700 font-medium">
              Clear checkout steps
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center font-bold text-sm mb-4 border border-forest-200">
                03
              </div>
              <h3 className="font-semibold text-base text-forest-950 mb-2">Farm preparation</h3>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                Learn about the farm and the process through the information available on this site.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-cream-100 text-[11px] text-forest-700 font-medium">
              Explore the process
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center font-bold text-sm mb-4 border border-forest-200">
                04
              </div>
              <h3 className="font-semibold text-base text-forest-950 mb-2">Receive your order</h3>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                Check delivery availability for your PIN code. Timing and coverage are subject to confirmation.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-cream-100 text-[11px] text-forest-700 font-medium">
              Confirm local availability
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-cream-200 bg-cream-100 p-6 sm:p-10">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-forest-700">
              Farm-to-quality process
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-forest-950">
              A clear view of every step
            </h2>
            <p className="mt-3 text-sm leading-6 text-charcoal-600">
              An illustrative workflow for this demo experience, not a verified
              record or certification for a specific product or batch.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { icon: Droplets, title: 'Collection', detail: 'Milk collection overview' },
              { icon: FlaskConical, title: 'Quality review', detail: 'Inspection information' },
              { icon: Sparkles, title: 'Processing', detail: 'Preparation overview' },
              { icon: PackageCheck, title: 'Packaging', detail: 'Pack and product details' },
              { icon: Truck, title: 'Dispatch', detail: 'Delivery-area confirmation' },
            ].map(({ icon: Icon, title, detail }, index) => (
              <div key={title} className="relative rounded-2xl border border-cream-200 bg-white p-5">
                <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="text-[10px] font-bold uppercase tracking-widest text-forest-600">
                  Step {index + 1}
                </p>
                <h3 className="mt-1 text-sm font-bold text-forest-950">{title}</h3>
                <p className="mt-1 text-xs text-charcoal-600">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────────────
          6. FARM STORY & TRANSPARENT SOURCING
         ───────────────────────────────────────────────────────────────────────────── */}
      <section className="bg-forest-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold text-fresh-300 uppercase tracking-widest">
                A closer connection
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-cream-50 leading-tight">
                From Our Farm to Your Family.
              </h2>
              <p className="text-sm text-cream-200 leading-relaxed">
                We bring the farm and the everyday dairy experience closer together. Explore the products, learn about the process, and check whether service is configured for your area.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-forest-900 text-fresh-400 flex items-center justify-center shrink-0 border border-forest-800">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-white">A regional story</h4>
                    <p className="text-xs text-cream-300 leading-relaxed">
                      Discover the farm context and the people behind the Quantum Dairy Farm experience.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-forest-900 text-fresh-400 flex items-center justify-center shrink-0 border border-forest-800">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-white">A considered process</h4>
                    <p className="text-xs text-cream-300 leading-relaxed">
                      Explore the information available about dairy handling and product preparation.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-forest-900 text-fresh-400 flex items-center justify-center shrink-0 border border-forest-800">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-white">Built around connection</h4>
                    <p className="text-xs text-cream-300 leading-relaxed">
                      One platform brings customers, producers, business buyers, and delivery teams together.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/our-farm"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-fresh-600 hover:bg-fresh-500 text-white font-semibold text-xs transition"
                >
                  <span>Learn More About Our Farm</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=600&q=80"
                alt="Dairy cattle in a green pasture"
                className="w-full h-64 object-cover rounded-3xl shadow-card"
              />
              <img
                src="https://images.unsplash.com/photo-1546445317-29f4545e9d53?auto=format&fit=crop&w=600&q=80"
                alt="Cattle on a farm"
                className="w-full h-64 object-cover rounded-3xl shadow-card mt-8"
              />
              <img
                src="https://images.unsplash.com/photo-1528750997573-59b89d56f4f7?auto=format&fit=crop&w=600&q=80"
                alt="Farm work in progress"
                className="w-full h-64 object-cover rounded-3xl shadow-card -mt-8"
              />
              <img
                src="https://images.pexels.com/photos/460223/pexels-photo-460223.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Water buffalo grazing in a pasture"
                className="w-full h-64 object-cover rounded-3xl shadow-card"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────────────
          7. B2B WHOLESALE & ROLE PORTAL SHORTCUTS
         ───────────────────────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* HoReCa Card */}
          <div className="bg-white rounded-3xl p-8 border border-cream-200 shadow-card flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center mb-5 border border-amber-200">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-forest-950 mb-2">
                Hotels, Cafes & Sweet Shops
              </h3>
              <p className="text-xs text-charcoal-600 leading-relaxed mb-4">
                Explore the business ordering experience, including catalogue browsing and quote requests for eligible buyers.
              </p>
              <ul className="text-xs text-charcoal-700 space-y-1.5 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-fresh-600" />
                  <span>Quote and order workflows</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-fresh-600" />
                  <span>Business account tools</span>
                </li>
              </ul>
            </div>
            <Link
              to="/bulk-orders"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-forest-800 hover:bg-forest-900 text-white text-xs font-semibold transition"
            >
              <span>Explore Bulk Supply</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Become a Seller Card */}
          <div className="bg-white rounded-3xl p-8 border border-cream-200 shadow-card flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-forest-50 text-forest-800 flex items-center justify-center mb-5 border border-forest-200">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-forest-950 mb-2">
                Dairy Farmers & Producers
              </h3>
              <p className="text-xs text-charcoal-600 leading-relaxed mb-4">
                Producers can explore the seller portal and submit their details for consideration through the registration experience.
              </p>
              <ul className="text-xs text-charcoal-700 space-y-1.5 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-fresh-600" />
                  <span>Product and inventory management tools</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-fresh-600" />
                  <span>Order and payout views</span>
                </li>
              </ul>
            </div>
            <Link
              to="/become-a-seller"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cream-100 hover:bg-cream-200 text-forest-900 text-xs font-semibold border border-cream-300 transition"
            >
              <span>Become a Dairy Supplier</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* All Role Portals Hub Card */}
          <div className="bg-forest-900 text-white rounded-3xl p-8 border border-forest-800 shadow-card flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-forest-800 text-fresh-300 flex items-center justify-center mb-5 border border-forest-700">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-white mb-2">
                Role Management Portals
              </h3>
              <p className="text-xs text-cream-200 leading-relaxed mb-4">
                Explore role-specific dashboards for customer, business, seller, delivery, farm, and admin workflows.
              </p>
              <ul className="text-xs text-cream-300 space-y-1.5 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-fresh-400" />
                  <span>6 distinct stakeholder dashboards</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-fresh-400" />
                  <span>Instant persona switching for evaluation</span>
                </li>
              </ul>
            </div>
            <Link
              to="/portals"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-fresh-500 hover:bg-fresh-400 text-forest-950 text-xs font-bold transition shadow-sm"
            >
              <span>Open Portals Directory</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────────────
          8. SAMPLE CUSTOMER REVIEWS
         ───────────────────────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-forest-700 tracking-wider uppercase">
            Community Feedback
          </span>
          <h2 className="text-3xl font-serif font-bold text-forest-950 mt-1">
            What Our Subscribers Say
          </h2>
          <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream-200 text-charcoal-600 text-xs font-medium">
            <span>Note: Customer feedback shown below represents sample demo reviews.</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MOCK_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-gold-500 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold-500" />
                  ))}
                </div>
                <p className="text-xs text-charcoal-700 leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-cream-100 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-xs text-forest-950">{review.author}</h4>
                  <p className="text-[11px] text-charcoal-500">{review.location}</p>
                </div>
                <span className="text-[10px] text-forest-800 bg-forest-50 px-2 py-0.5 rounded font-medium">
                  {review.product}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────────────
          9. FREQUENTLY ASKED QUESTIONS
         ───────────────────────────────────────────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-bold text-forest-700 tracking-wider uppercase">
            Questions & Answers
          </span>
          <h2 className="text-3xl font-serif font-bold text-forest-950 mt-1">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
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
      </section>

      <section className="mx-4 overflow-hidden rounded-[2rem] bg-forest-800 sm:mx-6 lg:mx-auto lg:max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-6 px-6 py-10 sm:px-10 md:flex-row md:items-center md:py-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-fresh-200">
              A little closer to the farm
            </span>
            <h2 className="mt-2 font-serif text-3xl font-medium text-white sm:text-4xl">
              Make Freshness Part of Your Everyday Life.
            </h2>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-cream-100 px-5 py-3 text-sm font-bold text-forest-900 transition hover:bg-white"
            >
              Shop Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-xl border border-white/40 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────────────
          10. NEWSLETTER OPT-IN
         ───────────────────────────────────────────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-cream-200 shadow-card text-center">
          <div className="w-12 h-12 rounded-2xl bg-forest-50 text-forest-800 flex items-center justify-center mx-auto mb-4 border border-forest-200">
            <Send className="w-5 h-5" />
          </div>
          <h3 className="font-serif font-bold text-2xl text-forest-950 mb-2">
            Receive Farm Dispatches & Seasonal Offers
          </h3>
          <p className="text-xs text-charcoal-600 max-w-md mx-auto mb-6">
            Get weekly milking schedules, seasonal ghee release dates, and exclusive subscriber perks in your inbox.
          </p>

          {newsletterSubmitted ? (
            <div className="p-4 rounded-xl bg-fresh-50 text-forest-900 border border-fresh-200 text-xs font-semibold inline-block">
              Thank you. Newsletter registration is simulated in this demonstration.
            </div>
          ) : (
            <form onSubmit={handleNewsletter} className="max-w-md mx-auto space-y-3">
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full min-w-0 flex-1 px-4 py-2.5 rounded-xl border border-cream-300 text-xs text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-forest-700/30"
                />
                <button
                  type="submit"
                  className="w-full shrink-0 rounded-xl bg-forest-800 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-forest-900 sm:w-auto"
                >
                  Subscribe
                </button>
              </div>

              <label className="flex items-start gap-2 text-left cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={newsletterConsent}
                  onChange={(e) => setNewsletterConsent(e.target.checked)}
                  className="mt-0.5 rounded text-forest-800 focus:ring-forest-700"
                />
                <span className="text-[11px] text-charcoal-500 leading-tight">
                  I agree to receive Quantum Dairy Farm newsletters and service alerts. You can unsubscribe anytime.
                </span>
              </label>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
