// constants.js – Shared static data (Premium Spice Crops Only)

export const STAPLE_CROPS = []; // Removed

export const SPICE_CROPS = [
  "Bay Leaf", "Black Pepper","Cardamom","Cinnamon","Cloves","Coriander","Cumin","Fennel","Fenugreek",
  "Ginger","Nutmeg","Saffron","Star Anise","Turmeric","Vanilla"
];

export const CROPS = [...SPICE_CROPS];

export const SOIL_TYPES = [
  "Alluvial","Black","Red","Laterite","Sandy","Loamy","Clay","Forest Loam",
];
export const SEASONS = ["Kharif (Jun–Nov)","Rabi (Nov–Apr)","Zaid (Apr–Jun)"];
export const REGIONS = [
  "Kerala","Karnataka","Tamil Nadu","Punjab","Uttar Pradesh",
  "Maharashtra","Rajasthan","Andhra Pradesh","West Bengal",
  "Jammu & Kashmir","Madhya Pradesh","Gujarat","Arunachal Pradesh",
  "Sikkim"
];

export const CROP_DETAILS = {
  // Existing...
  "Black Pepper":{ emoji:"", season:"Kharif",       water:"High",      profit:"Very High",   duration:"3–4 yrs (perennial)", unit:"₹/kg",    isSpice:true,
    soil:"Laterite/Red", region:"Kerala, Karnataka", note:"King of Spices. Needs well-drained laterite soil & shade trees. India exports 35,000 MT/yr." },
  "Cardamom":    { emoji:"", season:"Kharif",       water:"Very High", profit:"Exceptional", duration:"3 yrs to first harvest", unit:"₹/kg", isSpice:true,
    soil:"Loamy/Forest", region:"Kerala, Karnataka, Tamil Nadu", note:"Queen of Spices. Shade-loving, high-altitude plant. Fetch up to ₹1,500/kg on premium grade." },
  "Turmeric":    { emoji:"", season:"Kharif",       water:"Medium",    profit:"High",        duration:"8–9 months",        unit:"₹/kg",      isSpice:true,
    soil:"Loamy/Red", region:"Andhra Pradesh, Tamil Nadu, Maharashtra", note:"India produces 80% of world supply. Curcumin content determines export price." },
  "Saffron":     { emoji:"", season:"Rabi",         water:"Low",       profit:"Exceptional", duration:"4 months (Oct–Feb)", unit:"₹/gram",   isSpice:true,
    soil:"Sandy Loam", region:"Jammu & Kashmir (Pampore only)", note:"World's costliest spice. Only 1–2g per flower. ₹2.5–4.5 lakh/kg. GI-tagged product." },
  "Cloves":      { emoji:"", season:"All",           water:"High",      profit:"Very High",   duration:"5–6 yrs (perennial)", unit:"₹/kg",    isSpice:true,
    soil:"Red/Laterite", region:"Kerala, Tamil Nadu", note:"Evergreen tree. Buds harvested before opening. Eugenol extract used in pharma." },
  "Vanilla":     { emoji:"", season:"Kharif",       water:"High",      profit:"Exceptional", duration:"3 yrs to first harvest", unit:"₹/kg",  isSpice:true,
    soil:"Loamy", region:"Kerala, Karnataka", note:"Second costliest spice. Requires hand-pollination. ₹40,000–70,000/kg dried pods." },
  "Cinnamon":    { emoji:"", season:"All",           water:"Medium",    profit:"High",        duration:"2–3 yrs (perennial)", unit:"₹/kg",    isSpice:true,
    soil:"Sandy Loam", region:"Kerala, Tamil Nadu", note:"Bark of Cinnamomum tree. Ceylon variety commands premium over Cassia." },
  "Ginger":      { emoji:"", season:"Kharif",       water:"High",      profit:"Very High",   duration:"8–9 months",        unit:"₹/kg",      isSpice:true,
    soil:"Loamy/Red", region:"Kerala, Karnataka, NE India", note:"Fresh + dry form. Oleoresin extraction adds 3× value. Strong domestic + export demand." },
  "Fenugreek":   { emoji:"", season:"Rabi",         water:"Low",       profit:"Medium-High", duration:"4–5 months",        unit:"₹/kg",      isSpice:true,
    soil:"Loamy/Clay", region:"Rajasthan, Gujarat, M.P.", note:"Both seeds & leaves used. Rajasthan produces 80% of India supply." },
  "Star Anise":  { emoji:"", season:"All",           water:"Medium",    profit:"High",        duration:"6 yrs (perennial)", unit:"₹/kg",      isSpice:true,
    soil:"Well-drained Loamy", region:"Arunachal Pradesh, Manipur", note:"Rare in India. Shikimic acid source (flu drug precursor). ₹800–1,200/kg." },
  
  // New Spices
  "Cumin": { emoji: "", season: "Rabi", water: "Low", profit: "Medium", duration: "100–120 days", unit: "₹/kg", isSpice: true,
    soil: "Well-drained Loamy", region: "Gujarat, Rajasthan", note: "Highly traded spice. Requires dry and cool climate." },
  "Coriander": { emoji: "", season: "Rabi", water: "Medium", profit: "Medium", duration: "90–110 days", unit: "₹/kg", isSpice: true,
    soil: "Loamy/Black", region: "Rajasthan, Madhya Pradesh", note: "Grown for seeds and leaves. Sensitive to frost." },
  "Nutmeg": { emoji: "", season: "Kharif", water: "High", profit: "Very High", duration: "7–9 yrs (perennial)", unit: "₹/kg", isSpice: true,
    soil: "Laterite", region: "Kerala, Tamil Nadu", note: "Tree yields both nutmeg and mace. Thrives in humid climates." },
  "Fennel": { emoji: "", season: "Rabi", water: "Medium", profit: "Medium-High", duration: "130–150 days", unit: "₹/kg", isSpice: true,
    soil: "Loamy/Black", region: "Gujarat, Rajasthan", note: "Cultivated as a winter crop. High essential oil demand." },
  "Bay Leaf": { emoji: "", season: "All", water: "High", profit: "High", duration: "Perennial", unit: "₹/kg", isSpice: true,
    soil: "Forest Loam", region: "NE India, Kerala", note: "Leaves harvested from Tejpatta tree. Essential in cuisines." }
};

export const PRICE_HISTORY = {
  // Existing...
  "Black Pepper":[{ m:"Oct",p:580  },{ m:"Nov",p:610  },{ m:"Dec",p:630  },{ m:"Jan",p:660  },{ m:"Feb",p:690  },{ m:"Mar",p:720  }],
  "Cardamom":    [{ m:"Oct",p:1050 },{ m:"Nov",p:1080 },{ m:"Dec",p:1100 },{ m:"Jan",p:1130 },{ m:"Feb",p:1180 },{ m:"Mar",p:1240 }],
  "Turmeric":    [{ m:"Oct",p:200  },{ m:"Nov",p:210  },{ m:"Dec",p:195  },{ m:"Jan",p:185  },{ m:"Feb",p:190  },{ m:"Mar",p:185  }],
  "Saffron":     [{ m:"Oct",p:2400 },{ m:"Nov",p:2500 },{ m:"Dec",p:2700 },{ m:"Jan",p:2900 },{ m:"Feb",p:3050 },{ m:"Mar",p:3200 }],
  "Cloves":      [{ m:"Oct",p:950  },{ m:"Nov",p:980  },{ m:"Dec",p:1000 },{ m:"Jan",p:1020 },{ m:"Feb",p:1030 },{ m:"Mar",p:1050 }],
  "Vanilla":     [{ m:"Oct",p:45000},{ m:"Nov",p:47000},{ m:"Dec",p:48500},{ m:"Jan",p:50000},{ m:"Feb",p:52000},{ m:"Mar",p:54000}],
  "Cinnamon":    [{ m:"Oct",p:380  },{ m:"Nov",p:400  },{ m:"Dec",p:420  },{ m:"Jan",p:410  },{ m:"Feb",p:430  },{ m:"Mar",p:450  }],
  "Ginger":      [{ m:"Oct",p:50   },{ m:"Nov",p:55   },{ m:"Dec",p:65   },{ m:"Jan",p:70   },{ m:"Feb",p:60   },{ m:"Mar",p:55   }],
  "Fenugreek":   [{ m:"Oct",p:55   },{ m:"Nov",p:58   },{ m:"Dec",p:62   },{ m:"Jan",p:65   },{ m:"Feb",p:68   },{ m:"Mar",p:70   }],
  "Star Anise":  [{ m:"Oct",p:900  },{ m:"Nov",p:920  },{ m:"Dec",p:950  },{ m:"Jan",p:980  },{ m:"Feb",p:1000 },{ m:"Mar",p:1020 }],
  // New
  "Cumin":       [{ m:"Oct",p:280  },{ m:"Nov",p:290  },{ m:"Dec",p:310  },{ m:"Jan",p:320  },{ m:"Feb",p:330  },{ m:"Mar",p:340  }],
  "Coriander":   [{ m:"Oct",p:80   },{ m:"Nov",p:85   },{ m:"Dec",p:90   },{ m:"Jan",p:92   },{ m:"Feb",p:95   },{ m:"Mar",p:98   }],
  "Nutmeg":      [{ m:"Oct",p:550  },{ m:"Nov",p:570  },{ m:"Dec",p:590  },{ m:"Jan",p:600  },{ m:"Feb",p:610  },{ m:"Mar",p:620  }],
  "Fennel":      [{ m:"Oct",p:110  },{ m:"Nov",p:115  },{ m:"Dec",p:120  },{ m:"Jan",p:125  },{ m:"Feb",p:130  },{ m:"Mar",p:135  }],
  "Bay Leaf":    [{ m:"Oct",p:80   },{ m:"Nov",p:85   },{ m:"Dec",p:85   },{ m:"Jan",p:90   },{ m:"Feb",p:95   },{ m:"Mar",p:100  }],
};

export const FORECAST = {
  // Existing
  "Black Pepper":[{ m:"Apr",p:750   },{ m:"May",p:780   },{ m:"Jun",p:800   },{ m:"Jul",p:820   }],
  "Cardamom":    [{ m:"Apr",p:1290  },{ m:"May",p:1350  },{ m:"Jun",p:1400  },{ m:"Jul",p:1380  }],
  "Turmeric":    [{ m:"Apr",p:180   },{ m:"May",p:175   },{ m:"Jun",p:180   },{ m:"Jul",p:190   }],
  "Saffron":     [{ m:"Apr",p:3300  },{ m:"May",p:3400  },{ m:"Jun",p:3500  },{ m:"Jul",p:3600  }],
  "Cloves":      [{ m:"Apr",p:1080  },{ m:"May",p:1100  },{ m:"Jun",p:1120  },{ m:"Jul",p:1100  }],
  "Vanilla":     [{ m:"Apr",p:56000 },{ m:"May",p:58000 },{ m:"Jun",p:60000 },{ m:"Jul",p:62000 }],
  "Cinnamon":    [{ m:"Apr",p:470   },{ m:"May",p:490   },{ m:"Jun",p:510   },{ m:"Jul",p:500   }],
  "Ginger":      [{ m:"Apr",p:52    },{ m:"May",p:58    },{ m:"Jun",p:70    },{ m:"Jul",p:75    }],
  "Fenugreek":   [{ m:"Apr",p:72    },{ m:"May",p:75    },{ m:"Jun",p:78    },{ m:"Jul",p:76    }],
  "Star Anise":  [{ m:"Apr",p:1050  },{ m:"May",p:1080  },{ m:"Jun",p:1100  },{ m:"Jul",p:1090  }],
  // New
  "Cumin":       [{ m:"Apr",p:350   },{ m:"May",p:340   },{ m:"Jun",p:360   },{ m:"Jul",p:370   }],
  "Coriander":   [{ m:"Apr",p:100   },{ m:"May",p:105   },{ m:"Jun",p:100   },{ m:"Jul",p:110   }],
  "Nutmeg":      [{ m:"Apr",p:630   },{ m:"May",p:640   },{ m:"Jun",p:660   },{ m:"Jul",p:670   }],
  "Fennel":      [{ m:"Apr",p:140   },{ m:"May",p:145   },{ m:"Jun",p:150   },{ m:"Jul",p:155   }],
  "Bay Leaf":    [{ m:"Apr",p:105   },{ m:"May",p:110   },{ m:"Jun",p:115   },{ m:"Jul",p:120   }],
};

export const CALENDAR_DATA = [
  { month:"Jan",  crops:[{ name:"Saffron (sold)",     color:"#ff6b35" },{ name:"Turmeric harvest",    color:"#f5a41e" },{ name:"Fenugreek harvest",  color:"#7bc142" }]},
  { month:"Feb",  crops:[{ name:"Cinnamon prune",     color:"#c084fc" },{ name:"Black Pepper harvest",color:"#f5a41e" },{ name:"Fennel sow",         color:"#5dcaa5" }]},
  { month:"Mar",  crops:[{ name:"Saffron processing", color:"#ff6b35" },{ name:"Fenugreek harvest",   color:"#7bc142" },{ name:"Cumin sow",          color:"#7bc142" }]},
  { month:"Apr",  crops:[{ name:"Turmeric sow",       color:"#f5a41e" },{ name:"Ginger sow",          color:"#7bc142" },{ name:"Nutmeg harvest",     color:"#a0785a" }]},
  { month:"May",  crops:[{ name:"Cardamom sow",       color:"#5dcaa5" },{ name:"Black Pepper sow",    color:"#f5a41e" }]},
  { month:"Jun",  crops:[{ name:"Black Pepper grow",  color:"#f5a41e" },{ name:"Vanilla pollinate",   color:"#c0c0c0" },{ name:"Coriander sow",      color:"#7bc142" }]},
  { month:"Jul",  crops:[{ name:"Ginger grow",        color:"#7bc142" },{ name:"Cloves grow",         color:"#a0785a" }]},
  { month:"Aug",  crops:[{ name:"Turmeric grow",      color:"#f5a41e" },{ name:"Cardamom harvest",    color:"#5dcaa5" }]},
  { month:"Sep",  crops:[{ name:"Pepper harvest",     color:"#f5a41e" },{ name:"Vanilla harvest",     color:"#c0c0c0" }]},
  { month:"Oct",  crops:[{ name:"Fenugreek sow",      color:"#7bc142" },{ name:"Saffron sow",         color:"#ff6b35" }]},
  { month:"Nov",  crops:[{ name:"Saffron harvest",    color:"#ff6b35" },{ name:"Turmeric harvest",    color:"#f5a41e" }]},
  { month:"Dec",  crops:[{ name:"Ginger harvest",     color:"#7bc142" },{ name:"Cardamom processed",  color:"#5dcaa5" }]},
];

export const QUICK_PROMPTS = [
  "Best spice crops for Kerala red soil?",
  "How to grow Black Pepper profitably?",
  "When should I harvest Cardamom?",
  "How to protect Turmeric from leaf blotch?",
  "Is Saffron farming possible outside Kashmir?",
  "Best fertilizer schedule for Ginger?",
];

export const MARKET_ROWS = [
  // Existing
  { crop:"Black Pepper",  region:"Kerala",       unit:"₹/kg",  msp:null, market:720,   trend:"+8.2%",  mood:"up"   },
  { crop:"Cardamom",      region:"Kerala/Ktka",  unit:"₹/kg",  msp:null, market:1240,  trend:"+5.4%",  mood:"up"   },
  { crop:"Turmeric",      region:"Andhra P.",    unit:"₹/kg",  msp:null, market:185,   trend:"-2.1%",  mood:"down" },
  { crop:"Saffron",       region:"J&K",          unit:"₹/g",   msp:null, market:3200,  trend:"+12.3%", mood:"up"   },
  { crop:"Cloves",        region:"Kerala",       unit:"₹/kg",  msp:null, market:1050,  trend:"+3.0%",  mood:"up"   },
  { crop:"Vanilla",       region:"Kerala/Ktka",  unit:"₹/kg",  msp:null, market:54000, trend:"+3.8%",  mood:"up"   },
  { crop:"Ginger",        region:"Kerala",       unit:"₹/kg",  msp:null, market:55,    trend:"-5.0%",  mood:"down" },
  { crop:"Cinnamon",      region:"Kerala",       unit:"₹/kg",  msp:null, market:450,   trend:"+4.6%",  mood:"up"   },
  { crop:"Star Anise",    region:"Arunachal",    unit:"₹/kg",  msp:null, market:1020,  trend:"+2.2%",  mood:"up"   },
  // New
  { crop:"Cumin",         region:"Gujarat",      unit:"₹/kg",  msp:null, market:340,   trend:"+2.5%",  mood:"up"   },
  { crop:"Coriander",     region:"Rajasthan",    unit:"₹/kg",  msp:null, market:98,    trend:"+1.2%",  mood:"up"   },
  { crop:"Nutmeg",        region:"Kerala",       unit:"₹/kg",  msp:null, market:620,   trend:"+3.1%",  mood:"up"   },
  { crop:"Fennel",        region:"Gujarat",      unit:"₹/kg",  msp:null, market:135,   trend:"+4.1%",  mood:"up"   },
  { crop:"Bay Leaf",      region:"Sikkim",       unit:"₹/kg",  msp:null, market:100,   trend:"+2.0%",  mood:"up"   },
];
