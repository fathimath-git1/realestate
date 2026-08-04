import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  Linkedin, 
  Twitter, 
  Facebook, 
  Instagram,
  Sparkles,
  Building2
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    inquiryType: 'General Inquiry',
    message: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        inquiryType: 'General Inquiry',
        message: ''
      });
    }, 5000);
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Title Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-semibold">
          <Sparkles className="w-4 h-4" /> 24/7 Enterprise Concierge
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Contact <span className="blue-text-gradient">Smart RealEstate</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Have questions about luxury property listings, AI legal title scans, or partnership opportunities? Reach out today.
        </p>
      </div>

      {/* Main Grid: Info + Contact Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Info Column (5 cols) */}
        <div className="lg:col-span-5 space-y-8">
          
          <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-6">
            <h3 className="text-2xl font-bold text-white border-b border-slate-800 pb-3">Office Information</h3>
            
            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-blue-600/20 border border-blue-500/30 text-blue-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Headquarters</h4>
                  <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">
                    Tech Park Center, Level 12, Hitec City, Hyderabad - 500081
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-blue-600/20 border border-blue-500/30 text-blue-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Direct Phone</h4>
                  <p className="text-slate-400 text-xs mt-0.5">+91 1800 425 9000 (Toll Free)</p>
                  <p className="text-slate-400 text-xs">+91 40 6789 1234</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-blue-600/20 border border-blue-500/30 text-blue-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Email Address</h4>
                  <p className="text-slate-400 text-xs mt-0.5">concierge@smartrealty.ai</p>
                  <p className="text-slate-400 text-xs">legal@smartrealty.ai</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-blue-600/20 border border-blue-500/30 text-blue-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Business Hours</h4>
                  <p className="text-slate-400 text-xs mt-0.5">Monday - Saturday: 9:00 AM - 7:30 PM</p>
                  <p className="text-slate-400 text-xs">Sunday: Private Site Visits by Appointment</p>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="pt-4 border-t border-slate-800 space-y-2">
              <p className="text-xs font-semibold text-slate-300">Connect With Us:</p>
              <div className="flex items-center gap-3">
                <a href="#linkedin" className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-blue-400 transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="#twitter" className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-blue-400 transition-colors">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="#facebook" className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-blue-400 transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#instagram" className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-blue-400 transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

        </div>

        {/* Right Form Column (7 cols) */}
        <div className="lg:col-span-7">
          <div className="p-8 sm:p-10 rounded-3xl bg-slate-900/90 border border-slate-800 backdrop-blur-xl shadow-2xl space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-white">Send Us a Message</h3>
              <p className="text-xs text-slate-400 mt-1">Fill out the form below. Client privacy is protected by Enterprise AI Security standards.</p>
            </div>

            {formSubmitted ? (
              <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="text-emerald-400 font-bold text-lg">Message Sent Successfully!</h4>
                <p className="text-slate-300 text-xs max-w-sm mx-auto">
                  Thank you, <span className="font-bold text-white">{formData.fullName || 'Valued Buyer'}</span>. Our senior real estate advisor will respond to your message shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Vikramaditya Sharma"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="vikram@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Inquiry Category</label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Property Buying">Property Buying</option>
                      <option value="Property Selling">Property Selling</option>
                      <option value="AI Demo Request">AI Demo Request</option>
                      <option value="Legal Title Verification">Legal Title Verification</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Your Message *</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your property requirements, target budget, preferred city, or questions..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm hover:from-blue-500 hover:to-indigo-500 transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" /> Send Inquiry
                </button>
              </form>
            )}

          </div>
        </div>

      </div>

      {/* Styled Interactive Google Maps Placeholder UI */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-4 space-y-3">
        <div className="flex items-center justify-between px-2">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Building2 className="w-4 h-4 text-blue-400" /> Headquarters Location Map
          </span>
          <span className="text-[11px] text-slate-400">Tech Park, Hyderabad</span>
        </div>
        <div className="relative aspect-[21/9] w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center text-center p-6">
          <div className="space-y-3 z-10 max-w-sm">
            <div className="w-12 h-12 rounded-full bg-blue-600/30 text-blue-400 flex items-center justify-center mx-auto border border-blue-500/40 animate-pulse">
              <MapPin className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-white text-base">Interactive Map View</h4>
            <p className="text-xs text-slate-400">Tech Park Center, Level 12, Hitec City, Hyderabad - 500081</p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="inline-block px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-500 transition-colors"
            >
              Open in Google Maps
            </a>
          </div>
          {/* Subtle Grid Pattern Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
        </div>
      </div>

    </div>
  );
}
