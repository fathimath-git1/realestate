import React, { useState } from 'react';
import { featuresData } from '../data/featuresData';
import FeatureCard from '../components/FeatureCard';
import { 
  Sparkles, 
  Search, 
  Columns3, 
  BotMessageSquare, 
  FileText, 
  FileSpreadsheet, 
  HelpCircle, 
  BarChart3, 
  ArrowRight, 
  CheckCircle2, 
  Play, 
  TrendingUp, 
  PieChart, 
  ShieldCheck 
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Features() {
  const [activeTab, setActiveTab] = useState('feat-1');
  const [descInput, setDescInput] = useState('3 BHK sea view villa in Goa with private pool and garden');
  const [generatedDesc, setGeneratedDesc] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const activeFeature = featuresData.find(f => f.id === activeTab) || featuresData[0];

  const handleGenerateDesc = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setGeneratedDesc(`✨ Real Estate AI Luxury Listing Copy:\n"Indulge in coastal elegance with this trophy 3 BHK villa perched along Goa's tranquil shores. Featuring a private plunge pool, lush tropical gardens, and Italian marble interiors. Engineered for high rental yields (+10.2% p.a.) and serene executive living."`);
      setIsGenerating(false);
    }, 800);
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Page Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-semibold">
          <Sparkles className="w-4 h-4" /> Enterprise AI Suite
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Real Estate <span className="blue-text-gradient">AI Capabilities</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Explore 8 enterprise-grade AI modules designed to automate property matching, legal due diligence, copywriting, and market analytics.
        </p>
      </div>

      {/* Grid of All 8 Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {featuresData.map((feat) => (
          <FeatureCard
            key={feat.id}
            feature={feat}
            onSelectFeature={() => setActiveTab(feat.id)}
          />
        ))}
      </div>

      {/* Interactive Feature Playground Preview */}
      <section className="p-8 sm:p-10 rounded-3xl bg-slate-900/90 border border-slate-800 backdrop-blur-xl shadow-2xl space-y-8">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400">Interactive Studio</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">AI Feature Playground</h2>
            <p className="text-xs text-slate-400 mt-1">Select a capability module above to test its simulated output below.</p>
          </div>
          <span className="px-3 py-1.5 rounded-xl bg-blue-600/20 text-blue-300 border border-blue-500/30 text-xs font-bold self-start">
            Active Module: {activeFeature.title}
          </span>
        </div>

        {/* Feature Demo Interface Switch */}
        <div className="space-y-6">
          
          {/* Module 5: Description Generator Demo */}
          {activeFeature.id === 'feat-5' ? (
            <div className="space-y-4 max-w-2xl">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Enter Property Specs / Bullet Points:</label>
                <input
                  type="text"
                  value={descInput}
                  onChange={(e) => setDescInput(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <button
                onClick={handleGenerateDesc}
                disabled={isGenerating}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center gap-2 hover:from-blue-500 hover:to-indigo-500 transition-all shadow-lg"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isGenerating ? 'AI Writing Copy...' : 'Generate AI Marketing Description'}</span>
              </button>

              {generatedDesc && (
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-slate-200 whitespace-pre-line leading-relaxed">
                  {generatedDesc}
                </div>
              )}
            </div>
          ) : activeFeature.id === 'feat-8' ? (
            /* Module 8: Market Insights Dashboard UI */
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                  <p className="text-xs text-slate-400">5-Yr Projected Appreciation</p>
                  <p className="text-2xl font-black text-emerald-400">+14.2% YoY</p>
                  <p className="text-[11px] text-slate-500">Based on Urban Planning Index</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                  <p className="text-xs text-slate-400">Average Gross Rental Yield</p>
                  <p className="text-2xl font-black text-blue-400">6.8% p.a.</p>
                  <p className="text-[11px] text-slate-500">Top metro tech corridor average</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                  <p className="text-xs text-slate-400">Inventory Absorption Rate</p>
                  <p className="text-2xl font-black text-amber-400">42 Days</p>
                  <p className="text-[11px] text-slate-500">3x faster than regional market benchmark</p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <h4 className="font-bold text-white text-sm flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-blue-400" />
                  AI Market Heatmap (Regional Performance)
                </h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs text-slate-300 mb-1">
                      <span>Mumbai Worli Coastal Corridor</span>
                      <span className="text-emerald-400 font-bold">98/100 Growth Index</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full w-[98%]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-slate-300 mb-1">
                      <span>Bengaluru Indiranagar Tech Core</span>
                      <span className="text-blue-400 font-bold">95/100 Growth Index</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full w-[95%]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-slate-300 mb-1">
                      <span>North Goa Beachside Corridor</span>
                      <span className="text-amber-400 font-bold">97/100 Growth Index</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full w-[97%]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* General Feature Summary Output */
            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 max-w-3xl">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-400" /> {activeFeature.title} Overview
              </h4>
              <p className="text-slate-300 text-sm leading-relaxed">{activeFeature.fullDesc}</p>
              <div className="space-y-2 pt-2 border-t border-slate-800/80">
                <p className="text-xs font-semibold text-blue-400">Core Highlights:</p>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {activeFeature.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

        </div>

      </section>

    </div>
  );
}
