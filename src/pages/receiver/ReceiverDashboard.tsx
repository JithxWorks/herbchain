import React, { useState } from 'react';
import { ReceiverSidebar } from '../../components/layout/ReceiverSidebar';
import { useOrderStore } from '../../stores/orderStore';
import { useAuthStore } from '../../stores/authStore';
import { ShoppingBag, Truck, CheckCircle2, Award, ArrowRight, ShieldCheck, QrCode, Sparkles, Headset } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { QRScannerModal } from '../../components/qr/QRScannerModal';

export const ReceiverDashboard: React.FC = () => {
  const { orders, recommendations } = useOrderStore();
  const { user } = useAuthStore();
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#fef9f2] text-[#1d1c18] flex flex-col md:flex-row font-body-sm">
      <ReceiverSidebar />

      <main className="flex-1 p-4 sm:p-6 md:p-8 space-y-8 min-w-0 w-full overflow-x-hidden">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e6e2db] pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold font-data-mono bg-[#c0edd3] text-[#002114] px-2.5 py-0.5 rounded-md">
                Buyer Portal
              </span>
              {user && (
                <span className="text-xs text-[#717973] font-data-mono">
                  Logged in as <strong className="text-[#002d1c]">{user.name}</strong> ({user.email})
                </span>
              )}
            </div>
            <h1 className="font-display-lg font-bold text-2xl md:text-3xl text-[#002d1c]">
              Welcome Back, {user?.name || 'Buyer'}
            </h1>
            <p className="text-xs text-[#414944] mt-0.5">
              Your verified botanical orders and evidence-backed product passports.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsScannerOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-[#002d1c] text-[#fef9f2] text-xs font-bold flex items-center gap-2 hover:bg-[#1a4331] transition-colors shadow-xs"
            >
              <QrCode className="w-4 h-4 text-[#c0edd3]" />
              <span>Scan Product QR</span>
            </button>

            <Link
              to="/receiver/support"
              className="px-4 py-2.5 rounded-xl bg-[#f2ede6] hover:bg-[#e6e2db] text-[#002d1c] text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Headset className="w-4 h-4" />
              <span>Contact Support</span>
            </Link>
          </div>
        </div>

        {/* METRICS GRID */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#e6e2db] shadow-xs space-y-1">
            <span className="text-[10px] font-bold text-[#717973] uppercase font-data-mono">Active Orders</span>
            <div className="text-2xl font-bold font-display-lg text-[#002d1c]">3</div>
            <span className="text-[11px] text-[#414944]">1 out for delivery</span>
          </div>

          <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#e6e2db] shadow-xs space-y-1">
            <span className="text-[10px] font-bold text-[#717973] uppercase font-data-mono">Delivered Orders</span>
            <div className="text-2xl font-bold font-display-lg text-[#002d1c]">12</div>
            <span className="text-[11px] text-[#002d1c] font-semibold">100% Verified</span>
          </div>

          <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#e6e2db] shadow-xs space-y-1">
            <span className="text-[10px] font-bold text-[#717973] uppercase font-data-mono">Pending Reviews</span>
            <div className="text-2xl font-bold font-display-lg text-[#002d1c]">2</div>
            <span className="text-[11px] text-[#717973]">Earn +50 pts each</span>
          </div>

          <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#e6e2db] shadow-xs space-y-1">
            <span className="text-[10px] font-bold text-[#717973] uppercase font-data-mono">Rewards Points</span>
            <div className="text-2xl font-bold font-display-lg text-[#7d562d] flex items-center gap-1">
              <Award className="w-5 h-5 text-[#7d562d]" />
              1,250
            </div>
            <span className="text-[11px] text-[#7d562d] font-semibold">Gold Tier Member</span>
          </div>
        </div>

        {/* TRACEABILITY SPOTLIGHT BANNER */}
        <div className="bg-[#002d1c] text-[#fef9f2] p-6 rounded-3xl border border-[#002d1c]/20 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c0edd3] text-[#002114] text-xs font-bold font-data-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-[#002d1c]" />
              <span>TRACEABILITY SPOTLIGHT</span>
            </div>
            <h3 className="font-display-lg font-bold text-xl text-[#ffffff]">
              Curious about your recent Turmeric order (#HC-8923)?
            </h3>
            <p className="text-xs text-[#c1c8c2] max-w-2xl">
              Harvested in Alleppey, Kerala on Sep 28. Contains 6.4% active Curcumin with zero synthetic additives.
            </p>
          </div>

          <Link
            to="/verify/BCH-992A"
            className="px-5 py-3 rounded-2xl bg-[#c0edd3] hover:bg-[#a4d0b8] text-[#002114] font-bold text-xs flex items-center gap-2 transition-colors shrink-0"
          >
            <span>Trace Turmeric Passport</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* RECOMMENDATIONS & RECENT ORDERS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Orders Table (2-span) */}
          <div className="lg:col-span-2 bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#e6e2db] pb-4">
              <h3 className="font-display-lg font-bold text-lg text-[#002d1c]">
                Recent Orders
              </h3>
              <Link to="/receiver/orders" className="text-xs font-bold text-[#002d1c] hover:underline">
                View All Orders
              </Link>
            </div>

            <div className="space-y-3">
              {orders.map((o) => (
                <div key={o.orderId} className="bg-[#f8f3ec] p-4 rounded-2xl border border-[#e6e2db] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#e6e2db] overflow-hidden shrink-0">
                      <img src={o.items[0]?.image} alt={o.items[0]?.productName} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-data-mono font-bold text-xs text-[#002d1c]">{o.orderId}</span>
                        <span className="text-[10px] font-bold font-data-mono px-2 py-0.5 rounded bg-[#c0edd3] text-[#002114]">
                          {o.status}
                        </span>
                      </div>
                      <h4 className="font-display-lg text-xs font-bold text-[#1d1c18] mt-0.5">{o.items[0]?.productName}</h4>
                      <p className="text-[11px] text-[#717973]">{o.date} • ${o.totalPrice.toFixed(2)}</p>
                    </div>
                  </div>

                  <Link
                    to={`/verify/${o.items[0]?.batchId}`}
                    className="px-3.5 py-2 rounded-xl bg-[#002d1c] text-[#fef9f2] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#1a4331] transition-colors shrink-0"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#c0edd3]" />
                    <span>Trace Batch</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* AI Recommended Products */}
          <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-[#e6e2db] pb-4">
              <Sparkles className="w-5 h-5 text-[#002d1c]" />
              <h3 className="font-display-lg font-bold text-lg text-[#002d1c]">
                Recommended for You
              </h3>
            </div>

            <div className="space-y-4">
              {recommendations.map((rec) => (
                <div key={rec.id} className="bg-[#f8f3ec] p-4 rounded-2xl border border-[#e6e2db] space-y-3">
                  <div className="w-full h-28 bg-[#e6e2db] rounded-xl overflow-hidden relative">
                    <img src={rec.image} alt={rec.title} className="w-full h-full object-cover" />
                    <span className="absolute top-2 left-2 bg-[#002d1c] text-[#c0edd3] text-[10px] font-bold px-2 py-0.5 rounded font-data-mono">
                      {rec.badge}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-display-lg text-xs font-bold text-[#002d1c]">{rec.title}</h4>
                    <p className="text-[10px] italic text-[#717973]">{rec.botanicalName}</p>
                    <p className="text-xs text-[#414944] mt-1 leading-snug">{rec.description}</p>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="font-data-mono font-bold text-sm text-[#002d1c]">${rec.price.toFixed(2)}</span>
                    <Link
                      to={`/verify/${rec.batchId}`}
                      className="px-3 py-1.5 rounded-lg bg-[#002d1c] text-[#fef9f2] text-xs font-bold hover:bg-[#1a4331] transition-colors"
                    >
                      Inspect Passport
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* QR Scanner Modal */}
      {isScannerOpen && <QRScannerModal onClose={() => setIsScannerOpen(false)} />}
    </div>
  );
};
