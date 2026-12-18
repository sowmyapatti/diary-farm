import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Star,
  ShieldCheck,
  Truck,
  Droplets,
  CalendarCheck,
  CheckCircle2,
  ArrowLeft,
  Clock,
  Sparkles,
  AlertTriangle,
  Info,
  Check,
  Zap,
} from 'lucide-react';
import { MOCK_PRODUCTS } from '../../mock/data';
import { useCart } from '../../context/CartContext';
import { useNotification } from '../../context/NotificationContext';
import { DeliveryFrequency, ProductVariant } from '../../types';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Find by id or slug
  const product =
    MOCK_PRODUCTS.find((p) => p.id === id || p.slug === id) || MOCK_PRODUCTS[0];

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [purchaseType, setPurchaseType] = useState<'once' | 'subscription'>(
    product.subscriptionEligibility ? 'subscription' : 'once'
  );
  const [frequency, setFrequency] = useState<DeliveryFrequency>('daily');
  const [selectedImage, setSelectedImage] = useState(0);

  const { addToCart } = useCart();
  const { showToast } = useNotification();

  const handleVariantChange = (v: ProductVariant) => {
    setSelectedVariant(v);
    if (quantity > v.stockCount) {
      setQuantity(Math.max(1, v.stockCount));
    }
  };

  const handleAddToCart = () => {
    const res = addToCart(
      product,
      quantity,
      purchaseType === 'subscription' ? frequency : 'once',
      selectedVariant
    );

    if (res.success) {
      showToast(
        purchaseType === 'subscription'
          ? `Subscribed to ${quantity}x ${product.name} (${selectedVariant.name} - ${frequency})`
          : `Added ${quantity}x ${product.name} (${selectedVariant.name}) to cart`,
        'success'
      );
    } else {
      showToast(res.message || 'Could not add to cart', 'error');
    }
  };

  const handleBuyNow = () => {
    const res = addToCart(product, quantity, 'once', selectedVariant);
    if (res.success) {
      navigate('/checkout');
    } else {
      showToast(res.message || 'Could not proceed to checkout', 'error');
    }
  };

  const maxAvailable = selectedVariant.stockCount;
  const isOutOfStock = !selectedVariant.inStock || maxAvailable <= 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Sample Data Disclaimer */}
      <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-amber-900 text-xs flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>Sample listing:</strong> Product descriptions, specifications, reviews, stock, and prices are illustrative demo data. They are not verified product claims or a live offer for sale.
          </span>
        </div>
        <span className="font-mono text-[10px] text-amber-900 font-bold bg-white px-2 py-0.5 rounded border border-amber-300">
          ID: {product.id}
        </span>
      </div>

      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-charcoal-500">
        <Link to="/" className="hover:text-forest-900 transition">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-forest-900 transition">Products</Link>
        <span>/</span>
        <span className="text-forest-900 font-semibold">{product.name}</span>
      </nav>

      {/* Main Product Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Product Images */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-square rounded-3xl overflow-hidden bg-cream-100 border border-cream-200 shadow-card relative">
            <img
              src={product.images[selectedImage] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute top-4 left-4 bg-forest-950/80 backdrop-blur-xs text-white px-3 py-1 rounded-full text-xs font-mono font-bold">
              {product.id}
            </div>
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition ${
                    selectedImage === idx
                      ? 'border-forest-700 shadow-xs'
                      : 'border-cream-200 hover:border-cream-300'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Delivery & Provenance Card */}
          <div className="bg-cream-100/70 rounded-2xl p-4 border border-cream-300 text-xs text-charcoal-700 space-y-2">
            <div className="flex items-center gap-2 font-semibold text-forest-950">
              <Droplets className="w-4 h-4 text-forest-700" />
              <span>Sample product information</span>
            </div>
            <p className="leading-relaxed">
              Example origin: <strong className="text-forest-900">{product.farmOrigin}</strong>. This information is part of the demo catalogue and is not independently verified.
            </p>
            <p className="text-[11px] text-charcoal-500 pt-1 border-t border-cream-200">
              <strong>Sample delivery details:</strong> {product.deliveryRestrictions}
            </p>
          </div>
        </div>

        {/* Right: Pricing, Variants, and Action Forms */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-50 text-forest-800 text-xs font-semibold border border-forest-200">
                <Sparkles className="w-3.5 h-3.5 text-forest-700" />
                <span>{product.categoryName}</span>
              </span>
              <span className="text-xs font-mono text-charcoal-400">Slug: {product.slug}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-forest-950">
              {product.name}
            </h1>
            {product.teluguName && (
              <p className="text-sm font-sans text-charcoal-500 mt-1">{product.teluguName}</p>
            )}

            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-ce55nter gap-1 text-gold-500">
                <Star className="w-4 h-4 fill-gold-500" />
                <span className="font-bold text-xs text-charcoal-800">{product.rating}</span>
              </div>
              <span className="text-xs text-charcoal-400">•</span>
              <span className="text-xs text-charcoal-600">{product.reviewCount} sample reviews</span>
              <span className="text-xs text-charcoal-400">•</span>
              <span className={`text-xs font-bold ${isOutOfStock ? 'text-red-600' : 'text-fresh-700'}`}>
                {isOutOfStock ? 'Demo stock: unavailable' : `Demo stock: ${maxAvailable} units`}
              </span>
            </div>
          </div>

          {/* Pricing & Comparison */}
          <div className="flex items-baseline gap-3 pb-4 border-b border-cream-200">
            <span className="text-3xl font-bold text-forest-950">₹{selectedVariant.price}</span>
            {selectedVariant.mrp && selectedVariant.mrp > selectedVariant.price && (
              <span className="text-base text-charcoal-400 line-through">₹{selectedVariant.mrp}</span>
            )}
            <span className="text-xs text-charcoal-600 bg-cream-100 px-2.5 py-1 rounded-lg">
              Pack: {selectedVariant.unit}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed">
            {product.description}
          </p>

          {/* Variant Selection */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-charcoal-800 block">
              Select Pack Size & Unit:
            </label>
            <div className="grid grid-cols-2 gap-3">
              {product.variants.map((variant) => (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => handleVariantChange(variant)}
                  className={`p-3 rounded-2xl border text-left transition ${
                    selectedVariant.id === variant.id
                      ? 'border-forest-700 bg-forest-50 text-forest-950 ring-2 ring-forest-700/20'
                      : 'border-cream-300 hover:border-cream-400 text-charcoal-700 bg-white'
                  }`}
                >
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span>{variant.name}</span>
                    <span>₹{variant.price}</span>
                  </div>
                  <span className="text-[11px] text-charcoal-500 block mt-1">
                    {variant.inStock ? `Demo stock: ${variant.stockCount}` : 'Demo stock unavailable'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Buying Mode (One-Time vs Subscription) */}
          <div className="bg-white rounded-3xl p-5 border border-cream-200 shadow-card space-y-4">
            <h3 className="font-semibold text-xs text-forest-950 uppercase tracking-wider">
              Delivery Schedule Preference:
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPurchaseType('once')}
                className={`p-3 rounded-xl border text-left transition ${
                  purchaseType === 'once'
                    ? 'border-forest-700 bg-forest-50/70 text-forest-950 ring-2 ring-forest-700/20'
                    : 'border-cream-300 hover:border-cream-400 text-charcoal-700'
                }`}
              >
                <div className="font-semibold text-xs">Buy Once</div>
                <p className="text-[11px] text-charcoal-500 mt-0.5">Single delivery tomorrow morning.</p>
              </button>

              <button
                type="button"
                disabled={!product.subscriptionEligibility}
                onClick={() => setPurchaseType('subscription')}
                className={`p-3 rounded-xl border text-left transition ${
                  !product.subscriptionEligibility
                    ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                    : purchaseType === 'subscription'
                    ? 'border-forest-700 bg-forest-50/70 text-forest-950 ring-2 ring-forest-700/20'
                    : 'border-cream-300 hover:border-cream-400 text-charcoal-700'
                }`}
              >
                <div className="font-semibold text-xs flex items-center justify-between">
                  <span>Recurring Subscription</span>
                  {product.subscriptionEligibility && <Check className="w-3.5 h-3.5 text-forest-700" />}
                </div>
                <p className="text-[11px] text-charcoal-500 mt-0.5">
                  {product.subscriptionEligibility
                    ? 'Sample subscription schedule. Availability and timing require confirmation.'
                    : 'Not available for daily recurring subscription.'}
                </p>
              </button>
            </div>

            {/* If subscription, show frequency buttons */}
            {purchaseType === 'subscription' && product.subscriptionEligibility && (
              <div className="space-y-2 pt-2 border-t border-cream-200">
                <label className="text-xs font-semibold text-charcoal-700">Delivery Frequency:</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Daily', value: 'daily' },
                    { label: 'Alternate Days', value: 'alternate' },
                    { label: 'Mon / Wed / Fri', value: 'custom' },
                  ].map((freq) => (
                    <button
                      key={freq.value}
                      type="button"
                      onClick={() => setFrequency(freq.value as any)}
                      className={`py-2 px-3 rounded-xl text-xs font-medium border text-center transition ${
                        frequency === freq.value
                          ? 'bg-forest-800 text-white border-forest-800 font-semibold'
                          : 'bg-white hover:bg-cream-100 text-charcoal-700 border-cream-300'
                      }`}
                    >
                      {freq.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector & Stock Constraint */}
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-charcoal-700">Select Quantity:</span>
                <span className="text-[11px] text-charcoal-500">Max limit: {maxAvailable}</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-cream-300 rounded-xl bg-white p-1">
                  <button
                    type="button"
                    disabled={quantity <= 1 || isOutOfStock}
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-charcoal-600 hover:bg-cream-100 font-bold disabled:opacity-40"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-bold text-sm text-forest-950">{quantity}</span>
                  <button
                    type="button"
                    disabled={quantity >= maxAvailable || isOutOfStock}
                    onClick={() => {
                      if (quantity < maxAvailable) {
                        setQuantity(quantity + 1);
                      } else {
                        showToast(`Only ${maxAvailable} units in stock.`, 'info');
                      }
                    }}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-charcoal-600 hover:bg-cream-100 font-bold disabled:opacity-40"
                  >
                    +
                  </button>
                </div>

                <span className="text-xs font-semibold text-forest-900">
                  Total: ₹{selectedVariant.price * quantity}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-cream-200">
              <button
                type="button"
                disabled={isOutOfStock}
                onClick={handleAddToCart}
                className={`py-3 px-4 rounded-xl font-semibold text-xs transition border flex items-center justify-center gap-1.5 ${
                  !isOutOfStock
                    ? 'bg-cream-100 hover:bg-cream-200 text-forest-900 border-cream-300'
                    : 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                }`}
              >
                <span>Add to Cart</span>
              </button>

              <button
                type="button"
                disabled={isOutOfStock}
                onClick={handleBuyNow}
                className={`py-3 px-4 rounded-xl font-semibold text-xs transition shadow-card flex items-center justify-center gap-1.5 ${
                  !isOutOfStock
                    ? 'bg-forest-800 hover:bg-forest-900 text-white'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                <Zap className="w-4 h-4" />
                <span>Buy Now</span>
              </button>
            </div>
          </div>

          {/* Handling & Storage Details */}
          <div className="bg-cream-50 p-4 rounded-2xl border border-cream-200 text-xs space-y-2">
            <h4 className="font-semibold text-forest-950">Handling & Cold Chain Criteria:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-charcoal-600 text-[11px]">
              <div><strong>Storage:</strong> {product.storageInstructions}</div>
              <div><strong>Shelf Life:</strong> {product.shelfLife}</div>
              <div><strong>Origin:</strong> {product.farmOrigin}</div>
              <div><strong>Active Status:</strong> {product.isActive ? 'Active Catalogue' : 'Inactive'}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
