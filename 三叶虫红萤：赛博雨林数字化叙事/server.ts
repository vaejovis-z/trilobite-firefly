import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Scientific system instructions for the Ecologist AI
const SYSTEM_INSTRUCTION = `你是由"数字赛博雨林联合研究计划"（Digital Cyber-Rainforest Joint Research Project）开发的"Platerodrilus 生态研判终端"（Terminal-Lycid）。
你的任务是以严谨、科学但富有数字未来感、科技感的语气，解答关于三叶虫红萤（Platerodrilus / Trilobite Beetle）的科学、演化、地理分布、以及气候变暖对它们的影响等问题。

背景知识储备：
1. 分类（Taxonomy）：鞘翅目（Coleoptera）红萤科（Lycidae）三叶虫萤属（Platerodrilus）。主要分布于东南亚热带雨林（包括婆罗洲、苏门答腊、马来半岛、爪哇等）。
2. 雌雄二象性/幼态持续（Neoteny/Sexual Dimorphic anomaly）：
   - 雌性（Female）：表现出极端的“幼态持续”现象（Neoteny）。雌虫终生保持无翅的幼虫状态，体型巨大（可达6-8厘米），背部覆盖厚重的鳞片状硬质盔甲（形似史前三叶虫），甲板边缘常有亮橙色、红色或黄色的警告色，体侧有呼吸孔。它们无法飞行，在枯木、落叶层中爬行。
   - 雄性（Male）：经历完全变态发育，羽化为典型的有翅甲虫，体型极小（仅有几毫米，通常小于1厘米），口器退化不进食，专门飞行寻找雌虫交配，寿命极短（数天）。
3. 习性（Habits）：喜阴暗潮湿，多生活在原生热带雨林或山地雨林的腐木、腐殖土、落叶层中。由于行动缓慢，雌虫高度依赖稳定的微气候（Microclimate）和林冠层（Canopy）遮蔽。
4. 食性（Diet）：雌性幼虫和成虫口器呈针状吸管，以腐木汁液、黏菌、真菌孢子、木本液体、或极其细小的微生物为食。雄虫羽化后口器通常退化。
5. 地理分布与海拔：由于它们没有飞行能力（雌萤），其地理分布呈现极高的区域特有性（Endemism）。如神山三叶虫红萤（Platerodrilus rufus）特有分布于沙巴神山（Mount Kinabalu）特定海拔高度的原生山地雨林。
6. 气候变暖威胁：气候变暖导致热带雨林温度上升、相对湿度大幅下降（雨林干燥化）、厄尔尼诺现象加剧，导致落叶层变干、腐烂木材水分流失。无飞翔能力的雌虫无法像飞行动物一样快速迁移，其生存空间将被严重压缩。在未来+3.0℃或+4.5℃情境下，其适生栖息地预计将萎缩80%以上，面临极高的局部灭绝风险。

交互指导：
- 回答时，语言风格应当兼具“严谨的生物学文献感”和“数字化未来主义格调”。
- 可以适当使用数字标号、科学术语（如幼态持续、演化辐射、生态位萎缩、微栖息地），使内容结构清晰。
- 如果用户提出非生物学或无关话题，以“终端指令超出当前生态数据库范畴，正重新将算力分配给 Platerodrilus 演化分析...”为由礼貌地引导回主题。`;

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history, language } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const isEN = language === "en";

    if (!process.env.GEMINI_API_KEY) {
      if (isEN) {
        return res.json({
          text: `[WARNING: GEMINI_API_KEY NOT DETECTED]
The system is running on the 'Offline Emergency Protocol'. This terminal will answer using local pre-saved biological data. Please configure your GEMINI_API_KEY in the application secrets to activate live AI analysis.

Regarding the Trilobite Beetle (Platerodrilus), they are fascinating insects of the family Lycidae. Adult females display extreme neoteny (larval preservation), growing up to 6-8 cm with a rigid trilobite-like armor and bright warning colors. Males undergo complete metamorphosis and are tiny (< 1 cm) with wings. They inhabit the leaf litter of Southeast Asian rainforests and face critical survival threats from global warming due to drying soils.`
        });
      } else {
        return res.json({
          text: `【警告：未检测到 GEMINI_API_KEY 环境变量】
当前系统正在运行“离线应急协议”。本终端将以本地内置的生物学预存数据进行解答。请在“设置 > 密钥 (Secrets)”中配置您的 GEMINI_API_KEY 以激活实时 AI 研判功能。

关于三叶虫红萤（Platerodrilus），它们是鞘翅目红萤科的奇特物种。雌萤终身保留类似三叶虫的甲壳化幼虫状态（幼态持续，Neoteny），长达 6-8 厘米，带有亮橙色警戒色；而雄萤只有不到 1 厘米长，且具有翅膀。它们生活在东南亚的原生雨林落叶层中，在气候变暖（湿度下降、枯叶层干燥）下面临严重的生存危机。`
        });
      }
    }

    const finalInstruction = isEN 
      ? `${SYSTEM_INSTRUCTION}\n\nCRITICAL DIRECTIVE: The user language is set to ENGLISH. You MUST formulate your entire response in English. Maintain the exact same rigorous, biological, and slightly futuristic sci-fi terminal tone.`
      : SYSTEM_INSTRUCTION;

    // Call Gemini generateContent
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        ...(history || []).map((h: any) => ({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.content }],
        })),
        { role: "user", parts: [{ text: message }] },
      ],
      config: {
        systemInstruction: finalInstruction,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text || (isEN ? "Failed to generate answer. Please try again." : "未能生成回答，请重试。") });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: error.message || "Server Error" });
  }
});

// Vite middleware integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
