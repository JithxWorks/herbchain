import React from 'react';
import { ReceiverSidebar } from '../../components/layout/ReceiverSidebar';
import { useAuthStore } from '../../stores/authStore';
import { User, ShieldCheck, Award, Mail, Phone, MapPin } from 'lucide-react';

export const ReceiverProfile: React.FC = () => {
  const { user } = useAuthStore();

  return (
    <div className="min-h-screen bg-[#fef9f2] text-[#1d1c18] flex flex-col md:flex-row font-body-sm">
      <ReceiverSidebar />

      <main className="flex-1 p-4 sm:p-6 md:p-8 space-y-6 min-w-0 w-full overflow-x-hidden">
        <div className="border-b border-[#e6e2db] pb-4">
          <h1 className="font-display-lg font-bold text-2xl text-[#002d1c]">Customer Profile</h1>
          <p className="text-xs text-[#414944]">Account details and HerbChain rewards membership</p>
        </div>

        <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs max-w-xl space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#7d562d] text-[#ffffff] font-extrabold text-xl flex items-center justify-center font-data-mono">
              AR
            </div>
            <div>
              <h2 className="font-display-lg font-bold text-lg text-[#002d1c]">{user?.name || 'Alex Rivera'}</h2>
              <div className="flex items-center gap-1.5 text-xs text-[#7d562d] font-bold mt-0.5">
                <Award className="w-4 h-4" />
                <span>1,250 HerbChain Rewards Points</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-[#e6e2db] text-xs font-body-sm text-[#414944]">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#002d1c]" />
              <span>{user?.email || 'alex.rivera@herbchain.org'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#002d1c]" />
              <span>+1 (555) 234-5678</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#002d1c]" />
              <span>San Francisco, CA 94107, USA</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
