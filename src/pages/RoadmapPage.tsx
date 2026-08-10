import React from 'react';
import { TopNavBar } from '../components/layout/TopNavBar';
import { Footer } from '../components/layout/Footer';
import { Sparkles, Calendar, CheckCircle2, Circle } from 'lucide-react';

export const RoadmapPage: React.FC = () => {
  const quarters = [
    {
      q: 'Q1 2026',
      status: 'COMPLETED',
      items: [
        'Voice-first field intake with Gemini AI structured parsing',
        'Polygon blockchain cryptographic batch anchor service',
        'Digital Herb Passport public QR scanner and verifier',
      ],
    },
    {
      q: 'Q2 2026',
      status: 'IN PROGRESS',
      items: [
        'IoT GPS & Temperature sensor integration for cold chain vehicles',
        'ISO 17025 Laboratory API auto-signing for Certificates of Analysis',
        'Automated mass balance anomaly flagging engine',
      ],
    },
    {
      q: 'Q3 2026',
      status: 'PLANNED',
      items: [
        'Botanical DNA barcoding integration for raw herb authenticity',
        'Zero-knowledge proof privacy for proprietary commercial formulas',
        'Direct farmer reward micro-payments via tokenized incentives',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#fef9f2] text-[#1d1c18] flex flex-col font-body-sm">
      <TopNavBar />

      <main className="flex-1 max-w-5xl mx-auto px-4 md:px-8 py-12 w-full space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c0edd3] text-[#002114] text-xs font-bold font-data-mono">
            <Sparkles className="w-4 h-4 text-[#002d1c]" />
            <span>2026 PLATFORM ROADMAP</span>
          </div>
          <h1 className="font-display-lg font-extrabold text-3xl md:text-4xl text-[#002d1c]">
            The Future of Botanical Provenance
          </h1>
          <p className="text-sm text-[#414944] max-w-2xl">
            Our strategic vision for expanding evidence-backed traceability across global herbal medicine markets.
          </p>
        </div>

        <div className="space-y-6">
          {quarters.map((q, idx) => (
            <div key={idx} className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#e6e2db] pb-3">
                <span className="font-display-lg font-bold text-lg text-[#002d1c] flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#002d1c]" />
                  {q.q}
                </span>
                <span
                  className={`px-3 py-1 rounded-full font-data-mono text-xs font-bold ${
                    q.status === 'COMPLETED'
                      ? 'bg-[#c0edd3] text-[#002114]'
                      : q.status === 'IN PROGRESS'
                      ? 'bg-[#ffca98] text-[#7a532a]'
                      : 'bg-[#f2ede6] text-[#414944]'
                  }`}
                >
                  {q.status}
                </span>
              </div>

              <ul className="space-y-2 text-xs font-body-sm text-[#414944]">
                {q.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#002d1c] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};
