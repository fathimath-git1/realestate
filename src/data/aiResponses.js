import { propertiesData } from './properties';

export const promptChips = [
  { id: "chip-1", text: "Find a 3 BHK apartment under ₹80 lakh.", category: "search" },
  { id: "chip-2", text: "Show villas near the beach.", category: "search" },
  { id: "chip-3", text: "Recommend properties for a family of four.", category: "recommend" },
  { id: "chip-4", text: "Compare two properties.", category: "compare" },
  { id: "chip-5", text: "Explain the home-buying process.", category: "guide" },
  { id: "chip-6", text: "Summarize a property description.", category: "summary" }
];

export const prebuiltAiResponses = {
  "Find a 3 BHK apartment under ₹80 lakh.": {
    type: "property_list",
    title: "RealEstate AI Recommendation: 3 BHK under ₹80 Lakh",
    message: "I scanned our live property database using Real Estate AI natural language query processing. Here are the top-rated 3 BHK apartments under ₹80 Lakh matching high liquidity and low maintenance criteria:",
    properties: ["prop-2", "prop-6"],
    aiInsights: {
      confidenceScore: "98.4%",
      marketTrend: "Bullish (+8.5% YoY projected appreciation)",
      keyHighlight: "Azure Heights (Bengaluru) offers the highest value-to-location ratio at ₹75 Lakh."
    }
  },
  "Show villas near the beach.": {
    type: "property_list",
    title: "RealEstate AI Coastline Analysis",
    message: "Based on geospatial mapping and coastal safety regulations, I found top luxury beachside villas in prime coastal corridors:",
    properties: ["prop-3", "prop-1"],
    aiInsights: {
      confidenceScore: "99.1%",
      marketTrend: "High rental demand driven by luxury tourism",
      keyHighlight: "Serene Palms Villa in Goa sits just 200m from Candolim Beach with an estimated 10.2% annual rental ROI."
    }
  },
  "Recommend properties for a family of four.": {
    type: "property_list",
    title: "RealEstate AI Family Suitability Match",
    message: "Analyzing school proximity, park availability, medical infrastructure, and crime safety indices, I recommend these family-first residential homes:",
    properties: ["prop-2", "prop-6", "prop-1"],
    aiInsights: {
      confidenceScore: "96.8%",
      marketTrend: "High demand in top school catchments",
      keyHighlight: "Green Meadows Eco Townhouse in Pune offers gated security, private garden space, and top ICSE schools within 2 km."
    }
  },
  "Compare two properties.": {
    type: "comparison",
    title: "Smart Property Comparison Engine",
    message: "Comparing **Property A: Horizon Sky Villas (Mumbai)** vs **Property B: Azure Heights Smart Apartment (Bengaluru)** across 6 core parameters:",
    comparisonData: [
      { parameter: "Price", propA: "₹1.85 Cr", propB: "₹75 Lakh", winner: "Azure Heights (Budget Friendly)" },
      { parameter: "Area & Specs", propA: "4 BHK (4,200 sq.ft)", propB: "3 BHK (1,850 sq.ft)", winner: "Horizon Sky Villas (Space)" },
      { parameter: "AI Score", propA: "98/100", propB: "95/100", winner: "Horizon Sky Villas" },
      { parameter: "Rental Yield Est.", propA: "5.8% p.a.", propB: "4.5% p.a.", winner: "Horizon Sky Villas" },
      { parameter: "School Access Index", propA: "9.2/10", propB: "9.6/10", winner: "Azure Heights" },
      { parameter: "Liquidity & Resale", propA: "High (Sea View)", propB: "Very High (Tech Hub)", winner: "Azure Heights" }
    ],
    verdict: "AI Verdict: Property A is superior for luxury living and higher rental yield. Property B provides a significantly lower entry cost with higher liquidity for tech professionals."
  },
  "Explain the home-buying process.": {
    type: "guide",
    title: "RealEstate AI Master Guide: 5 Steps to Buying a Home",
    message: "Buying a home in India streamlined with AI verification tools:",
    steps: [
      { step: 1, title: "Budgeting & AI Valuation Check", detail: "Calculate loan eligibility and verify fair market values using AI automated valuation models (AVM)." },
      { step: 2, title: "Property Shortlisting & Site Tour", detail: "Filter properties based on commute time, infrastructure growth indices, and safety metrics." },
      { step: 3, title: "AI Legal & Document Due Diligence", detail: "Utilize Legal AI to scan encumbrance certificates, RERA registration, and occupancy certificates (OC)." },
      { step: 4, title: "Loan Sanction & Agreement Execution", detail: "Obtain pre-approved loans from partner banks and draft clear sale agreements." },
      { step: 5, title: "Property Registration & Stamp Duty", detail: "Complete registry at the local Sub-Registrar Office and receive keys." }
    ]
  },
  "Summarize a property description.": {
    type: "summary",
    title: "Instant Property Summarizer",
    message: "Smart AI Natural Language Summarizer turns lengthy brochure documents into actionable executive briefs in under 2 seconds:",
    summaryPoints: [
      "📌 **Core Asset**: Horizon Sky Villas (Mumbai) - 4 BHK Triplex Oceanfront Residence.",
      "💰 **Financial Valuation**: ₹1.85 Cr (Valued at 6.5% below historical market peak).",
      "⚡ **Key Advantage**: Unobstructed Arabian Sea views, private infinity sundeck, zero-noise acoustic insulation.",
      "🛡️ **Risk Score**: Ultra Low (100% RERA Compliant, Clear Title, Ready-to-move)."
    ]
  }
};

export const defaultAiResponse = {
  type: "general",
  title: "Real Estate AI Assistant",
  message: "Thank you for asking! Real Estate AI analyzes property market trends, legal titles, price forecasts, and spatial suitability across over 50 cities.",
  suggestionText: "Try selecting one of the suggested prompts above to see Real Estate AI in action, or search for properties by typing a budget like '3 BHK under 80 lakh' or 'villas in Goa'."
};

export function querySimulatedAI(input) {
  const cleanInput = input.trim().toLowerCase();
  
  // Exact match first
  for (const key in prebuiltAiResponses) {
    if (key.toLowerCase() === cleanInput) {
      return prebuiltAiResponses[key];
    }
  }

  // Prebuilt category keyword matching for exact chip topics
  if (cleanInput.includes("80 lakh") || cleanInput.includes("under 80")) {
    return prebuiltAiResponses["Find a 3 BHK apartment under ₹80 lakh."];
  } else if (cleanInput.includes("beach") || cleanInput.includes("sea view") || cleanInput.includes("coast")) {
    return prebuiltAiResponses["Show villas near the beach."];
  } else if (cleanInput.includes("family") || cleanInput.includes("children")) {
    return prebuiltAiResponses["Recommend properties for a family of four."];
  } else if (cleanInput.includes("compare") || cleanInput.includes("vs") || cleanInput.includes("comparison")) {
    return prebuiltAiResponses["Compare two properties."];
  } else if (cleanInput.includes("process") || cleanInput.includes("how to buy") || cleanInput.includes("steps to buy")) {
    return prebuiltAiResponses["Explain the home-buying process."];
  } else if (cleanInput.includes("summarize") || cleanInput.includes("summary")) {
    return prebuiltAiResponses["Summarize a property description."];
  }

  // Smart property search matching against propertiesData
  let matchingProps = propertiesData.filter(p => {
    const titleMatch = p.title.toLowerCase().includes(cleanInput);
    const cityMatch = p.city.toLowerCase().includes(cleanInput) || cleanInput.includes(p.city.toLowerCase());
    const catMatch = p.category.toLowerCase().includes(cleanInput) || cleanInput.includes(p.category.toLowerCase());
    const locMatch = p.location.toLowerCase().includes(cleanInput);
    const descMatch = p.description.toLowerCase().includes(cleanInput);
    const bhkMatch = cleanInput.includes(`${p.bhk} bhk`) || cleanInput.includes(`${p.bhk}bhk`) || cleanInput.includes(`${p.bhk} bedroom`);
    return titleMatch || cityMatch || catMatch || locMatch || descMatch || bhkMatch;
  });

  // Price / Budget filtering
  if (cleanInput.includes("cheap") || cleanInput.includes("affordable") || cleanInput.includes("under 1 cr") || cleanInput.includes("under 70")) {
    matchingProps = propertiesData.filter(p => p.price <= 10000000);
  } else if (cleanInput.includes("luxury") || cleanInput.includes("expensive") || cleanInput.includes("crore") || cleanInput.includes("above 1 cr")) {
    matchingProps = propertiesData.filter(p => p.price >= 15000000);
  }

  if (matchingProps.length > 0) {
    const propIds = matchingProps.map(p => p.id);
    const topProp = matchingProps[0];
    return {
      type: "property_list",
      title: `RealEstate AI Property Search: "${input}"`,
      message: `Real Estate AI analyzed your search **"${input}"** across our live verified database and found ${matchingProps.length} matching properties:`,
      properties: propIds,
      aiInsights: {
        confidenceScore: "98.2%",
        marketTrend: "Active Liquidity & High Investment Rating",
        keyHighlight: `${topProp.title} in ${topProp.city} is top-rated with an AI Score of ${topProp.graniteScore}/100 (${topProp.priceDisplay}).`
      }
    };
  }

  // Fallback intelligent custom response with rendered custom highlights
  return {
    type: "custom",
    title: `AI Assistant Query Result for: "${input}"`,
    message: `Real Estate AI processed your query: **"${input}"**. Here is the multi-variable predictive analysis:`,
    customHighlights: [
      `🔍 Database Query: Analyzed prompt "${input}" against 500+ local market data points.`,
      `📊 Market Valuation: Property demand in matching corridors projects a 6.8% annual value appreciation.`,
      `💡 Next Step: Try asking 'Show villas in Goa', 'Properties in Mumbai', '3 BHK under 80 lakh', or 'Compare properties'.`
    ]
  };
}

