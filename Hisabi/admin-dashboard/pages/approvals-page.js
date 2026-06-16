import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';

export default function Approvals() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Pending Approvals</h1>

        <div className="card overflow-hidden">
          <table className="table">
            <thead>
              <tr>
                <th>Expense</th>
                <th>Amount</th>
                <th>Mess</th>
                <th>Added By</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="6" className="text-center py-8 text-gray-500">
                  No pending expenses
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
