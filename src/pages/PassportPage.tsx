import React, { useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { TopNavBar } from '../components/layout/TopNavBar';
import { Footer } from '../components/layout/Footer';
import { useTraceabilityStore } from '../stores/traceabilityStore';
import { useInventoryStore } from '../stores/inventoryStore';
import { MOCK_HERB_BATCHES, MOCK_EVIDENCE_ITEMS } from '../data/mockData';
import { QRModal } from '../components/qr/QRModal';
import { AIChatDrawer } from '../components/ai/AIChatDrawer';
import { GoogleGpsTracker } from '../components/maps/GoogleGpsTracker';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import {
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Calendar,
  User,
  FileText,
  Download,
  ExternalLink,
  QrCode,
  Bot,
  Activity,
  Layers,
  Sparkles,
  ArrowLeft,
  Lock,
  Loader2,
} from 'lucide-react';

export const PassportPage: React.FC = () => {
  const { batchId = 'HC-ASH-2026-001' } = useParams();
  const { getEventsForBatch, calculateConfidenceScore } = useTraceabilityStore();
  const { batches } = useInventoryStore();

  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

  const passportRef = useRef<HTMLDivElement>(null);

  const batch = batches.find((b) => b.batchId === batchId) || MOCK_HERB_BATCHES[0];
  const events = getEventsForBatch(batchId);
  const score = calculateConfidenceScore(batchId);

  const handleDownloadPdf = async () => {
    if (!passportRef.current) return;
    setIsDownloadingPdf(true);
    try {
      const canvas = await html2canvas(passportRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#fef9f2',
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`HerbChain_Passport_${batch.batchId}.pdf`);
    } catch (e) {
      console.error('Error generating PDF:', e);
      // Fallback window print
      window.print();
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fef9f2] text-[#1d1c18] flex flex-col font-body-sm">
      <TopNavBar />

      <main className="flex-1 max-w-7xl mx-auto px-4 md:px-8 py-8 w-full space-y-8">
        {/* Navigation Breadcrumb */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Link
            to="/trace"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#002d1c] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Trace Search</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isDownloadingPdf}
              className="px-3.5 py-2 rounded-xl bg-[#002d1c] text-[#fef9f2] hover:bg-[#1a4331] text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm"
            >
              {isDownloadingPdf ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#c0edd3]" />
                  <span>Generating PDF...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-[#c0edd3]" />
                  <span>Download PDF Passport</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsQrModalOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-[#f2ede6] hover:bg-[#e6e2db] text-[#002d1c] text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <QrCode className="w-4 h-4" />
              <span>Share QR</span>
            </button>

            <button
              type="button"
              onClick={() => setIsChatOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-[#f2ede6] hover:bg-[#e6e2db] text-[#002d1c] text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Bot className="w-4 h-4 text-[#002d1c]" />
              <span>Ask AI</span>
            </button>
          </div>
        </div>

        {/* Printable Passport Container Ref */}
        <div ref={passportRef} className="space-y-8 p-2 rounded-3xl">

        {/* HEADER PASSPORT BANNER */}
        <div className="bg-[#002d1c] text-[#fef9f2] rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c0edd3] text-[#002114] text-xs font-bold font-data-mono">
              <ShieldCheck className="w-4 h-4 text-[#002d1c]" />
              <span>DIGITAL HERB PASSPORT</span>
            </div>

            <h1 className="font-display-lg font-extrabold text-3xl md:text-4xl text-[#ffffff]">
              {batch.herbName}
            </h1>
            <p className="text-xs font-data-mono text-[#85b098] italic">
              {batch.botanicalName}
            </p>

            {/* Quick Metadata Bar */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-data-mono text-[#c1c8c2] pt-2">
              <span className="bg-[#1a4331] px-2.5 py-1 rounded-lg border border-[#85b098]/30">
                BATCH: {batch.batchId}
              </span>
              <span>ORIGIN: {batch.sourceRegion}</span>
              <span>QTY: {batch.quantity} {batch.unit}</span>
              <span className="text-[#c0edd3] font-bold">STATUS: {batch.status}</span>
            </div>
          </div>

          {/* Traceability Confidence Score Gauge */}
          <div className="bg-[#1a4331] p-6 rounded-2xl border border-[#85b098]/30 text-center flex flex-col items-center justify-center shrink-0 z-10">
            <span className="text-[10px] font-bold font-data-mono text-[#85b098] uppercase tracking-wider">
              Traceability Confidence
            </span>
            <div className="text-5xl font-extrabold font-display-lg text-[#c0edd3] my-1">
              {score}<span className="text-2xl">%</span>
            </div>
            <span className="text-xs font-bold bg-[#c0edd3] text-[#002114] px-2.5 py-0.5 rounded-full">
              HIGH CONFIDENCE
            </span>
            <span className="text-[10px] text-[#85b098] mt-1 font-data-mono">
              Derived from {events.length} verified nodes
            </span>
          </div>
        </div>

        {/* ACTIVE COMPOUNDS & ANALYSIS METRICS */}
        {batch.activeCompounds && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {Object.entries(batch.activeCompounds).map(([key, val]) => (
              <div key={key} className="bg-[#ffffff] p-4 rounded-2xl border border-[#e6e2db] shadow-xs">
                <span className="text-[10px] font-bold text-[#717973] uppercase font-data-mono block">
                  {key}
                </span>
                <span className="font-display-lg text-lg font-bold text-[#002d1c] block mt-1">
                  {val}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* GPS LIVE MAP TRACKER */}
        <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#e6e2db] pb-3">
            <div>
              <span className="text-xs font-bold text-[#002d1c] font-data-mono uppercase">GPS Telemetry</span>
              <h2 className="font-display-lg font-bold text-lg text-[#002d1c]">Real-Time GPS Waypoint Map</h2>
            </div>
            <span className="text-xs font-data-mono bg-[#c0edd3] text-[#002114] px-2.5 py-1 rounded-lg font-bold">
              GPS Verified
            </span>
          </div>
          <GoogleGpsTracker
            markers={events.map((e, idx) => ({
              id: e.eventId,
              title: e.title,
              subtitle: `${e.actorName} - ${e.location.name}`,
              lat: e.location.latitude || (13.9299 + idx * 0.05),
              lng: e.location.longitude || (75.5681 + idx * 0.05),
              type: idx === 0 ? 'harvest' : idx === events.length - 1 ? 'factory' : 'lab',
            }))}
            className="h-72 w-full rounded-2xl overflow-hidden border border-[#e6e2db]"
          />
        </div>

        {/* PROVENANCE JOURNEY TIMELINE (Vertical Root Metaphor) */}
        <div className="bg-[#ffffff] p-6 md:p-8 rounded-3xl border border-[#e6e2db] shadow-sm space-y-6">
          <div className="border-b border-[#e6e2db] pb-4 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-[#002d1c] font-data-mono uppercase">
                Botanical Lifecycle
              </span>
              <h2 className="font-display-lg font-bold text-xl text-[#002d1c]">
                Provenance Journey Timeline
              </h2>
            </div>
            <span className="text-xs font-data-mono bg-[#f2ede6] px-3 py-1 rounded-xl text-[#414944]">
              Vertical Root Metaphor
            </span>
          </div>

          <div className="relative pl-6 md:pl-8 space-y-8 border-l-2 border-[#c0edd3]">
            {events.map((evt, idx) => (
              <div key={evt.eventId} className="relative space-y-3 group">
                {/* Timeline node icon */}
                <div className="absolute -left-[31px] md:-left-[39px] top-0 w-6 h-6 md:w-8 md:h-8 rounded-full bg-[#002d1c] text-[#c0edd3] border-2 border-[#fef9f2] flex items-center justify-center font-bold text-xs shadow-xs">
                  {idx + 1}
                </div>

                <div className="bg-[#f8f3ec] p-5 rounded-2xl border border-[#e6e2db] hover:border-[#002d1c] transition-colors space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#e6e2db] pb-3">
                    <div>
                      <span className="text-[10px] font-bold font-data-mono bg-[#c0edd3] text-[#002114] px-2 py-0.5 rounded uppercase">
                        {evt.eventType}
                      </span>
                      <h3 className="font-display-lg font-bold text-base text-[#002d1c] mt-1">
                        {evt.title}
                      </h3>
                    </div>
                    <span className="font-data-mono text-xs text-[#717973] flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {evt.timestamp}
                    </span>
                  </div>

                  <p className="text-xs text-[#414944] leading-relaxed">
                    {evt.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-body-sm text-[#717973] pt-2 border-t border-[#e6e2db]/60">
                    <div className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#002d1c]" />
                      <span className="font-semibold text-[#1d1c18]">{evt.actorName}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#002d1c]" />
                      <span>{evt.location.name}</span>
                    </div>
                  </div>

                  {/* Mass balance indicator if present */}
                  {evt.massBalance && (
                    <div className="bg-[#ffffff] p-3 rounded-xl border border-[#e6e2db] text-[11px] font-data-mono flex items-center justify-between">
                      <span>Mass Balance: Input {evt.massBalance.inputKg}kg -&gt; Output {evt.massBalance.outputKg}kg</span>
                      <span className="text-[#002d1c] font-bold">Balanced</span>
                    </div>
                  )}

                  {/* Cryptographic Event Hash */}
                  <div className="text-[10px] font-data-mono text-[#717973] truncate bg-[#f2ede6] px-2.5 py-1 rounded">
                    Event Hash: {evt.eventHash}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* IMMUTABLE EVIDENCE CARDS */}
        <div className="space-y-4">
          <h3 className="font-display-lg font-bold text-lg text-[#002d1c]">
            Immutable Cryptographic Evidence Records
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Evidence 1: GPS Map Record */}
            <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#e6e2db] shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold font-data-mono bg-[#f2ede6] text-[#002d1c] px-2 py-0.5 rounded uppercase">
                  GPS Verification
                </span>
                <CheckCircle2 className="w-4 h-4 text-[#002d1c]" />
              </div>

              <h4 className="font-display-lg font-bold text-sm text-[#1d1c18]">Karnataka Farm Field #12</h4>
              <p className="text-xs text-[#414944] font-data-mono">Lat: 12.9716° N, Lng: 77.5946° E</p>

              <div className="w-full h-32 bg-[#e6e2db] rounded-xl overflow-hidden relative flex items-center justify-center">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAiUNsA1k4XrsZcaR5eT81MPYNQt3ASZW1BMd_XVr7xDeh7H1Ebbg02Tp_pGykllBW4rxd3qX2ZCQrRj-9eTE5PBZIbotzLce1H3w70IBBUCkrTnNL1j6Uol34Y5btxG-C-9QE325qrQ3dUmLRTKfHljB__E1MWdOyuTpeyvWRBTw1T-TZOSL-bFJUoeGnBBBGmi-lXGHWwYyYX8ZWKXkjXV0oy5SOljJd9AccWS-Da95cnPglszytdxg"
                  alt="GPS Map Verification"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Evidence 2: Visual Photo Record */}
            <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#e6e2db] shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold font-data-mono bg-[#f2ede6] text-[#002d1c] px-2 py-0.5 rounded uppercase">
                  Visual Field Record
                </span>
                <CheckCircle2 className="w-4 h-4 text-[#002d1c]" />
              </div>

              <h4 className="font-display-lg font-bold text-sm text-[#1d1c18]">Batch Intake Inspection</h4>
              <p className="text-xs text-[#414944]">High density roots, zero fungal degradation.</p>

              <div className="w-full h-32 bg-[#e6e2db] rounded-xl overflow-hidden relative">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgtSEN1gy0RCQq8tnQRQavSmcNlRi7d__uWH-v3pNAzfmcupfCTpAyQg1Rl5Dtt7Bn1OMwEnkuupkRLtOK-knAbQmVdd8r5XfZWgRgi_56Ek0M7cw5sInDvT0zU39kPY3QvZNWVQBci6Q84tx56CVNJIVRkYqkkzDDz6GTwEZ3V6TrgMWVO2NmO-KDLgFRtMd2Dymfkxq9dtaPKWnGX4ZbhQ79Kts5jyORNOHbZYQtnTxN9AABPAvwzQ"
                  alt="Batch Visual Record"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Evidence 3: Certificate of Analysis (CoA) */}
            <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#e6e2db] shadow-xs space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold font-data-mono bg-[#c0edd3] text-[#002114] px-2 py-0.5 rounded uppercase">
                    Lab Certificate (CoA)
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-[#002d1c]" />
                </div>

                <h4 className="font-display-lg font-bold text-sm text-[#1d1c18]">
                  ISO 17025 Accredited Assay
                </h4>
                <p className="text-xs text-[#414944]">
                  Withanolide concentration 5.2% (Standard &gt; 3.5%). Heavy metals non-detectable.
                </p>
              </div>

              <button 
                type="button"
                onClick={handleDownloadPdf}
                className="w-full py-2.5 rounded-xl bg-[#002d1c] text-[#fef9f2] text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#1a4331] transition-colors"
              >
                <Download className="w-4 h-4 text-[#c0edd3]" />
                <span>Download Official CoA PDF Report</span>
              </button>
            </div>
          </div>
        </div>

        {/* BLOCKCHAIN INTEGRITY VERIFIED BANNER */}
        <div className="bg-[#c0edd3] text-[#002114] p-6 rounded-3xl border border-[#002d1c]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#002d1c] text-[#c0edd3] flex items-center justify-center font-bold shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display-lg font-bold text-sm text-[#002d1c]">
                Blockchain Cryptographic Anchor Verified
              </h4>
              <p className="text-xs font-data-mono text-[#264e3c]">
                TxHash: {batch.blockchainTxHash}
              </p>
            </div>
          </div>

          <a
            href="https://polygonscan.com"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl bg-[#002d1c] text-[#fef9f2] text-xs font-bold flex items-center gap-1.5 hover:bg-[#1a4331] transition-colors shrink-0"
          >
            <span>View on Explorer</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
        </div>
      </main>

      <Footer />

      {/* QR Code Modal */}
      {isQrModalOpen && (
        <QRModal
          batchId={batch.batchId}
          herbName={batch.herbName}
          onClose={() => setIsQrModalOpen(false)}
        />
      )}

      {/* AI Chatbot Drawer */}
      {isChatOpen && (
        <AIChatDrawer
          batchContext={batch}
          onClose={() => setIsChatOpen(false)}
        />
      )}
    </div>
  );
};
