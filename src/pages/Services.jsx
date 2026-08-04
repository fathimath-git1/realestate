import React, { useState } from 'react';
import { servicesData } from '../data/servicesData';
import { 
  Home, 
  TrendingUp, 
  Key, 
  Building2, 
  Calculator, 
  ShieldCheck, 
  PieChart, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  Send
} from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap = {
  Home,
  TrendingUp,
  Key,
  Building2,
  Calculator,
  ShieldCheck,
  PieChart
};

export default function Services() {
  const [requestedService, setRequestedService] = useState(null);
  const [formSent, setFormSent] = useState(false);

  const handleSubmitServiceForm = (e) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setRequestedService(null);
    }, 4000);
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Page Title */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-semibold">
          <Sparkles className="w-4 h-4" /> AI-Enhanced Real Estate Advisory
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Our <span className="blue-text-gradient">Professional Services</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          From legal title checks to home loans and automated valuation, experience end-to-end real estate services powered by Real Estate AI.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {servicesData.map((srv) => {
          const IconComponent = iconMap[srv.iconName] || Home;
          return (
            <motion.div
              key={srv.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/40 p-6 flex flex-col justify-between space-y-5 backdrop-blur-md shadow-xl hover:shadow-2xl hover:shadow-blue-600/10 transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-700 to-indigo-600 flex items-center justify-center text-white shadow-lg">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-slate-950 text-slate-400 border border-slate-800">
                    {srv.category}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white">{srv.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed mt-2">{srv.shortDesc}</p>
                </div>

                {/* AI Advantage Badge */}
                <div className="p-3.5 rounded-2xl bg-blue-950/40 border border-blue-800/40 text-xs text-blue-300 space-y-1">
                  <p className="font-bold flex items-center gap-1.5 text-blue-400">
                    <Sparkles className="w-3.5 h-3.5" /> Real Estate AI Advantage:
                  </p>
                  <p className="text-[11px] leading-relaxed">{srv.aiAdvantage}</p>
                </div>

                {/* Key Benefits List */}
                <ul className="space-y-2 text-xs text-slate-300 pt-1">
                  {srv.benefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => setRequestedService(srv)}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-blue-600 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all group"
              >
                <span>Request Service Consultation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Service Request Modal */}
      {requestedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl relative">
            <h3 className="text-xl font-bold text-white">Consultation for {requestedService.title}</h3>
            <p className="text-xs text-slate-400">Our AI advisory team will reach out to you within 2 hours.</p>

            {formSent ? (
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 mx-auto" />
                <p className="font-bold">Request Submitted Successfully!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitServiceForm} className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Your Full Name"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
                />
                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setRequestedService(null)}
                    className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Submit Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
