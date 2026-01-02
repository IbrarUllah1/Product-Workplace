import React from 'react';
import { LucideIcon } from 'lucide-react';
import Card from '../shared/Card';

interface StatCardProps {
  icon: LucideIcon;
  title: string;
  value: string | number;
  change?: {
    value: number;
    isPositive: boolean;
  };
  color: 'blue' | 'green' | 'yellow' | 'purple';
}

interface StatsCardsProps {
  stats: StatCardProps[];
}

const StatsCards: React.FC<StatsCardsProps> = ({ stats }) => {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    yellow: 'bg-yellow-100 text-yellow-600',
    purple: 'bg-purple-100 text-purple-600'
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} hover className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 mb-1">
                  {stat.title}
                </p>
                <p className="text-3xl font-bold text-gray-900">
                  {stat.value}
                </p>
                {stat.change && (
                  <div className="flex items-center mt-2">
                    <span
                      className={`text-sm font-medium ${
                        stat.change.isPositive ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {stat.change.isPositive ? '↑' : '↓'} {Math.abs(stat.change.value)}%
                    </span>
                    <span className="text-xs text-gray-500 ml-2">vs last month</span>
                  </div>
                )}
              </div>
              <div className={`p-4 rounded-xl ${colorClasses[stat.color]}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
};

export default StatsCards;
