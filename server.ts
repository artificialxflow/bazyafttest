import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", appName: "پسماند بابل (Babol Recycling)" });
  });

  // AI Waste Classifier Endpoint via Gemini API
  app.post("/api/classify-waste", async (req, res) => {
    try {
      const { query, imageData } = req.body;

      if (!query && !imageData) {
        return res.status(400).json({ error: "لطفاً نام پسماند یا تصویر آن را ارسال کنید." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Fallback mock classification if key is missing
        return res.json({
          item: query || "پسماند ناشناخته",
          isRecyclable: true,
          category: "پلاستیک",
          binColor: "زرد",
          pointsPerKg: 120,
          instructions: "لطفاً ظرف را تمیز شسته، خشک نموده و در سطل زرد رنگ (پلاستیک) قرار دهید یا تحویل غرفه بازیافت بابل دهید.",
          impactMessage: "بازیافت هر ۱ کیلوگرم از این جنس مانع انتشار ۲.۵ کیلوگرم گاز CO2 در هوای مازندران می‌شود."
        });
      }

      const ai = new GoogleGenAI({ apiKey });

      const prompt = `شما کارشناس و دستیار هوشمند تفکیک و بازیافت پسماند شهر بابل (استان مازندران) هستید.
کاربر پسماند زیر را مشخص کرده است: "${query || 'تصویر ارسال شده'}".

لطفا پاسخ را بصورت یک شیء JSON با ساختار زیر و به زبان فارسی ارائه دهید (بدون هیچ علامت markdown دیگر مثل \`\`\`json):
{
  "item": "نام دقیق پسماند",
  "isRecyclable": true یا false,
  "category": "یکی از موارد: پلاستیک، کاغذ و کارتن، فلزات، شیشه، الکترونیک، وسایل حجم‌دار، ارگانیک و تر، غیرقابل بازیافت",
  "binColor": "رنگ سطل مخصوص (مثلا زرد، آبی، قرمز، سبز، خاکستری، قهوه‌ای)",
  "pointsPerKg": عدد تخمینی امتیاز به ازای هر کیلو (بین ۵۰ تا ۴۰۰),
  "instructions": "راهنمای کامل آماده‌سازی برای بازیافت و تحویل به غرفه‌های بازیافت بابل",
  "impactMessage": "توضیح کوتاه در مورد اثر مثبت زیست‌محیطی بازیافت این شیء در بابل و مازندران"
}`;

      let contents: any[] = [];
      if (imageData) {
        // base64 image input
        const base64Data = imageData.replace(/^data:image\/\w+;base64,/, '');
        contents = [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Data
            }
          },
          prompt
        ];
      } else {
        contents = [prompt];
      }

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents
      });

      const text = response.text || '';
      // Parse clean json response
      const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
      try {
        const parsedData = JSON.parse(cleanJson);
        return res.json(parsedData);
      } catch (parseError) {
        return res.json({
          item: query || "پسماند شناسایی شده",
          isRecyclable: true,
          category: "پلاستیک / تفکیک‌پذیر",
          binColor: "زرد",
          pointsPerKg: 100,
          instructions: text,
          impactMessage: "با تحویل این ماده به مراکز بازیافت بابل به حفظ طراوت طبیعت مازندران کمک می‌کنید."
        });
      }
    } catch (error: any) {
      console.error("Gemini classification error:", error);
      res.status(500).json({ error: "خطا در پردازش هوش مصنوعی. لطفاً دوباره تلاش کنید." });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Babol Recycling App running on http://localhost:${PORT}`);
  });
}

startServer();
