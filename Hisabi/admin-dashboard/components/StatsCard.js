import React from 'react';

export default function StatsCard({ label, value, icon, color }) {
  const colors = {
    blue: 'bg-blue-100 text-blue-800 border-l-4 border-blue-500',
    green: 'bg-green-100 text-green-800 border-l-4 border-green-500',
    purple: 'bg-purple-100 text-purple-800 border-l-4 border-purple-500',
    orange: 'bg-orange-100 text-orange-800 border-l-4 border-orange-500',
  };

  return (
    <div className={`card p-6 rounded-lg ${colors[color] || colors.blue}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold opacity-75">{label}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        <div className="text-5xl opacity-20">{icon}</div>
      </div>
    </div>
  );
}
