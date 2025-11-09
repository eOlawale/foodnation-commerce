
export type Page = 'Dashboard' | 'Customers' | 'Agents' | 'Chat' | 'Marketing';

export interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  lastOrder: string;
  marketingConsent: boolean;
}

export interface Agent {
  id: number;
  name: string;
  status: 'Online' | 'Offline' | 'Delivering';
  walletBalance: number;
  location: {
    lat: number;
    lng: number;
  };
}

export interface Order {
  id: string;
  customerName: string;
  amount: number;
  date: string;
  status: 'Pending' | 'Delivered' | 'Cancelled';
}

export interface ChatMessage {
    id: number;
    sender: 'user' | 'bot' | 'agent';
    text: string;
    timestamp: string;
}

export interface Conversation {
    id: number;
    customerName: string;
    lastMessage: string;
    timestamp: string;
    messages: ChatMessage[];
}
