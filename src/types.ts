export interface WasteCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  badgeBg: string;
  textColor: string;
  description: string;
  examples: string[];
  pointsPerKg: number;
  cashPerKg: number; // in Toman
  binColor: string;
}

export interface RecyclingCenter {
  id: string;
  name: string;
  address: string;
  neighborhood: string;
  distanceKm: number;
  lat: number;
  lng: number;
  phone: string;
  workingHours: string;
  acceptedTypes: string[];
  rating: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface PickupRequest {
  id: string;
  trackingCode: string;
  customerName: string;
  phone: string;
  address: string;
  neighborhood: string;
  items: { categoryId: string; categoryName: string; estimatedKg: number }[];
  date: string;
  timeSlot: string;
  status: 'pending' | 'confirmed' | 'dispatched' | 'completed';
  totalPointsEarned: number;
  totalCashEarned: number;
  createdAt: string;
}

export interface UserReward {
  id: string;
  title: string;
  pointsRequired: number;
  provider: string;
  category: string;
  iconName: string;
  discountCode: string;
}
