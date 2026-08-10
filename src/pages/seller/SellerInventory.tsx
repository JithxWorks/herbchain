import React, { useState, useEffect } from 'react';
import { SellerSidebar } from '../../components/layout/SellerSidebar';
import { useInventoryStore } from '../../stores/inventoryStore';
import { useSearchParams, Link } from 'react-router-dom';
import { VoiceAssistantModal } from '../../components/ai/VoiceAssistantModal';
import { LiveGpsButton } from '../../components/maps/LiveGpsButton';
import { PlusCircle, Mic, Boxes, Split, QrCode, Search, Filter, ShieldCheck, Check, Download } from 'lucide-react';
import { QRModal } from '../../components/qr/QRModal';
import jsPDF from 'jspdf';

export const SellerInventory: React.FC = () => {
  const { batches, addBatch, splitBatch } = useInventoryStore();
  const [searchParams] = useSearchParams();

  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const [selectedBatchForQr, setSelectedBatchForQr] = useState<any>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [splitParentId, setSplitParentId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    herbName: 'Ashwagandha',
    botanicalName: 'Withania somnifera',
    quantity: 100,
    unit: 'kg' as 'kg' | 'g' | 'ton',
    sourceRegion: 'Karnataka, IND',
    sourceType: 'Organic Farm' as 'Wild Harvest' | 'Organic Farm' | 'Cultivated Plot',
    collectorId: 'COL-9021',
    collectorName: 'Ramesh Gowda',
    currentOwnerId: 'MGR-001',
    currentOwnerName: 'HerbChain Organics',
    status: 'VERIFIED' as any,
    harvestDate: 'Today',
  });

  useEffect(() => {
    if (searchParams.get('action') === 'voice') {
      setIsVoiceOpen(true);
    } else if (searchParams.get('action') === 'new') {
      setShowAddModal(true);
    }
  }, [searchParams]);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addBatch(formData);
    setShowAddModal(false);
  };

  const handleSplitSubmit = (parentId: string) => {
    splitBatch(parentId, [50, 50]);
    setSplitParentId(null);
    alert(`Batch ${parentId} successfully split into 2 equal child batches for processing.`);
  };

  const handleDownloadInventoryPdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('HerbChain Producer Batch Inventory Report', 14, 20);
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 28);

    let y = 40;
    doc.setFontSize(12);
    doc.text('Registered Batches:', 14, y);
    y += 10;

    batches.forEach((b, idx) => {
      doc.setFontSize(10);
      doc.text(
        `${idx + 1}. [${b.batchId}] ${b.herbName} (${b.botanicalName}) - ${b.quantity} ${b.unit} | Region: ${b.sourceRegion}`,
        14,
        y
      );
      y += 8;
    });

    doc.save(`HerbChain_Inventory_Report_${new Date().toISOString().slice(0, 10)}.pdf`);
  };

  return (
    <div className="min-h-screen bg-[#fef9f2] text-[#1d1c18] flex flex-col md:flex-row font-body-sm">
      <SellerSidebar onNewBatchClick={() => setShowAddModal(true)} />

      <main className="flex-1 p-4 sm:p-6 md:p-8 space-y-6 min-w-0 w-full overflow-x-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e6e2db] pb-4">
          <div>
            <h1 className="font-display-lg font-bold text-2xl text-[#002d1c]">Batch Inventory</h1>
            <p className="text-xs text-[#414944]">Manage registered herb batches, voice field intake, and batch splits</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadInventoryPdf}
              className="px-3.5 py-2 rounded-xl bg-[#f2ede6] hover:bg-[#e6e2db] text-[#002d1c] text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-4 h-4 text-[#002d1c]" />
              <span>Export PDF Report</span>
            </button>

            <button
              onClick={() => setIsVoiceOpen(true)}
              className="px-4 py-2 rounded-xl bg-[#c0edd3] text-[#002114] text-xs font-bold flex items-center gap-1.5 hover:bg-[#a4d0b8] transition-colors"
            >
              <Mic className="w-4 h-4 text-[#002d1c]" />
              <span>Voice Field Entry</span>
            </button>

            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 rounded-xl bg-[#002d1c] text-[#fef9f2] text-xs font-bold flex items-center gap-1.5 hover:bg-[#1a4331] transition-colors"
            >
              <PlusCircle className="w-4 h-4 text-[#c0edd3]" />
              <span>Manual Entry</span>
            </button>
          </div>
        </div>

        {/* Inventory Cards List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {batches.map((batch) => (
            <div key={batch.batchId} className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-data-mono text-xs font-bold text-[#002d1c] bg-[#c0edd3] px-2.5 py-0.5 rounded-md">
                    {batch.batchId}
                  </span>
                  <span className="text-[10px] font-bold font-data-mono bg-[#f2ede6] text-[#414944] px-2 py-0.5 rounded uppercase">
                    {batch.status}
                  </span>
                </div>

                <h3 className="font-display-lg font-bold text-lg text-[#1d1c18]">{batch.herbName}</h3>
                <p className="text-xs italic text-[#717973]">{batch.botanicalName}</p>

                <div className="space-y-1 text-xs text-[#414944] pt-2 border-t border-[#e6e2db]/60">
                  <p><strong>Quantity:</strong> {batch.quantity} {batch.unit}</p>
                  <p><strong>Region:</strong> {batch.sourceRegion}</p>
                  <p><strong>Trace Confidence:</strong> {batch.traceabilityConfidence}%</p>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <Link
                  to={`/verify/${batch.batchId}`}
                  className="flex-1 py-2 rounded-xl bg-[#002d1c] text-[#fef9f2] text-xs font-bold text-center hover:bg-[#1a4331] transition-colors"
                >
                  Inspect Passport
                </Link>

                <button
                  onClick={() => setSelectedBatchForQr(batch)}
                  className="p-2 rounded-xl bg-[#f2ede6] hover:bg-[#e6e2db] text-[#002d1c] transition-colors"
                  title="Generate QR Code"
                >
                  <QrCode className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleSplitSubmit(batch.batchId)}
                  className="p-2 rounded-xl bg-[#f2ede6] hover:bg-[#e6e2db] text-[#002d1c] transition-colors"
                  title="Split Batch into Child Batches"
                >
                  <Split className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Voice Assistant Modal */}
      {isVoiceOpen && (
        <VoiceAssistantModal
          onClose={() => setIsVoiceOpen(false)}
          onParsedData={(data) => {
            setFormData((prev) => ({
              ...prev,
              herbName: data.herbName || prev.herbName,
              quantity: data.quantityKg || prev.quantity,
              sourceRegion: data.sourceRegion || prev.sourceRegion,
            }));
            setShowAddModal(true);
          }}
        />
      )}

      {/* Manual Add Batch Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-[#1d1c18]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#fef9f2] rounded-3xl border border-[#e6e2db] w-full max-w-lg p-6 shadow-2xl space-y-4">
            <h2 className="font-display-lg font-bold text-xl text-[#002d1c]">Create New Batch Entry</h2>
            <form onSubmit={handleCreateSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#1d1c18] mb-1">Herb Common Name</label>
                <input
                  type="text"
                  value={formData.herbName}
                  onChange={(e) => setFormData({ ...formData, herbName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#f2ede6] border border-[#e6e2db]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-[#1d1c18] mb-1">Quantity (kg)</label>
                  <input
                    type="number"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-[#f2ede6] border border-[#e6e2db]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#1d1c18] mb-1">Source Region / GPS Coordinates</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={formData.sourceRegion}
                      onChange={(e) => setFormData({ ...formData, sourceRegion: e.target.value })}
                      className="flex-1 px-3 py-2 rounded-xl bg-[#f2ede6] border border-[#e6e2db]"
                    />
                    <LiveGpsButton
                      label="Fix GPS"
                      onCapture={(coords) =>
                        setFormData({
                          ...formData,
                          sourceRegion: `Lat ${coords.lat.toFixed(4)}°, Lng ${coords.lng.toFixed(4)}° (GPS Verified)`,
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-[#f2ede6] text-[#1d1c18] font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#002d1c] text-[#fef9f2] font-bold"
                >
                  Save & Tokenize
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* QR Modal */}
      {selectedBatchForQr && (
        <QRModal
          batchId={selectedBatchForQr.batchId}
          herbName={selectedBatchForQr.herbName}
          onClose={() => setSelectedBatchForQr(null)}
        />
      )}
    </div>
  );
};
