import React from 'react';
import { 
  Sparkles, 
  Search, 
  Columns3, 
  BotMessageSquare, 
  FileText, 
  FileSpreadsheet, 
  HelpCircle, 
  BarChart3, 
  ArrowRight 
} from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap = {
  Sparkles,
  Search,
  Columns3,
  BotMessageSquare,
  FileText,
  FileSpreadsheet,
  HelpCircle,
  BarChart3
};

export default function FeatureCard({ feature, onSelectFeature }) {
  const IconComponent = iconMap[feature.iconName] || Sparkles;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-blue-500/40 p-6 backdrop-blur-md shadow-xl hover:shadow-2xl hover:shadow-blue-600/10 transition-all duration-300 flex flex-col justify-between"
    >
      <div className="space-y-4">
        {/* Top Icon & Badge Row */}
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-700 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/20 group-hover:scale-110 transition-transform">
            <IconComponent className="w-6 h-6" />
          </div>
          <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
            {feature.badge}
          </span>
        </div>

        {/* Feature Title & Description */}
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
            {feature.title}
          </h3>
          <p className="text-slate-400 text-xs leading-relaxed mt-2">
            {feature.shortDesc}
          </p>
        </div>

        {/* Key Metric Highlight */}
        <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 text-xs font-semibold text-blue-300 flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
          <span>{feature.metrics}</span>
        </div>

        {/* Highlights List */}
        {feature.highlights && (
          <ul className="space-y-1.5 text-xs text-slate-400 pt-1">
            {feature.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-blue-500 font-bold">•</span>
                <span className="line-clamp-1">{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Action Button */}
      {onSelectFeature && (
        <div className="pt-6">
          <button
            onClick={() => onSelectFeature(feature)}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-800/80 hover:bg-blue-600 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all group/btn"
          >
            <span>Explore Feature Demo</span>
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      )}
    </motion.div>
  );
}
