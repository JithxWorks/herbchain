import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { X, Download, Share2, ExternalLink, ShieldCheck } from 'lucide-react';

interface QRModalProps {
  batchId: string;
  herbName: string;
  onClose: () => void;
}

export const QRModal: React.FC<QRModalProps> = ({ batchId, herbName, onClose }) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  const targetUrl = `${window.location.origin}/verify/${batchId}`;

  useEffect(() => {
    QRCode.toDataURL(targetUrl, { width: 300, margin: 2, color: { dark: '#002d1c', light: '#fef9f2' } })
      ? QRCode.toDataURL(targetUrl, { width: 300, margin: 2, color: { dark: '#002d1c', light: '#fef9f2' } }).then(setQrDataUrl)
      : null;
  }, [batchId, targetUrl]);

  return (
    <div className="fixed inset-0 z-50 bg-[#1d1c18]/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#fef9f2] rounded-3xl border border-[#e6e2db] w-full max-w-sm p-6 shadow-2xl relative text-center space-y-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#f2ede6] hover:bg-[#e6e2db] text-[#1d1c18] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c0edd3] text-[#002114] text-xs font-bold font-data-mono mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Digital Herb Passport</span>
          </div>
          <h2 className="font-display-lg font-bold text-xl text-[#002d1c]">{herbName}</h2>
          <p className="font-data-mono text-xs text-[#717973] uppercase mt-0.5">{batchId}</p>
        </div>

        {/* Generated QR Code */}
        <div className="bg-[#ffffff] p-4 rounded-2xl border border-[#e6e2db] inline-block shadow-sm">
          {qrDataUrl ? (
            <img src={qrDataUrl} alt={`QR Code for ${batchId}`} className="w-48 h-48 mx-auto rounded-lg" />
          ) : (
            <div className="w-48 h-48 flex items-center justify-center bg-[#f2ede6] rounded-lg font-data-mono text-xs text-[#717973]">
              Generating QR...
            </div>
          )}
        </div>

        <p className="text-xs text-[#414944] font-body-sm px-2">
          Scan this QR code with any smartphone camera to inspect the evidence-backed provenance passport.
        </p>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {qrDataUrl && (
            <a
              href={qrDataUrl}
              download={`HerbChain-Passport-${batchId}.png`}
              className="flex-1 px-4 py-2.5 rounded-xl bg-[#002d1c] text-[#fef9f2] text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#1a4331] transition-colors"
            >
              <Download className="w-4 h-4 text-[#c0edd3]" />
              <span>Download</span>
            </a>
          )}
          <a
            href={`/verify/${batchId}`}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2.5 rounded-xl bg-[#f2ede6] text-[#002d1c] text-xs font-bold flex items-center gap-1.5 hover:bg-[#e6e2db] transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Open</span>
          </a>
        </div>
      </div>
    </div>
  );
};
