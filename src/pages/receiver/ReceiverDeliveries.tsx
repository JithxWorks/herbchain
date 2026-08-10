import React from 'react';
import { ReceiverSidebar } from '../../components/layout/ReceiverSidebar';
import { Truck, MapPin, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ReceiverDeliveries: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#fef9f2] text-[#1d1c18] flex flex-col md:flex-row font-body-sm">
      <ReceiverSidebar />

      <main className="flex-1 p-4 sm:p-6 md:p-8 space-y-6 min-w-0 w-full overflow-x-hidden">
        <div className="border-b border-[#e6e2db] pb-4">
          <h1 className="font-display-lg font-bold text-2xl text-[#002d1c]">Live Deliveries</h1>
          <p className="text-xs text-[#414944]">Real-time cold-chain shipping status for order #HC-8923</p>
        </div>

        {/* Live Delivery Card */}
        <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#e6e2db] pb-4">
            <div>
              <span className="text-[10px] font-bold font-data-mono bg-[#ffca98] text-[#7a532a] px-2.5 py-0.5 rounded uppercase">
                OUT FOR DELIVERY
              </span>
              <h3 className="font-display-lg font-bold text-lg text-[#002d1c] mt-1">
                Order #HC-8923 • Organic Ashwagandha Extract
              </h3>
              <p className="text-xs text-[#717973] font-data-mono">Carrier: Express Bio-Logistics | Temp: 4.2°C (Cold-Chain Verified)</p>
            </div>

            <Link
              to="/verify/HC-ASH-2026-001"
              className="px-4 py-2 rounded-xl bg-[#002d1c] text-[#fef9f2] text-xs font-bold flex items-center gap-1.5 hover:bg-[#1a4331] transition-colors self-start sm:self-auto"
            >
              <ShieldCheck className="w-4 h-4 text-[#c0edd3]" />
              <span>Inspect Passport</span>
            </Link>
          </div>

          {/* Interactive Route Map Container */}
          <div className="w-full h-64 bg-[#e6e2db] rounded-2xl overflow-hidden relative border border-[#e6e2db]">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAiUNsA1k4XrsZcaR5eT81MPYNQt3ASZW1BMd_XVr7xDeh7H1Ebbg02Tp_pGykllBW4rxd3qX2ZCQrRj-9eTE5PBZIbotzLce1H3w70IBBUCkrTnNL1j6Uol34Y5btxG-C-9QE325qrQ3dUmLRTKfHljB__E1MWdOyuTpeyvWRBTw1T-TZOSL-bFJUoeGnBBBGmi-lXGHWwYyYX8ZWKXkjXV0oy5SOljJd9AccWS-Da95cnPglszytdxg"
              alt="Live Delivery Map"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-[#002d1c] text-[#fef9f2] px-3 py-1.5 rounded-xl text-xs font-data-mono font-bold flex items-center gap-2 shadow-md">
              <span className="w-2.5 h-2.5 rounded-full bg-[#c0edd3] animate-ping"></span>
              <span>Driver 3.2 km away (Estimated arrival: 22 mins)</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
