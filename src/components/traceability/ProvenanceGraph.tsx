import React from 'react';
import { ProvenanceNode, ProvenanceEdge } from '../../types';
import { MOCK_PROVENANCE_NODES, MOCK_PROVENANCE_EDGES } from '../../data/mockData';
import { CheckCircle2, ShieldAlert, ArrowRight, Activity, MapPin, User, Calendar } from 'lucide-react';

interface ProvenanceGraphProps {
  nodes?: ProvenanceNode[];
  edges?: ProvenanceEdge[];
  onNodeSelect?: (node: ProvenanceNode) => void;
  selectedNodeId?: string;
}

export const ProvenanceGraph: React.FC<ProvenanceGraphProps> = ({
  nodes = MOCK_PROVENANCE_NODES,
  edges = MOCK_PROVENANCE_EDGES,
  onNodeSelect,
  selectedNodeId,
}) => {
  return (
    <div className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-sm space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e6e2db] pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#c0edd3] text-[#002114] text-[11px] font-bold font-data-mono uppercase">
            <Activity className="w-3.5 h-3.5 text-[#002d1c]" />
            <span>Interactive Supply Chain Graph</span>
          </div>
          <h3 className="font-display-lg font-bold text-lg text-[#002d1c] mt-1">
            Provenance Lineage & Mass Balance Graph
          </h3>
        </div>

        <div className="flex items-center gap-4 text-xs font-data-mono text-[#717973]">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#002d1c]"></span>
            <span>Verified Node</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffca98]"></span>
            <span>In Processing</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#c0edd3]"></span>
            <span>Active Token</span>
          </span>
        </div>
      </div>

      {/* Horizontal Flow Container */}
      <div className="overflow-x-auto pb-4">
        <div className="min-w-[800px] flex items-center justify-between relative py-6 px-4 bg-[#f8f3ec] rounded-2xl border border-[#e6e2db]">
          {/* Connector Line Background */}
          <div className="absolute top-1/2 left-12 right-12 h-1 bg-[#e6e2db] -translate-y-1/2 z-0"></div>

          {nodes.map((node, index) => {
            const isSelected = selectedNodeId === node.id;
            const isLast = index === nodes.length - 1;

            return (
              <React.Fragment key={node.id}>
                {/* Node Box */}
                <button
                  onClick={() => onNodeSelect && onNodeSelect(node)}
                  className={`relative z-10 w-48 p-4 rounded-2xl border text-left transition-all ${
                    isSelected
                      ? 'bg-[#002d1c] text-[#fef9f2] border-[#002d1c] shadow-lg scale-105'
                      : 'bg-[#ffffff] text-[#1d1c18] border-[#e6e2db] hover:border-[#002d1c] hover:shadow-md'
                  }`}
                >
                  {/* Status Badge */}
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-[10px] font-bold font-data-mono px-2 py-0.5 rounded-md ${
                        isSelected
                          ? 'bg-[#c0edd3] text-[#002114]'
                          : node.type === 'HARVEST'
                          ? 'bg-[#f2ede6] text-[#002d1c]'
                          : node.type === 'LAB'
                          ? 'bg-[#c0edd3] text-[#002114]'
                          : 'bg-[#ffca98]/40 text-[#7a532a]'
                      }`}
                    >
                      {node.type}
                    </span>
                    <span
                      className={`text-[11px] font-bold font-data-mono ${
                        isSelected ? 'text-[#c0edd3]' : 'text-[#002d1c]'
                      }`}
                    >
                      {node.confidence}%
                    </span>
                  </div>

                  <h4 className="font-display-lg text-xs font-bold leading-tight mb-2 truncate">
                    {node.label}
                  </h4>

                  <div className={`space-y-1 text-[11px] font-body-sm ${isSelected ? 'text-[#c1c8c2]' : 'text-[#414944]'}`}>
                    <div className="flex items-center gap-1 truncate">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span>{node.location}</span>
                    </div>
                    <div className="flex items-center gap-1 truncate">
                      <User className="w-3 h-3 shrink-0" />
                      <span>{node.operator}</span>
                    </div>
                    <div className="flex items-center gap-1 truncate font-data-mono">
                      <Calendar className="w-3 h-3 shrink-0" />
                      <span>{node.date}</span>
                    </div>
                  </div>
                </button>

                {/* Edge Arrow */}
                {!isLast && (
                  <div className="relative z-10 flex flex-col items-center justify-center font-data-mono text-[10px] text-[#717973] px-2">
                    <span className="bg-[#fef9f2] px-1.5 py-0.5 rounded border border-[#e6e2db] whitespace-nowrap mb-1 font-semibold">
                      {edges[index]?.label || 'Transfer'}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#002d1c]" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};
