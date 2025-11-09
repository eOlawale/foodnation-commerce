
import React, { useState } from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import { MOCK_CUSTOMERS } from '../constants';
import type { Customer } from '../types';

const Marketing: React.FC = () => {
  const [message, setMessage] = useState('');
  const [selectedCustomers, setSelectedCustomers] = useState<number[]>([]);

  const handleSelectCustomer = (id: number) => {
    setSelectedCustomers(prev =>
      prev.includes(id) ? prev.filter(cId => cId !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedCustomers.length === MOCK_CUSTOMERS.filter(c => c.marketingConsent).length) {
      setSelectedCustomers([]);
    } else {
      setSelectedCustomers(MOCK_CUSTOMERS.filter(c => c.marketingConsent).map(c => c.id));
    }
  };
  
  const handleSendBroadcast = () => {
      if(!message.trim() || selectedCustomers.length === 0) {
          alert("Please write a message and select at least one customer.");
          return;
      }
      alert(`Sending message to ${selectedCustomers.length} customers: "${message}"`);
      // Reset form
      setMessage('');
      setSelectedCustomers([]);
  }

  const consentingCustomers = MOCK_CUSTOMERS.filter(c => c.marketingConsent);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-dark">Customer Marketing</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Message Composer */}
        <Card className="md:col-span-2">
          <h2 className="text-xl font-semibold mb-4 text-dark">Create Broadcast Message</h2>
          <textarea
            value={message}
            onChange={e => setMessage(e.target.value)}
            rows={8}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
            placeholder="E.g., Get 20% off on all orders this weekend with code WEEKEND20!"
          ></textarea>
          <div className="mt-4 flex justify-end">
            <Button onClick={handleSendBroadcast} disabled={!message.trim() || selectedCustomers.length === 0}>
              Send to {selectedCustomers.length} Customers
            </Button>
          </div>
        </Card>

        {/* Customer Selection */}
        <Card>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-dark">Select Recipients</h2>
            <button onClick={handleSelectAll} className="text-sm font-medium text-primary hover:underline">
              {selectedCustomers.length === consentingCustomers.length ? 'Deselect All' : 'Select All'}
            </button>
          </div>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {consentingCustomers.map((customer: Customer) => (
              <div key={customer.id} className="flex items-center p-2 rounded-lg hover:bg-gray-100">
                <input
                  type="checkbox"
                  id={`customer-${customer.id}`}
                  checked={selectedCustomers.includes(customer.id)}
                  onChange={() => handleSelectCustomer(customer.id)}
                  className="h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary"
                />
                <label htmlFor={`customer-${customer.id}`} className="ml-3 block text-sm font-medium text-gray-700">
                  {customer.name}
                </label>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Marketing;
