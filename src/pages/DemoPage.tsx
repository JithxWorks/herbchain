import React, { useState } from 'react';
import { TopNavBar } from '../components/layout/TopNavBar';
import { Footer } from '../components/layout/Footer';
import { Play, CheckCircle2, ShieldCheck, Sparkles, ArrowRight, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';

export const DemoPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const steps = [
    {
      title: '1. Voice-First Field Harvesting Record',
      desc: 'Farmer Ramesh Gowda speaks: "Harvested 120 kg Ashwagandha roots at Mysuru plot."',
      status: 'Farmer Ramesh Gowda logged GPS coordinates (12.9716° N, 77.5946° E)',
    },
    {
      title: '2. Gemini Voice-to-Data Structuring',
      desc: 'Gemini AI extracts parameters: Herb: Ashwagandha, Qty: 120kg, Moisture: 8.4%.',
      status: 'Batch ID generated: HC-ASH-2026-001',
    },
    {
      title: '3. Cryptographic Token Minting',
      desc: 'Polygon ledger anchor committed with SHA-256 hash.',
      status: 'TxHash: 0x8f2a9b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a',
    },
    {
      title: '4. Cold Chain Transit Dispatch',
      desc: 'Transferred to Express Bio-Logistics reefer truck (Temp: 4.2°C).',
      status: 'Mass balance verified: 120 kg input',
    },
    {
      title: '5. Primary Processing Hub Intake',
      desc: 'Roots washed, sun-dried, and milled to fine powder.',
      status: 'Mass balance recorded: 100 kg dry powder (16.6% moisture loss loss)',
    },
    {
      title: '6. Batch Split Operation',
      desc: 'Batch split into two 50 kg sub-batches (HC-ASH-2026-001A & 001B) for extract processing.',
      status: 'Lineage child nodes linked in provenance graph',
    },
    {
      title: '7. ISO 17025 Laboratory Assay',
      desc: 'AyurLab Certified Testing conducts HPLC assay for Withanolides.',
      status: 'Withanolides concentration: 5.2% (Standard > 3.5%). Passed heavy metals scan.',
    },
    {
      title: '8. Digital Certificate of Analysis (CoA) Signed',
      desc: 'Lab Officer Dr. S. Rao digitally signs inspection report.',
      status: 'CoA PDF hash linked to Batch HC-ASH-2026-001',
    },
    {
      title: '9. Retail Packaging & QR Printing',
      desc: 'Packaged into 250g glass jars with unique QR code printed on label.',
      status: 'Passport URL bound: /verify/HC-ASH-2026-001',
    },
    {
      title: '10. Customer Order Fulfillment',
      desc: 'Alex Rivera purchases Ashwagandha Extract (#HC-8923).',
      status: 'Order delivered via cold-chain carrier',
    },
    {
      title: '11. Consumer Scans QR Passport',
      desc: 'Alex scans product QR with smartphone camera, viewing complete 100% evidence lineage.',
      status: 'Complete Provenance Verified!',
    },
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
  };

  return (
    <div className="min-h-screen bg-[#fef9f2] text-[#1d1c18] flex flex-col font-body-sm">
      <TopNavBar />

      <main className="flex-1 max-w-5xl mx-auto px-4 md:px-8 py-12 w-full space-y-8">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c0edd3] text-[#002114] text-xs font-bold font-data-mono">
            <Sparkles className="w-4 h-4 text-[#002d1c]" />
            <span>INTERACTIVE LIFECYCLE SIMULATOR</span>
          </div>
          <h1 className="font-display-lg font-extrabold text-3xl md:text-4xl text-[#002d1c]">
            11-Step Botanical Provenance Runner
          </h1>
          <p className="text-sm text-[#414944] max-w-xl mx-auto">
            Experience the complete end-to-end journey from wild harvest field collection to retail consumer QR scan.
          </p>
        </div>

        {/* Runner Controls */}
        <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs flex items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#717973] uppercase font-data-mono block">Progress</span>
            <span className="font-display-lg font-bold text-lg text-[#002d1c]">
              Step {currentStep + 1} of {steps.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleReset}
              className="p-2.5 rounded-xl bg-[#f2ede6] hover:bg-[#e6e2db] text-[#1d1c18] transition-colors"
              title="Reset Demo"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={handleNext}
              disabled={currentStep === steps.length - 1}
              className="px-5 py-2.5 rounded-xl bg-[#002d1c] text-[#fef9f2] text-xs font-bold flex items-center gap-2 hover:bg-[#1a4331] transition-colors disabled:opacity-50"
            >
              <span>Advance Step</span>
              <ArrowRight className="w-4 h-4 text-[#c0edd3]" />
            </button>
          </div>
        </div>

        {/* Active Step Showcase Card */}
        <div className="bg-[#002d1c] text-[#fef9f2] p-8 rounded-3xl border border-[#002d1c] shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold font-data-mono bg-[#c0edd3] text-[#002114] px-3 py-1 rounded-full">
              ACTIVE STAGE
            </span>
            <span className="text-xs font-data-mono text-[#85b098]">
              {Math.round(((currentStep + 1) / steps.length) * 100)}% Complete
            </span>
          </div>

          <h2 className="font-display-lg font-bold text-2xl text-[#ffffff]">
            {steps[currentStep].title}
          </h2>

          <p className="text-sm text-[#c1c8c2] leading-relaxed">
            {steps[currentStep].desc}
          </p>

          <div className="bg-[#1a4331] p-4 rounded-2xl border border-[#85b098]/30 text-xs font-data-mono text-[#c0edd3] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#c0edd3] shrink-0" />
            <span>{steps[currentStep].status}</span>
          </div>

          {currentStep === steps.length - 1 && (
            <div className="pt-4">
              <Link
                to="/verify/HC-ASH-2026-001"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#c0edd3] text-[#002114] font-bold text-xs hover:bg-[#a4d0b8] transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-[#002d1c]" />
                <span>Open Digital Herb Passport</span>
              </Link>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};
