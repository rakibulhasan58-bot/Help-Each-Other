export interface Campaign {
  id: string;
  title: string;
  description: string;
  image: string;
  raised: number;
  goal: number;
  category: 'Education' | 'Medical' | 'Food' | 'Emergency';
}

export interface Donor {
  name: string;
  amount: number;
  message?: string;
  date: string;
}

export enum PaymentMethod {
  BKASH = 'BKASH',
  CREDIT_CARD = 'CREDIT_CARD', // Placeholder for demo
}

export interface ImpactPrediction {
  text: string;
  loading: boolean;
}