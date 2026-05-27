"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

// Mirror types matching target payload models from the hub registry configuration
export interface SecurityTier {
  id: string;
  title: string;
  ratePerKg: number;
  ratePerKm: number;
}

export interface SecureHub {
  id: string;
  code: string;
  name: string;
  country: string;
  continent: string;
  mapCoords: {
    x: number;
    y: number;
  };
}

interface LogisticsContextType {
  selectedTier: SecurityTier | null;
  setSelectedTier: (tier: SecurityTier | null) => void;
  weight: number;
  setWeight: (weight: number) => void;
  originHub: SecureHub | null;
  setOriginHub: (hub: SecureHub | null) => void;
  destHub: SecureHub | null;
  setDestHub: (hub: SecureHub | null) => void;
  homeDelivery: boolean;
  setHomeDelivery: (delivery: boolean) => void;
  distance: number;
  setDistance: (distance: number) => void;
  trackingId: string;
  setTrackingId: (id: string) => void;
  calculateTotalUsd: () => number;
}

const LogisticsContext = createContext<LogisticsContextType | undefined>(undefined);

export function LogisticsProvider({ children }: { children: ReactNode }) {
  // Cleared system initial states to prevent runtime hydration mismatches
  const [selectedTier, setSelectedTier] = useState<SecurityTier | null>(null);
  const [weight, setWeight] = useState<number>(50); // Sensible baseline starting mass parameter
  const [originHub, setOriginHub] = useState<SecureHub | null>(null);
  const [destHub, setDestHub] = useState<SecureHub | null>(null);
  const [homeDelivery, setHomeDelivery] = useState<boolean>(false);
  const [distance, setDistance] = useState<number>(0);
  const [trackingId, setTrackingId] = useState<string>("");

  const calculateTotalUsd = () => {
    // Return early if parameters are still compiling/null to avoid mathematical failure
    if (!selectedTier || !originHub || !destHub) return 0;
    
    const baseWeightCost = weight * (selectedTier.ratePerKg ?? 0);
    const baseDistanceCost = distance * (selectedTier.ratePerKm ?? 0);
    const premiumEscortMarkup = homeDelivery ? 2500 : 0;
    
    return baseWeightCost + baseDistanceCost + premiumEscortMarkup;
  };

  return (
    <LogisticsContext.Provider
      value={{
        selectedTier, 
        setSelectedTier,
        weight, 
        setWeight,
        originHub, 
        setOriginHub,
        destHub, 
        setDestHub,
        homeDelivery, 
        setHomeDelivery,
        distance, 
        setDistance,
        trackingId, 
        setTrackingId,
        calculateTotalUsd
      }}
    >
      {children}
    </LogisticsContext.Provider>
  );
}

export function useLogistics() {
  const context = useContext(LogisticsContext);
  if (!context) {
    throw new Error("useLogistics context node must be consumed within an active LogisticsProvider tree");
  }
  return context;
}