
import React from 'react';
import Card from './ui/Card';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color }) => {
  return (
    <Card className="flex items-center">
      <div className={`p-3 rounded-full mr-4`} style={{ backgroundColor: color }}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-medium">{title}</p>
        <p className="text-2xl font-bold text-dark">{value}</p>
      </div>
    </Card>
  );
};

export default StatCard;
