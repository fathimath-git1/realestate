import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { propertiesData } from '../data/properties';
import { featuresData } from '../data/featuresData';
import { testimonialsData } from '../data/testimonials';
import PropertyCard from '../components/PropertyCard';
import PropertyModal from '../components/PropertyModal';
import FeatureCard from '../components/FeatureCard';
import TestimonialCard from '../components/TestimonialCard';
import FAQ from '../components/FAQ';
import { 
  Search, 
  Sparkles, 
  Building2, 
  Home as HomeIcon, 
  CheckCircle2, 
  ArrowRight, 
  TrendingUp, 
  ShieldCheck, 
  Users, 
  MapPin, 
  Newspaper,
  Bot
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const navigate = useNavigate();
  const [selectedProperty, setSelectedProperty] = useState(null);

  // Search Bar Filter State
  const [searchCity, setSearchCity] = useState('');
  const [searchCategory, setSearchCategory] = useState('');
  const [searchBhk, setSearchBhk] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const queryParams = new URLSearchParams();
    if (searchCity) queryParams.set('city', searchCity);
    if (searchCategory) queryParams.set('category', searchCategory);
    if (searchBhk) queryParams.set('bhk', searchBhk);
    navigate(`/properties?${queryParams.toString()}`);
  };

  const featuredProps = propertiesData.filter(p => p.featured);
  const topFeatures = featuresData.slice(0, 4);

  const categories = [
    { title: "Luxury Apartments", count: "450+ Listings", category: "Apartments", image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80" },
    { title: "Oceanfront Villas", count: "120+ Listings", category: "Villas", image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=600&q=80" },
    { title: "Grade-A Commercial", count: "85+ Listings", category: "Commercial", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80" },
    { title: "Exclusive Penthouses", count: "40+ Listings", category: "Luxury Homes", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80" }
  ];

  const newsArticles = [
    {
      id: 1,
      title: "Real Estate AI Predicts 12% Price Appreciation in Metro Corridors",
      date: "August 2026",
      source: "Real Estate Tech Review",
      snippet: "Machine learning models analyze infrastructure expansion to pinpoint high-growth residential hubs.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      title: "How Natural Language Search is Replacing Traditional Real Estate Filters",
      date: "July 2026",
      source: "PropTech Insights",
      snippet: "Buyers now describe lifestyle needs in plain language, with Real Estate AI returning 99% accurate matches.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 3,
      title: "RERA Digital Verification: AI Reduces Title Legal Checks to Seconds",
      date: "July 2026",
      source: "Housing Law Journal",
      snippet: "Automated encumbrance scanning protects home buyers against title disputes before token payment.",
      image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <div className="space-y-24 pb-16">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
        
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80" 
            alt="Luxury Villa" 
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/40" />
          <div className="absolute inset-0 bg-blue-950/30 backdrop-blur-[2px]" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          
          {/* Top Pill */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/20 border border-blue-400/40 text-blue-300 text-xs font-semibold backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
            <span>Powered by Next-Gen Real Estate AI</span>
          </motion.div>

          {/* Heading */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.1]"
          >
            Find Your Dream Home with <span className="blue-text-gradient">Real Estate AI</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed"
          >
            Experience next-generation real estate with natural language property search, instant AI legal title verification, and automated market valuation.
          </motion.p>

          {/* Interactive Property Search Bar Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-4xl mx-auto p-4 sm:p-5 rounded-3xl bg-slate-900/90 border border-slate-800 backdrop-blur-xl shadow-2xl"
          >
            <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              
              {/* City Filter */}
              <div className="relative">
                <label className="block text-[11px] font-semibold text-slate-400 text-left mb-1 pl-1">City / Region</label>
                <select
                  value={searchCity}
                  onChange={(e) => setSearchCity(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-medium text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="">All Cities</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Goa">Goa</option>
                  <option value="Gurugram">Gurugram</option>
                  <option value="Pune">Pune</option>
                  <option value="Chennai">Chennai</option>
                </select>
              </div>

              {/* Category Filter */}
              <div className="relative">
                <label className="block text-[11px] font-semibold text-slate-400 text-left mb-1 pl-1">Property Type</label>
                <select
                  value={searchCategory}
                  onChange={(e) => setSearchCategory(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-medium text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="">All Categories</option>
                  <option value="Apartments">Apartments</option>
                  <option value="Villas">Villas</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Luxury Homes">Luxury Homes</option>
                </select>
              </div>

              {/* BHK Filter */}
              <div className="relative">
                <label className="block text-[11px] font-semibold text-slate-400 text-left mb-1 pl-1">Bedrooms (BHK)</label>
                <select
                  value={searchBhk}
                  onChange={(e) => setSearchBhk(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-medium text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="">Any BHK</option>
                  <option value="2">2 BHK</option>
                  <option value="3">3 BHK</option>
                  <option value="4">4+ BHK</option>
                </select>
              </div>

              {/* Submit Button */}
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
                >
                  <Search className="w-4 h-4" />
                  <span>Search Properties</span>
                </button>
              </div>

            </form>

            {/* Quick Prompt Hint */}
            <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <Bot className="w-3.5 h-3.5 text-blue-400" />
                Want AI prompt search?
              </span>
              <Link to="/ai-assistant" className="text-blue-400 hover:underline font-medium flex items-center gap-1">
                Open AI Assistant <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

          </motion.div>

        </div>
      </section>

      {/* 2. Property Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-400">Curated Portfolios</span>
          <h2 className="text-3xl font-extrabold text-white">Explore Property Categories</h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">Discover luxury real estate tailored for end-use buyers and high-yield investors.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <Link
              key={idx}
              to={`/properties?category=${encodeURIComponent(cat.category)}`}
              className="group relative rounded-2xl overflow-hidden aspect-[4/5] border border-slate-800 shadow-xl hover:border-blue-500/50 transition-all duration-300"
            >
              <img src={cat.image} alt={cat.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-left">
                <p className="text-xs font-semibold text-blue-400">{cat.count}</p>
                <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">{cat.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Properties Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400">Handpicked Listings</span>
            <h2 className="text-3xl font-extrabold text-white">Featured Properties</h2>
            <p className="text-slate-400 text-sm mt-1">Properties scoring 95+ on AI Automated Valuation & Legal Audit.</p>
          </div>
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 text-sm font-bold text-blue-400 hover:text-blue-300 transition-colors"
          >
            <span>View All Properties</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProps.map((prop) => (
            <PropertyCard
              key={prop.id}
              property={prop}
              onSelectProperty={(p) => setSelectedProperty(p)}
            />
          ))}
        </div>
      </section>

      {/* 4. AI Feature Highlights Section */}
      <section className="bg-slate-900/60 border-y border-slate-800 py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-600/20 text-blue-400 border border-blue-500/30 inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Enterprise AI Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Why Real Estate AI Redefines Property Search</h2>
            <p className="text-slate-400 text-sm">
              Our platform harnesses advanced AI models to streamline every stage of real estate acquisition.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topFeatures.map((feat) => (
              <FeatureCard
                key={feat.id}
                feature={feat}
                onSelectFeature={() => navigate('/features')}
              />
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              to="/ai-assistant"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm shadow-xl shadow-blue-600/30 hover:from-blue-500 hover:to-indigo-500 transition-all"
            >
              <Bot className="w-5 h-5" />
              <span>Try AI Chat Demo Now</span>
            </Link>
          </div>

        </div>
      </section>

      {/* 5. Why Choose Us / Statistics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400">Trusted Platform</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              Enterprise Technology for Smart Property Decisions
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              We combine institutional real estate expertise with advanced AI models to bring transparency, speed, and intelligence to home buyers and property developers.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 mt-1">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">100% Verified Clear Legal Titles</h4>
                  <p className="text-xs text-slate-400">Legal AI performs 30-year automated encumbrance certificate verification.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 mt-1">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Predictive Appreciation Forecasts</h4>
                  <p className="text-xs text-slate-400">Machine learning models project 5-year neighbourhood growth indices with 98% accuracy.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-2">
              <p className="text-3xl sm:text-4xl font-black text-blue-400">₹4,200 Cr+</p>
              <p className="text-xs text-slate-400 font-medium">Properties Valued by AI</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-2">
              <p className="text-3xl sm:text-4xl font-black text-emerald-400">99.2%</p>
              <p className="text-xs text-slate-400 font-medium">Match Precision Rate</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-2">
              <p className="text-3xl sm:text-4xl font-black text-amber-400">&lt; 2 Sec</p>
              <p className="text-xs text-slate-400 font-medium">AI Document Legal Summaries</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-2">
              <p className="text-3xl sm:text-4xl font-black text-indigo-400">12,500+</p>
              <p className="text-xs text-slate-400 font-medium">Happy Buyers & Investors</p>
            </div>
          </div>

        </div>
      </section>

      {/* 6. Client Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-400">Client Reviews</span>
          <h2 className="text-3xl font-extrabold text-white">What Our Buyers Say</h2>
          <p className="text-slate-400 text-sm">Real stories from homeowners and investors who used Real Estate AI.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonialsData.map((item) => (
            <TestimonialCard key={item.id} testimonial={item} />
          ))}
        </div>
      </section>

      {/* 7. Latest Real Estate News */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400">Market Intelligence</span>
            <h2 className="text-3xl font-extrabold text-white">Latest Real Estate News</h2>
            <p className="text-slate-400 text-sm">Static market insights and PropTech AI updates.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {newsArticles.map((article) => (
            <div key={article.id} className="rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden group hover:border-blue-500/40 transition-all flex flex-col justify-between">
              <div>
                <div className="aspect-[16/9] overflow-hidden bg-slate-950">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>{article.source}</span>
                    <span>{article.date}</span>
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {article.snippet}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Frequently Asked Questions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-400">Got Questions?</span>
          <h2 className="text-3xl font-extrabold text-white">Frequently Asked Questions</h2>
          <p className="text-slate-400 text-sm">Everything you need to know about Smart RealEstate and AI platform features.</p>
        </div>

        <FAQ />
      </section>

      {/* Property Details Modal */}
      {selectedProperty && (
        <PropertyModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
        />
      )}

    </div>
  );
}
