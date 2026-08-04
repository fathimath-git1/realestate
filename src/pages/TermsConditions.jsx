import React from 'react';
import { FileText, AlertCircle, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function TermsConditions() {
  return (
    <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-slate-300 text-sm leading-relaxed">
      
      <div className="text-center space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-600/20 text-blue-400 border border-blue-500/30">
          <FileText className="w-4 h-4" /> Legal Terms
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Terms & Conditions</h1>
        <p className="text-xs text-slate-400">Effective Date: August 3, 2026</p>
      </div>

      <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
        
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-blue-400" /> 1. AI Demonstration Disclaimer
          </h2>
          <div className="p-4 rounded-2xl bg-blue-950/40 border border-blue-800/40 text-xs text-blue-200">
            <p className="font-bold text-white mb-1">Simulated Real Estate AI Integration Notice:</p>
            <p>
              This website is a frontend-only demonstration of Real Estate AI capability using static JSON data and mock responses. It does not connect to live backend databases or financial loan execution servers.
            </p>
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-blue-400" /> 2. Property Listings & Accuracy
          </h2>
          <p>
            All property descriptions, prices (in ₹ Lakh / ₹ Crore), amenities, and Real Estate AI valuation scores displayed on this platform are for demonstration and illustration purposes.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-blue-400" /> 3. Intellectual Property
          </h2>
          <p>
            All product logos, trade names, and interface concepts belong to their respective copyright holders.
          </p>
        </section>

      </div>

    </div>
  );
}
