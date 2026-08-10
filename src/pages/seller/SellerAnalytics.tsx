import React from 'react';
import { SellerSidebar } from '../../components/layout/SellerSidebar';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

export const SellerAnalytics: React.FC = () => {
  const yieldData = [
    { month: 'Jun', yieldKg: 240, target: 200 },
    { month: 'Jul', yieldKg: 310, target: 250 },
    { month: 'Aug', yieldKg: 280, target: 250 },
    { month: 'Sep', yieldKg: 450, target: 300 },
    { month: 'Oct', yieldKg: 520, target: 350 },
  ];

  const confidenceData = [
    { batch: 'HC-ASH-01', score: 92 },
    { batch: 'BCH-992A', score: 98 },
    { batch: 'BCH-841B', score: 85 },
    { batch: 'BCH-770C', score: 99 },
  ];

  const pieData = [
    { name: 'Karnataka', value: 55, color: '#002d1c' },
    { name: 'Kerala', value: 35, color: '#1a4331' },
    { name: 'Tamil Nadu', value: 10, color: '#7d562d' },
  ];

  return (
    <div className="min-h-screen bg-[#fef9f2] text-[#1d1c18] flex flex-col md:flex-row font-body-sm">
      <SellerSidebar />

      <main className="flex-1 p-4 sm:p-6 md:p-8 space-y-8 min-w-0 w-full overflow-x-hidden">
        <div className="border-b border-[#e6e2db] pb-4">
          <h1 className="font-display-lg font-bold text-2xl text-[#002d1c]">Supply Chain Analytics</h1>
          <p className="text-xs text-[#414944]">Yield efficiency, confidence trends, and regional harvesting breakdown</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Monthly Yield Bar Chart */}
          <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-4">
            <h3 className="font-display-lg font-bold text-base text-[#002d1c]">Monthly Botanical Harvest Yield (kg)</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={yieldData}>
                  <XAxis dataKey="month" stroke="#717973" fontSize={12} />
                  <YAxis stroke="#717973" fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="yieldKg" fill="#002d1c" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Traceability Score Line Chart */}
          <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-4">
            <h3 className="font-display-lg font-bold text-base text-[#002d1c]">Batch Traceability Confidence Score (%)</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={confidenceData}>
                  <XAxis dataKey="batch" stroke="#717973" fontSize={12} />
                  <YAxis stroke="#717973" domain={[70, 100]} fontSize={12} />
                  <Tooltip />
                  <Line type="monotone" dataKey="score" stroke="#002d1c" strokeWidth={3} dot={{ r: 6, fill: '#c0edd3' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
