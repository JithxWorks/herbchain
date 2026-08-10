import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, QrCode, ArrowRight, Camera } from 'lucide-react';

interface QRScannerModalProps {
  onClose: () => void;
}

export const QRScannerModal: React.FC<QRScannerModalProps> = ({ onClose }) => {
  const [manualCode, setManualCode] = useState('');
  const [isScanning, setIsScanning] = useState(true);
  const navigate = useNavigate();

  const handleLookup = (codeToUse?: string) => {
    const code = (codeToUse || manualCode || 'HC-ASH-2026-001').trim();
    onClose();
    navigate(`/verify/${code}`);
  };

  const sampleCodes = [
    { id: 'HC-ASH-2026-001', name: 'Ashwagandha Organic Batch' },
    { id: 'BCH-992A', name: 'Alleppey Turmeric Batch' },
    { id: 'BCH-770C', name: 'Brahmi Powder Batch' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-[#1d1c18]/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#fef9f2] rounded-3xl border border-[#e6e2db] w-full max-w-md p-6 shadow-2xl relative space-y-6">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#f2ede6] hover:bg-[#e6e2db] text-[#1d1c18] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#002d1c] text-[#c0edd3] flex items-center justify-center font-bold">
            <QrCode className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display-lg font-bold text-lg text-[#002d1c]">Scan Herb Passport</h2>
            <p className="text-xs text-[#414944] font-body-sm">
              Point camera at product QR code or select a batch code
            </p>
          </div>
        </div>

        {/* Scanner Viewport */}
        <div className="relative w-full h-56 bg-[#1d1c18] rounded-2xl overflow-hidden flex flex-col items-center justify-center text-center p-4 border-2 border-dashed border-[#85b098]/40">
          <div className="absolute inset-4 border-2 border-[#c0edd3] rounded-xl pointer-events-none animate-pulse"></div>

          <Camera className="w-10 h-10 text-[#c0edd3] mb-2 animate-bounce" />
          <p className="text-xs font-semibold text-[#fef9f2]">Camera Feed Active</p>
          <p className="text-[11px] text-[#c1c8c2] font-data-mono mt-1">Position QR Code within frame</p>

          <button
            onClick={() => handleLookup('HC-ASH-2026-001')}
            className="mt-4 px-4 py-2 rounded-xl bg-[#c0edd3] text-[#002114] text-xs font-bold hover:bg-[#a4d0b8] transition-colors shadow-sm"
          >
            Simulate Scan (HC-ASH-2026-001)
          </button>
        </div>

        {/* Manual Code Input */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-[#1d1c18] font-data-mono uppercase">
            Or Enter Passport Batch ID
          </label>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleLookup();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="e.g. HC-ASH-2026-001"
              value={manualCode}
              onChange={(e) => setManualCode(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-[#f2ede6] border border-[#e6e2db] text-xs font-data-mono uppercase text-[#1d1c18] focus:outline-none focus:ring-2 focus:ring-[#002d1c]"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-[#002d1c] text-[#fef9f2] text-xs font-bold flex items-center gap-1 hover:bg-[#1a4331] transition-colors shrink-0"
            >
              <span>Trace</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Quick Samples */}
        <div className="space-y-2 pt-2 border-t border-[#e6e2db]">
          <span className="text-[11px] font-bold text-[#717973] uppercase font-data-mono">
            Verified Sample Passport QR Codes:
          </span>
          <div className="grid grid-cols-1 gap-1.5">
            {sampleCodes.map((sc) => (
              <button
                key={sc.id}
                onClick={() => handleLookup(sc.id)}
                className="w-full text-left px-3 py-2 rounded-xl bg-[#f8f3ec] hover:bg-[#f2ede6] border border-[#e6e2db] flex items-center justify-between transition-colors group"
              >
                <div>
                  <span className="font-data-mono text-xs font-bold text-[#002d1c] block">{sc.id}</span>
                  <span className="text-[11px] text-[#414944]">{sc.name}</span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#717973] group-hover:text-[#002d1c] group-hover:translate-x-1 transition-all" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
