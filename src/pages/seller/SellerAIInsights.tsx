import React, { useState } from 'react';
import { SellerSidebar } from '../../components/layout/SellerSidebar';
import { MOCK_AI_INSIGHTS, MOCK_HERB_BATCHES, MOCK_TRACEABILITY_EVENTS } from '../../data/mockData';
import { Sparkles, AlertTriangle, ShieldCheck, ArrowUpRight, Loader2, Check } from 'lucide-react';

export const SellerAIInsights: React.FC = () => {
  const [insights, setInsights] = useState(MOCK_AI_INSIGHTS);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [anomalyResult, setAnomalyResult] = useState<any>(null);

  const runAnomalyCheck = async () => {
    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/gemini/anomaly-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          batchData: MOCK_HERB_BATCHES[0],
          eventsData: MOCK_TRACEABILITY_EVENTS['HC-ASH-2026-001'],
        }),
      });
      const data = await res.json();
      setAnomalyResult(data.result || {});
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fef9f2] text-[#1d1c18] flex flex-col md:flex-row font-body-sm">
      <SellerSidebar />

      <main className="flex-1 p-4 sm:p-6 md:p-8 space-y-8 min-w-0 w-full overflow-x-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e6e2db] pb-4">
          <div>
            <h1 className="font-display-lg font-bold text-2xl text-[#002d1c]">AI Predictive Insights</h1>
            <p className="text-xs text-[#414944]">Gemini-driven anomaly detection and market demand forecaster</p>
          </div>

          <button
            onClick={runAnomalyCheck}
            disabled={isAnalyzing}
            className="px-4 py-2.5 rounded-xl bg-[#002d1c] text-[#fef9f2] text-xs font-bold flex items-center gap-2 hover:bg-[#1a4331] transition-colors disabled:opacity-50"
          >
            {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin text-[#c0edd3]" /> : <Sparkles className="w-4 h-4 text-[#c0edd3]" />}
            <span>Run Gemini Audit Scan</span>
          </button>
        </div>

        {/* Gemini Scan Result Banner */}
        {anomalyResult && (
          <div className="bg-[#c0edd3]/30 p-6 rounded-3xl border border-[#85b098] space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-display-lg font-bold text-sm text-[#002d1c] flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#002d1c]" />
                Gemini Provenance Audit Report
              </span>
              <span className="font-data-mono text-xs font-bold bg-[#002d1c] text-[#c0edd3] px-2.5 py-0.5 rounded">
                Risk Level: {anomalyResult.riskLevel || 'LOW'}
              </span>
            </div>
            <p className="text-xs text-[#1d1c18]">{anomalyResult.summary}</p>
          </div>
        )}

        {/* Insights Cards List */}
        <div className="space-y-6">
          {insights.map((insight) => (
            <div
              key={insight.id}
              className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#c0edd3] text-[#002114] flex items-center justify-center font-bold">
                    <Sparkles className="w-4 h-4 text-[#002d1c]" />
                  </div>
                  <h3 className="font-display-lg font-bold text-base text-[#002d1c]">{insight.title}</h3>
                </div>
                <span className="text-[10px] font-bold font-data-mono bg-[#ba1a1a]/10 text-[#ba1a1a] px-2.5 py-0.5 rounded uppercase">
                  {insight.impact} Impact
                </span>
              </div>

              <p className="text-xs text-[#414944] leading-relaxed">{insight.content}</p>

              <div className="pt-2 border-t border-[#e6e2db] flex items-center justify-between">
                <span className="text-[11px] font-data-mono text-[#717973]">{insight.createdAt}</span>
                <button className="px-4 py-2 rounded-xl bg-[#002d1c] text-[#fef9f2] text-xs font-bold hover:bg-[#1a4331] transition-colors">
                  {insight.actionText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
