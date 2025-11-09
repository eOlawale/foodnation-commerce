import type { Customer, Agent, Order, Conversation } from './types';

export const MOCK_CUSTOMERS: Customer[] = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', phone: '555-0101', totalOrders: 12, totalSpent: 350.50, lastOrder: '2023-10-26', marketingConsent: true },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', phone: '555-0102', totalOrders: 5, totalSpent: 150.00, lastOrder: '2023-10-25', marketingConsent: false },
  { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', phone: '555-0103', totalOrders: 25, totalSpent: 800.75, lastOrder: '2023-10-27', marketingConsent: true },
  { id: 4, name: 'Diana Prince', email: 'diana@example.com', phone: '555-0104', totalOrders: 8, totalSpent: 220.25, lastOrder: '2023-10-20', marketingConsent: true },
];

export const MOCK_AGENTS: Agent[] = [
  { id: 1, name: 'Mike Wheeler', status: 'Online', walletBalance: 150.75, location: { lat: 34.0522, lng: -118.2437 } },
  { id: 2, name: 'Jane Ives', status: 'Delivering', walletBalance: 75.50, location: { lat: 34.0600, lng: -118.2500 } },
  { id: 3, name: 'Dustin Henderson', status: 'Offline', walletBalance: 25.00, location: { lat: 34.0450, lng: -118.2300 } },
  { id: 4, name: 'Lucas Sinclair', status: 'Online', walletBalance: 210.00, location: { lat: 34.0580, lng: -118.2390 } },
];

export const MOCK_ORDERS: Order[] = [
  { id: 'ORD-001', customerName: 'Charlie Brown', amount: 45.50, date: '2023-10-27', status: 'Delivered' },
  { id: 'ORD-002', customerName: 'Alice Johnson', amount: 25.00, date: '2023-10-26', status: 'Delivered' },
  { id: 'ORD-003', customerName: 'Bob Smith', amount: 30.00, date: '2023-10-25', status: 'Cancelled' },
  { id: 'ORD-004', customerName: 'Diana Prince', amount: 32.75, date: '2023-10-27', status: 'Pending' },
];

export const MOCK_CONVERSATIONS: Conversation[] = [
    {
        id: 1,
        customerName: "New Customer",
        lastMessage: "I want to know about today's deals.",
        timestamp: "10:42 AM",
        messages: [
            { id: 1, sender: 'user', text: "What are your specials today?", timestamp: "10:42 AM" }
        ]
    },
    {
        id: 2,
        customerName: "Alice Johnson",
        lastMessage: "Great, thank you!",
        timestamp: "Yesterday",
        messages: [
            { id: 1, sender: 'user', text: "Where is my order #FN-123?", timestamp: "Yesterday" },
            { id: 2, sender: 'bot', text: "Your order #FN-123 is out for delivery and should arrive in approximately 15 minutes.", timestamp: "Yesterday" },
            { id: 3, sender: 'user', text: "Great, thank you!", timestamp: "Yesterday" }
        ]
    }
];

export const SALES_DATA = [
  { name: 'Mon', sales: 400 },
  { name: 'Tue', sales: 300 },
  { name: 'Wed', sales: 500 },
  { name: 'Thu', sales: 450 },
  { name: 'Fri', sales: 800 },
  { name: 'Sat', sales: 1200 },
  { name: 'Sun', sales: 1100 },
];

export const PIE_CHART_DATA = [
  { name: 'Burgers', value: 400 },
  { name: 'Sushi', value: 300 },
  { name: 'Tacos', value: 300 },
  { name: 'Salads', value: 200 },
];