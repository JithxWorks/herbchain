import React, { useState } from 'react';
import { Bot, Send, X, Sparkles, User, Loader2 } from 'lucide-react';

interface AIChatDrawerProps {
  onClose: () => void;
  batchContext?: any;
}

export const AIChatDrawer: React.FC<AIChatDrawerProps> = ({ onClose, batchContext }) => {
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([
    {
      role: 'assistant',
      text: 'Namaste! I am HerbChain AI Assistant. Ask me anything about batch provenance, lab purity assays (Withanolides, Curcumin), or supply chain verification.',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const res = await fetch('/api/gemini/chatbot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, batchContext }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: 'assistant', text: data.reply || 'I am unable to answer right now.' }]);
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'Error connecting to HerbChain AI assistant.' },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-[#fef9f2] border-l border-[#e6e2db] shadow-2xl flex flex-col font-body-sm">
      {/* Drawer Header */}
      <div className="p-4 bg-[#002d1c] text-[#fef9f2] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#c0edd3] text-[#002114] flex items-center justify-center font-bold">
            <Bot className="w-5 h-5 text-[#002d1c]" />
          </div>
          <div>
            <h3 className="font-display-lg font-bold text-sm text-[#ffffff]">HerbChain AI Assistant</h3>
            <span className="text-[10px] text-[#85b098] font-data-mono">Verified Botanical Wisdom</span>
          </div>
        </div>
        <button onClick={onClose} className="p-1 rounded-lg hover:bg-[#1a4331] text-[#c0edd3] transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages List */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#f8f3ec]">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-2 ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 font-bold text-xs ${
                m.role === 'user' ? 'bg-[#7d562d] text-[#ffffff]' : 'bg-[#002d1c] text-[#c0edd3]'
              }`}
            >
              {m.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>
            <div
              className={`p-3 rounded-2xl max-w-[80%] text-xs leading-relaxed ${
                m.role === 'user'
                  ? 'bg-[#002d1c] text-[#fef9f2] rounded-tr-none'
                  : 'bg-[#ffffff] text-[#1d1c18] border border-[#e6e2db] rounded-tl-none shadow-xs'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 text-xs text-[#002d1c] font-bold">
            <Loader2 className="w-4 h-4 animate-spin text-[#002d1c]" />
            <span>Consulting botanical ledger...</span>
          </div>
        )}
      </div>

      {/* Input Form */}
      <div className="p-3 bg-[#ffffff] border-t border-[#e6e2db]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Ask about batch purity, active compounds..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-3 py-2 rounded-xl bg-[#f2ede6] border border-[#e6e2db] text-xs text-[#1d1c18] focus:outline-none focus:ring-2 focus:ring-[#002d1c]"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="p-2 rounded-xl bg-[#002d1c] text-[#c0edd3] hover:bg-[#1a4331] disabled:opacity-50 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
