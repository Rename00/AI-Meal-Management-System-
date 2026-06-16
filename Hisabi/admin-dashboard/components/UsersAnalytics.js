import React from 'react';

export default function UsersAnalytics({ data }) {
  if (!data) return null;

  return (
    <div className="card p-6">
      <h2 className="text-xl font-bold mb-4">User Analytics</h2>
      <div className="space-y-4">
        <div className="flex justify-between items-center pb-4 border-b">
          <span className="text-gray-600">Registrations This Month</span>
          <span className="text-2xl font-bold">{data.registrationsThisMonth || 0}</span>
        </div>
        <div className="flex justify-between items-center pb-4 border-b">
          <span className="text-gray-600">Active Users (30 days)</span>
          <span className="text-2xl font-bold">{data.activeUsers || 0}</span>
        </div>
        {data.roleDistribution && (
          <div className="mt-4">
            <h3 className="font-semibold mb-2">Users by Role</h3>
            {data.roleDistribution.map((role) => (
              <div key={role._id} className="flex justify-between text-sm mb-2">
                <span className="capitalize">{role._id}</span>
                <span className="font-semibold">{role.count}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
