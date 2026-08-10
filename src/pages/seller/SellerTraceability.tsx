import React, { useState } from 'react';
import { SellerSidebar } from '../../components/layout/SellerSidebar';
import { ProvenanceGraph } from '../../components/traceability/ProvenanceGraph';
import { GoogleGpsTracker } from '../../components/maps/GoogleGpsTracker';
import { MOCK_PROVENANCE_NODES, MOCK_PROVENANCE_EDGES } from '../../data/mockData';
import { ProvenanceNode } from '../../types';
import { GitBranch, MapPin, Calendar, User, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const SellerTraceability: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<ProvenanceNode>(MOCK_PROVENANCE_NODES[0]);

  const mapMarkers = MOCK_PROVENANCE_NODES.map((node, index) => ({
    id: node.id,
    title: node.label,
    subtitle: `${node.operator} (${node.location})`,
    lat: 13.9299 + index * 0.08,
    lng: 75.5681 + index * 0.06,
    type: node.type.toLowerCase().includes('harvest')
      ? ('harvest' as const)
      : node.type.toLowerCase().includes('lab')
      ? ('lab' as const)
      : ('factory' as const),
  }));

  return (
    <div className="min-h-screen bg-[#fef9f2] text-[#1d1c18] flex flex-col md:flex-row font-body-sm">
      <SellerSidebar />

      <main className="flex-1 p-4 sm:p-6 md:p-8 space-y-8 min-w-0 w-full overflow-x-hidden">
        <div className="border-b border-[#e6e2db] pb-4">
          <h1 className="font-display-lg font-bold text-2xl text-[#002d1c]">Supply Chain Traceability</h1>
          <p className="text-xs text-[#414944]">Interactive provenance lineage & live GPS map tracking for Batch HC-ASH-2026-001</p>
        </div>

        {/* Live GPS Google Map Tracker */}
        <div className="space-y-3">
          <h2 className="font-display-lg font-bold text-base text-[#002d1c] flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#002d1c]" />
            <span>Botanical Transit & Harvest GPS Coordinates</span>
          </h2>
          <GoogleGpsTracker markers={mapMarkers} className="h-80 w-full rounded-3xl overflow-hidden border border-[#e6e2db] shadow-sm" />
        </div>

        {/* Provenance Lineage Graph */}
        <ProvenanceGraph
          nodes={MOCK_PROVENANCE_NODES}
          edges={MOCK_PROVENANCE_EDGES}
          selectedNodeId={selectedNode.id}
          onNodeSelect={setSelectedNode}
        />

        {/* Node Detail Card */}
        {selectedNode && (
          <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#e6e2db] pb-3">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold font-data-mono px-2.5 py-1 rounded bg-[#c0edd3] text-[#002114]">
                  {selectedNode.type}
                </span>
                <h3 className="font-display-lg font-bold text-base text-[#002d1c]">
                  {selectedNode.label}
                </h3>
              </div>
              <span className="text-xs font-bold font-data-mono text-[#002d1c]">
                Confidence: {selectedNode.confidence}%
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-body-sm text-[#414944]">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#002d1c]" />
                <div>
                  <span className="block text-[10px] text-[#717973] uppercase font-data-mono">Operator</span>
                  <span className="font-bold text-[#1d1c18]">{selectedNode.operator}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#002d1c]" />
                <div>
                  <span className="block text-[10px] text-[#717973] uppercase font-data-mono">Location</span>
                  <span className="font-bold text-[#1d1c18]">{selectedNode.location}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#002d1c]" />
                <div>
                  <span className="block text-[10px] text-[#717973] uppercase font-data-mono">Timestamp</span>
                  <span className="font-bold text-[#1d1c18]">{selectedNode.date}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
