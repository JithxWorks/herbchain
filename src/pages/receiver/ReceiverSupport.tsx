import React, { useState } from 'react';
import { ReceiverSidebar } from '../../components/layout/ReceiverSidebar';
import { Headset, Send, CheckCircle2 } from 'lucide-react';

export const ReceiverSupport: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-[#fef9f2] text-[#1d1c18] flex flex-col md:flex-row font-body-sm">
      <ReceiverSidebar />

      <main className="flex-1 p-4 sm:p-6 md:p-8 space-y-6 min-w-0 w-full overflow-x-hidden">
        <div className="border-b border-[#e6e2db] pb-4">
          <h1 className="font-display-lg font-bold text-2xl text-[#002d1c]">Help & Support</h1>
          <p className="text-xs text-[#414944]">Inquire about batch passports or submit verification questions</p>
        </div>

        <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs max-w-xl space-y-4">
          {submitted ? (
            <div className="bg-[#c0edd3]/30 p-6 rounded-2xl border border-[#85b098] text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-[#002d1c] mx-auto" />
              <h3 className="font-display-lg font-bold text-base text-[#002d1c]">Support Ticket Received</h3>
              <p className="text-xs text-[#414944]">Our botanical quality assurance team will respond within 24 hours.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-4 text-xs"
            >
              <div>
                <label className="block font-bold text-[#1d1c18] mb-1">Batch Passport ID (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. HC-ASH-2026-001"
                  className="w-full px-3 py-2 rounded-xl bg-[#f2ede6] border border-[#e6e2db]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#1d1c18] mb-1">Subject</label>
                <input
                  type="text"
                  placeholder="Inquiry regarding heavy metal lab assays..."
                  required
                  className="w-full px-3 py-2 rounded-xl bg-[#f2ede6] border border-[#e6e2db]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#1d1c18] mb-1">Message</label>
                <textarea
                  rows={4}
                  placeholder="Describe your issue or request..."
                  required
                  className="w-full px-3 py-2 rounded-xl bg-[#f2ede6] border border-[#e6e2db]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#002d1c] text-[#fef9f2] font-bold flex items-center justify-center gap-2 hover:bg-[#1a4331] transition-colors"
              >
                <Send className="w-4 h-4 text-[#c0edd3]" />
                <span>Submit Ticket</span>
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
};
