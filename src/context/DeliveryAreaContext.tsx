import React, { createContext, useContext, useState } from 'react';
import { DeliveryZone } from '../types';
import { TELANGANA_DELIVERY_ZONES } from '../mock/data';

interface CheckPincodeResult {
  pincode: string;
  status: 'serviceable' | 'coming_soon' | 'not_serviceable' | 'invalid';
  zone?: DeliveryZone;
  message: string;
}

interface DeliveryAreaContextType {
  zones: DeliveryZone[];
  currentPincode: string;
  currentZone: DeliveryZone | undefined;
  checkPincode: (pin: string) => CheckPincodeResult;
  setSelectedPincode: (pin: string) => void;
  serviceableZones: DeliveryZone[];
}

const DeliveryAreaContext = createContext<DeliveryAreaContextType | undefined>(undefined);

export const DeliveryAreaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPincode, setCurrentPincode] = useState<string>('500081');

  const currentZone = TELANGANA_DELIVERY_ZONES.find((z) => z.pincode === currentPincode);
  const serviceableZones = TELANGANA_DELIVERY_ZONES.filter((z) => z.status === 'serviceable');

  const checkPincode = (pin: string): CheckPincodeResult => {
    const trimmed = pin.trim();
    // Validate Indian PIN: 6 digits, starts with 5 for Telangana / Andhra
    const pinRegex = /^[1-9][0-9]{5}$/;
    if (!pinRegex.test(trimmed)) {
      return {
        pincode: trimmed,
        status: 'invalid',
        message: 'Invalid PIN code. Please enter a valid 6-digit postal code.',
      };
    }

    const found = TELANGANA_DELIVERY_ZONES.find((z) => z.pincode === trimmed);
    if (!found) {
      return {
        pincode: trimmed,
        status: 'not_serviceable',
        message: 'Service not yet available in this PIN code area. We currently serve key clusters in Hyderabad, Rangareddy & Medchal.',
      };
    }

    if (found.status === 'serviceable') {
      return {
        pincode: trimmed,
        status: 'serviceable',
        zone: found,
        message: `Service available in ${found.areaName}! Morning delivery by 7:00 AM.`,
      };
    }

    if (found.status === 'coming_soon') {
      return {
        pincode: trimmed,
        status: 'coming_soon',
        zone: found,
        message: `Coming Soon to ${found.areaName}! Route survey is underway for this hub.`,
      };
    }

    return {
      pincode: trimmed,
      status: 'not_serviceable',
      message: 'Service not yet available in this PIN code area.',
    };
  };

  const setSelectedPincode = (pin: string) => {
    setCurrentPincode(pin);
  };

  return (
    <DeliveryAreaContext.Provider
      value={{
        zones: TELANGANA_DELIVERY_ZONES,
        currentPincode,
        currentZone,
        checkPincode,
        setSelectedPincode,
        serviceableZones,
      }}
    >
      {children}
    </DeliveryAreaContext.Provider>
  );
};

export const useDeliveryArea = () => {
  const context = useContext(DeliveryAreaContext);
  if (!context) {
    throw new Error('useDeliveryArea must be used within a DeliveryAreaProvider');
  }
  return context;
};

