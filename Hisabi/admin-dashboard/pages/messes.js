import React, { useEffect, useState } from 'react';
import { adminAPI } from '@/services/api';
import DashboardLayout from '@/components/DashboardLayout';

export default function Messes() {
  const [messes, setMesses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({ status: '', search: '' });

  useEffect(() => {
    fetchMesses();
  }, [filters]);

  const fetchMesses = async () => {
    setLoading(true);
    try {
      const response = await adminAPI.getAllMesses(filters);
      setMesses(response.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Messes Management</h1>
        </div>

        {/* Filters */}
        <div className="card p-4 flex gap-4">
          <input
            type="text"
            placeholder="Search by mess name..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
          />
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="px-4 py-2 border border-gray-300 rounded-lg"
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>

        {/* Messes Table */}
        <div className="card overflow-hidden">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Manager</th>
                <th>Members</th>
                <th>Plan</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {messes.map((mess) => (
                <tr key={mess._id}>
                  <td className="font-medium">{mess.name}</td>
                  <td>{mess.manager?.firstName} {mess.manager?.lastName}</td>
                  <td>{mess.memberCount}</td>
                  <td>
                    <span className="badge badge-success">{mess.subscriptionPlan}</span>
                  </td>
                  <td>
                    {mess.status === 'active' ? (
                      <span className="badge badge-success">Active</span>
                    ) : mess.status === 'suspended' ? (
                      <span className="badge badge-danger">Suspended</span>
                    ) : (
                      <span className="badge badge-warning">Inactive</span>
                    )}
                  </td>
                  <td>
                    <button className="text-blue-600 hover:text-blue-800 font-medium">
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
