import { useState, useCallback } from 'react';
import { MandiRate } from '@/types';
import { mandiRates as initialRates } from '@/data/mockData';

// Simulate rate fluctuation (government updates)
const simulateRateUpdate = (rate: MandiRate): MandiRate => {
  const fluctuation = Math.random() * 200 - 100; // -100 to +100
  const newMin = Math.max(rate.minRate + Math.floor(fluctuation), 1000);
  const newMax = Math.max(rate.maxRate + Math.floor(fluctuation * 1.1), newMin + 100);
  
  let trend: MandiRate['trend'] = 'stable';
  if (fluctuation > 30) trend = 'up';
  else if (fluctuation < -30) trend = 'down';
  
  return {
    ...rate,
    minRate: newMin,
    maxRate: newMax,
    trend,
    lastUpdated: new Date().toISOString(),
  };
};

export const useMandiRates = () => {
  const [rates, setRates] = useState<MandiRate[]>(initialRates);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefreshTime, setLastRefreshTime] = useState<Date>(new Date());

  const refreshRates = useCallback(async () => {
    setIsRefreshing(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Update rates with simulated government updates
    setRates(prevRates => prevRates.map(simulateRateUpdate));
    setLastRefreshTime(new Date());
    setIsRefreshing(false);
  }, []);

  return {
    rates,
    isRefreshing,
    lastRefreshTime,
    refreshRates,
  };
};
