const fs = require('fs');
const csv = require('csv-parser');

const newSpices = [
  {
    CropName: "Cumin", IsSpice: "true", Emoji: "", Season: "Rabi", Water: "Low", Profit: "Medium", Duration: "100–120 days", Unit: "₹/kg", 
    DetailsSoil: "Well-drained Loamy", DetailsRegion: "Gujarat, Rajasthan", DetailsNote: "Highly traded spice. Requires dry and cool climate.", 
    RuleSoils: "Loamy|Sandy Loam", RuleSeasons: "Rabi", RuleRainMin: "150", RuleRainMax: "300", RuleTempMin: "10", RuleTempMax: "25", 
    Hist_Oct: "280", Hist_Nov: "290", Hist_Dec: "310", Hist_Jan: "320", Hist_Feb: "330", Hist_Mar: "340", 
    Fore_Apr: "350", Fore_May: "340", Fore_Jun: "360", Fore_Jul: "370", 
    MarketRegion: "Gujarat", MarketMSP: "", MarketPrice: "340", MarketTrend: "+2.5%", MarketMood: "up"
  },
  {
    CropName: "Coriander", IsSpice: "true", Emoji: "", Season: "Rabi", Water: "Medium", Profit: "Medium", Duration: "90–110 days", Unit: "₹/kg", 
    DetailsSoil: "Loamy/Black", DetailsRegion: "Rajasthan, Madhya Pradesh", DetailsNote: "Grown for seeds and leaves. Sensitive to frost.", 
    RuleSoils: "Loamy|Black", RuleSeasons: "Rabi", RuleRainMin: "200", RuleRainMax: "400", RuleTempMin: "15", RuleTempMax: "28", 
    Hist_Oct: "80", Hist_Nov: "85", Hist_Dec: "90", Hist_Jan: "92", Hist_Feb: "95", Hist_Mar: "98", 
    Fore_Apr: "100", Fore_May: "105", Fore_Jun: "100", Fore_Jul: "110", 
    MarketRegion: "Rajasthan", MarketMSP: "", MarketPrice: "98", MarketTrend: "+1.2%", MarketMood: "up"
  },
  {
    CropName: "Nutmeg", IsSpice: "true", Emoji: "", Season: "Kharif", Water: "High", Profit: "Very High", Duration: "7–9 yrs (perennial)", Unit: "₹/kg", 
    DetailsSoil: "Laterite", DetailsRegion: "Kerala, Tamil Nadu", DetailsNote: "Tree yields both nutmeg and mace. Thrives in humid climates.", 
    RuleSoils: "Laterite|Red", RuleSeasons: "Kharif|Rabi|Zaid", RuleRainMin: "1500", RuleRainMax: "2500", RuleTempMin: "22", RuleTempMax: "32", 
    Hist_Oct: "550", Hist_Nov: "570", Hist_Dec: "590", Hist_Jan: "600", Hist_Feb: "610", Hist_Mar: "620", 
    Fore_Apr: "630", Fore_May: "640", Fore_Jun: "660", Fore_Jul: "670", 
    MarketRegion: "Kerala", MarketMSP: "", MarketPrice: "620", MarketTrend: "+3.1%", MarketMood: "up"
  },
  {
    CropName: "Fennel", IsSpice: "true", Emoji: "", Season: "Rabi", Water: "Medium", Profit: "Medium-High", Duration: "130–150 days", Unit: "₹/kg", 
    DetailsSoil: "Loamy/Black", DetailsRegion: "Gujarat, Rajasthan", DetailsNote: "Cultivated as a winter crop. High essential oil demand.", 
    RuleSoils: "Loamy|Black|Clay", RuleSeasons: "Rabi", RuleRainMin: "200", RuleRainMax: "500", RuleTempMin: "15", RuleTempMax: "25", 
    Hist_Oct: "110", Hist_Nov: "115", Hist_Dec: "120", Hist_Jan: "125", Hist_Feb: "130", Hist_Mar: "135", 
    Fore_Apr: "140", Fore_May: "145", Fore_Jun: "150", Fore_Jul: "155", 
    MarketRegion: "Gujarat", MarketMSP: "", MarketPrice: "135", MarketTrend: "+4.1%", MarketMood: "up"
  },
  {
    CropName: "Bay Leaf", IsSpice: "true", Emoji: "", Season: "All", Water: "High", Profit: "High", Duration: "Perennial", Unit: "₹/kg", 
    DetailsSoil: "Forest Loam", DetailsRegion: "NE India, Kerala", DetailsNote: "Leaves harvested from Tejpatta tree. Essential in cuisines.", 
    RuleSoils: "Forest Loam|Loamy", RuleSeasons: "Kharif|Rabi|Zaid", RuleRainMin: "1000", RuleRainMax: "2000", RuleTempMin: "15", RuleTempMax: "30", 
    Hist_Oct: "80", Hist_Nov: "85", Hist_Dec: "85", Hist_Jan: "90", Hist_Feb: "95", Hist_Mar: "100", 
    Fore_Apr: "105", Fore_May: "110", Fore_Jun: "115", Fore_Jul: "120", 
    MarketRegion: "Sikkim", MarketMSP: "", MarketPrice: "100", MarketTrend: "+2.0%", MarketMood: "up"
  }
];

let cropNames = [];
let cropsData = {};
let properties = [];

fs.createReadStream('dataset_premium_spices.csv')
  .pipe(csv())
  .on('headers', (headers) => {
     cropNames = headers.slice(1);
     cropNames.forEach(c => cropsData[c] = {});
  })
  .on('data', (row) => {
     const attr = row['CropName']; // Column name might be 'CropName' since it was the original first header
     if(!attr) return;
     properties.push(attr);
     cropNames.forEach(c => {
        cropsData[c][attr] = row[c];
     });
  })
  .on('end', () => {
     // append new crops
     newSpices.forEach(spice => {
        const name = spice.CropName;
        cropNames.push(name);
        cropsData[name] = spice;
     });
     
     // Sort alphabetcially
     cropNames.sort();
     
     // Export to vertical CSV again
     const transposed = [];
     
     // The top row is the identifiers (CropName attribute vs crop 1, crop 2...)
     const headerRow = ['CropName', ...cropNames];
     transposed.push(headerRow);
     
     // Skip CropName in properties as we just manually handled the header row
     const actualAttrs = properties.filter(p => p !== 'CropName');
     
     actualAttrs.forEach(attr => {
        const newRow = [attr];
        cropNames.forEach(c => {
           newRow.push(cropsData[c][attr] || "");
        });
        transposed.push(newRow);
     });
     
     function escape(str) {
        if(!str) return '';
        const s = String(str);
        if(s.includes(',') || s.includes('\"') || s.includes('\n')) {
           return '\"' + s.replace(/\"/g, '\"\"') + '\"';
        }
        return s;
     }

     const csvContent = transposed.map(r => r.map(escape).join(',')).join('\n');
     fs.writeFileSync('dataset_premium_spices_v2.csv', csvContent);
     console.log("Added 5 new premium spices and retained vertical ordering.");
  });
