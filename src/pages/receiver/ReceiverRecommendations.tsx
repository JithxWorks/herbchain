import React from 'react';
import { ReceiverSidebar } from '../../components/layout/ReceiverSidebar';
import { useOrderStore } from '../../stores/orderStore';
import { Sparkles, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ReceiverRecommendations: React.FC = () => {
  const { recommendations } = useOrderStore();

  return (
    <div className="min-h-screen bg-[#fef9f2] text-[#1d1c18] flex flex-col md:flex-row font-body-sm">
      <ReceiverSidebar />

      <main className="flex-1 p-4 sm:p-6 md:p-8 space-y-6 min-w-0 w-full overflow-x-hidden">
        <div className="border-b border-[#e6e2db] pb-4">
          <h1 className="font-display-lg font-bold text-2xl text-[#002d1c]">AI Recommendations</h1>
          <p className="text-xs text-[#414944]">Personalized botanical formulations with verified active compound assays</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.map((rec) => (
            <div key={rec.id} className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-full h-40 bg-[#e6e2db] rounded-2xl overflow-hidden relative">
                  <img src={rec.image} alt={rec.title} className="w-full h-full object-cover" />
                  <span className="absolute top-2 left-2 bg-[#002d1c] text-[#c0edd3] text-[10px] font-bold px-2.5 py-0.5 rounded-full font-data-mono">
                    {rec.badge}
                  </span>
                </div>

                <h3 className="font-display-lg font-bold text-base text-[#002d1c]">{rec.title}</h3>
                <p className="text-xs italic text-[#717973]">{rec.botanicalName}</p>
                <p className="text-xs text-[#414944] leading-relaxed">{rec.description}</p>
              </div>

              <div className="pt-2 border-t border-[#e6e2db] flex items-center justify-between">
                <span className="font-data-mono font-bold text-lg text-[#002d1c]">${rec.price.toFixed(2)}</span>
                <Link
                  to={`/verify/${rec.batchId}`}
                  className="px-4 py-2 rounded-xl bg-[#002d1c] text-[#fef9f2] text-xs font-bold hover:bg-[#1a4331] transition-colors"
                >
                  Inspect Passport
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
