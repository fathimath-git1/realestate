import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  Sparkles, 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Linkedin, 
  Twitter, 
  Facebook, 
  Instagram,
  ShieldCheck
} from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 relative overflow-hidden">
      
      {/* Top Subtle Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-blue-600/5 blur-3xl pointer-events-none" />

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 via-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-lg">
                <Building2 className="w-6 h-6" />
              </div>
              <span className="font-extrabold text-2xl text-white tracking-tight">
                SMART<span className="text-blue-500">REALTY</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Empowering home buyers, investors, and developers with Real Estate AI foundation models for automated valuation, natural language search, and title legal due diligence.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#linkedin" className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-500/40 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#twitter" className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-500/40 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#facebook" className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-500/40 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#instagram" className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-500/40 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-base tracking-wide border-b border-slate-800 pb-2">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link to="/properties" className="hover:text-blue-400 transition-colors">Featured Properties</Link></li>
              <li><Link to="/ai-assistant" className="hover:text-blue-400 transition-colors flex items-center gap-1.5 text-blue-400 font-medium"><Sparkles className="w-3.5 h-3.5" /> AI Assistant</Link></li>
              <li><Link to="/features" className="hover:text-blue-400 transition-colors">AI Features</Link></li>
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Our Services</Link></li>
              <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Real Estate Services */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-base tracking-wide border-b border-slate-800 pb-2">Services</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Property Buying</Link></li>
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Property Selling</Link></li>
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Luxury Rentals</Link></li>
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Home Loan Assistance</Link></li>
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">AI Property Valuation</Link></li>
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Legal Due Diligence</Link></li>
            </ul>
          </div>

          {/* Column 4: Newsletter Subscription */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-base tracking-wide border-b border-slate-800 pb-2">Real Estate AI Insights</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Subscribe to get monthly market reports, price forecast heatmaps, and exclusive pre-launch villa listings.
            </p>
            
            {subscribed ? (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>Subscribed! Check your inbox for AI market reports.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    className="w-full pl-3 pr-10 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-all"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1.5 p-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
            
            <div className="flex items-center gap-2 pt-2 text-[11px] text-slate-500">
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              <span>Enterprise Data Privacy Guaranteed</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} SmartRealty Inc. All rights reserved. Powered by Real Estate AI.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-slate-300 transition-colors">Terms & Conditions</Link>
            <span>Frontend Demo Version 1.0</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
