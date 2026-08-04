import React from 'react';
import { ShieldCheck, Lock, Eye, FileText, CheckCircle2 } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-slate-300 text-sm leading-relaxed">
      
      <div className="text-center space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-600/20 text-blue-400 border border-blue-500/30">
          <ShieldCheck className="w-4 h-4" /> Enterprise Security
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Privacy Policy</h1>
        <p className="text-xs text-slate-400">Last updated: August 3, 2026</p>
      </div>

      <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
        
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Lock className="w-5 h-5 text-blue-400" /> 1. Commitment to Data Privacy
          </h2>
          <p>
            At Smart RealEstate ("we", "our", or "us"), we prioritize the security and confidentiality of your personal and financial information. This Privacy Policy outlines how we collect, process, and protect data when you interact with our platform and Real Estate AI tools.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Eye className="w-5 h-5 text-blue-400" /> 2. Information We Collect
          </h2>
          <ul className="space-y-1.5 list-disc pl-5 text-slate-400 text-xs">
            <li>Personal contact details submitted via inquiry and scheduled tour forms (Name, Email, Phone).</li>
            <li>Conversational prompts typed into the Real Estate AI Property Assistant.</li>
            <li>Browsing analytics, device type, and property search criteria for personalization.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-400" /> 3. Real Estate AI Model Privacy
          </h2>
          <p>
            Your search queries and property criteria submitted to the simulated AI Assistant are processed securely. We do not sell or train open foundation models on your personally identifiable real estate transactions or private bank documentation.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-blue-400" /> 4. Your Legal Rights
          </h2>
          <p>
            You retain the right to request deletion of your stored inquiry data, opt out of marketing communications, and request an export of your saved favorite properties at any time by contacting legal@smartrealty.ai.
          </p>
        </section>

      </div>

    </div>
  );
}
