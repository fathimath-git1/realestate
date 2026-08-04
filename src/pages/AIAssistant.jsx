import React, { useState } from 'react';
import Chatbot from '../components/Chatbot';
import PropertyModal from '../components/PropertyModal';
import { Sparkles, Bot, Info, ShieldCheck, Zap, MessageSquareCode } from 'lucide-react';

export default function AIAssistant() {
  const [selectedProperty, setSelectedProperty] = useState(null);

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Page Title & Intro */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-semibold">
          <Sparkles className="w-4 h-4 text-blue-400" /> Interactive AI Demo
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Real Estate <span className="blue-text-gradient">AI Property Assistant</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Ask complex queries in natural language, compare luxury villas, calculate rental yields, or request instant property summaries.
        </p>
      </div>

      {/* Disclaimer Notice Banner */}
      <div className="p-4 rounded-2xl bg-blue-950/40 border border-blue-800/40 max-w-4xl mx-auto text-xs text-blue-200 flex items-center gap-3">
        <Info className="w-5 h-5 text-blue-400 flex-shrink-0" />
        <p className="leading-relaxed">
          <span className="font-bold text-white">Important Notice:</span> This is a frontend demonstration of Real Estate AI integration using simulated responses. No external API keys or live backend services are required.
        </p>
      </div>

      {/* Chatbot Interface Box */}
      <div className="max-w-5xl mx-auto">
        <Chatbot onSelectProperty={(p) => setSelectedProperty(p)} />
      </div>

      {/* Feature Capabilities Grid beneath Chat */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <Zap className="w-5 h-5 text-blue-400" />
          <h4 className="font-bold text-white text-sm">Natural Language NLP</h4>
          <p className="text-xs text-slate-400">Processes multi-constraint prompts like budget, location, and amenity preferences simultaneously.</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <h4 className="font-bold text-white text-sm">Automated Legal Scanner</h4>
          <p className="text-xs text-slate-400">Evaluates RERA filings, title deeds, and encumbrance histories in under 3 seconds.</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <MessageSquareCode className="w-5 h-5 text-amber-400" />
          <h4 className="font-bold text-white text-sm">Smart Comparison Engine</h4>
          <p className="text-xs text-slate-400">Side-by-side metric comparison matrix across financial and spatial specifications.</p>
        </div>
      </div>

      {/* Modal View for Property clicked from Chatbot */}
      {selectedProperty && (
        <PropertyModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
        />
      )}

    </div>
  );
}
