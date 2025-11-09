
import React, { useState } from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import Modal from './ui/Modal';
import Map from './Map';
import { MOCK_AGENTS } from '../constants';
import type { Agent } from '../types';

const AgentCard: React.FC<{ agent: Agent, onAddFunds: (agent: Agent) => void }> = ({ agent, onAddFunds }) => {
    const statusColor = agent.status === 'Online' ? 'bg-green-500' : agent.status === 'Delivering' ? 'bg-yellow-500' : 'bg-gray-500';

    return (
        <Card className="flex flex-col justify-between">
            <div>
                <div className="flex justify-between items-start">
                    <h3 className="text-lg font-bold text-dark">{agent.name}</h3>
                    <div className="flex items-center text-xs">
                        <span className={`h-2 w-2 rounded-full mr-2 ${statusColor}`}></span>
                        {agent.status}
                    </div>
                </div>
                <div className="mt-4">
                    <p className="text-sm text-medium">Wallet Balance</p>
                    <p className="text-2xl font-bold text-primary">${agent.walletBalance.toFixed(2)}</p>
                </div>
            </div>
            <div className="mt-6">
                <Button onClick={() => onAddFunds(agent)} className="w-full">Add Funds</Button>
            </div>
        </Card>
    );
};

const Agents: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
    const [amount, setAmount] = useState(0);

    const handleAddFundsClick = (agent: Agent) => {
        setSelectedAgent(agent);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedAgent(null);
        setAmount(0);
    };
    
    const handleConfirmPayment = () => {
        if(selectedAgent){
            console.log(`Adding $${amount} to ${selectedAgent.name}'s wallet.`);
            // Here you would typically call an API to update the balance.
            handleCloseModal();
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-dark">Delivery Agents</h1>
            
            <Map agents={MOCK_AGENTS} />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {MOCK_AGENTS.map(agent => (
                    <AgentCard key={agent.id} agent={agent} onAddFunds={handleAddFundsClick} />
                ))}
            </div>

            {selectedAgent && (
                <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={`Add Funds for ${selectedAgent.name}`}>
                    <div>
                        <p className="mb-2 text-medium">Current Balance: <span className="font-bold text-dark">${selectedAgent.walletBalance.toFixed(2)}</span></p>
                        <label htmlFor="amount" className="block text-sm font-medium text-gray-700">Amount to Add</label>
                        <div className="mt-1 relative rounded-md shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="text-gray-500 sm:text-sm">$</span>
                            </div>
                            <input
                                type="number"
                                name="amount"
                                id="amount"
                                value={amount || ''}
                                onChange={(e) => setAmount(parseFloat(e.target.value))}
                                className="focus:ring-primary focus:border-primary block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md"
                                placeholder="0.00"
                            />
                        </div>
                        <div className="mt-6 flex justify-end gap-3">
                            <Button variant="secondary" onClick={handleCloseModal} className="text-dark bg-gray-200 hover:bg-gray-300">Cancel</Button>
                            <Button onClick={handleConfirmPayment}>Confirm Payment</Button>
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    );
};

export default Agents;
