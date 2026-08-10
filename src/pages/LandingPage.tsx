import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TopNavBar } from '../components/layout/TopNavBar';
import { Footer } from '../components/layout/Footer';
import { OfflineBanner } from '../components/layout/OfflineBanner';
import { useLanguageStore } from '../stores/languageStore';
import {
  Search,
  QrCode,
  ArrowRight,
  ShieldCheck,
  Mic,
  Database,
  GitBranch,
  Sparkles,
  CheckCircle2,
  FileCheck2,
  Lock,
} from 'lucide-react';
import { QRScannerModal } from '../components/qr/QRScannerModal';

export const LandingPage: React.FC = () => {
  const { t } = useLanguageStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/verify/${searchQuery.trim()}`);
    } else {
      navigate('/verify/HC-ASH-2026-001');
    }
  };

  return (
    <div className="min-h-screen bg-[#fef9f2] text-[#1d1c18] flex flex-col font-body-sm">
      <OfflineBanner />
      <TopNavBar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative pt-12 pb-20 px-4 md:px-8 max-w-7xl mx-auto bg-pattern rounded-3xl my-4">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c0edd3] text-[#002114] text-xs font-bold font-data-mono">
              <ShieldCheck className="w-4 h-4 text-[#002d1c]" />
              <span>BOTANICAL EVIDENCE PASSPORT</span>
            </div>

            <h1 className="font-display-lg font-extrabold text-4xl sm:text-5xl md:text-6xl text-[#002d1c] tracking-tight leading-[1.1]">
              {t('heroTitle')}
            </h1>

            <p className="font-body-md text-base md:text-lg text-[#414944] leading-relaxed max-w-2xl">
              {t('heroSubtitle')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                onClick={() => setIsScannerOpen(true)}
                className="px-6 py-3.5 rounded-2xl bg-[#002d1c] hover:bg-[#1a4331] text-[#fef9f2] font-display-lg font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all hover:scale-[1.02]"
              >
                <QrCode className="w-4 h-4 text-[#c0edd3]" />
                <span>{t('traceBatch')}</span>
              </button>

              <Link
                to="/verify/HC-ASH-2026-001"
                className="px-6 py-3.5 rounded-2xl bg-[#f2ede6] hover:bg-[#e6e2db] text-[#002d1c] font-display-lg font-bold text-sm flex items-center justify-center gap-2 transition-all"
              >
                <span>{t('explorePlatform')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/demo"
                className="px-6 py-3.5 rounded-2xl bg-[#ffca98]/50 hover:bg-[#ffca98] text-[#7a532a] font-display-lg font-bold text-sm flex items-center justify-center gap-2 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>Try Demo Runner</span>
              </Link>
            </div>

            {/* Search Batch Lookup Input */}
            <form onSubmit={handleSearchSubmit} className="pt-4 max-w-xl">
              <div className="relative flex items-center bg-[#ffffff] rounded-2xl border border-[#e6e2db] shadow-sm p-1.5 focus-within:ring-2 focus-within:ring-[#002d1c]">
                <Search className="w-5 h-5 text-[#717973] ml-3 shrink-0" />
                <input
                  type="text"
                  placeholder="Enter Batch ID (e.g. HC-ASH-2026-001, BCH-992A)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-data-mono uppercase text-[#1d1c18] bg-transparent focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#002d1c] text-[#fef9f2] text-xs font-bold hover:bg-[#1a4331] transition-colors shrink-0"
                >
                  Verify
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* FEATURES BENTO GRID ("Engineered for Trust") */}
        <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="font-data-mono text-xs font-bold text-[#002d1c] uppercase tracking-wider">
              {t('engineeredForTrust')}
            </span>
            <h2 className="font-display-lg font-extrabold text-3xl md:text-4xl text-[#002d1c]">
              Four Pillars of Botanical Provenance
            </h2>
            <p className="text-sm text-[#414944]">
              Replacing self-declared organic claims with cryptographically anchored field evidence and ISO 17025 laboratory verification.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Digital Herb Passport (Large 2-span) */}
            <div className="md:col-span-2 bg-[#ffffff] p-8 rounded-3xl border border-[#e6e2db] shadow-sm relative overflow-hidden flex flex-col justify-between group">
              <div className="space-y-3 z-10">
                <div className="w-12 h-12 rounded-2xl bg-[#c0edd3] text-[#002114] flex items-center justify-center">
                  <FileCheck2 className="w-6 h-6 text-[#002d1c]" />
                </div>
                <h3 className="font-display-lg font-bold text-xl text-[#002d1c]">
                  {t('digitalPassport')}
                </h3>
                <p className="text-sm text-[#414944] max-w-md">
                  {t('digitalPassportDesc')}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#e6e2db] flex items-center justify-between z-10">
                <div className="flex items-center gap-2 font-data-mono text-xs text-[#002d1c] font-bold">
                  <CheckCircle2 className="w-4 h-4 text-[#002d1c]" />
                  <span>Verified Batch ID: HC-ASH-2026-001</span>
                </div>
                <Link
                  to="/verify/HC-ASH-2026-001"
                  className="text-xs font-bold text-[#002d1c] hover:underline flex items-center gap-1"
                >
                  View Sample Passport
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Card 2: Voice-First Input */}
            <div className="bg-[#f8f3ec] p-8 rounded-3xl border border-[#e6e2db] shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#002d1c] text-[#c0edd3] flex items-center justify-center">
                  <Mic className="w-6 h-6" />
                </div>
                <h3 className="font-display-lg font-bold text-lg text-[#002d1c]">
                  {t('voiceFirst')}
                </h3>
                <p className="text-xs text-[#414944] leading-relaxed">
                  {t('voiceFirstDesc')}
                </p>
              </div>

              <Link
                to="/seller/inventory?action=voice"
                className="text-xs font-bold text-[#002d1c] hover:underline flex items-center gap-1"
              >
                Try Voice Recorder
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Card 3: Blockchain Backed */}
            <div className="bg-[#f8f3ec] p-8 rounded-3xl border border-[#e6e2db] shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#002d1c] text-[#c0edd3] flex items-center justify-center">
                  <Lock className="w-6 h-6" />
                </div>
                <h3 className="font-display-lg font-bold text-lg text-[#002d1c]">
                  {t('blockchainBacked')}
                </h3>
                <p className="text-xs text-[#414944] leading-relaxed">
                  {t('blockchainBackedDesc')}
                </p>
              </div>

              <span className="font-data-mono text-[10px] text-[#717973] uppercase">
                Polygon Ledger Anchored
              </span>
            </div>

            {/* Card 4: Provenance Graph (Large 2-span) */}
            <div className="md:col-span-2 bg-[#ffffff] p-8 rounded-3xl border border-[#e6e2db] shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#c0edd3] text-[#002114] flex items-center justify-center">
                  <GitBranch className="w-6 h-6 text-[#002d1c]" />
                </div>
                <h3 className="font-display-lg font-bold text-xl text-[#002d1c]">
                  {t('provenanceGraph')}
                </h3>
                <p className="text-sm text-[#414944]">
                  {t('provenanceGraphDesc')}
                </p>
              </div>

              <div className="bg-[#f8f3ec] p-4 rounded-2xl border border-[#e6e2db] flex items-center justify-between text-xs font-data-mono">
                <span className="text-[#002d1c] font-bold">Root -&gt; Transit -&gt; Processing -&gt; Lab -&gt; Retail</span>
                <span className="bg-[#c0edd3] text-[#002114] px-2 py-0.5 rounded font-bold">98% Confidence</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* QR Scanner Modal */}
      {isScannerOpen && <QRScannerModal onClose={() => setIsScannerOpen(false)} />}
    </div>
  );
};
