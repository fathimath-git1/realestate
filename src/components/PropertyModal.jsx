import React, { useState } from 'react';
import { useFavorites } from '../context/FavoritesContext';
import { 
  X, 
  Heart, 
  MapPin, 
  Sparkles, 
  Bed, 
  Bath, 
  Maximize2, 
  CheckCircle2, 
  AlertCircle, 
  Send, 
  Calendar, 
  ShieldCheck, 
  Share2 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PropertyModal({ property, onClose }) {
  if (!property) return null;

  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(property.id);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'ai-audit' | 'inquire'
  const [agentFormSent, setAgentFormSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    setAgentFormSent(true);
    setTimeout(() => setAgentFormSent(false), 5000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl my-8 flex flex-col max-h-[90vh]"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-950/60 sticky top-0 z-10">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> AI Rating: {property.graniteScore}/100
              </span>
              <span className="text-xs text-slate-400 hidden sm:inline">• {property.status}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={handleShare}
                className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white transition-colors"
                title="Share Link"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => toggleFavorite(property.id)}
                className={`p-2 rounded-xl transition-colors ${
                  favorite ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-slate-800 text-slate-300 hover:text-white'
                }`}
                title="Favorite"
              >
                <Heart className={`w-4 h-4 ${favorite ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Scrollable Body */}
          <div className="overflow-y-auto p-6 space-y-6 flex-grow">
            
            {/* Gallery Section */}
            <div className="space-y-3">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-slate-950 border border-slate-800">
                <img
                  src={property.gallery[activeImageIndex] || property.image}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {property.gallery && property.gallery.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {property.gallery.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-20 h-14 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                        activeImageIndex === idx ? 'border-blue-500 scale-95' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Title & Price Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
              <div>
                <h2 className="text-2xl font-extrabold text-white">{property.title}</h2>
                <p className="text-sm text-slate-400 flex items-center gap-1.5 mt-1">
                  <MapPin className="w-4 h-4 text-blue-400" />
                  {property.address}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs text-slate-400 uppercase tracking-wider font-medium">Asking Price</p>
                <p className="text-3xl font-black text-emerald-400">{property.priceDisplay}</p>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-slate-800">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-5 py-3 text-sm font-semibold border-b-2 transition-all ${
                  activeTab === 'overview'
                    ? 'border-blue-500 text-blue-400 bg-blue-500/10'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                Property Overview
              </button>
              <button
                onClick={() => setActiveTab('ai-audit')}
                className={`px-5 py-3 text-sm font-semibold border-b-2 transition-all flex items-center gap-1.5 ${
                  activeTab === 'ai-audit'
                    ? 'border-blue-500 text-blue-400 bg-blue-500/10'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-4 h-4 text-blue-400" />
                AI Property Audit
              </button>
              <button
                onClick={() => setActiveTab('inquire')}
                className={`px-5 py-3 text-sm font-semibold border-b-2 transition-all ${
                  activeTab === 'inquire'
                    ? 'border-blue-500 text-blue-400 bg-blue-500/10'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                Schedule Visit
              </button>
            </div>

            {/* Tab 1: Overview */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                
                {/* Key Specs Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {property.bhk > 0 && (
                    <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-center">
                      <Bed className="w-5 h-5 text-blue-400 mx-auto mb-1" />
                      <p className="text-xs text-slate-400">Bedrooms</p>
                      <p className="text-base font-bold text-white mt-0.5">{property.bhk} BHK</p>
                    </div>
                  )}
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-center">
                    <Bath className="w-5 h-5 text-blue-400 mx-auto mb-1" />
                    <p className="text-xs text-slate-400">Bathrooms</p>
                    <p className="text-base font-bold text-white mt-0.5">{property.bathrooms} Baths</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-center">
                    <Maximize2 className="w-5 h-5 text-blue-400 mx-auto mb-1" />
                    <p className="text-xs text-slate-400">Carpet Area</p>
                    <p className="text-base font-bold text-white mt-0.5">{property.areaSqFt} sq.ft</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-center">
                    <Calendar className="w-5 h-5 text-blue-400 mx-auto mb-1" />
                    <p className="text-xs text-slate-400">Year Built</p>
                    <p className="text-base font-bold text-white mt-0.5">{property.yearBuilt}</p>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h4 className="text-base font-bold text-white mb-2">About This Property</h4>
                  <p className="text-slate-300 text-sm leading-relaxed">{property.description}</p>
                </div>

                {/* Amenities */}
                <div>
                  <h4 className="text-base font-bold text-white mb-3">Featured Amenities</h4>
                  <div className="flex flex-wrap gap-2">
                    {property.amenities.map((item, idx) => (
                      <span
                        key={idx}
                        className="px-3.5 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-xs font-medium flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" /> {item}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* Tab 2: AI Audit */}
            {activeTab === 'ai-audit' && (
              <div className="space-y-6">
                
                {/* AI Executive Summary Card */}
                <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-950/60 to-indigo-950/60 border border-blue-800/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-blue-400 font-bold text-sm">
                      <Sparkles className="w-4 h-4" /> Real Estate AI Automated Valuation Brief
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-blue-600 text-white">
                      Score: {property.graniteScore}/100
                    </span>
                  </div>
                  <p className="text-slate-200 text-sm leading-relaxed">{property.aiSummary}</p>
                </div>

                {/* Pros and Cons Matrix */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* AI Pros */}
                  <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/30 space-y-3">
                    <h5 className="text-emerald-400 font-bold text-sm flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" /> AI Identified Strengths
                    </h5>
                    <ul className="space-y-2 text-xs text-slate-300">
                      {property.pros.map((pro, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-emerald-400">•</span>
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* AI Cons */}
                  <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-800/30 space-y-3">
                    <h5 className="text-amber-400 font-bold text-sm flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" /> Considerations & Notes
                    </h5>
                    <ul className="space-y-2 text-xs text-slate-300">
                      {property.cons.map((con, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-amber-400">•</span>
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Title Security Seal */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center flex-shrink-0 border border-blue-500/30">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div className="text-xs">
                    <h5 className="text-white font-bold text-sm">Legal AI Clear Title Certified</h5>
                    <p className="text-slate-400 mt-0.5">30-Year encumbrance search complete. RERA registered & zero municipal violation flags detected.</p>
                  </div>
                </div>

              </div>
            )}

            {/* Tab 3: Schedule Visit / Inquire */}
            {activeTab === 'inquire' && (
              <div className="space-y-5">
                <div className="text-center max-w-md mx-auto space-y-1">
                  <h4 className="text-lg font-bold text-white">Schedule Private Tour or Callback</h4>
                  <p className="text-xs text-slate-400">Our AI Agent will connect you with the lead developer partner in under 15 minutes.</p>
                </div>

                {agentFormSent ? (
                  <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
                    <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                    <h5 className="text-emerald-400 font-bold text-base">Inquiry Request Received!</h5>
                    <p className="text-slate-300 text-xs max-w-sm mx-auto">
                      Thank you! Our AI property concierge has assigned your inquiry to a senior advisor. You will receive an SMS and WhatsApp confirmation shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4 max-w-md mx-auto">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Your Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Vikramaditya Sharma"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="vikram@example.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Preferred Tour Date</label>
                      <input
                        type="date"
                        required
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm hover:from-blue-500 hover:to-indigo-500 transition-all shadow-lg flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      Request Instant Tour Confirmation
                    </button>
                  </form>
                )}
              </div>
            )}

            {copied && (
              <div className="fixed bottom-6 right-6 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold shadow-xl">
                Copied link to clipboard!
              </div>
            )}

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
