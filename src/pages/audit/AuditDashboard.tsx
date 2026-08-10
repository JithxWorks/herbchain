import React from 'react';
import { TopNavBar } from '../../components/layout/TopNavBar';
import { Footer } from '../../components/layout/Footer';
import { MOCK_HERB_BATCHES, MOCK_AUDIT_LOGS } from '../../data/mockData';
import { ShieldCheck, CheckCircle2, AlertTriangle, FileText, ExternalLink, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import jsPDF from 'jspdf';

export const AuditDashboard: React.FC = () => {
  const handleDownloadAuditPdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('HerbChain Regulatory & ISO 17025 Audit Compliance Report', 14, 20);
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 28);
    doc.text('Auditor: Dr. S. Rao (ISO Certified Inspector)', 14, 34);

    let y = 46;
    doc.setFontSize(12);
    doc.text('Verified Inspection Logs:', 14, y);
    y += 10;

    MOCK_AUDIT_LOGS.forEach((log, idx) => {
      doc.setFontSize(10);
      doc.text(
        `${idx + 1}. [${log.id}] Batch ${log.batchId} - ${log.action} | Auditor: ${log.auditorName} | Status: ${log.status}`,
        14,
        y
      );
      y += 8;
    });

    doc.save(`HerbChain_Regulatory_Audit_Report_${new Date().toISOString().slice(0, 10)}.pdf`);
  };

  return (
    <div className="min-h-screen bg-[#fef9f2] text-[#1d1c18] flex flex-col font-body-sm">
      <TopNavBar />

      <main className="flex-1 max-w-7xl mx-auto px-4 md:px-8 py-8 w-full space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e6e2db] pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c0edd3] text-[#002114] text-xs font-bold font-data-mono">
              <ShieldCheck className="w-4 h-4 text-[#002d1c]" />
              <span>REGULATORY & AUDITOR PORTAL</span>
            </div>
            <h1 className="font-display-lg font-extrabold text-2xl md:text-3xl text-[#002d1c] mt-2">
              ISO 17025 Quality Oversight
            </h1>
            <p className="text-xs text-[#414944]">Independent compliance audit trails and mass balance checks</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleDownloadAuditPdf}
              className="px-4 py-2.5 rounded-xl bg-[#002d1c] text-[#fef9f2] text-xs font-bold flex items-center gap-2 hover:bg-[#1a4331] transition-colors shadow-sm"
            >
              <Download className="w-4 h-4 text-[#c0edd3]" />
              <span>Export Audit PDF</span>
            </button>

            <div className="bg-[#ffffff] px-4 py-2 rounded-xl border border-[#e6e2db] text-xs font-data-mono font-bold text-[#002d1c]">
              Inspector: Dr. S. Rao
            </div>
          </div>
        </div>

        {/* Audit Logs Table */}
        <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-4">
          <h3 className="font-display-lg font-bold text-lg text-[#002d1c]">Verified Inspection Logs</h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-body-sm">
              <thead>
                <tr className="border-b border-[#e6e2db] text-[#717973] font-data-mono uppercase">
                  <th className="py-3 px-2">Log ID</th>
                  <th className="py-3 px-2">Batch ID</th>
                  <th className="py-3 px-2">Action / Test</th>
                  <th className="py-3 px-2">Auditor</th>
                  <th className="py-3 px-2">Timestamp</th>
                  <th className="py-3 px-2">Status</th>
                  <th className="py-3 px-2">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6e2db]">
                {MOCK_AUDIT_LOGS.map((log) => (
                  <tr key={log.id} className="hover:bg-[#f8f3ec] transition-colors">
                    <td className="py-3 px-2 font-data-mono font-bold text-[#002d1c]">{log.id}</td>
                    <td className="py-3 px-2 font-data-mono font-bold text-[#1d1c18]">{log.batchId}</td>
                    <td className="py-3 px-2">{log.action}</td>
                    <td className="py-3 px-2 font-semibold text-[#1d1c18]">{log.auditorName}</td>
                    <td className="py-3 px-2 font-data-mono text-[#717973]">{log.timestamp}</td>
                    <td className="py-3 px-2">
                      <span className="px-2 py-0.5 rounded-full bg-[#c0edd3] text-[#002114] font-data-mono text-[10px] font-bold">
                        {log.status}
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      <Link
                        to={`/verify/${log.batchId}`}
                        className="text-[#002d1c] hover:underline font-bold text-xs"
                      >
                        Trace
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
