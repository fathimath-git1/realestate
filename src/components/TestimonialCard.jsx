import React from 'react';
import { Star, Quote, Building } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TestimonialCard({ testimonial }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 backdrop-blur-md shadow-xl flex flex-col justify-between space-y-4 hover:border-blue-500/30 transition-all duration-300"
    >
      <div className="space-y-3">
        {/* Rating Stars & Quote Icon */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-amber-400">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>
          <Quote className="w-6 h-6 text-blue-500/40" />
        </div>

        {/* Quote text */}
        <p className="text-slate-300 text-sm leading-relaxed italic">
          "{testimonial.quote}"
        </p>
      </div>

      {/* Property Tag & Author Details */}
      <div className="pt-3 border-t border-slate-800/80 space-y-3">
        <div className="flex items-center gap-1.5 text-xs text-blue-400 font-medium">
          <Building className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="truncate">{testimonial.propertyBought}</span>
        </div>

        <div className="flex items-center gap-3">
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="w-10 h-10 rounded-full object-cover border border-slate-700"
          />
          <div>
            <h4 className="font-bold text-white text-sm">{testimonial.name}</h4>
            <p className="text-xs text-slate-400">{testimonial.role}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
