import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { propertiesData } from '../data/properties';
import { useFavorites } from '../context/FavoritesContext';
import PropertyCard from '../components/PropertyCard';
import PropertyModal from '../components/PropertyModal';
import { 
  Search, 
  SlidersHorizontal, 
  Sparkles, 
  Heart, 
  RotateCcw, 
  Building2, 
  Grid, 
  List 
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Properties() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { favorites } = useFavorites();

  const [selectedProperty, setSelectedProperty] = useState(null);

  // Filter States
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [categoryFilter, setCategoryFilter] = useState(searchParams.get('category') || 'All');
  const [cityFilter, setCityFilter] = useState(searchParams.get('city') || 'All');
  const [bhkFilter, setBhkFilter] = useState(searchParams.get('bhk') || 'All');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || 50000000);
  const [sortBy, setSortBy] = useState('graniteScore'); // 'graniteScore' | 'priceAsc' | 'priceDesc'
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(searchParams.get('favorites') === 'true');

  useEffect(() => {
    if (searchParams.get('category')) setCategoryFilter(searchParams.get('category'));
    if (searchParams.get('city')) setCityFilter(searchParams.get('city'));
    if (searchParams.get('bhk')) setBhkFilter(searchParams.get('bhk'));
    if (searchParams.get('favorites') === 'true') setShowFavoritesOnly(true);
  }, [searchParams]);

  // Cities List
  const cities = ['All', 'Mumbai', 'Bengaluru', 'Goa', 'Gurugram', 'Pune', 'Chennai'];
  const categories = ['All', 'Apartments', 'Villas', 'Commercial', 'Luxury Homes'];

  // Filter & Sort Logic
  const filteredProperties = useMemo(() => {
    return propertiesData.filter((prop) => {
      // Search term
      if (searchTerm.trim()) {
        const term = searchTerm.toLowerCase();
        const matchesTitle = prop.title.toLowerCase().includes(term);
        const matchesLoc = prop.location.toLowerCase().includes(term);
        const matchesDesc = prop.description.toLowerCase().includes(term);
        if (!matchesTitle && !matchesLoc && !matchesDesc) return false;
      }

      // Category
      if (categoryFilter !== 'All' && prop.category !== categoryFilter && prop.type !== categoryFilter) {
        return false;
      }

      // City
      if (cityFilter !== 'All' && prop.city.toLowerCase() !== cityFilter.toLowerCase()) {
        return false;
      }

      // BHK
      if (bhkFilter !== 'All') {
        const numBhk = parseInt(bhkFilter, 10);
        if (numBhk === 4 && prop.bhk < 4) return false;
        if (numBhk < 4 && prop.bhk !== numBhk) return false;
      }

      // Price
      if (prop.price > maxPrice) return false;

      // Favorites
      if (showFavoritesOnly && !favorites.includes(prop.id)) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'graniteScore') return b.graniteScore - a.graniteScore;
      if (sortBy === 'priceAsc') return a.price - b.price;
      if (sortBy === 'priceDesc') return b.price - a.price;
      return 0;
    });
  }, [searchTerm, categoryFilter, cityFilter, bhkFilter, maxPrice, sortBy, showFavoritesOnly, favorites]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setCategoryFilter('All');
    setCityFilter('All');
    setBhkFilter('All');
    setMaxPrice(50000000);
    setSortBy('graniteScore');
    setShowFavoritesOnly(false);
    setSearchParams({});
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      
      {/* Header Title */}
      <div className="text-center space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-600/20 text-blue-400 border border-blue-500/30">
          <Sparkles className="w-3.5 h-3.5" /> AI Verified Database
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Explore <span className="blue-text-gradient">Properties</span>
        </h1>
        <p className="text-slate-400 text-sm max-w-xl mx-auto">
          Filter verified luxury homes, villas, and commercial real estate evaluated by Real Estate AI.
        </p>
      </div>

      {/* Filter Control Box */}
      <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 backdrop-blur-xl shadow-2xl space-y-5">
        
        {/* Top Search Input & Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by keyword, street, city, or property name..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border ${
                showFavoritesOnly
                  ? 'bg-red-500 text-white border-red-400 shadow-md'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:text-white'
              }`}
            >
              <Heart className={`w-4 h-4 ${showFavoritesOnly ? 'fill-current' : ''}`} />
              <span>Favorites ({favorites.length})</span>
            </button>

            <button
              onClick={handleResetFilters}
              className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-white transition-colors"
              title="Reset Filters"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dropdowns Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-800/80">
          
          {/* Category Dropdown */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-blue-500"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* City Dropdown */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">Location</label>
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-blue-500"
            >
              {cities.map((ct) => (
                <option key={ct} value={ct}>{ct}</option>
              ))}
            </select>
          </div>

          {/* BHK Filter */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">Bedrooms</label>
            <select
              value={bhkFilter}
              onChange={(e) => setBhkFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-blue-500"
            >
              <option value="All">All BHK</option>
              <option value="2">2 BHK</option>
              <option value="3">3 BHK</option>
              <option value="4">4+ BHK</option>
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-blue-500"
            >
              <option value="graniteScore">Highest AI Score</option>
              <option value="priceAsc">Price: Low to High</option>
              <option value="priceDesc">Price: High to Low</option>
            </select>
          </div>

        </div>

      </div>

      {/* Results Count Strip */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-2">
        <p>Showing <span className="text-white font-bold">{filteredProperties.length}</span> properties</p>
        {showFavoritesOnly && <span className="text-red-400 font-semibold">• Viewing Favorites Only</span>}
      </div>

      {/* Property Cards Grid */}
      {filteredProperties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onSelectProperty={(p) => setSelectedProperty(p)}
            />
          ))}
        </div>
      ) : (
        <div className="p-12 rounded-3xl bg-slate-900/60 border border-slate-800 text-center space-y-4 max-w-md mx-auto">
          <Building2 className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-lg font-bold text-white">No Properties Found</h3>
          <p className="text-slate-400 text-xs">No listings match your current filters. Try relaxing your budget or resetting filters.</p>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs"
          >
            Reset All Filters
          </button>
        </div>
      )}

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
