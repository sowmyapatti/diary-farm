export type UserRole = 
  | 'guest'
  | 'customer'
  | 'admin'
  | 'farm_manager'
  | 'seller'
  | 'delivery_partner'
  | 'business_buyer';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  businessName?: string;
  gstin?: string;
  assignedZone?: string;
  memberSince: string;
  preferences?: {
    whatsappUpdates: boolean;
    smsAlerts: boolean;
    doorstepBagProvided: boolean;
  };
}

export type ProductCategory = 
  | 'milk'
  | 'curd'
  | 'buttermilk'
  | 'paneer'
  | 'ghee'
  | 'butter'
  | 'cheese'
  | 'sweets'
  | 'other';

export interface ProductVariant {
  id: string;
  name: string; // e.g. "500 ml Pouch", "1 Liter Glass Bottle"
  unit: string;
  price: number;
  mrp?: number;
  stockCount: number;
  inStock: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  teluguName?: string;
  category: ProductCategory;
  categoryName: string;
  tagline: string;
  description: string;
  price: number; // default/base variant selling price
  mrp?: number;  // optional comparison price
  unit: string;  // default variant unit description
  variants: ProductVariant[];
  stockStatus: 'in_stock' | 'low_stock' | 'out_of_stock';
  availableQuantity: number;
  inStock: boolean;
  images: string[];
  storageInstructions: string;
  shelfLife: string;
  deliveryRestrictions: string;
  subscriptionEligibility: boolean;
  isActive: boolean;
  farmOrigin: string; // e.g. "Chevella Dairy Cluster, Rangareddy"
  fatContent?: string;
  snfContent?: string;
  rating: number;
  reviewCount: number;
  isFeatured?: boolean;
  features?: string[];
}

export type DeliveryFrequency = 'once' | 'daily' | 'alternate' | 'custom';

export interface CartItem {
  product: Product;
  selectedVariant: ProductVariant;
  quantity: number;
  frequency: DeliveryFrequency;
  customDays?: string[]; // e.g. ['Mon', 'Wed', 'Fri']
  startDate?: string;
}

export interface Subscription {
  id: string;
  customerId: string;
  product: Product;
  selectedVariant: ProductVariant;
  quantity: number;
  frequency: DeliveryFrequency;
  customDays?: string[];
  startDate: string;
  nextDeliveryDate: string;
  status: 'pending' | 'active' | 'paused' | 'cancelled' | 'completed';
  deliverySlot: string; // e.g., "Early Morning (5:30 AM - 7:30 AM)"
  deliveryDays?: string[]; // permitted delivery days e.g. ['Mon','Wed','Fri']
  addressId: string;
  paymentMethod: string;
  monthlyEstimate: number;
  historyCount: number;
  pausedAt?: string;
  cancelledAt?: string;
  skippedDates?: string[];
  upcomingDates?: string[];
  cancellationReason?: string;
}

export interface Address {
  id: string;
  label: 'Home' | 'Office' | 'Farm/Shop' | 'Other';
  recipientName: string;
  phone: string;
  street: string;
  apartment?: string;
  landmark?: string;
  pincode: string;
  area: string;
  city: string;
  state: string;
  isDefault?: boolean;
}

export type OrderStatus = 
  | 'pending_confirmation'
  | 'confirmed'
  | 'preparing'
  | 'ready_for_dispatch'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'
  | 'delivery_failed'
  // legacy aliases kept for backward compat
  | 'placed'
  | 'packed';

export type PaymentMethodType = 'cod' | 'upi' | 'gateway';

export interface TrackingStep {
  title: string;
  description: string;
  timestamp: string;
  completed: boolean;
  current?: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  items: {
    product: Product;
    variant: ProductVariant;
    quantity: number;
    price: number;
    frequency?: string;
  }[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  discount: number;
  total: number;
  deliveryAddress: Address;
  deliverySlot: string;
  deliveryDate: string;
  deliveryInstructions?: string;
  paymentMethod: PaymentMethodType;
  paymentMethodLabel: string;
  paymentStatus: 'paid' | 'pending' | 'failed' | 'refunded';
  status: OrderStatus;
  createdAt: string;
  isSubscriptionOrder?: boolean;
  trackingSteps: TrackingStep[];
  deliveryPartnerId?: string;
  deliveryPartnerName?: string;
  deliveryPartnerPhone?: string;
}

export interface PaymentTransaction {
  id: string;
  orderId: string;
  orderNumber: string;
  date: string;
  amount: number;
  method: string;
  status: 'Successful' | 'Pending' | 'Refunded';
  referenceId: string;
}

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  subject: string;
  category: string;
  message: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  createdAt: string;
  updatedAt: string;
  responses?: {
    sender: 'user' | 'support';
    text: string;
    timestamp: string;
  }[];
}

export interface DeliveryZone {
  pincode: string;
  areaName: string;
  mandal: string;
  district: string;
  city: string;
  hub: string;
  status: 'serviceable' | 'coming_soon' | 'not_serviceable';
  morningSlotAvailable: boolean;
  eveningSlotAvailable: boolean;
  standardCutoff: string;
  minOrder: number;
}

// Farm Operations Types
export interface CattleRecord {
  tagId: string;
  name: string;
  breed: 'Gir Cow' | 'Sahiwal Cow' | 'Murrah Buffalo' | 'Jaffrabadi' | 'Crossbred HF';
  type: 'Cow' | 'Buffalo';
  ageYears: number;
  lactationPhase: 'Early (Peak)' | 'Mid' | 'Late' | 'Dry' | 'Pregnant';
  dailyYieldLiters: number;
  morningYield: number;
  eveningYield: number;
  healthStatus: 'Healthy' | 'Under Observation' | 'Medical Care' | 'Vaccinated';
  lastHealthCheck: string;
  feedRationKg: number;
  barnNumber: string;
  image?: string;
}

export interface MilkBatchRecord {
  batchId: string;
  date: string;
  shift: 'Morning' | 'Evening';
  originBarn: string;
  sourceType: 'A2 Gir Cow' | 'Pure Desi Cow' | 'Murrah Buffalo';
  volumeLiters: number;
  fatPercent: number;
  snfPercent: number;
  acidityPh: number;
  chillingTempCelsius: number;
  status: 'Chilled' | 'Under Testing' | 'Approved for Processing' | 'Dispatched';
  technicianName: string;
}

export interface QualityTest {
  testId: string;
  batchId: string;
  date: string;
  sampleType: 'Raw Milk' | 'Pasteurized Milk' | 'Curd' | 'Ghee' | 'Paneer';
  fatActual: number;
  snfActual: number;
  clotOnBoiling: 'Negative' | 'Positive';
  alcoholTest: 'Passed' | 'Failed';
  adulterationCheck: 'Free from Starch, Urea, Detergent' | 'Failed';
  bacterialPlateCount: string;
  testerStaff: string;
  status: 'Passed' | 'Attention' | 'Rejected';
}

export interface FeedStock {
  id: string;
  name: string;
  type: 'Green Fodder (Napier)' | 'Dry Fodder (Paddy Straw)' | 'Silage' | 'Concentrate Mash' | 'Mineral Mixture';
  currentStockKg: number;
  dailyConsumptionKg: number;
  daysRemaining: number;
  reorderLevelKg: number;
  supplier: string;
  lastProcuredDate: string;
}

export interface WastageEntry {
  id: string;
  date: string;
  stage: 'Milking' | 'Chilling & Transfer' | 'Packaging' | 'Transit';
  product: string;
  volumeLiters: number;
  lossValueInr: number;
  reason: string;
  preventiveAction: string;
  recordedBy: string;
}

export interface DeliveryTask {
  id: string;
  orderId: string;
  customerName: string;
  customerPhone: string;
  address: string;
  pincode: string;
  cluster: string;
  timeSlot: string;
  milkCrates: number;
  packetSummary: string;
  deliveryStatus: 'Pending' | 'En Route' | 'Delivered' | 'Failed / Door Locked';
  proofRequired: boolean;
  eta: string;
}

export interface InventoryRecord {
  id: string;
  date: string;
  productId: string;
  productName: string;
  unit: string;
  openingStock: number;
  received: number;
  processed: number;
  reservedForSubscriptions: number;
  allocatedToOrders: number;
  sold: number;
  spoiled: number;
  closingStock: number;
  batchRef?: string;
  notes?: string;
}

export interface InventoryMovement {
  id: string;
  date: string;
  type: 'IN' | 'OUT' | 'ADJUSTMENT' | 'SPOILAGE';
  productName: string;
  quantity: number;
  unit: string;
  reason: string;
  batchRef?: string;
  performedBy: string;
}

export interface ProductionRecord {
  id: string;
  date: string;
  shift: 'Morning' | 'Evening';
  quantityProduced: number;
  quantityChilled: number;
  qualityStatus: 'Passed' | 'Attention' | 'Rejected';
  quantityRejected: number;
  batchRef: string;
  notes?: string;
  recordedBy: string;
}

export interface AnimalHealthEvent {
  id: string;
  animalTagId: string;
  date: string;
  type: 'Vaccination' | 'Treatment' | 'Routine Check' | 'Deworming' | 'Hoof Trimming';
  description: string;
  vetName: string;
  medications?: string;
  followUpDate?: string;
}

export interface FeedingRecord {
  id: string;
  animalTagId: string;
  date: string;
  shift: 'Morning' | 'Evening';
  greenFodderKg: number;
  dryFodderKg: number;
  concentrateKg: number;
  mineralMixtureGms: number;
  waterLiters: number;
  notes?: string;
}

export interface VetVisit {
  id: string;
  date: string;
  vetName: string;
  clinic: string;
  animalsExamined: string[];
  findings: string;
  recommendations: string;
  followUpDue?: string;
}

export interface OrderStatusTransition {
  from: OrderStatus;
  to: OrderStatus[];
}

export const VALID_ORDER_TRANSITIONS: Record<string, string[]> = {
  pending_confirmation: ['confirmed', 'cancelled'],
  confirmed: ['preparing', 'cancelled'],
  preparing: ['ready_for_dispatch', 'cancelled'],
  ready_for_dispatch: ['out_for_delivery'],
  out_for_delivery: ['delivered', 'delivery_failed'],
  delivered: [],
  cancelled: [],
  delivery_failed: ['out_for_delivery', 'cancelled'],
  // legacy
  placed: ['confirmed', 'cancelled'],
  packed: ['out_for_delivery', 'cancelled'],
};
