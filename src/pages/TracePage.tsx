import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { TopNavBar } from '../components/layout/TopNavBar';
import { Footer } from '../components/layout/Footer';
import { useInventoryStore } from '../stores/inventoryStore';
import { Search, QrCode, ShieldCheck, ArrowRight, CheckCircle2, Filter } from 'lucide-react';
import { QRScannerModal } from '../components/qr/QRScannerModal';

export const TracePage: React.FC = () => {
  const { batches } = useInventoryStore();
  const [query, setQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState('ALL');
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const navigate = useNavigate();

  const filteredBatches = batches.filter((b) => {
    const matchesQuery =
      b.batchId.toLowerCase().includes(query.toLowerCase()) ||
      b.herbName.toLowerCase().includes(query.toLowerCase()) ||
      b.botanicalName.toLowerCase().includes(query.toLowerCase());
    const matchesRegion = regionFilter === 'ALL' || b.sourceRegion.includes(regionFilter);
    return matchesQuery && matchesRegion;
  });

  return (
    <div className="min-h-screen bg-[#fef9f2] text-[#1d1c18] flex flex-col font-body-sm">
      <TopNavBar />

      <main className="flex-1 max-w-7xl mx-auto px-4 md:px-8 py-10 w-full space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c0edd3] text-[#002114] text-xs font-bold font-data-mono">
            <ShieldCheck className="w-4 h-4 text-[#002d1c]" />
            <span>PUBLIC PASSPORT VERIFIER</span>
          </div>
          <h1 className="font-display-lg font-extrabold text-3xl md:text-4xl text-[#002d1c]">
            Trace Any Herb Batch
          </h1>
          <p className="text-sm text-[#414944]">
            Search by Batch ID or Botanical Name to view the complete evidence-backed provenance passport.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-[#ffffff] p-4 rounded-3xl border border-[#e6e2db] shadow-xs max-w-3xl mx-auto flex flex-col md:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-5 h-5 text-[#717973] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Batch ID (e.g. HC-ASH-2026-001)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#f2ede6] border border-[#e6e2db] text-xs font-data-mono uppercase text-[#1d1c18] focus:outline-none focus:ring-2 focus:ring-[#002d1c]"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-40">
              <select
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#f2ede6] border border-[#e6e2db] text-xs font-body-sm text-[#1d1c18] focus:outline-none"
              >
                <option value="ALL">All Regions</option>
                <option value="Karnataka">Karnataka</option>
                <option value="Kerala">Kerala</option>
              </select>
            </div>

            <button
              onClick={() => setIsScannerOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-[#002d1c] text-[#fef9f2] text-xs font-bold flex items-center gap-1.5 hover:bg-[#1a4331] transition-colors shrink-0"
            >
              <QrCode className="w-4 h-4 text-[#c0edd3]" />
              <span>Scan QR</span>
            </button>
          </div>
        </div>

        {/* Batches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBatches.map((batch) => (
            <div
              key={batch.batchId}
              className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs hover:border-[#002d1c] hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-data-mono text-xs font-bold text-[#002d1c] bg-[#c0edd3] px-2.5 py-1 rounded-lg">
                    {batch.batchId}
                  </span>
                  <span className="text-[10px] font-bold font-data-mono bg-[#f2ede6] text-[#414944] px-2 py-0.5 rounded uppercase">
                    {batch.status}
                  </span>
                </div>

                <h3 className="font-display-lg font-bold text-lg text-[#1d1c18]">{batch.herbName}</h3>
                <p className="text-xs italic text-[#717973]">{batch.botanicalName}</p>

                <div className="space-y-1 text-xs text-[#414944] pt-2 border-t border-[#e6e2db]">
                  <p><strong>Origin:</strong> {batch.sourceRegion}</p>
                  <p><strong>Quantity:</strong> {batch.quantity} {batch.unit}</p>
                  <p><strong>Harvest Date:</strong> {batch.harvestDate}</p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to={`/verify/${batch.batchId}`}
                  className="w-full py-2.5 rounded-xl bg-[#002d1c] text-[#fef9f2] text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#1a4331] transition-colors"
                >
                  <span>View Digital Passport</span>
                  <ArrowRight className="w-4 h-4 text-[#c0edd3]" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />

      {/* QR Scanner Modal */}
      {isScannerOpen && <QRScannerModal onClose={() => setIsScannerOpen(false)} />}
    </div>
  );
};
