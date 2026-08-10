import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1d1c18] text-[#e6e2db] pt-12 pb-8 border-t border-[#414944]/30 font-body-sm text-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-[#414944]/30">
          {/* Brand Info */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#c0edd3] text-[#002114] flex items-center justify-center font-bold">
                <span className="material-symbols-outlined text-xl">eco</span>
              </div>
              <span className="font-display-lg font-bold text-lg text-[#ffffff]">HerbChain</span>
            </div>
            <p className="text-xs text-[#c1c8c2] leading-relaxed">
              Evidence-backed digital passport and supply chain traceability platform for Ayurvedic herbs. Trust in Nature, Verified by Data.
            </p>
          </div>

          {/* Platform Navigation */}
          <div className="space-y-2">
            <h4 className="font-display-lg text-xs font-bold text-[#c0edd3] uppercase tracking-wider font-data-mono">
              Platform
            </h4>
            <ul className="space-y-1.5 text-xs text-[#c1c8c2]">
              <li><Link to="/trace" className="hover:text-[#ffffff] transition-colors">Trace Batch Lookup</Link></li>
              <li><Link to="/verify/HC-ASH-2026-001" className="hover:text-[#ffffff] transition-colors">Digital Passport Sample</Link></li>
              <li><Link to="/how-it-works" className="hover:text-[#ffffff] transition-colors">How It Works</Link></li>
              <li><Link to="/demo" className="hover:text-[#ffffff] transition-colors">11-Step Lifecycle Demo</Link></li>
            </ul>
          </div>

          {/* Dashboards */}
          <div className="space-y-2">
            <h4 className="font-display-lg text-xs font-bold text-[#c0edd3] uppercase tracking-wider font-data-mono">
              Dashboards
            </h4>
            <ul className="space-y-1.5 text-xs text-[#c1c8c2]">
              <li><Link to="/seller" className="hover:text-[#ffffff] transition-colors">Supply Chain Manager</Link></li>
              <li><Link to="/seller/inventory" className="hover:text-[#ffffff] transition-colors">Batch Inventory & Voice</Link></li>
              <li><Link to="/receiver" className="hover:text-[#ffffff] transition-colors">Customer Receiver Hub</Link></li>
              <li><Link to="/audit" className="hover:text-[#ffffff] transition-colors">Auditor & Regulator Portal</Link></li>
            </ul>
          </div>

          {/* Governance & Architecture */}
          <div className="space-y-2">
            <h4 className="font-display-lg text-xs font-bold text-[#c0edd3] uppercase tracking-wider font-data-mono">
              Architecture
            </h4>
            <ul className="space-y-1.5 text-xs text-[#c1c8c2]">
              <li><Link to="/limitations" className="hover:text-[#ffffff] transition-colors">Known Limitations</Link></li>
              <li><Link to="/roadmap" className="hover:text-[#ffffff] transition-colors">2026 Platform Roadmap</Link></li>
              <li><a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-[#ffffff] transition-colors">Smart Contracts (Polygon)</a></li>
              <li><span className="text-[#85b098]">Gemini AI Anomaly Engine</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-[#717973] gap-4">
          <p>© 2024 HerbChain. All rights reserved. Built for Botanical Authenticity & Evidence-Backed Trust.</p>
          <div className="flex items-center gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Provenance</span>
            <span className="font-data-mono text-[11px] text-[#c0edd3]">Network: Polygon Amoy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
