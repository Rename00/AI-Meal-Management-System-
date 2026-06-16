import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { adminAPI } from '@/services/api';
import { setStats, setRevenue, setUserAnalytics, setLoading } from '@/store/dashboardSlice';
import DashboardLayout from '@/components/DashboardLayout';
import StatsCard from '@/components/StatsCard';
import RevenueChart from '@/components/RevenueChart';
import UsersAnalytics from '@/components/UsersAnalytics';

export default function Dashboard() {
  const dispatch = useDispatch();
  const stats = useSelector((state) => state.dashboard.stats);
  const revenue = useSelector((state) => state.dashboard.revenue);
  const loading = useSelector((state) => state.dashboard.loading);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    dispatch(setLoading(true));
    try {
      const [statsRes, revenueRes, analyticsRes] = await Promise.all([
        adminAPI.getDashboardStats(),
        adminAPI.getRevenueAnalytics(6),
        adminAPI.getUserAnalytics(),
      ]);

      dispatch(setStats(statsRes.data.data));
      dispatch(setRevenue(revenueRes.data.data));
      dispatch(setUserAnalytics(analyticsRes.data.data));
    } catch (error) {
      console.error(error);
    } finally {
      dispatch(setLoading(false));
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-screen">Loading...</div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            label="Total Users"
            value={stats?.totalUsers || 0}
            icon="👥"
            color="blue"
          />
          <StatsCard
            label="Active Messes"
            value={stats?.totalMesses || 0}
            icon="🏢"
            color="green"
          />
          <StatsCard
            label="Total Revenue"
            value={`৳${(stats?.totalRevenue || 0).toLocaleString()}`}
            icon="💰"
            color="purple"
          />
          <StatsCard
            label="Active Subscriptions"
            value={stats?.activeSubscriptions || 0}
            icon="📊"
            color="orange"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RevenueChart data={revenue} />
          <UsersAnalytics data={stats} />
        </div>

        {/* Recent Activity */}
        <div className="card p-6">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="btn-primary">View All Users</button>
            <button className="btn-primary">View All Messes</button>
            <button className="btn-secondary">View Reports</button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
