import React, { useState, useRef, useEffect } from 'react';
import { promptChips, querySimulatedAI, prebuiltAiResponses } from '../data/aiResponses';
import { propertiesData } from '../data/properties';
import { 
  Bot, 
  User, 
  Send, 
  Sparkles, 
  RefreshCw, 
  Building2, 
  CheckCircle2, 
  Info, 
  ArrowRight,
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Chatbot({ onSelectProperty }) {
  const [messages, setMessages] = useState([
    {
      id: 'msg-0',
      sender: 'ai',
      text: "Hello! I am your **Real Estate AI Assistant**. I can help you search properties using natural language, compare luxury villas, calculate rental yields, or explain the home-buying process.",
      type: 'general',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend) => {
    const queryText = textToSend || inputQuery;
    if (!queryText.trim() || isTyping) return;

    // 1. Append User Message
    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsTyping(true);

    // 2. Simulate AI Latency and Generation
    setTimeout(() => {
      const response = querySimulatedAI(queryText);
      const aiMsg = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        ...response,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 800);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'msg-0',
        sender: 'ai',
        text: "Chat session refreshed. How can **Real Estate AI** assist your property search today?",
        type: 'general',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="flex flex-col h-[750px] max-h-[85vh] bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative">
      
      {/* Disclaimer Notice Bar */}
      <div className="bg-blue-950/80 border-b border-blue-800/40 px-4 py-2.5 flex items-center justify-between text-xs text-blue-200">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-blue-400 flex-shrink-0" />
          <p className="font-medium">
            <span className="font-bold text-white">Notice:</span> This is a frontend demonstration of Real Estate AI integration using simulated responses.
          </p>
        </div>
        <button 
          onClick={handleResetChat}
          className="flex items-center gap-1 text-[11px] text-blue-300 hover:text-white bg-blue-900/40 px-2.5 py-1 rounded-lg border border-blue-700/40 transition-colors"
          title="Reset Chat Session"
        >
          <RefreshCw className="w-3 h-3" /> Reset Chat
        </button>
      </div>

      {/* Chat Header */}
      <div className="p-4 sm:p-5 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-blue-700 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/30">
              <Bot className="w-6 h-6" />
            </div>
            <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-slate-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-white text-base">Real Estate AI</h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                ACTIVE DEMO
              </span>
            </div>
            <p className="text-xs text-slate-400">Foundation Model for Real Estate Intelligence</p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
          <Sparkles className="w-4 h-4 text-blue-400" />
          <span>Simulated Latency: ~0.4s</span>
        </div>
      </div>

      {/* Suggested Prompt Chips */}
      <div className="p-3 bg-slate-950/40 border-b border-slate-800/80 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-2 min-w-max">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-1">Suggested:</span>
          {promptChips.map((chip) => (
            <button
              key={chip.id}
              onClick={() => handleSendMessage(chip.text)}
              disabled={isTyping}
              className="px-3 py-1.5 rounded-full bg-slate-800/80 hover:bg-blue-600 hover:text-white text-slate-300 text-xs font-medium border border-slate-700/50 transition-all flex items-center gap-1 shadow-sm disabled:opacity-50"
            >
              <span>{chip.text}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Messages Stream Scroll Container */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 bg-slate-950/20">
        <AnimatePresence initial={false}>
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white flex-shrink-0 mt-1 shadow-md">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div className={`max-w-[85%] sm:max-w-[75%] space-y-3 ${isUser ? 'items-end' : 'items-start'}`}>
                  
                  {/* Text Bubble */}
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    isUser 
                      ? 'bg-blue-600 text-white rounded-tr-none shadow-lg' 
                      : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none shadow-md'
                  }`}>
                    {msg.title && (
                      <h4 className="font-bold text-blue-400 text-base mb-1 flex items-center gap-2">
                        <Sparkles className="w-4 h-4" /> {msg.title}
                      </h4>
                    )}
                    <p className="whitespace-pre-line">{msg.message || msg.text}</p>

                    {/* AI Insights Card Extension */}
                    {msg.aiInsights && (
                      <div className="mt-3 p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-1">
                        <p className="text-blue-400 font-bold">💡 AI Model Insights:</p>
                        <p>• Confidence Index: <span className="text-white font-semibold">{msg.aiInsights.confidenceScore}</span></p>
                        <p>• Market Outlook: <span className="text-emerald-400 font-semibold">{msg.aiInsights.marketTrend}</span></p>
                        <p className="text-slate-400 italic mt-1">"{msg.aiInsights.keyHighlight}"</p>
                      </div>
                    )}

                    {/* Custom Highlights Extension */}
                    {msg.customHighlights && (
                      <div className="mt-3 p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-1.5">
                        <p className="text-blue-400 font-bold">🔍 AI Query Key Insights:</p>
                        {msg.customHighlights.map((hl, idx) => (
                          <p key={idx} className="text-slate-300 font-medium">{hl}</p>
                        ))}
                      </div>
                    )}

                    <span className="block text-[10px] text-slate-500 mt-2 text-right">
                      {msg.timestamp}
                    </span>
                  </div>

                  {/* Render Embedded Property Recommendation Cards if present */}
                  {msg.properties && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {msg.properties.map((propId) => {
                        const prop = propertiesData.find((p) => p.id === propId);
                        if (!prop) return null;
                        return (
                          <div 
                            key={prop.id}
                            onClick={() => onSelectProperty && onSelectProperty(prop)}
                            className="p-3 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 cursor-pointer transition-all flex items-center gap-3 group shadow-md"
                          >
                            <img src={prop.image} alt={prop.title} className="w-16 h-16 rounded-xl object-cover" />
                            <div className="flex-1 min-w-0 text-xs">
                              <h5 className="font-bold text-white truncate group-hover:text-blue-400">{prop.title}</h5>
                              <p className="text-emerald-400 font-semibold mt-0.5">{prop.priceDisplay}</p>
                              <p className="text-slate-400 text-[10px] truncate">{prop.location}</p>
                            </div>
                            <div className="p-2 rounded-lg bg-slate-800 group-hover:bg-blue-600 text-white transition-colors">
                              <ChevronRight className="w-4 h-4" />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Render Smart Comparison Table if present */}
                  {msg.comparisonData && (
                    <div className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden text-xs">
                      <div className="bg-slate-900 px-4 py-2.5 font-bold text-blue-400 border-b border-slate-800 flex items-center justify-between">
                        <span>Side-by-Side Parameter Matrix</span>
                        <span className="text-[10px] text-slate-400 font-normal">Smart AI Comparison</span>
                      </div>
                      <div className="p-3 overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-slate-800 text-slate-400">
                              <th className="py-2 px-2">Metric</th>
                              <th className="py-2 px-2">Property A (Mumbai)</th>
                              <th className="py-2 px-2">Property B (Bengaluru)</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800/60 text-slate-300">
                            {msg.comparisonData.map((row, idx) => (
                              <tr key={idx}>
                                <td className="py-2 px-2 font-medium text-white">{row.parameter}</td>
                                <td className="py-2 px-2 text-slate-300">{row.propA}</td>
                                <td className="py-2 px-2 text-slate-300">{row.propB}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        {msg.verdict && (
                          <div className="mt-3 p-2.5 rounded-xl bg-blue-950/40 border border-blue-800/40 text-blue-300 font-medium">
                            {msg.verdict}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Render Guide Steps if present */}
                  {msg.steps && (
                    <div className="space-y-2 pt-1">
                      {msg.steps.map((st) => (
                        <div key={st.step} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-1">
                          <h5 className="font-bold text-blue-400 flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px]">
                              {st.step}
                            </span>
                            {st.title}
                          </h5>
                          <p className="text-slate-300 pl-7">{st.detail}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Render Summary Points if present */}
                  {msg.summaryPoints && (
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-2 text-slate-300">
                      {msg.summaryPoints.map((pt, idx) => (
                        <p key={idx}>{pt}</p>
                      ))}
                    </div>
                  )}

                </div>

                {isUser && (
                  <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 flex-shrink-0 mt-1">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex gap-3 justify-start items-center text-xs text-blue-400">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white">
              <Bot className="w-4 h-4 animate-spin" />
            </div>
            <div className="px-4 py-3 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce delay-100" />
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce delay-200" />
              <span className="text-slate-400 font-medium ml-1">Real Estate AI analyzing listings...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input Bar */}
      <div className="p-4 bg-slate-950 border-t border-slate-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            disabled={isTyping}
            placeholder="Type your property prompt (e.g. '3 BHK in Bengaluru under 80 lakh')..."
            className="flex-1 px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-all disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!inputQuery.trim() || isTyping}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm hover:from-blue-500 hover:to-indigo-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg"
          >
            <span>Ask AI</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

    </div>
  );
}
