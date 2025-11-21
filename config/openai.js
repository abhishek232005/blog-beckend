const OpenAI = require("openai")

// 🔑 Apni API key yaha direct likh do (sirf testing ke liye)      
// ⚠️ Production me .env use karna secure hai
const openai = new OpenAI({
  apiKey: "sk-NEW-REAL-KEY-HERE", 
});

module.exports = openai;
