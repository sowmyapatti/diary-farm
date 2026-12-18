import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import { PublicLayout } from './components/layout/PublicLayout';
import { CustomerLayout } from './components/layout/CustomerLayout';
import { AdminLayout } from './components/layout/AdminLayout';
import { FarmLayout } from './components/layout/FarmLayout';
import { SellerLayout } from './components/layout/SellerLayout';
import { DeliveryLayout } from './components/layout/DeliveryLayout';
import { BusinessLayout } from './components/layout/BusinessLayout';

// Public Pages
import { Home } from './pages/public/Home';
import { About } from './pages/public/About';
import { OurFarm } from './pages/public/OurFarm';
import { Products } from './pages/public/Products';
import { ProductDetail } from './pages/public/ProductDetail';
import { DeliveryAreas } from './pages/public/DeliveryAreas';
import { QualitySafety } from './pages/public/QualitySafety';
import { BulkOrders } from './pages/public/BulkOrders';
import { BecomeSeller } from './pages/public/BecomeSeller';
import { BecomeDeliveryPartner } from './pages/public/BecomeDeliveryPartner';
import { Contact } from './pages/public/Contact';
import { FAQ } from './pages/public/FAQ';
import { PortalsHub } from './pages/public/PortalsHub';
import {
  PrivacyPolicy,
  TermsOfService,
  ShippingDelivery,
  RefundCancellation,
} from './pages/public/LegalPages';

// Auth Pages
import {
  Login,
  Register,
  ForgotPassword,
  ResetPassword,
  VerifyOtp,
  AccessDenied,
} from './pages/auth/AuthPages';

// Cart & Checkout
import {
  CartPage,
  CheckoutPage,
  CheckoutSuccessPage,
} from './pages/cart/CartAndCheckout';

// Customer Pages — Enhanced Subscriptions
import { CustomerSubscriptionsEnhanced } from './pages/customer/SubscriptionManager';

// Customer Pages
import {
  CustomerDashboard,
  CustomerProfile,
  CustomerAddresses,
  CustomerOrders,
  CustomerOrderDetail,
  CustomerSubscriptions,
  CustomerPayments,
  CustomerWishlist,
  CustomerSupport,
} from './pages/customer/CustomerPages';

// Admin Pages — Enhanced
import { AdminDashboardEnhanced } from './pages/admin/AdminDashboardEnhanced';
import {
  AdminProductsEnhanced,
  AdminInventoryEnhanced,
  AdminProductionEnhanced,
  AdminOrdersEnhanced,
  AdminSubscriptionsEnhanced,
} from './pages/admin/AdminPagesEnhanced';
// Admin Pages — Customer, Seller, Delivery Management (Enhanced)
import { AdminCustomerManagement } from './pages/admin/AdminCustomerManagement';
import { AdminSellerManagement } from './pages/admin/AdminSellerManagement';
import { AdminDeliveryManagement } from './pages/admin/AdminDeliveryManagement';
import { AdminPaymentsPage, AdminRefundsPage, AdminCouponsPage, AdminReportsPage, AdminAuditLogsPage } from './pages/admin/AdminFinancePages';
import {
  AdminCategories,
  AdminDeliveryZones,
  AdminRoutes,
  AdminReviews,
  AdminSupport,
  AdminRoles,
  AdminSettings,
} from './pages/admin/AdminPages';

// Farm Pages — Enhanced
import {
  FarmDashboardEnhanced,
  FarmQualityChecksEnhanced,
  FarmWastageEnhanced,
  FarmFeedEnhanced,
} from './pages/farm/FarmPagesEnhanced';
import {
  FarmProduction,
  FarmAnimals,
  FarmBatches,
} from './pages/farm/FarmPages';
// NOTE: FarmDashboard from original file replaced by FarmDashboardEnhanced

// Delivery Pages — Enhanced
import {
  DeliveryDashboardEnhanced,
  DeliveryTasksEnhanced,
  DeliveryTaskDetailEnhanced,
  DeliveryEarningsEnhanced,
  DeliveryApplications,
  DeliveryRoutes,
  DeliveryProfile,
  DeliveryDocuments,
} from './pages/delivery/DeliveryPagesEnhanced';

// Business Pages — Enhanced
import {
  BusinessDashboardEnhanced,
  BusinessCatalogueEnhanced,
  BusinessQuotesEnhanced,
  BusinessOrdersEnhanced,
  BusinessInvoicesEnhanced,
  BusinessPaymentsEnhanced,
  BusinessProfileEnhanced,
} from './pages/business/BusinessPagesEnhanced';

// Seller Pages (existing)
import {
  SellerDashboard,
  SellerProducts,
  SellerInventory,
  SellerOrders,
  SellerPayouts,
  SellerProfile,
  SellerDocuments,
} from './pages/seller/SellerPages';

// 404
import { NotFound } from './pages/NotFound';

export const App: React.FC = () => {
  return (
    <Routes>
      {/* Public Marketing & General Storefront */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/our-farm" element={<OurFarm />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/delivery-areas" element={<DeliveryAreas />} />
        <Route path="/quality-and-safety" element={<QualitySafety />} />
        <Route path="/bulk-orders" element={<BulkOrders />} />
        <Route path="/become-a-seller" element={<BecomeSeller />} />
        <Route path="/become-a-delivery-partner" element={<BecomeDeliveryPartner />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/shipping-and-delivery" element={<ShippingDelivery />} />
        <Route path="/refund-and-cancellation" element={<RefundCancellation />} />

        <Route path="/portals" element={<PortalsHub />} />
        <Route path="/portal" element={<Navigate to="/portals" replace />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/access-denied" element={<AccessDenied />} />

        {/* Cart & Checkout */}
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/checkout/success" element={<CheckoutSuccessPage />} />
      </Route>

      {/* Customer Portal */}
      <Route path="/customer" element={<CustomerLayout />}>
        <Route index element={<Navigate to="/customer/dashboard" replace />} />
        <Route path="dashboard" element={<CustomerDashboard />} />
        <Route path="profile" element={<CustomerProfile />} />
        <Route path="addresses" element={<CustomerAddresses />} />
        <Route path="orders" element={<CustomerOrders />} />
        <Route path="orders/:id" element={<CustomerOrderDetail />} />
        <Route path="subscriptions" element={<CustomerSubscriptionsEnhanced />} />
        <Route path="payments" element={<CustomerPayments />} />
        <Route path="wishlist" element={<CustomerWishlist />} />
        <Route path="support" element={<CustomerSupport />} />
      </Route>

      {/* Administrator Portal */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboardEnhanced />} />
        <Route path="products" element={<AdminProductsEnhanced />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="inventory" element={<AdminInventoryEnhanced />} />
        <Route path="production" element={<AdminProductionEnhanced />} />
        <Route path="orders" element={<AdminOrdersEnhanced />} />
        <Route path="customers" element={<AdminCustomerManagement />} />
        <Route path="sellers" element={<AdminSellerManagement />} />
        <Route path="delivery-partners" element={<AdminDeliveryManagement />} />
        <Route path="delivery-zones" element={<AdminDeliveryZones />} />
        <Route path="routes" element={<AdminRoutes />} />
        <Route path="subscriptions" element={<AdminSubscriptionsEnhanced />} />
        <Route path="payments" element={<AdminPaymentsPage />} />
        <Route path="refunds" element={<AdminRefundsPage />} />
        <Route path="coupons" element={<AdminCouponsPage />} />
        <Route path="reviews" element={<AdminReviews />} />
        <Route path="support" element={<AdminSupport />} />
        <Route path="reports" element={<AdminReportsPage />} />
        <Route path="roles" element={<AdminRoles />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="audit-logs" element={<AdminAuditLogsPage />} />
      </Route>

      {/* Farm Operations Portal */}
      <Route path="/farm" element={<FarmLayout />}>
        <Route index element={<Navigate to="/farm/dashboard" replace />} />
        <Route path="dashboard" element={<FarmDashboardEnhanced />} />
        <Route path="production" element={<FarmProduction />} />
        <Route path="animals" element={<FarmAnimals />} />
        <Route path="feed" element={<FarmFeedEnhanced />} />
        <Route path="quality-checks" element={<FarmQualityChecksEnhanced />} />
        <Route path="batches" element={<FarmBatches />} />
        <Route path="wastage" element={<FarmWastageEnhanced />} />
      </Route>

      {/* Seller & Producer Portal */}
      <Route path="/seller" element={<SellerLayout />}>
        <Route index element={<Navigate to="/seller/dashboard" replace />} />
        <Route path="dashboard" element={<SellerDashboard />} />
        <Route path="products" element={<SellerProducts />} />
        <Route path="inventory" element={<SellerInventory />} />
        <Route path="orders" element={<SellerOrders />} />
        <Route path="payouts" element={<SellerPayouts />} />
        <Route path="profile" element={<SellerProfile />} />
        <Route path="documents" element={<SellerDocuments />} />
      </Route>

      {/* Delivery Partner Portal */}
      <Route path="/delivery" element={<DeliveryLayout />}>
        <Route index element={<Navigate to="/delivery/dashboard" replace />} />
        <Route path="dashboard" element={<DeliveryDashboardEnhanced />} />
        <Route path="applications" element={<DeliveryApplications />} />
        <Route path="tasks" element={<DeliveryTasksEnhanced />} />
        <Route path="tasks/:id" element={<DeliveryTaskDetailEnhanced />} />
        <Route path="routes" element={<DeliveryRoutes />} />
        <Route path="earnings" element={<DeliveryEarningsEnhanced />} />
        <Route path="profile" element={<DeliveryProfile />} />
        <Route path="documents" element={<DeliveryDocuments />} />
      </Route>

      {/* Business Buyer Portal */}
      <Route path="/business" element={<BusinessLayout />}>
        <Route index element={<Navigate to="/business/dashboard" replace />} />
        <Route path="dashboard" element={<BusinessDashboardEnhanced />} />
        <Route path="catalogue" element={<BusinessCatalogueEnhanced />} />
        <Route path="quotes" element={<BusinessQuotesEnhanced />} />
        <Route path="orders" element={<BusinessOrdersEnhanced />} />
        <Route path="invoices" element={<BusinessInvoicesEnhanced />} />
        <Route path="payments" element={<BusinessPaymentsEnhanced />} />
        <Route path="profile" element={<BusinessProfileEnhanced />} />
      </Route>

      {/* Catch-all 404 Route */}
      <Route element={<PublicLayout />}>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

