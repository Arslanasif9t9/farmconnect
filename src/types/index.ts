export interface MandiRate {
  id: string;
  city: string;
  province: 'Punjab' | 'Sindh';
  crop: string;
  minRate: number;
  maxRate: number;
  unit: string;
  lastUpdated: string;
  trend: 'up' | 'down' | 'stable';
}

export interface FarmerStock {
  id: string;
  farmerName: string;
  phone: string;
  village: string;
  district: string;
  crop: string;
  quantity: number;
  unit: string;
  expectedPrice: number;
  quality: 'A' | 'B' | 'C';
  available: boolean;
  listedAt: string;
}

export interface Crop {
  id: string;
  name: string;
  urduName: string;
  icon: string;
}
