
import React, { useState } from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import { MOCK_CUSTOMERS } from '../constants';
import type { Customer } from '../types';

const Customers: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredCustomers = MOCK_CUSTOMERS.filter(customer =>
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-dark">Customers</h1>
                <Button>Add Customer</Button>
            </div>

            <Card>
                <div className="mb-4">
                    <input
                        type="text"
                        placeholder="Search customers..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                    />
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b bg-gray-50">
                                <th className="p-3">Name</th>
                                <th className="p-3">Contact</th>
                                <th className="p-3">Total Orders</th>
                                <th className="p-3">Total Spent</th>
                                <th className="p-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredCustomers.map((customer: Customer) => (
                                <tr key={customer.id} className="border-b last:border-0 hover:bg-gray-50">
                                    <td className="p-3 font-medium text-dark">{customer.name}</td>
                                    <td className="p-3">
                                        <div className="text-sm text-medium">{customer.email}</div>
                                        <div className="text-sm text-gray-500">{customer.phone}</div>
                                    </td>
                                    <td className="p-3 text-center text-medium">{customer.totalOrders}</td>
                                    <td className="p-3 text-right font-medium text-dark">${customer.totalSpent.toFixed(2)}</td>
                                    <td className="p-3">
                                        <div className="flex gap-2">
                                            <Button variant="secondary" className="text-xs px-2 py-1 text-dark">Message</Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default Customers;
