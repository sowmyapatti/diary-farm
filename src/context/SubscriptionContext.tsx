import React, { createContext, useContext, useState, useEffect } from 'react';
import { Subscription, DeliveryFrequency, Product, ProductVariant } from '../types';
import { MOCK_SUBSCRIPTIONS } from '../mock/data';
import { addDays, format, parseISO, isBefore, isAfter, startOfDay } from 'date-fns';

interface NewSubscriptionPayload {
  product: Product;
  quantity: number;
  frequency: DeliveryFrequency;
  startDate: string;
  deliveryDays?: string[];
  slot?: string;
  variant?: ProductVariant;
  addressId?: string;
}

interface SubscriptionContextType {
  subscriptions: Subscription[];
  pauseSubscription: (id: string) => { success: boolean; message: string };
  resumeSubscription: (id: string) => { success: boolean; message: string };
  cancelSubscription: (id: string, reason?: string) => { success: boolean; message: string };
  skipNextDelivery: (id: string) => { success: boolean; message: string };
  addSubscription: (payload: NewSubscriptionPayload) => { success: boolean; message: string; id?: string };
  updateSubscriptionQuantity: (id: string, quantity: number) => void;
  canAddSubscription: (productId: string, variantId: string) => { allowed: boolean; reason?: string };
  totalMonthlyBurn: number;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

const SUBSCRIPTION_STORAGE_KEY = 'quantum_dairy_subscriptions_v2';

/** Generate upcoming delivery dates for a subscription */
function generateUpcomingDates(
  startDate: string,
  frequency: DeliveryFrequency,
  deliveryDays?: string[],
  count = 5
): string[] {
  const dates: string[] = [];
  const DAY_MAP: Record<string, number> = {
    Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6,
  };
  let cursor = startOfDay(parseISO(startDate));
  const today = startOfDay(new Date());

  // Start from tomorrow at minimum
  if (!isAfter(cursor, today)) {
    cursor = addDays(today, 1);
  }

  let safety = 0;
  while (dates.length < count && safety < 90) {
    safety++;
    let include = false;

    if (frequency === 'daily') {
      include = true;
    } else if (frequency === 'alternate') {
      include = dates.length === 0 ? true : true; // we'll step by 2
    } else if (frequency === 'custom' && deliveryDays && deliveryDays.length > 0) {
      const dayOfWeek = cursor.getDay();
      include = deliveryDays.some((d) => DAY_MAP[d] === dayOfWeek);
    } else {
      include = true; // 'once' — just one date
    }

    if (include) {
      dates.push(format(cursor, 'yyyy-MM-dd'));
      if (frequency === 'once') break;
    }

    if (frequency === 'alternate') {
      cursor = addDays(cursor, 2);
    } else {
      cursor = addDays(cursor, 1);
    }
  }
  return dates;
}

export const SubscriptionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(() => {
    try {
      const saved = localStorage.getItem(SUBSCRIPTION_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error loading subscriptions', e);
    }
    // Enrich MOCK_SUBSCRIPTIONS with upcomingDates
    return MOCK_SUBSCRIPTIONS.map((s) => ({
      ...s,
      upcomingDates: generateUpcomingDates(s.nextDeliveryDate, s.frequency, s.customDays),
      skippedDates: [],
    }));
  });

  useEffect(() => {
    try {
      localStorage.setItem(SUBSCRIPTION_STORAGE_KEY, JSON.stringify(subscriptions));
    } catch (e) {
      console.error('Failed to save subscriptions', e);
    }
  }, [subscriptions]);

  const pauseSubscription = (id: string) => {
    const sub = subscriptions.find((s) => s.id === id);
    if (!sub) return { success: false, message: 'Subscription not found' };
    if (sub.status === 'paused') return { success: false, message: 'Already paused' };
    if (sub.status === 'cancelled' || sub.status === 'completed')
      return { success: false, message: 'Cannot pause a cancelled or completed subscription' };

    setSubscriptions((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, status: 'paused', pausedAt: new Date().toISOString() }
          : s
      )
    );
    return { success: true, message: `${sub.product.name} subscription paused successfully` };
  };

  const resumeSubscription = (id: string) => {
    const sub = subscriptions.find((s) => s.id === id);
    if (!sub) return { success: false, message: 'Subscription not found' };
    if (sub.status !== 'paused') return { success: false, message: 'Subscription is not paused' };

    const newNext = format(addDays(new Date(), 1), 'yyyy-MM-dd');
    const upcomingDates = generateUpcomingDates(newNext, sub.frequency, sub.customDays || sub.deliveryDays);

    setSubscriptions((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              status: 'active',
              pausedAt: undefined,
              nextDeliveryDate: newNext,
              upcomingDates,
            }
          : s
      )
    );
    return { success: true, message: `${sub.product.name} subscription resumed` };
  };

  const cancelSubscription = (id: string, reason?: string) => {
    const sub = subscriptions.find((s) => s.id === id);
    if (!sub) return { success: false, message: 'Subscription not found' };
    if (sub.status === 'cancelled')
      return { success: false, message: 'Already cancelled' };

    setSubscriptions((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              status: 'cancelled',
              cancelledAt: new Date().toISOString(),
              cancellationReason: reason || 'Customer requested cancellation',
            }
          : s
      )
    );
    return { success: true, message: `${sub.product.name} subscription cancelled` };
  };

  const skipNextDelivery = (id: string) => {
    const sub = subscriptions.find((s) => s.id === id);
    if (!sub) return { success: false, message: 'Subscription not found' };
    if (sub.status !== 'active') return { success: false, message: 'Can only skip active subscriptions' };

    const upcoming = sub.upcomingDates || [];
    if (upcoming.length === 0) return { success: false, message: 'No upcoming dates to skip' };

    const [toSkip, ...rest] = upcoming;
    const skipped = [...(sub.skippedDates || []), toSkip];
    const newNext = rest[0] || format(addDays(parseISO(toSkip), 1), 'yyyy-MM-dd');

    setSubscriptions((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              nextDeliveryDate: newNext,
              upcomingDates: rest,
              skippedDates: skipped,
            }
          : s
      )
    );
    return { success: true, message: `Delivery on ${toSkip} skipped successfully` };
  };

  const canAddSubscription = (productId: string, variantId: string) => {
    const duplicate = subscriptions.find(
      (s) =>
        s.product.id === productId &&
        s.selectedVariant.id === variantId &&
        (s.status === 'active' || s.status === 'pending')
    );
    if (duplicate) {
      return {
        allowed: false,
        reason: `You already have an active subscription for this product variant. Manage it from My Subscriptions.`,
      };
    }
    return { allowed: true };
  };

  const addSubscription = (payload: NewSubscriptionPayload) => {
    const {
      product,
      quantity,
      frequency,
      startDate,
      deliveryDays,
      slot = 'Early Morning (05:30 AM - 07:00 AM)',
      variant,
      addressId = 'addr_1',
    } = payload;

    // Validate product eligibility
    if (!product.subscriptionEligibility) {
      return { success: false, message: `${product.name} is not available for subscription` };
    }

    const selectedVariant = variant || product.variants[0];

    // Check duplicates
    const dupeCheck = canAddSubscription(product.id, selectedVariant.id);
    if (!dupeCheck.allowed) {
      return { success: false, message: dupeCheck.reason || 'Duplicate subscription' };
    }

    // Validate quantity vs stock
    if (quantity > selectedVariant.stockCount) {
      return {
        success: false,
        message: `Maximum ${selectedVariant.stockCount} units available for ${selectedVariant.name}`,
      };
    }

    // Validate start date (cannot be in the past)
    const today = startOfDay(new Date());
    const start = startOfDay(parseISO(startDate));
    if (isBefore(start, today)) {
      return { success: false, message: 'Start date cannot be in the past' };
    }

    const daysPerMonth =
      frequency === 'daily'
        ? 30
        : frequency === 'alternate'
        ? 15
        : frequency === 'custom' && deliveryDays
        ? Math.round((deliveryDays.length / 7) * 30)
        : 12;

    const monthlyEstimate = selectedVariant.price * quantity * daysPerMonth;
    const upcomingDates = generateUpcomingDates(startDate, frequency, deliveryDays);

    const newSub: Subscription = {
      id: `sub_${Date.now()}`,
      customerId: 'usr_cust_01',
      product,
      selectedVariant,
      quantity,
      frequency,
      customDays: deliveryDays,
      deliveryDays,
      startDate,
      nextDeliveryDate: upcomingDates[0] || startDate,
      status: 'active',
      deliverySlot: slot,
      addressId,
      paymentMethod: 'Quantum Dairy AutoPay (UPI) — Simulated',
      monthlyEstimate,
      historyCount: 0,
      upcomingDates,
      skippedDates: [],
    };

    setSubscriptions((prev) => [newSub, ...prev]);
    return { success: true, message: `${product.name} subscription created successfully`, id: newSub.id };
  };

  const updateSubscriptionQuantity = (id: string, quantity: number) => {
    setSubscriptions((prev) =>
      prev.map((sub) => {
        if (sub.id === id) {
          const daysPerMonth =
            sub.frequency === 'daily'
              ? 30
              : sub.frequency === 'alternate'
              ? 15
              : sub.frequency === 'custom' && sub.deliveryDays
              ? Math.round((sub.deliveryDays.length / 7) * 30)
              : 12;
          const monthlyEstimate = sub.selectedVariant.price * quantity * daysPerMonth;
          return { ...sub, quantity, monthlyEstimate };
        }
        return sub;
      })
    );
  };

  const totalMonthlyBurn = subscriptions
    .filter((s) => s.status === 'active')
    .reduce((acc, s) => acc + s.monthlyEstimate, 0);

  return (
    <SubscriptionContext.Provider
      value={{
        subscriptions,
        pauseSubscription,
        resumeSubscription,
        cancelSubscription,
        skipNextDelivery,
        addSubscription,
        updateSubscriptionQuantity,
        canAddSubscription,
        totalMonthlyBurn,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
};

export const useSubscriptions = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscriptions must be used within a SubscriptionProvider');
  }
  return context;
};
