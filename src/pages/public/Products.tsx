import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Filter,
  Star,
  CheckCircle2,
  ArrowUpDown,
  Droplets,
  Clock,
  Sparkles,
  ShoppingBag,
  Zap,
  ShieldCheck,
  AlertCircle,
  Heart,
  Eye,
  X,
} from 'lucide-react';
import { MOCK_PRODUCTS } from '../../mock/data';
import { useCart } from '../../context/CartContext';
import { useNotification } from '../../context/NotificationContext';
import { ProductCategory, Product, ProductVariant } from '../../types';
import { readSavedProductIds, writeSavedProductIds } from '../../utils/savedProducts';

export const Products: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category') || 'all';

  const [searchTerm, setSearchTerm] = useState('');
  const [filterSubscriptionOnly, setFilterSubscriptionOnly] = useState(false);
  const [filterInStockOnly, setFilterInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [savedProductIds, setSavedProductIds] = useState<string[]>(
    () => readSavedProductIds() ?? MOCK_PRODUCTS.slice(3, 6).map((product) => product.id)
  );
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const { addToCart } = useCart();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  useEffect(() => {
    writeSavedProductIds(savedProductIds);
  }, [savedProductIds]);

  const closeQuickView = useCallback(() => setQuickViewProduct(null), []);

  useEffect(() => {
    if (!quickViewProduct) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeQuickView();
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [quickViewProduct, closeQuickView]);

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'milk', label: 'Milk' },
    { id: 'curd', label: 'Curd & Dahi' },
    { id: 'ghee', label: 'Vedic Ghee' },
    { id: 'butter', label: 'Butter' },
    { id: 'cheese', label: 'Cheese' },
    { id: 'sweets', label: 'Sweets & Mawa' },
    { id: 'paneer', label: 'Paneer' },
    { id: 'buttermilk', label: 'Buttermilk' },
    { id: 'other', label: 'Bulk Commercial' },
  ];

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (product.teluguName && product.teluguName.includes(searchTerm));
      const matchesSubscription = !filterSubscriptionOnly || product.subscriptionEligibility;
      const matchesInStock = !filterInStockOnly || product.inStock;

      return matchesCategory && matchesSearch && matchesSubscription && matchesInStock && product.isActive;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [selectedCategory, searchTerm, filterSubscriptionOnly, filterInStockOnly, sortBy]);

  const handleAddToCart = (product: Product, variant: ProductVariant, quantity = 1) => {
    const res = addToCart(product, quantity, 'once', variant);
    if (res.success) {
      showToast(`Added ${quantity}x ${product.name} (${variant.name}) to cart`, 'success');
    } else {
      showToast(res.message || 'Cannot add to cart', 'error');
    }
  };

  const handleBuyNow = (product: Product, variant: ProductVariant, quantity = 1) => {
    const res = addToCart(product, quantity, 'once', variant);
    if (res.success) {
      navigate('/checkout');
    } else {
      showToast(res.message || 'Cannot proceed to checkout', 'error');
    }
  };

  const toggleSavedProduct = (product: Product) => {
    const isSaved = savedProductIds.includes(product.id);
    setSavedProductIds((current) =>
      isSaved ? current.filter((id) => id !== product.id) : [...current, product.id]
    );
    showToast(
      isSaved ? 'Removed from saved items' : 'Added to saved items',
      isSaved ? 'info' : 'success'
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Sample Data Notice Banner */}
      <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-amber-900 text-xs flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>Sample Demonstration Data:</strong> Product listings, pack units, and stock quantities reflect simulated catalogue data. Specifications reflect configured handling criteria without unverified claims.
          </span>
        </div>
        <span className="hidden sm:inline-block px-2.5 py-0.5 rounded bg-white text-amber-900 font-mono text-[10px] font-bold border border-amber-300">
          DEMO CATALOGUE
        </span>
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-cream-200">
        <div>
          <span className="text-xs font-bold text-forest-700 tracking-wider uppercase font-mono">
            Farm-to-Doorstep Catalogue
          </span>
          <h1 className="text-3xl font-serif font-bold text-forest-950 mt-1">
            Dairy Products & Cold Chain Essentials
          </h1>
          <p className="text-xs text-charcoal-600 mt-1">
            Browse whole cow and buffalo milk, fresh set curd, spiced buttermilk, malai paneer, and artisanal ghee.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-3 text-charcoal-400" />
          <input
            type="text"
            placeholder="Search by name, ID or type..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-cream-300 text-xs bg-white text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-forest-700/30"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 w-full">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const count =
              cat.id === 'all'
                ? MOCK_PRODUCTS.length
                : MOCK_PRODUCTS.filter((p) => p.category === cat.id).length;

            return (
              <button
                key={cat.id}
                onClick={() => {
                  if (cat.id === 'all') {
                    searchParams.delete('category');
                  } else {
                    searchParams.set('category', cat.id);
                  }
                  setSearchParams(searchParams);
                }}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-forest-800 text-white shadow-sm'
                    : 'bg-white hover:bg-cream-100 text-charcoal-700 border border-cream-300'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive ? 'bg-forest-700 text-cream-100' : 'bg-cream-100 text-charcoal-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Sub-Filters and Sort Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3 flex-wrap">
            <label className="flex items-center gap-2 cursor-pointer bg-white px-3 py-1.5 rounded-xl border border-cream-300">
              <input
                type="checkbox"
                checked={filterSubscriptionOnly}
                onChange={(e) => setFilterSubscriptionOnly(e.target.checked)}
                className="rounded text-forest-800 focus:ring-forest-700"
              />
              <span className="font-medium text-charcoal-700">Eligible for Daily Subscription</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer bg-white px-3 py-1.5 rounded-xl border border-cream-300">
              <input
                type="checkbox"
                checked={filterInStockOnly}
                onChange={(e) => setFilterInStockOnly(e.target.checked)}
                className="rounded text-forest-800 focus:ring-forest-700"
              />
              <span className="font-medium text-charcoal-700">In-Stock Only</span>
            </label>
          </div>

          <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-cream-300">
            <ArrowUpDown className="w-3.5 h-3.5 text-charcoal-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent font-medium text-charcoal-700 focus:outline-none cursor-pointer text-xs"
            >
              <option value="featured">Featured First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-cream-200 shadow-card">
          <Droplets className="w-12 h-12 text-charcoal-300 mx-auto mb-3" />
          <h3 className="font-semibold text-charcoal-800 text-base">No products found</h3>
          <p className="text-xs text-charcoal-500 mt-1 max-w-sm mx-auto">
            Try adjusting your search query or selecting a different category filter.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setFilterSubscriptionOnly(false);
              setFilterInStockOnly(false);
              searchParams.delete('category');
              setSearchParams(searchParams);
            }}
            className="mt-4 px-4 py-2 bg-forest-800 text-white rounded-xl text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const defaultVariant = product.variants[0];
            return (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onBuyNow={handleBuyNow}
                onQuickView={() => setQuickViewProduct(product)}
                isWishlisted={savedProductIds.includes(product.id)}
                onToggleWishlist={() => toggleSavedProduct(product)}
              />
            );
          })}
        </div>
      )}
      {quickViewProduct && (
        <ProductQuickView
          product={quickViewProduct}
          isWishlisted={savedProductIds.includes(quickViewProduct.id)}
          onClose={closeQuickView}
          onAddToCart={handleAddToCart}
          onToggleWishlist={() => toggleSavedProduct(quickViewProduct)}
        />
      )}
    </div>
  );
};

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, variant: ProductVariant, quantity?: number) => void;
  onBuyNow: (product: Product, variant: ProductVariant, quantity?: number) => void;
  onQuickView: () => void;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onBuyNow,
  onQuickView,
  isWishlisted,
  onToggleWishlist,
}) => {
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);
  const [quantity, setQuantity] = useState(1);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];

  return (
    <article className="product-card bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-card flex flex-col justify-between group">
      <div>
        {/* Image & Top Tags */}
        <div className="relative h-52 bg-cream-100 overflow-hidden">
          <Link to={`/products/${product.id}`} className="block h-full">
            <img
              src={product.images[0]}
              alt={product.name}
              className="product-card-image w-full h-full object-cover"
            />
          </Link>
          <div className="absolute top-3 left-3 flex flex-col gap-1">
            <span className="px-2 py-0.5 rounded-full bg-forest-800 text-fresh-300 text-[10px] font-bold font-mono">
              {product.id}
            </span>
            {product.subscriptionEligibility && (
              <span className="px-2 py-0.5 rounded-full bg-white/95 text-forest-900 text-[10px] font-semibold flex items-center gap-1 shadow-xs">
                <Clock className="w-3 h-3 text-forest-700" />
                <span>Subscription Eligible</span>
              </span>
            )}
          </div>
          <div className="absolute top-3 right-3">
            <span className="px-2 py-0.5 rounded-full bg-white text-forest-900 text-xs font-bold flex items-center gap-1 shadow-xs">
              <Star className="w-3 h-3 text-gold-500 fill-gold-500" />
              <span>{product.rating}</span>
            </span>
          </div>
          <div className="absolute bottom-3 right-3 flex gap-2">
            <button
              type="button"
              onClick={onQuickView}
              aria-label={`Quick view ${product.name}`}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-forest-900 shadow-card hover:bg-white"
            >
              <Eye className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onToggleWishlist}
              aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
              aria-pressed={isWishlisted}
              className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-card hover:bg-white ${
                isWishlisted ? 'text-rose-600' : 'text-forest-900'
              }`}
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-center justify-between text-[10px] font-semibold text-forest-700 uppercase tracking-wider">
            <span>{product.categoryName}</span>
            <span className={activeVariant.inStock ? 'text-fresh-700' : 'text-red-600'}>
              {activeVariant.inStock ? `${activeVariant.stockCount} in stock` : 'Out of Stock'}
            </span>
          </div>

          <Link
            to={`/products/${product.id}`}
            className="font-semibold text-forest-950 text-base mt-1 group-hover:text-forest-700 transition line-clamp-1 block"
          >
            {product.name}
          </Link>
          {product.teluguName && (
            <p className="text-xs text-charcoal-500 font-sans mt-0.5">{product.teluguName}</p>
          )}

          <p className="text-xs text-charcoal-600 mt-2 line-clamp-2 leading-relaxed">
            {product.description}
          </p>

          {/* Variants Selector */}
          {product.variants.length > 1 && (
            <div className="mt-3 pt-3 border-t border-cream-100">
              <span className="text-[11px] font-semibold text-charcoal-600 block mb-1.5">
                Pack Variant:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {product.variants.map((variant) => (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedVariantId(variant.id);
                      setQuantity((current) => Math.min(current, Math.max(variant.stockCount, 1)));
                    }}
                    aria-pressed={selectedVariantId === variant.id}
                    className={`px-2 py-1 rounded-lg text-[11px] font-medium transition border ${
                      selectedVariantId === variant.id
                        ? 'bg-forest-800 text-white border-forest-800 font-semibold'
                        : 'bg-cream-50 hover:bg-cream-100 text-charcoal-700 border-cream-200'
                    }`}
                  >
                    {variant.unit}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Delivery & Storage criteria */}
          <div className="mt-3 p-2 bg-cream-50 rounded-xl text-[10px] text-charcoal-500 space-y-1">
            <p><strong>Storage:</strong> {product.storageInstructions}</p>
            <p><strong>Shelf Life:</strong> {product.shelfLife}</p>
          </div>
        </div>
      </div>

      {/* Pricing & Actions */}
      <div className="p-5 pt-0">
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-xl font-bold text-forest-950">₹{activeVariant.price}</span>
          {activeVariant.mrp && activeVariant.mrp > activeVariant.price && (
            <span className="text-xs text-charcoal-400 line-through">₹{activeVariant.mrp}</span>
          )}
          <span className="text-[11px] text-charcoal-500 ml-auto">{activeVariant.unit}</span>
        </div>

        <div className="mb-3 flex items-center justify-between">
          <span className="text-[11px] font-medium text-charcoal-600">Quantity</span>
          <div className="flex items-center rounded-lg border border-cream-200 bg-cream-50">
            <button
              type="button"
              aria-label={`Decrease ${product.name} quantity`}
              disabled={quantity <= 1}
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              className="h-8 w-8 rounded-l-lg text-forest-800 hover:bg-cream-100 disabled:opacity-40"
            >
              −
            </button>
            <span aria-live="polite" className="min-w-8 text-center text-xs font-semibold text-forest-950">
              {quantity}
            </span>
            <button
              type="button"
              aria-label={`Increase ${product.name} quantity`}
              disabled={!activeVariant.inStock || quantity >= activeVariant.stockCount}
              onClick={() => setQuantity((current) => Math.min(activeVariant.stockCount, current + 1))}
              className="h-8 w-8 rounded-r-lg text-forest-800 hover:bg-cream-100 disabled:opacity-40"
            >
              +
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled={!activeVariant.inStock}
            onClick={() => onAddToCart(product, activeVariant, quantity)}
            className={`py-2 rounded-xl font-semibold text-xs transition border ${
              activeVariant.inStock
                ? 'bg-cream-100 hover:bg-cream-200 text-forest-900 border-cream-300'
                : 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
            }`}
          >
            Add to Cart
          </button>

          <button
            type="button"
            disabled={!activeVariant.inStock}
            onClick={() => onBuyNow(product, activeVariant, quantity)}
            className={`py-2 rounded-xl font-semibold text-xs transition shadow-xs ${
              activeVariant.inStock
                ? 'bg-forest-800 hover:bg-forest-900 text-white'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Buy Now
          </button>
        </div>
      </div>
    </article>
  );
};

interface ProductQuickViewProps {
  product: Product;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant, quantity?: number) => void;
  onToggleWishlist: () => void;
}

const ProductQuickView: React.FC<ProductQuickViewProps> = ({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
}) => {
  const [variant, setVariant] = useState(product.variants[0]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    document.getElementById('product-quick-view-close')?.focus();
  }, []);

  return (
    <div
      className="quick-view-backdrop fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-forest-950/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-quick-view-title"
        className="quick-view-panel relative my-auto grid w-full max-w-3xl overflow-hidden rounded-3xl border border-cream-200 bg-white shadow-elevated md:grid-cols-2"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          id="product-quick-view-close"
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-charcoal-700 shadow-card hover:bg-white"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="min-h-64 bg-cream-100 md:min-h-full">
          <img src={product.images[0]} alt={product.name} className="h-full max-h-96 w-full object-cover md:max-h-full" />
        </div>
        <div className="flex flex-col p-6 sm:p-8">
          <span className="text-[11px] font-bold uppercase tracking-wider text-forest-700">
            {product.categoryName}
          </span>
          <h2 id="product-quick-view-title" className="mt-2 font-serif text-2xl font-bold text-forest-950">
            {product.name}
          </h2>
          <p className="mt-2 text-sm leading-6 text-charcoal-600">{product.description}</p>
          <p className="mt-4 text-2xl font-bold text-forest-950">₹{variant.price}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {product.variants.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={variant.id === option.id}
                onClick={() => {
                  setVariant(option);
                  setQuantity((current) => Math.min(current, Math.max(option.stockCount, 1)));
                }}
                className={`rounded-lg border px-3 py-2 text-xs font-semibold ${
                  variant.id === option.id
                    ? 'border-forest-800 bg-forest-800 text-white'
                    : 'border-cream-300 bg-cream-50 text-charcoal-700 hover:bg-cream-100'
                }`}
              >
                {option.unit}
              </button>
            ))}
          </div>
          <p className={`mt-4 text-xs font-semibold ${variant.inStock ? 'text-fresh-700' : 'text-red-600'}`}>
            {variant.inStock ? `${variant.stockCount} in stock` : 'Out of stock'}
          </p>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-xs font-medium text-charcoal-600">Quantity</span>
            <div className="flex items-center rounded-lg border border-cream-200 bg-cream-50">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
                onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                className="h-8 w-8 rounded-l-lg text-forest-800 hover:bg-cream-100 disabled:opacity-40"
              >
                −
              </button>
              <span aria-live="polite" className="min-w-8 text-center text-xs font-semibold text-forest-950">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                disabled={!variant.inStock || quantity >= variant.stockCount}
                onClick={() => setQuantity((current) => Math.min(variant.stockCount, current + 1))}
                className="h-8 w-8 rounded-r-lg text-forest-800 hover:bg-cream-100 disabled:opacity-40"
              >
                +
              </button>
            </div>
          </div>
          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            <button
              type="button"
              disabled={!variant.inStock}
              onClick={() => onAddToCart(product, variant, quantity)}
              className="flex-1 rounded-xl bg-forest-800 px-4 py-3 text-sm font-bold text-white hover:bg-forest-900 disabled:bg-charcoal-200 disabled:text-charcoal-500"
            >
              Add to cart · ₹{variant.price * quantity}
            </button>
            <button
              type="button"
              onClick={onToggleWishlist}
              aria-pressed={isWishlisted}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className={`flex h-11 w-11 items-center justify-center rounded-xl border border-cream-300 ${
                isWishlisted ? 'text-rose-600' : 'text-forest-800'
              }`}
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>
          <Link to={`/products/${product.id}`} onClick={onClose} className="mt-4 text-center text-xs font-semibold text-forest-800 hover:text-forest-950">
            View full product details
          </Link>
        </div>
      </section>
    </div>
  );
};
