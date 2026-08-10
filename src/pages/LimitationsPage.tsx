import React from 'react';
import { TopNavBar } from '../components/layout/TopNavBar';
import { Footer } from '../components/layout/Footer';
import { AlertTriangle, ShieldAlert, CheckCircle2 } from 'lucide-react';

export const LimitationsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#fef9f2] text-[#1d1c18] flex flex-col font-body-sm">
      <TopNavBar />

      <main className="flex-1 max-w-5xl mx-auto px-4 md:px-8 py-12 w-full space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ffca98] text-[#7a532a] text-xs font-bold font-data-mono">
            <AlertTriangle className="w-4 h-4" />
            <span>TRANSPARENCY & BOUNDARIES</span>
          </div>
          <h1 className="font-display-lg font-extrabold text-3xl md:text-4xl text-[#002d1c]">
            System Limitations & Scope Boundaries
          </h1>
          <p className="text-sm text-[#414944] max-w-2xl">
            HerbChain provides cryptographically anchored physical-digital binding. To maintain rigorous evidence standards, we explicitly outline operational boundaries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-3">
            <h3 className="font-display-lg font-bold text-lg text-[#002d1c]">Physical Oracle Binding</h3>
            <p className="text-xs text-[#414944] leading-relaxed">
              While the blockchain guarantees ledger immutability once data is committed, physical sample substitution at remote harvest sites requires hardware-level tamper-evident packaging or NFC/DNA markers.
            </p>
          </div>

          <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-3">
            <h3 className="font-display-lg font-bold text-lg text-[#002d1c]">Offline Edge Sync Delays</h3>
            <p className="text-xs text-[#414944] leading-relaxed">
              Field entry logs recorded completely offline in deep mountain zones are stored in encrypted IndexedDB storage. Transaction timestamps represent local recording time; blockchain minting occurs upon reconnecting.
            </p>
          </div>

          <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-3">
            <h3 className="font-display-lg font-bold text-lg text-[#002d1c]">Lab Assay Accreditation</h3>
            <p className="text-xs text-[#414944] leading-relaxed">
              Assay certificates depend on ISO 17025 accredited testing facilities. HerbChain verifies digital signatures of lab reports but does not perform independent chemical spectro-analysis in-house.
            </p>
          </div>

          <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-3">
            <h3 className="font-display-lg font-bold text-lg text-[#002d1c]">Mass Balance Tolerance Limits</h3>
            <p className="text-xs text-[#414944] leading-relaxed">
              Botanical drying causes natural weight loss (moisture evaporation). Mass balance algorithms allow configurable variance windows (e.g. 5-10% water weight loss during sun drying) before triggering anomaly alerts.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
