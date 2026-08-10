import React, { useState } from 'react';
import { SellerSidebar } from '../../components/layout/SellerSidebar';
import { useInventoryStore } from '../../stores/inventoryStore';
import { useAuthStore } from '../../stores/authStore';
import { MOCK_AI_INSIGHTS } from '../../data/mockData';
import {
  Bell,
  Sparkles,
  TrendingUp,
  Boxes,
  ShoppingBag,
  ArrowUpRight,
  ShieldCheck,
  PlusCircle,
  Activity,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { VoiceAssistantModal } from '../../components/ai/VoiceAssistantModal';

export const SellerDashboard: React.FC = () => {
  const { batches } = useInventoryStore();
  const { user } = useAuthStore();
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const [showPlanModal, setShowPlanModal] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#fef9f2] text-[#1d1c18] flex flex-col md:flex-row font-body-sm">
      <SellerSidebar onNewBatchClick={() => setIsVoiceModalOpen(true)} />

      <main className="flex-1 p-4 sm:p-6 md:p-8 space-y-8 min-w-0 w-full overflow-x-hidden">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e6e2db] pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold font-data-mono bg-[#c0edd3] text-[#002114] px-2.5 py-0.5 rounded-md">
                Seller Portal
              </span>
              {user && (
                <span className="text-xs text-[#717973] font-data-mono">
                  Logged in as <strong className="text-[#002d1c]">{user.name}</strong> ({user.email})
                </span>
              )}
            </div>
            <h1 className="font-display-lg font-bold text-2xl md:text-3xl text-[#002d1c]">
              Welcome back, {user?.name || 'Producer'}
            </h1>
            <p className="text-xs text-[#414944] mt-0.5">
              Real-time supply chain metrics, AI insights, and batch provenance.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsVoiceModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-[#002d1c] text-[#fef9f2] text-xs font-bold flex items-center gap-2 hover:bg-[#1a4331] transition-colors shadow-xs"
            >
              <PlusCircle className="w-4 h-4 text-[#c0edd3]" />
              <span>+ New Batch Entry</span>
            </button>

            <button className="p-2.5 rounded-xl bg-[#f2ede6] hover:bg-[#e6e2db] text-[#1d1c18] relative transition-colors">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#ba1a1a]"></span>
            </button>
          </div>
        </div>

        {/* BENTO METRICS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Metric 1: Total Revenue */}
          <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-2">
            <div className="flex items-center justify-between text-[#717973]">
              <span className="text-xs font-bold uppercase font-data-mono">Total Revenue</span>
              <TrendingUp className="w-4 h-4 text-[#002d1c]" />
            </div>
            <div className="text-3xl font-extrabold font-display-lg text-[#002d1c]">$124,500</div>
            <div className="text-xs font-semibold text-[#002d1c] flex items-center gap-1 pt-1">
              <span className="bg-[#c0edd3] text-[#002114] px-1.5 py-0.5 rounded font-data-mono">+12.5%</span>
              <span className="text-[#414944]">vs last month</span>
            </div>
          </div>

          {/* Metric 2: Active Orders */}
          <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-2">
            <div className="flex items-center justify-between text-[#717973]">
              <span className="text-xs font-bold uppercase font-data-mono">Active Orders</span>
              <ShoppingBag className="w-4 h-4 text-[#002d1c]" />
            </div>
            <div className="text-3xl font-extrabold font-display-lg text-[#002d1c]">342</div>
            <div className="text-xs font-semibold text-[#414944] pt-1">
              48 pending fulfillment
            </div>
          </div>

          {/* Metric 3: Inventory Health */}
          <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-2">
            <div className="flex items-center justify-between text-[#717973]">
              <span className="text-xs font-bold uppercase font-data-mono">Inventory Valuation</span>
              <Boxes className="w-4 h-4 text-[#002d1c]" />
            </div>
            <div className="text-3xl font-extrabold font-display-lg text-[#002d1c]">$842,100</div>
            <div className="text-xs font-semibold text-[#7a532a] pt-1">
              12 low stock SKUs
            </div>
          </div>
        </div>

        {/* GEMINI INSIGHT PANEL (Green Spark Card) */}
        <div className="bg-[#1a4331] text-[#fef9f2] p-6 md:p-8 rounded-3xl border border-[#85b098]/30 shadow-lg relative space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-[#c0edd3] text-[#002114] flex items-center justify-center font-bold">
                <Sparkles className="w-5 h-5 text-[#002d1c]" />
              </div>
              <span className="font-display-lg font-bold text-sm text-[#c0edd3]">
                AI Predictive Intelligence
              </span>
            </div>
            <span className="text-[10px] font-data-mono bg-[#c0edd3] text-[#002114] px-2.5 py-0.5 rounded font-bold uppercase">
              HIGH IMPACT
            </span>
          </div>

          <h3 className="font-display-lg font-bold text-xl text-[#ffffff]">
            Ashwagandha Demand Surge (+45%) Forecasted
          </h3>

          <p className="text-xs text-[#c1c8c2] leading-relaxed max-w-3xl">
            {MOCK_AI_INSIGHTS[0].content}
          </p>

          <div className="pt-2">
            <button
              onClick={() => setShowPlanModal(true)}
              className="px-5 py-2.5 rounded-xl bg-[#c0edd3] hover:bg-[#a4d0b8] text-[#002114] font-bold text-xs flex items-center gap-2 transition-colors"
            >
              <span>Action Procurement Plan</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* RECENT BATCHES TABLE & NETWORK TRACEABILITY */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Batches Table (2-span) */}
          <div className="lg:col-span-2 bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#e6e2db] pb-4">
              <div>
                <h3 className="font-display-lg font-bold text-lg text-[#002d1c]">
                  Active Herb Batches
                </h3>
                <p className="text-xs text-[#414944]">Real-time status across processing hubs</p>
              </div>

              <Link
                to="/seller/inventory"
                className="text-xs font-bold text-[#002d1c] hover:underline flex items-center gap-1"
              >
                <span>View All ({batches.length})</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-body-sm">
                <thead>
                  <tr className="border-b border-[#e6e2db] text-[#717973] font-data-mono uppercase">
                    <th className="py-3 px-2">Batch ID</th>
                    <th className="py-3 px-2">Herb Botanical</th>
                    <th className="py-3 px-2">Qty (kg)</th>
                    <th className="py-3 px-2">Trace Score</th>
                    <th className="py-3 px-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e6e2db]">
                  {batches.map((b) => (
                    <tr key={b.batchId} className="hover:bg-[#f8f3ec] transition-colors">
                      <td className="py-3 px-2 font-data-mono font-bold text-[#002d1c]">
                        <Link to={`/verify/${b.batchId}`} className="hover:underline">
                          {b.batchId}
                        </Link>
                      </td>
                      <td className="py-3 px-2">
                        <span className="font-bold block text-[#1d1c18]">{b.herbName}</span>
                        <span className="text-[10px] text-[#717973] italic block">{b.botanicalName}</span>
                      </td>
                      <td className="py-3 px-2 font-data-mono font-bold text-[#1d1c18]">{b.quantity}</td>
                      <td className="py-3 px-2">
                        <span className="px-2 py-0.5 rounded-full bg-[#c0edd3] text-[#002114] font-data-mono text-[10px] font-bold">
                          {b.traceabilityConfidence}% Verified
                        </span>
                      </td>
                      <td className="py-3 px-2">
                        <span className="px-2 py-0.5 rounded-md bg-[#f2ede6] text-[#002d1c] font-data-mono text-[10px] font-semibold">
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Network Traceability Card */}
          <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#002d1c]" />
                <h3 className="font-display-lg font-bold text-lg text-[#002d1c]">
                  Network Traceability
                </h3>
              </div>

              {/* Gauge */}
              <div className="bg-[#f8f3ec] p-6 rounded-2xl border border-[#e6e2db] text-center space-y-2">
                <span className="text-xs font-bold text-[#717973] uppercase font-data-mono">
                  Overall Confidence
                </span>
                <div className="text-5xl font-extrabold font-display-lg text-[#002d1c]">
                  94<span className="text-2xl">%</span>
                </div>
                <p className="text-xs text-[#414944]">High Verification Score</p>
              </div>

              <div className="space-y-2 text-xs font-body-sm text-[#414944]">
                <div className="flex items-center justify-between border-b border-[#e6e2db] pb-2">
                  <span>Verified Supply Chain Nodes:</span>
                  <span className="font-data-mono font-bold text-[#002d1c]">1,492</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#e6e2db] pb-2">
                  <span>Ledger Transactions:</span>
                  <span className="font-data-mono font-bold text-[#002d1c]">12,840</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => navigate('/seller/traceability')}
              className="w-full py-3 rounded-xl bg-[#002d1c] text-[#fef9f2] text-xs font-bold hover:bg-[#1a4331] transition-colors"
            >
              Explore Provenance Graph
            </button>
          </div>
        </div>
      </main>

      {/* Voice Assistant Modal */}
      {isVoiceModalOpen && <VoiceAssistantModal onClose={() => setIsVoiceModalOpen(false)} onParsedData={() => navigate('/seller/inventory')} />}

      {/* Procurement Action Plan Modal */}
      {showPlanModal && (
        <div className="fixed inset-0 z-50 bg-[#1d1c18]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#fef9f2] rounded-3xl border border-[#e6e2db] w-full max-w-lg p-6 shadow-2xl space-y-4">
            <h3 className="font-display-lg font-bold text-xl text-[#002d1c]">
              Action Procurement Plan (Ashwagandha)
            </h3>
            <p className="text-xs text-[#414944]">
              Gemini AI recommends placing a purchase order for 250 kg raw Ashwagandha root with Farmer Ramesh Gowda (Karnataka organic farm zone).
            </p>
            <div className="bg-[#c0edd3]/30 p-4 rounded-2xl border border-[#85b098] space-y-2 text-xs">
              <div className="flex justify-between font-bold text-[#002d1c]">
                <span>Supplier: Ramesh Gowda</span>
                <span>Qty: 250 kg</span>
              </div>
              <p className="text-[#414944]">Estimated Arrival: 5 Business Days | Rate: $18.50/kg</p>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowPlanModal(false)}
                className="px-4 py-2 rounded-xl bg-[#f2ede6] text-[#1d1c18] text-xs font-bold"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowPlanModal(false);
                  alert('Procurement order dispatched to Tier-1 Collector!');
                }}
                className="px-4 py-2 rounded-xl bg-[#002d1c] text-[#fef9f2] text-xs font-bold"
              >
                Dispatch Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
