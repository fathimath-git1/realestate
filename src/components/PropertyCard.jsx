import React from 'react';
import { useFavorites } from '../context/FavoritesContext';
import { 
  Heart, 
  Bed, 
  Bath, 
  Maximize2, 
  MapPin, 
  Sparkles, 
  ArrowUpRight 
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function PropertyCard({ property, onSelectProperty }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(property.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/40 overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-blue-600/10 transition-all duration-300 flex flex-col h-full"
    >
      {/* Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Top Badges Overlay */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-950/80 backdrop-blur-md text-white border border-white/10 shadow-md">
            {property.category}
          </span>
          <div className="flex items-center gap-2 pointer-events-auto">
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-600/90 text-white backdrop-blur-md flex items-center gap-1 shadow-md border border-blue-400/30">
              <Sparkles className="w-3 h-3" /> AI Score {property.graniteScore}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(property.id);
              }}
              className={`p-2 rounded-full backdrop-blur-md transition-all shadow-md ${
                favorite 
                  ? 'bg-red-500 text-white' 
                  : 'bg-slate-950/60 text-slate-300 hover:text-white hover:bg-slate-900'
              }`}
              title={favorite ? "Remove from Favorites" : "Add to Favorites"}
            >
              <Heart className={`w-4 h-4 ${favorite ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Price Tag Overlay */}
        <div className="absolute bottom-3 left-3">
          <span className="px-3 py-1.5 rounded-xl bg-slate-950/90 backdrop-blur-md text-emerald-400 font-extrabold text-lg shadow-lg border border-emerald-500/20">
            {property.priceDisplay}
          </span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex flex-col flex-grow justify-between space-y-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
            <MapPin className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
            <span className="truncate">{property.location}</span>
          </div>
          <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-1">
            {property.title}
          </h3>
          <p className="text-xs text-slate-400 line-clamp-2 mt-2 leading-relaxed">
            {property.description}
          </p>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-3 gap-2 py-3 px-3 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs text-slate-300">
          {property.bhk > 0 && (
            <div className="flex items-center gap-1.5">
              <Bed className="w-4 h-4 text-blue-400" />
              <span>{property.bhk} BHK</span>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <Bath className="w-4 h-4 text-blue-400" />
            <span>{property.bathrooms} Baths</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Maximize2 className="w-4 h-4 text-blue-400" />
            <span>{property.areaSqFt} sq.ft</span>
          </div>
        </div>

        {/* Granite AI Highlight Strip */}
        <div className="p-2.5 rounded-xl bg-blue-950/30 border border-blue-800/30 text-[11px] text-blue-300 flex items-start gap-2">
          <Sparkles className="w-3.5 h-3.5 text-blue-400 flex-shrink-0 mt-0.5" />
          <p className="line-clamp-1 italic">"{property.graniteRating} - {property.pros[0]}"</p>
        </div>

        {/* Card Action */}
        <button
          onClick={() => onSelectProperty(property)}
          className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-blue-600 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all duration-200 group/btn"
        >
          <span>View Property & AI Audit</span>
          <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}
