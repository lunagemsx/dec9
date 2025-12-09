export enum ServerRegion {
  US = 'US',
  UK = 'UK',
  SG = 'SG'
}

export type TabType = 'home' | 'premium' | 'usage' | 'profile';

export interface UserStatus {
  isPremium: boolean;
  expiryDate?: string;
  dataLimit: number; // in bytes
  dataUsed: number; // in bytes
  referralCount: number;
  userId: number;
  username?: string;
}

export interface Plan {
  id: string;
  name: string;
  subTitle?: string; // For "Total 300GB"
  price: string;
  data: string;
  region: string;
  type: 'private' | 'unlimited';
  duration: string;
  userCountMsg?: string; // For internal reference or admin
}

export const PAYMENT_METHODS = [
  { name: 'KPay', number: '09976837638', owner: 'My Yan Myo Naing' },
  { name: 'Wave', number: '09454950003', owner: 'Kyaw Zin Oo' }
];

export const PLANS: Plan[] = [
  { 
    id: 'starter_trio', 
    name: 'Starter Trio 🚀', 
    subTitle: '(Total 300GB)',
    price: '7,000 Ks', 
    data: '100 GB/Key', 
    region: 'US, SG, UK', 
    type: 'private', 
    duration: 'Data Based',
    userCountMsg: 'Shared by 4 Users'
  },
  { 
    id: '200gb', 
    name: 'Pro Streamer', 
    subTitle: '(Total 600GB)',
    price: '10,000 Ks', 
    data: '200 GB/Key', 
    region: 'US, SG, UK', 
    type: 'private', 
    duration: 'Data Based',
    userCountMsg: 'Shared by 6 Users'
  },
  { 
    id: '400gb', 
    name: 'Ultra Gamer', 
    subTitle: '(Total 1.2TB)',
    price: '15,000 Ks', 
    data: '400 GB/Key', 
    region: 'US, SG, UK', 
    type: 'private', 
    duration: 'Data Based',
    userCountMsg: 'Shared by 10 Users'
  },
  { id: 'vip1', name: 'VIP 1 Month', price: '9,000 Ks', data: 'Unlimited', region: 'All Servers', type: 'unlimited', duration: '30 Days' },
  { id: 'vip2', name: 'VIP 2 Months', price: '14,000 Ks', data: 'Unlimited', region: 'All Servers', type: 'unlimited', duration: '60 Days' },
  { id: 'vip3', name: 'VIP 3 Months', price: '18,000 Ks', data: 'Unlimited', region: 'All Servers', type: 'unlimited', duration: '90 Days' },
];