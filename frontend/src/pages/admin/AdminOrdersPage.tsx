import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Order } from '../../types';
import { FileText, CheckCircle } from 'lucide-react';

export const AdminOrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api.getAdminOrders().then((res) => {
      if (res.orders?.data) setOrders(res.orders.data);
      else if (res.orders) setOrders(res.orders);
      setIsLoading(false);
    });
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        
        <div className="pb-4 border-b border-slate-200">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Revenue Transactions & Orders
          </h2>
          <p className="text-xs text-slate-500">
            Audit employer monetization orders, payment methods, and GST invoice records.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider bg-slate-50/50">
                  <th className="py-3.5 px-4">Order Number & Date</th>
                  <th className="py-3.5 px-4">Employer Account</th>
                  <th className="py-3.5 px-4">Package</th>
                  <th className="py-3.5 px-4">City</th>
                  <th className="py-3.5 px-4">Total Amount (Inc. GST)</th>
                  <th className="py-3.5 px-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {isLoading ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">Loading orders...</td>
                  </tr>
                ) : (
                  orders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-slate-50/70">
                      <td className="py-4 px-4 font-mono font-bold text-slate-900">
                        {ord.order_number}
                        <p className="text-[10px] text-slate-400 font-sans font-normal">
                          {new Date(ord.created_at).toLocaleDateString()}
                        </p>
                      </td>
                      <td className="py-4 px-4 font-semibold text-slate-800">
                        {ord.user?.company?.company_name || ord.user?.name || 'QuickExpress'}
                      </td>
                      <td className="py-4 px-4 text-slate-700 font-medium">
                        {ord.pricing_plan?.name || 'Silver Plan'}
                      </td>
                      <td className="py-4 px-4 text-slate-600">
                        {ord.city}
                      </td>
                      <td className="py-4 px-4 font-bold text-slate-900">
                        ₹{ord.total_amount?.toLocaleString() || ord.amount?.toLocaleString()}
                        <p className="text-[10px] text-slate-400 font-normal">via {ord.payment_method}</p>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold">
                          <CheckCircle className="w-3 h-3 text-emerald-600" />
                          <span>Paid</span>
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
};

