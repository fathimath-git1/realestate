import React, { useState } from 'react';
import { ChevronDown, Sparkles, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqItems = [
  {
    question: "What is Real Estate AI and how is it used in property search?",
    answer: "Real Estate AI refers to advanced machine learning and foundation models designed for natural language processing, automated document summarization, spatial data analysis, and predictive modeling. In real estate, it automates property valuation, matches buyer criteria, scans 30-year land title legal deeds, and forecasts future appreciation trends."
  },
  {
    question: "How accurate is the AI property valuation model?",
    answer: "Our Automated Valuation Model (AVM) cross-analyzes micro-location market registries, historical sale receipts, infrastructure roadmaps, and spatial amenity density with an estimated accuracy rate of 98.2% compared to traditional manual appraisal certificates."
  },
  {
    question: "Does the AI verify legal land titles and RERA registration?",
    answer: "Yes! Legal AI performs natural language optical character recognition (OCR) on municipal encumbrance certificates, builder-buyer agreements, and RERA court filings to instantly flag potential legal disputes or unapproved building modifications."
  },
  {
    question: "Can I use the AI to compare properties across different cities?",
    answer: "Absolutely. The Smart Property Comparison engine standardizes price per sq.ft, projected rental yield, proximity to transport hubs, and safety scores regardless of whether you are comparing a sea-facing villa in Goa vs an apartment in Bengaluru."
  },
  {
    question: "Are the AI responses in this demo real or simulated?",
    answer: "This application is a frontend demonstration of Real Estate AI capability using static structured JSON data and simulated responses to showcase how an enterprise real estate platform operates."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleIndex = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {faqItems.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className="rounded-2xl bg-slate-900/80 border border-slate-800 overflow-hidden transition-colors"
          >
            <button
              onClick={() => toggleIndex(idx)}
              className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-white text-base hover:text-blue-400 transition-colors"
            >
              <span className="flex items-center gap-3">
                <HelpCircle className="w-5 h-5 text-blue-400 flex-shrink-0" />
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-slate-400 transition-transform duration-300 flex-shrink-0 ${
                  isOpen ? 'rotate-180 text-blue-400' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-5 pb-5 text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 pt-4"
                >
                  <p>{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
