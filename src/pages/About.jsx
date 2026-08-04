import React from 'react';
import { 
  Building2, 
  Sparkles, 
  Target, 
  Eye, 
  Award, 
  Users, 
  Cpu, 
  ShieldCheck, 
  TrendingUp, 
  CheckCircle2 
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  const teamMembers = [
    {
      name: "Dr. Rajesh V. Krishnamurthy",
      role: "Chief Executive Officer & Founder",
      bio: "20+ years in Indian luxury real estate developments and institutional PropTech innovations.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Sophia Chen",
      role: "Head of AI Architecture",
      bio: "Former AI Research lead specializing in real estate natural language query optimization.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Arjun Nair",
      role: "Chief Operations & Legal Diligence",
      bio: "Senior advocate specializing in RERA compliance, title deeds, and urban municipal clearances.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Meera Kapoor",
      role: "Head of Luxury Customer Concierge",
      bio: "Pioneered high-touch personalized property acquisition services for NRI & HNI investors.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80"
    }
  ];

  const aiWorkflow = [
    {
      step: "01",
      title: "Data Ingestion & Optical OCR",
      desc: "Real Estate AI ingests municipal land registries, architectural blueprints, and RERA court filings."
    },
    {
      step: "02",
      title: "AI Model Processing",
      desc: "Applies natural language summarization, spatial safety indexing, and Automated Valuation Models (AVM)."
    },
    {
      step: "03",
      title: "Legal Title Clear Certificate",
      desc: "Flags encumbrance risks, title disputes, and maintenance fee anomalies before token payment."
    },
    {
      step: "04",
      title: "Hyper-Personalized Matching",
      desc: "Delivers tailored property shortlists and instant conversational answers to buyers."
    }
  ];

  return (
    <div className="pt-28 pb-20 space-y-20">
      
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-semibold">
          <Sparkles className="w-4 h-4" /> Enterprise PropTech Excellence
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white">
          About <span className="blue-text-gradient">Smart RealEstate</span>
        </h1>
        <p className="text-slate-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          We are building the world's most intelligent real estate platform by integrating advanced AI foundation models with institutional luxury property advisory.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white">Our Mission</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              To eliminate asymmetry and friction in real estate transactions by providing home buyers, sellers, and investors with instant, AI-verified market valuations, clear legal titles, and natural language search capabilities.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white">Our Vision</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              To define the global benchmark for enterprise PropTech where every property search is conversational, every legal document is instantly summarized, and every valuation is powered by transparent AI models.
            </p>
          </div>

        </div>
      </section>

      {/* How Real Estate AI Enhances Experience */}
      <section className="bg-slate-900/40 border-y border-slate-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400">Architecture Overview</span>
            <h2 className="text-3xl font-extrabold text-white">How Real Estate AI Powers Our Platform</h2>
            <p className="text-slate-400 text-sm">Four seamless stages of artificial intelligence embedded into real estate acquisition.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {aiWorkflow.map((item) => (
              <div key={item.step} className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 relative">
                <span className="text-4xl font-black text-blue-600/40 block">{item.step}</span>
                <h4 className="font-bold text-white text-base">{item.title}</h4>
                <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Our Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-400">Leadership & Advisory</span>
          <h2 className="text-3xl font-extrabold text-white">Meet Our Executive Team</h2>
          <p className="text-slate-400 text-sm">Industry veterans bringing PropTech innovation to life.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, idx) => (
            <div key={idx} className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden group hover:border-blue-500/40 transition-all">
              <div className="aspect-square overflow-hidden bg-slate-950">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5 space-y-1.5">
                <h4 className="font-bold text-white text-base">{member.name}</h4>
                <p className="text-xs text-blue-400 font-semibold">{member.role}</p>
                <p className="text-xs text-slate-400 leading-relaxed pt-1">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Company Achievements */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-blue-800/40 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Enterprise Milestones</h3>
            <p className="text-slate-300 text-sm">Demonstrating excellence in AI adoption and real estate advisory.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-slate-800">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <p className="text-white font-bold text-base">Best AI PropTech 2026</p>
                <p className="text-xs text-slate-400">Awarded by National Real Estate Forum</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-white font-bold text-base">10,000+ Titles Scanned</p>
                <p className="text-xs text-slate-400">Zero legal title disputes reported</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-amber-600/20 text-amber-400 border border-amber-500/30">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <p className="text-white font-bold text-base">99.4% Client Retention</p>
                <p className="text-xs text-slate-400">Trusted by top developers & NRI investors</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
