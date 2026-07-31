// AgriMind AI – Backend Server v2 (with Premium Spice Crops)
require("dotenv").config();
const express   = require("express");
const cors      = require("cors");
const rateLimit = require("express-rate-limit");
const Anthropic = require("@anthropic-ai/sdk");

const app    = express();
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

app.use(express.json());
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:3000",
  methods: ["GET","POST"],
}));

const aiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 60,
  message: { error: "Too many requests, please slow down." } });

// ── Crop data ─────────────────────────────────────────────────────────────────
let STAPLE_CROPS = [];
let SPICE_CROPS  = [];
let CROPS        = [];
let CROP_DETAILS = {};
let PRICE_HISTORY = {};
let FORECAST = {};
let CROP_SCORE_RULES = {};
let marketDataRows = [];
let CROP_ML_DATA = [];
let AGMARKNET_DATA = [];

// Spice region mapping for recommendations
const SPICE_REGIONS = ["Kerala","Karnataka","Tamil Nadu","Jammu & Kashmir","Andhra Pradesh","Arunachal Pradesh"];

const fs = require("fs");
const csv = require("csv-parser");

function loadDataset() {
  return new Promise((resolve, reject) => {
    let cropNames = [];
    let cropsData = {};

    fs.createReadStream("dataset_premium_spices_v2.csv")
      .pipe(csv())
      .on("headers", (headers) => {
         cropNames = headers.slice(1);
         cropNames.forEach(c => {
            cropsData[c] = { CropName: c };
         });
      })
      .on("data", (row) => {
         const attr = row['CropName'];
         if (!attr) return;
         cropNames.forEach(c => {
             cropsData[c][attr] = row[c];
         });
      })
      .on("end", () => {
         cropNames.forEach(crop => {
            const rowData = cropsData[crop];
            
            CROPS.push(crop);
            const isSpice = rowData.IsSpice === "true";
            if (isSpice) SPICE_CROPS.push(crop);
            else STAPLE_CROPS.push(crop);

            CROP_DETAILS[crop] = {
              emoji: rowData.Emoji || "",
              season: rowData.Season,
              water: rowData.Water,
              profit: rowData.Profit,
              duration: rowData.Duration,
              unit: rowData.Unit,
              isSpice: isSpice
            };
            if (isSpice) {
              CROP_DETAILS[crop].soil = rowData.DetailsSoil;
              CROP_DETAILS[crop].region = rowData.DetailsRegion;
              CROP_DETAILS[crop].note = rowData.DetailsNote;
            }

            PRICE_HISTORY[crop] = [
              { m: "Oct", p: Number(rowData.Hist_Oct) },
              { m: "Nov", p: Number(rowData.Hist_Nov) },
              { m: "Dec", p: Number(rowData.Hist_Dec) },
              { m: "Jan", p: Number(rowData.Hist_Jan) },
              { m: "Feb", p: Number(rowData.Hist_Feb) },
              { m: "Mar", p: Number(rowData.Hist_Mar) }
            ];

            FORECAST[crop] = [
              { m: "Apr", p: Number(rowData.Fore_Apr) },
              { m: "May", p: Number(rowData.Fore_May) },
              { m: "Jun", p: Number(rowData.Fore_Jun) },
              { m: "Jul", p: Number(rowData.Fore_Jul) }
            ];

            CROP_SCORE_RULES[crop] = {
              soils: (rowData.RuleSoils || "").split("|").filter(Boolean),
              seasons: (rowData.RuleSeasons || "").split("|").filter(Boolean),
              rainMin: Number(rowData.RuleRainMin),
              rainMax: Number(rowData.RuleRainMax),
              tempMin: Number(rowData.RuleTempMin),
              tempMax: Number(rowData.RuleTempMax)
            };

            if (rowData.MarketRegion) {
              marketDataRows.push({
                crop: crop,
                region: rowData.MarketRegion,
                unit: (rowData.Unit || "").replace("quintal", "qtl").replace("gram", "g"),
                msp: rowData.MarketMSP ? Number(rowData.MarketMSP) : null,
                market: Number(rowData.MarketPrice),
                trend: rowData.MarketTrend,
                mood: rowData.MarketMood
              });
            }
         });
         resolve();
      })
      .on("error", reject);
  });
}

function computeRecommendations(soil, season, rainfall, temp, region) {
  const s      = season.split(" ")[0];
  const r      = parseInt(rainfall, 10);
  const t      = parseInt(temp, 10);
  const isSpiceRegion = SPICE_REGIONS.includes(region);

  const scores = {};
  CROPS.forEach(c => { scores[c] = 0; });

  CROPS.forEach(c => {
    const rules = CROP_SCORE_RULES[c];
    if (!rules) return;
    if (rules.soils.some(s2 => soil.toLowerCase().includes(s2.toLowerCase()) || s2.toLowerCase().includes(soil.toLowerCase()))) scores[c] += 25;
    if (rules.seasons.includes(s) || rules.seasons.includes("All")) scores[c] += 20;
    if (r >= rules.rainMin && r <= rules.rainMax) scores[c] += 20;
    if (t >= rules.tempMin && t <= rules.tempMax) scores[c] += 15;
    if (SPICE_CROPS.includes(c) && isSpiceRegion) scores[c] += 20;
  });

  return CROPS
    .map(c => ({ crop:c, score:scores[c], confidence:Math.min(95, 40 + scores[c]), ...CROP_DETAILS[c] }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);
}

function loadAdditionalDatasets() {
  return new Promise((resolve) => {
    fs.createReadStream("crop_recommendation.csv")
      .pipe(csv())
      .on("data", (row) => {
         CROP_ML_DATA.push({
           n: Number(row.N), p: Number(row.P), k: Number(row.K),
           temp: Number(row.temperature), hum: Number(row.humidity),
           ph: Number(row.ph), rain: Number(row.rainfall), label: row.label
         });
      })
      .on("end", () => {
         if (fs.existsSync("agmarknet_prices.csv")) {
            fs.createReadStream("agmarknet_prices.csv")
               .pipe(csv())
               .on("data", (row) => AGMARKNET_DATA.push(row))
               .on("end", resolve);
         } else {
            resolve();
         }
      });
  });
}

// ═══════════════════════════════════════════════════════════════════════════════
//  ROUTES
// ═══════════════════════════════════════════════════════════════════════════════

app.get("/api/health", (req, res) => {
  res.json({ status:"ok", message:"AgriMind API v2 (with Spices) running", timestamp: new Date() });
});

app.get("/api/crops", (req, res) => {
  res.json({ staples: STAPLE_CROPS, spices: SPICE_CROPS, all: CROPS });
});

app.get("/api/prices", (req, res) => {
  const { crop } = req.query;
  if (crop) {
    if (!PRICE_HISTORY[crop]) return res.status(404).json({ error:`Crop "${crop}" not found.` });
    return res.json({ crop, history: PRICE_HISTORY[crop], forecast: FORECAST[crop], details: CROP_DETAILS[crop] });
  }
  const summary = CROPS.map(c => ({
    crop:    c,
    current: PRICE_HISTORY[c].at(-1).p,
    previous:PRICE_HISTORY[c].at(-2).p,
    forecast:FORECAST[c].at(-1).p,
    details: CROP_DETAILS[c],
  }));
  res.json({ crops: summary });
});

app.post("/api/recommend", (req, res) => {
  const { soil, season, rainfall, temp, region } = req.body;
  if (!soil || !season || !rainfall || !temp)
    return res.status(400).json({ error:"Missing required fields: soil, season, rainfall, temp" });
  const recommendations = computeRecommendations(soil, season, rainfall, temp, region);
  res.json({ recommendations, params:{ soil, season, rainfall, temp, region } });
});

app.post("/api/predict/ml", (req, res) => {
  const { n, p, k, temp, hum, ph, rain } = req.body;
  if (!temp || !rain) return res.status(400).json({error: "Missing fields"});
  
  let bestCrop = null;
  let minDistance = Infinity;
  
  CROP_ML_DATA.forEach(crop => {
     const dist = Math.sqrt(
       Math.pow((crop.n||0) - (n||0), 2) + Math.pow((crop.p||0) - (p||0), 2) + Math.pow((crop.k||0) - (k||0), 2) + 
       Math.pow(crop.temp - temp, 2) + Math.pow(crop.rain - rain, 2)
     );
     if (dist < minDistance) {
        minDistance = dist;
        bestCrop = crop.label;
     }
  });
  res.json({ recommended_crop: bestCrop, distance: minDistance, source: "Kaggle Crop Recommendation ML" });
});

app.get("/api/profit/agmarket", (req, res) => {
  const { crop } = req.query;
  let results = AGMARKNET_DATA;
  if (crop) {
     results = results.filter(r => r.Commodity.toLowerCase() === crop.toLowerCase());
  }
  const mapped = results.map(r => ({
     market: `${r.Market_Name}, ${r.State_Name}`,
     commodity: r.Commodity,
     modalPrice: Number(r.Modal_Price),
     minPrice: Number(r.Min_Price),
     maxPrice: Number(r.Max_Price),
     date: r.Price_Date
  }));
  res.json({ data: mapped, source: "Agmarknet APMC Wholesale" });
});

app.post("/api/chat", aiLimiter, async (req, res) => {
  const { messages } = req.body;
  if (!Array.isArray(messages) || messages.length === 0)
    return res.status(400).json({ error:"messages array is required." });

  const SYSTEM = `You are AgriBot, an expert AI agricultural advisor for Indian farmers with deep knowledge of:
- Indian staple crops (Wheat, Rice, Maize, etc.) and premium spice crops
- Premium spice crops: Black Pepper (King of Spices), Cardamom (Queen of Spices), Saffron (world's costliest), Vanilla, Cloves, Turmeric, Cinnamon, Ginger, Fenugreek, Star Anise
- Spice growing regions: Black Pepper & Cardamom in Kerala/Karnataka, Saffron ONLY in J&K Pampore, Turmeric in Andhra/Tamil Nadu
- Soil types: Alluvial, Black, Red, Laterite (ideal for Black Pepper), Sandy Loam (ideal for Saffron), Loamy
- Crop market prices, MSP, export markets (EU, Middle East, US for spices)
- Fertilizer schedules, organic farming, pest & disease management
- Government schemes: PM-Kisan, e-NAM, PMFBY, Spices Board India subsidies
- Post-harvest: drying, grading, GI tags (Malabar Pepper, Alleppey Cardamom, Kashmir Saffron)

Keep responses concise (3-5 sentences), practical, and actionable. Use emojis sparingly.
Current date: March 2026.`;

  try {
    if (process.env.ANTHROPIC_API_KEY === "your_anthropic_api_key_here" || !process.env.ANTHROPIC_API_KEY) {
      const lastMessage = messages[messages.length - 1].content.toLowerCase();
      const rawText = messages[messages.length - 1].content;
      let replyText = "🌾 Local Mode Note (No API Key): I am answering using the offline fallback script.\n\n";
      
      if (lastMessage.match(/\b(hi|hello|hey|namaste|greetings)\b/)) {
         replyText += "👋 Hello there! How can I help you with your agriculture and farming queries today?";
      } else if (lastMessage.includes("how are you")) {
         replyText += "🤖 I'm functioning perfectly here locally! Ready to discuss crops, fertilizers, and market prices. What do you need?";
      } else if (lastMessage.match(/\b(thank you|thanks|bye|ok|okay)\b/)) {
         replyText += "🙏 You're very welcome! If you have any more farming questions, I'm always here.";
      } else if (lastMessage.match(/\b(weather|rain|temperature|climate)\b/)) {
         replyText += "👉 Weather plays a critical role! Since I'm offline, you should check your local field forecasts, but in general, always ensure adequate drainage before heavy monsoons.";
      } else if (lastMessage.includes("spice") && (lastMessage.includes("kerala") || lastMessage.includes("red soil"))) {
         replyText += "👉 For Kerala's red/laterite soil, **Black Pepper** and **Cardamom** are incredibly profitable depending on elevation. Ensure shade and massive rainfall/irrigation for Black Pepper vines.";
      } else if (lastMessage.includes("pepper")) {
         replyText += "👉 Black Pepper (King of Spices) natively demands well-drained laterite soil and shade trees (like silver oak). It yields commercially after 3-4 years and commands ₹700+/kg.";
      } else if (lastMessage.includes("cardamom")) {
         replyText += "👉 Cardamom (Queen of Spices) needs high altitudes (600-1200m), loamy forest soil, and constant moisture. Harvest starts in 3 years.";
      } else if (lastMessage.includes("turmeric") || lastMessage.includes("blotch")) {
         replyText += "👉 Turmeric requires loamy/red soil and takes ~8 months. Leaf blotch can be controlled using 1% Bordeaux mixture. High curcumin content fetches a heavy premium.";
      } else if (lastMessage.includes("saffron")) {
         replyText += "👉 Authentic Saffron needs the strict temperate climate and sandy loam found mostly in Pampore (J&K). Cultivating it outside this specific bio-region yields negligible active chemical properties.";
      } else if (lastMessage.includes("ginger")) {
         replyText += "👉 Ginger thrives in well-drained loamy soil. For fertilizers, use NPK at 75:50:50 kg/ha alongside 25 tonnes of farmyard manure. Avoid waterlogging at all costs.";
      } else if (lastMessage.includes("march") || lastMessage.includes("april") || lastMessage.includes("summer")) {
         replyText += "👉 Between March and April (the Zaid season gap), excellent crop choices include Tomatoes, Maize, or (with heavy irrigation) Sugarcane. Ensure you have dedicated water flow during these warmer, drier months!";
      } else if (lastMessage.includes("wheat")) {
         replyText += "👉 Wheat is a Rabi (winter) crop, ideally sown between October and November, and harvested around March to April. It needs loamy or alluvial soil and moderate rainfall.";
      } else if (lastMessage.includes("rice") || lastMessage.includes("paddy")) {
         replyText += "👉 Rice is a Kharif crop requiring heavy water inputs. It's usually transplanted during the start of the monsoon season (June-July) in clay or alluvial heavy soils.";
      } else {
         replyText += `👉 I see you wrote: "${rawText}" \n\nHowever, because I do NOT have an active internet Anthropic API Key right now, I don't know how to process that specific sentence organically! Please insert your API Key into the 'backend/.env' file.`;
      }

      return res.json({ 
        reply: replyText, 
        usage: { input_tokens: 0, output_tokens: 0 } 
      });
    }

    const response = await client.messages.create({
      model:    "claude-3-5-sonnet-20241022",
      max_tokens: 1000,
      system:   SYSTEM,
      messages: messages.map(m => ({ role: m.role, content: m.content })),
    });
    const text = response.content.map(b => b.text || "").join("");
    res.json({ reply: text, usage: response.usage });
  } catch (err) {
    console.error("Anthropic API error:", err.message);
    res.status(500).json({ error:"AI service error. Please try again." });
  }
});

app.get("/api/market", (req, res) => {
  res.json({
    lastUpdated: new Date(),
    rows: marketDataRows,
  });
});

app.use((req, res) => res.status(404).json({ error:"Route not found" }));

const PORT = process.env.PORT || 5000;
loadDataset()
  .then(() => loadAdditionalDatasets())
  .then(() => {
    app.listen(PORT, () => {
      console.log(`\n🌶  AgriMind API v2 running on http://localhost:${PORT}`);
      console.log(`    Crops: ${STAPLE_CROPS.length} staples + ${SPICE_CROPS.length} premium spices = ${CROPS.length} total`);
      console.log(`    ML Models Loaded: ${CROP_ML_DATA.length} Kaggle rows, ${AGMARKNET_DATA.length} Agmarknet price records\n`);
    });
  }).catch(err => {
    console.error("Failed to load dataset:", err);
  });
