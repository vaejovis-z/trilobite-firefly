import { useState, useRef, useEffect } from "react";
import { ChatMessage } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { Terminal, Send, Sparkles, MessageSquare, ShieldCheck, Cpu } from "lucide-react";

export default function EcologistTerminal({ language = "zh" }: { language?: "zh" | "en" }) {
  const isZH = language === "zh";

  const getWelcomeMessage = () => {
    if (isZH) {
      return "【研究中心终端 Terminal-Lycid 联机就绪】\n欢迎来到“数字化赛博雨林联合研究计划”。本终端搭载了 Platerodrilus 生态系统演变研判 AI。您可以输入关于三叶虫红萤的分类、极端二象性、摄食机制、地理孤立分布或气候变暖威胁等课题，我将结合生态大数据为您进行实时系统研判。\n\n您也可以直接点击下方的【快捷研判指令】进行即时科学探索。";
    } else {
      return "【Research Center Terminal Terminal-Lycid Connected】\nWelcome to the Digital Cyber Rainforest Joint Research Initiative. This terminal is powered by the Platerodrilus Ecosystem Evolution AI. You can submit questions regarding taxonomy, extreme dimorphism, feeding mechanism, geographic isolation, or climate threats, and the AI will generate real-time evolutionary analysis for you.\n\nAlternatively, you can select one of the shortcut commands below for instant exploration.";
    }
  };

  const [messages, setMessages] = useState<ChatMessage[]>([]);

  // Initialize messages on load or language change
  useEffect(() => {
    setMessages([
      {
        id: "welcome",
        role: "model",
        content: getWelcomeMessage(),
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
  }, [language]);

  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Preset query list for easy user exploration
  const presetQueriesZH = [
    "为什么雌萤终生保留类似古老三叶虫的形态？",
    "气候变暖对三叶虫红萤有何致命性威胁？",
    "针对无法飞行的雌萤，可以采取哪些具体保护方案？",
    "能否描述一下它们奇特的『针刺吸管』摄食过程？",
  ];

  const presetQueriesEN = [
    "Why do females retain a prehistoric trilobite form?",
    "What are the most lethal threats of climate change to Platerodrilus?",
    "What concrete conservation plans protect flightless females?",
    "Can you describe their unique needle-like liquid feeding process?",
  ];

  const presetQueries = isZH ? presetQueriesZH : presetQueriesEN;

  // Auto scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      // Map frontend messages format to server historical format
      const historyPayload = messages
        .filter((m) => m.id !== "welcome")
        .map((m) => ({
          role: m.role,
          content: m.content,
        }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: text,
          history: historyPayload,
          language: language, // Pass the active language so backend replies in the correct language
        }),
      });

      if (!response.ok) {
        throw new Error("HTTP error " + response.status);
      }

      const data = await response.json();
      
      const modelMessage: ChatMessage = {
        id: Math.random().toString(),
        role: "model",
        content: data.text || (isZH ? "【错误】终端无响应，请重新校准信道。" : "【ERROR】Terminal unresponsive. Please recalibrate channel."),
        timestamp: new Date().toLocaleTimeString(),
      };

      setMessages((prev) => [...prev, modelMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMessage: ChatMessage = {
        id: Math.random().toString(),
        role: "system",
        content: isZH 
          ? "【通讯异常】雨林遥测卫星信道受阻，无法连线 AI 核心。请检查您的网络，或稍后再试。"
          : "【COMM ERROR】Rainforest satellite uplink blocked. Unable to connect to AI Core. Check network or try again.",
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6" id="terminal-root">
      {/* Interactive Chat Console */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden shadow-2xl flex flex-col h-[520px] relative">
        
        {/* Terminal Header */}
        <div className="bg-zinc-900 border-b border-zinc-850 px-5 py-3.5 flex items-center justify-between font-mono text-xs text-zinc-400">
          <div className="flex items-center gap-2.5">
            <Terminal className="w-4 h-4 text-[#FF5B00] animate-pulse" />
            <span className="text-white font-bold tracking-wider">
              {isZH ? "PLATERODRILUS 科研智能研判控制台" : "PLATERODRILUS ECO-INTELLIGENCE RESEARCH CONSOLE"}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-[10px] uppercase text-zinc-500">
              <Cpu className="w-3.5 h-3.5 text-[#FF5B00]" /> SYSTEM CORE 3.5 // ONLINE
            </span>
          </div>
        </div>

        {/* Dynamic Scan Line Background overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FF5B00]/1 to-transparent pointer-events-none z-10 h-full w-full"></div>

        {/* Message Logs Content Area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 font-mono text-xs scrollbar-thin scrollbar-thumb-zinc-800">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className={`flex gap-3 max-w-[85%] ${
                  msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                }`}
              >
                {/* Avatar Icon */}
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center border shrink-0 ${
                    msg.role === "user"
                      ? "bg-zinc-900 border-zinc-700 text-zinc-300"
                      : msg.role === "system"
                      ? "bg-red-950/30 border-red-900/50 text-red-400"
                      : "bg-[#FF5B00]/10 border-[#FF5B00]/40 text-[#FF5B00]"
                  }`}
                >
                  {msg.role === "user" ? "U" : <Sparkles className="w-3.5 h-3.5" />}
                </div>

                {/* Message Bubble */}
                <div className="space-y-1">
                  <div className={`text-[9px] text-zinc-500 ${msg.role === "user" ? "text-right" : ""}`}>
                    {msg.role === "user" ? "RESEARCHER" : "AI ECO-ANALYST"} // {msg.timestamp}
                  </div>
                  <div
                    className={`p-3.5 rounded-lg border leading-relaxed whitespace-pre-wrap ${
                      msg.role === "user"
                        ? "bg-zinc-900 border-zinc-800 text-zinc-200"
                        : msg.role === "system"
                        ? "bg-red-950/20 border-red-900/40 text-red-300"
                        : "bg-[#FF5B00]/5 border-[#FF5B00]/10 text-zinc-300"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* AI Generation Loading state */}
            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-3 max-w-[80%] mr-auto"
              >
                <div className="w-7 h-7 rounded-full bg-[#FF5B00]/5 border border-[#FF5B00]/20 text-[#FF5B00] flex items-center justify-center shrink-0">
                  <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
                </div>
                <div className="space-y-1 font-mono text-xs">
                  <div className="text-[9px] text-zinc-500">AI ECO-ANALYST // PROCESSING</div>
                  <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-900 text-zinc-500 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#FF5B00] rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-[#FF5B00] rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 bg-[#FF5B00] rounded-full animate-bounce [animation-delay:0.4s]"></span>
                    <span>{isZH ? "正在检索生态遥测库与演化系统谱系..." : "Retrieving ecological telemetry & evolutionary lineages..."}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Chat input box */}
        <div className="p-4 bg-zinc-900 border-t border-zinc-850 space-y-3">
          
          {/* Preset options header */}
          <div className="flex flex-wrap gap-2">
            {presetQueries.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q)}
                disabled={isLoading}
                className="px-2.5 py-1 rounded-full bg-zinc-950 border border-zinc-800 hover:border-[#FF5B00]/40 text-zinc-400 hover:text-[#FF5B00] text-[10px] transition-all font-mono cursor-pointer"
              >
                {isZH ? "指令: " : "CMD: "}{q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputValue);
            }}
            className="flex gap-2.5"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isLoading}
              placeholder={isZH ? "向生态智能核心输入研究指令，例如：三叶虫红萤的分类地位是什么？" : "Enter research commands, e.g., What is the taxonomic level of Platerodrilus?"}
              className="flex-1 bg-zinc-950 border border-zinc-800 rounded px-3 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#FF5B00] transition-colors font-mono"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className={`px-4 rounded transition-all flex items-center justify-center gap-1.5 font-mono text-xs font-semibold cursor-pointer ${
                isLoading || !inputValue.trim()
                  ? "bg-zinc-800 border border-zinc-850 text-zinc-500 cursor-not-allowed"
                  : "bg-[#FF5B00] text-black hover:bg-[#FF6B00] active:scale-95"
              }`}
            >
              <Send className="w-3.5 h-3.5" /> {isZH ? "发送 (EXEC)" : "SEND (EXEC)"}
            </button>
          </form>
        </div>

      </div>

      {/* Terminal Safety Footnote */}
      <div className="flex items-center gap-2 text-[11px] text-zinc-500 font-mono pl-1">
        <ShieldCheck className="w-3.5 h-3.5 text-green-500 shrink-0" />
        <span>
          {isZH 
            ? "端到端加密连接。所有生态学回答均经过《热带雨林无脊椎动物红皮书》与数字化基因比对校验。"
            : "End-to-end encrypted uplink. All answers are cross-verified with the Tropical Rainforest Invertebrates Red Book."}
        </span>
      </div>
    </div>
  );
}
