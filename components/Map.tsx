
import React from 'react';
import Card from './ui/Card';
import type { Agent } from '../types';

interface MapProps {
    agents: Agent[];
}

const Map: React.FC<MapProps> = ({ agents }) => {
    // This is a simulated map. We'll normalize coordinates to fit within a div.
    const bounds = {
        minLat: 34.040, maxLat: 34.070,
        minLng: -118.260, maxLng: -118.220,
    };

    const getPosition = (lat: number, lng: number) => {
        const top = ((bounds.maxLat - lat) / (bounds.maxLat - bounds.minLat)) * 100;
        const left = ((lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 100;
        return { top: `${top}%`, left: `${left}%` };
    };

    return (
        <Card className="h-96">
            <h2 className="text-xl font-semibold mb-4 text-dark">Agent Live Locations</h2>
            <div className="relative w-full h-full bg-gray-200 rounded-lg overflow-hidden">
                {/* Simulated Map Background */}
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/map/800/600')" }}>
                    <div className="absolute inset-0 bg-blue-500 opacity-20"></div>
                </div>
                
                {agents.map(agent => {
                    const { top, left } = getPosition(agent.location.lat, agent.location.lng);
                    const isDelivering = agent.status === 'Delivering';
                    return (
                        <div key={agent.id} className="absolute transition-all duration-500" style={{ top, left, transform: 'translate(-50%, -50%)' }}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 border-white shadow-lg ${isDelivering ? 'bg-secondary' : 'bg-primary'}`}>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                                </svg>
                            </div>
                            <span className="absolute top-full mt-1 text-xs bg-white bg-opacity-80 px-1 rounded">{agent.name}</span>
                        </div>
                    );
                })}
            </div>
        </Card>
    );
};

export default Map;
