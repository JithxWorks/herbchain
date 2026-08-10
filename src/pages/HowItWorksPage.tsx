import React from 'react';
import { TopNavBar } from '../components/layout/TopNavBar';
import { Footer } from '../components/layout/Footer';
import { Link } from 'react-router-dom';
import { ShieldCheck, CheckCircle2, GitBranch, Mic, Lock, ArrowRight } from 'lucide-react';

export const HowItWorksPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#fef9f2] text-[#1d1c18] flex flex-col font-body-sm">
      <TopNavBar />

      <main className="flex-1 max-w-7xl mx-auto px-4 md:px-8 py-12 w-full space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="font-data-mono text-xs font-bold text-[#002d1c] uppercase tracking-wider bg-[#c0edd3] px-3 py-1 rounded-full">
            ARCHITECTURE & METHODOLOGY
          </span>
          <h1 className="font-display-lg font-extrabold text-3xl md:text-5xl text-[#002d1c]">
            How HerbChain Verification Works
          </h1>
          <p className="text-sm md:text-base text-[#414944] leading-relaxed">
            Transitioning Ayurvedic supply chains from untrusted self-declarations to cryptographically anchored, multi-actor field evidence.
          </p>
        </div>

        {/* Step-by-Step Lifecycle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#002d1c] text-[#c0edd3] flex items-center justify-center font-bold font-data-mono">
              01
            </div>
            <h3 className="font-display-lg font-bold text-base text-[#002d1c]">Field Collection</h3>
            <p className="text-xs text-[#414944] leading-relaxed">
              Collectors use voice-first input and GPS geofence matching to record raw plant harvest location and quantity.
            </p>
          </div>

          <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#002d1c] text-[#c0edd3] flex items-center justify-center font-bold font-data-mono">
              02
            </div>
            <h3 className="font-display-lg font-bold text-base text-[#002d1c]">Transit & Processing</h3>
            <p className="text-xs text-[#414944] leading-relaxed">
              Logistics hubs track mass balance (input vs output weight) to prevent illegal mixing or batch dilution.
            </p>
          </div>

          <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#002d1c] text-[#c0edd3] flex items-center justify-center font-bold font-data-mono">
              03
            </div>
            <h3 className="font-display-lg font-bold text-base text-[#002d1c]">ISO 17025 Lab Assay</h3>
            <p className="text-xs text-[#414944] leading-relaxed">
              Third-party accredited laboratories test for active compounds (Withanolides, Curcumin) and upload signed Certificates of Analysis.
            </p>
          </div>

          <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#002d1c] text-[#c0edd3] flex items-center justify-center font-bold font-data-mono">
              04
            </div>
            <h3 className="font-display-lg font-bold text-base text-[#002d1c]">Public Passport</h3>
            <p className="text-xs text-[#414944] leading-relaxed">
              Every retail jar receives a unique QR code connecting consumers directly to the immutable blockchain-anchored ledger.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-[#002d1c] text-[#fef9f2] p-8 rounded-3xl text-center space-y-4">
          <h2 className="font-display-lg font-bold text-2xl text-[#ffffff]">Experience the Complete Journey</h2>
          <p className="text-xs text-[#c1c8c2] max-w-xl mx-auto">
            Test our interactive Demo Runner to simulate an entire 11-step botanical lifecycle in real-time.
          </p>
          <Link
            to="/demo"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#c0edd3] text-[#002114] font-bold text-xs hover:bg-[#a4d0b8] transition-colors"
          >
            <span>Launch Interactive Demo Runner</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};
