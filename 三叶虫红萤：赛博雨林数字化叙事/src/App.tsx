import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Leaf, Map, Flame, Terminal as TermIcon, Shield, Radio, Sparkles, Clock, Globe } from "lucide-react";

import DossierSection from "./components/DossierSection";
import DistributionSection from "./components/DistributionSection";
import ClimateSimulator from "./components/ClimateSimulator";
import EcologistTerminal from "./components/EcologistTerminal";

export default function App() {
  const [activeModule, setActiveModule] = useState<"dossier" | "distribution" | "simulator" | "terminal">("dossier");
  const [timeStr, setTimeStr] = useState("");
  const [language, setLanguage] = useState<"zh" | "en">("zh");

  // Update clock every second
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString(language === "zh" ? "zh-CN" : "en-US", { hour12: false }) + " UTC+8");
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [language]);

  // Organic background floating spores generator
  const [spores, setSpores] = useState<{ id: number; left: number; size: number; delay: number; duration: number }[]>([]);
  useEffect(() => {
    const generated = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 6 + 3,
      delay: Math.random() * 5,
      duration: Math.random() * 15 + 10,
    }));
    setSpores(generated);
  }, []);

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-[#020b08] via-[#091510] to-[#0e0a07] text-zinc-100 font-sans relative overflow-x-hidden selection:bg-[#FF5B00] selection:text-black"
      id="app-container"
    >
      
      {/* Immersive flowing translucent vegetation layers (Cyber Rainforest Backdrop) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        
        {/* Giant Leaf Silhouette 1 - Top Left */}
        <svg 
          className="absolute -top-12 -left-20 w-[400px] h-[400px] text-green-950/15 rotate-45 transform animate-pulse [animation-duration:8s]" 
          fill="currentColor" 
          viewBox="0 0 24 24"
        >
          <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L7.33,18.5C9.33,18.83 11.33,18 13,16C15,14 16,11 17,8M14,2C11,2 8,3 5,5C8,8 11,10 14,11C15,8 16,5 17,2C16,2 15,2 14,2M19,3C19.75,4.5 19.5,6.5 19,8C21,9 22,11 22,13C21,13 20.25,12 19,12C17.5,13.5 17,15.5 17,17C15,16.5 13.5,15 12,15C11,16.5 11,18.5 11,19C9.5,18 8.5,16.5 8,15C6.5,15.5 5,16.5 4.5,17C4.5,15.5 5.5,14.5 7,14C6.5,12.5 5,11.5 3.5,11C4.5,11.5 5.5,11.5 6.5,11C6,9.5 5.5,8 5,7.5C6.5,7.5 8,8.5 9,9.5C9.5,8 10.5,6.5 11.5,6C12,7.5 13,9 14,10C14.5,8.5 15.5,7 16.5,6C17.5,7.5 18,9 18.5,10.5C19.5,9.5 20,8 20.5,7C20.5,8.5 20,10 19,11C20.5,11.5 21,12.5 21,13C19.5,13 18.5,12.5 17.5,12" />
        </svg>

        {/* Giant Monstera Leaf Silhouette 2 - Bottom Right */}
        <svg 
          className="absolute -bottom-20 -right-20 w-[550px] h-[550px] text-green-950/10 rotate-12 transform" 
          fill="currentColor" 
          viewBox="0 0 24 24"
        >
          <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A1.5,1.5 0 0,1 13.5,5.5A1.5,1.5 0 0,1 12,7A1.5,1.5 0 0,1 10.5,5.5A1.5,1.5 0 0,1 12,4M12,17A1.5,1.5 0 0,1 13.5,18.5A1.5,1.5 0 0,1 12,20A1.5,1.5 0 0,1 10.5,18.5A1.5,1.5 0 0,1 12,17M5.5,10.5A1.5,1.5 0 0,1 7,12A1.5,1.5 0 0,1 5.5,13.5A1.5,1.5 0 0,1 4,12A1.5,1.5 0 0,1 5.5,10.5M18.5,10.5A1.5,1.5 0 0,1 20,12A1.5,1.5 0 0,1 18.5,13.5A1.5,1.5 0 0,1 17,12A1.5,1.5 0 0,1 18.5,10.5Z" />
        </svg>

        {/* Dynamic floating bioluminescent spores */}
        {spores.map((spore) => (
          <div
            key={spore.id}
            className="absolute rounded-full bg-gradient-to-r from-[#FF5B00] to-yellow-500 opacity-20 blur-[1px]"
            style={{
              left: `${spore.left}%`,
              width: `${spore.size}px`,
              height: `${spore.size}px`,
              bottom: `-20px`,
              animationName: "floatUp",
              animationDuration: `${spore.duration}s`,
              animationDelay: `${spore.delay}s`,
              animationIterationCount: "infinite",
              animationTimingFunction: "linear",
            }}
          />
        ))}
      </div>

      {/* Styled animation keyframes embedded in a raw tag */}
      <style>{`
        @keyframes floatUp {
          0% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.25;
          }
          90% {
            opacity: 0.25;
          }
          100% {
            transform: translateY(-105vh) translateX(50px) rotate(360deg);
            opacity: 0;
          }
        }
        .animate-spin-slow {
          animation: spin 20s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      {/* Scientific Research Center Header Bar */}
      <header className="border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md relative z-10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          
          {/* Logo Brand / Satellite Pulse Indicator */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5B00]"></span>
              <span className="absolute w-5 h-5 rounded-full border border-[#FF5B00]/40 animate-ping"></span>
            </div>
            <div>
              <div className="text-[10px] md:text-xs uppercase font-mono tracking-widest text-zinc-500 flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-[#FF5B00] animate-pulse" /> 
                {language === "zh" ? "数字生态联合实验室 //" : "Digital Ecology Joint Lab //"}
              </div>
              <h1 className="text-xs md:text-sm font-bold tracking-tight text-white font-mono uppercase">
                PLATERODRILUS DIGITAL TERMINAL V2.5
              </h1>
            </div>
          </div>

          {/* Environmental Conditions Ticker & Language Switcher */}
          <div className="flex items-center gap-4 md:gap-6 font-mono text-xs text-zinc-400">
            
            {/* Clock */}
            <div className="hidden md:flex items-center gap-1.5 border-r border-zinc-900 pr-4">
              <Clock className="w-3.5 h-3.5 text-[#FF5B00]" />
              <span>{timeStr || (language === "zh" ? "正在加载时间..." : "LOADING TIME...")}</span>
            </div>
            
            {/* Satellite status */}
            <div className="hidden lg:block border-r border-zinc-900 pr-4">
              <span className="text-zinc-600">{language === "zh" ? "卫星状态:" : "SAT STATUS:"}</span>{" "}
              <span className="text-green-500 font-semibold animate-pulse">
                ● {language === "zh" ? "同步锁轨" : "GEOSYNC LOCK"}
              </span>
            </div>

            {/* Micro Bilingual Language Toggle Switch Button */}
            <button
              onClick={() => setLanguage(language === "zh" ? "en" : "zh")}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-[#FF5B00]/30 hover:border-[#FF5B00] bg-zinc-900/60 hover:bg-[#FF5B00]/10 text-[10px] md:text-xs font-mono text-zinc-200 hover:text-white transition-all cursor-pointer shadow-[0_0_8px_rgba(255,91,0,0.1)] active:scale-95"
              id="language-toggle-button"
            >
              <Globe className="w-3.5 h-3.5 text-[#FF5B00]" />
              <span>{language === "zh" ? "English" : "中文"}</span>
            </button>

          </div>

        </div>
      </header>

      {/* Main Container Stage */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 relative z-10 space-y-8">
        
        {/* Project Meta Information Panel */}
        <section className="bg-zinc-950/60 backdrop-blur-md border border-zinc-900 p-6 rounded-2xl relative shadow-xl overflow-hidden">
          {/* Scientific grid lines decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-[0.03] pointer-events-none">
            <div className="w-full h-full" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "8px 8px" }}></div>
          </div>
          
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 text-[9px] uppercase font-mono tracking-wider bg-green-950 text-green-400 border border-green-900/50 rounded">
                Interdisciplinary Paradigm
              </span>
              <span className="text-xs text-zinc-600 font-mono">
                {language === "zh" ? "// 科研数字化传播先例" : "// Scientific Digital Communication Paradigm"}
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-sans font-bold tracking-tight text-white">
              {language === "zh" 
                ? "三叶虫红萤：赛博雨林数字化科研叙事空间" 
                : "Trilobite Beetles: Cyber-Rainforest Digital Research Narrative Space"}
            </h2>
            <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
              {language === "zh" ? (
                <>
                  本系统通过前端数字化交互设计，解决了复杂演化数据难以直观呈现的痛点。它将
                  <span className="text-[#FF5B00] font-semibold"> 三叶虫红萤的极端演化现象 </span>、
                  <span className="text-zinc-300 font-semibold"> 历史地理点位（GIS） </span>与
                  <span className="text-zinc-300 font-semibold"> 气候变暖温室模型 </span>进行跨学科深度融合，
                  旨在为脆弱的热带雨林底栖生态系统保护提供一种新型、高度可感知的交互式数字传播范式。
                </>
              ) : (
                <>
                  This system utilizes digital interactive design to solve the pain point of intuitively presenting complex evolutionary data. It integrates the 
                  <span className="text-[#FF5B00] font-semibold"> extreme evolutionary phenomena of Platerodrilus</span>, 
                  <span className="text-zinc-300 font-semibold"> GIS geographical mappings</span>, and 
                  <span className="text-zinc-300 font-semibold"> greenhouse warming models </span> in an interdisciplinary fusion, 
                  aiming to offer a highly perceivable digital narrative model for protecting the fragile tropical rainforest benthic ecosystem.
                </>
              )}
            </p>
          </div>
        </section>

        {/* Tab Selection Interface */}
        <nav className="flex flex-wrap border-b border-zinc-900 gap-1 md:gap-2">
          
          {/* Tab 1: Dossier */}
          <button
            onClick={() => setActiveModule("dossier")}
            className={`px-5 py-3 text-xs md:text-sm font-mono tracking-wider font-semibold transition-all duration-300 border-b-2 flex items-center gap-2 ${
              activeModule === "dossier"
                ? "border-[#FF5B00] text-[#FF5B00] bg-[#FF5B00]/5"
                : "border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/30"
            }`}
          >
            <Leaf className={`w-4 h-4 ${activeModule === "dossier" ? "text-[#FF5B00]" : "text-zinc-500"}`} />
            {language === "zh" ? "物种解密档案" : "Species Dossier"}
          </button>

          {/* Tab 2: Distribution */}
          <button
            onClick={() => setActiveModule("distribution")}
            className={`px-5 py-3 text-xs md:text-sm font-mono tracking-wider font-semibold transition-all duration-300 border-b-2 flex items-center gap-2 ${
              activeModule === "distribution"
                ? "border-[#FF5B00] text-[#FF5B00] bg-[#FF5B00]/5"
                : "border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/30"
            }`}
          >
            <Map className={`w-4 h-4 ${activeModule === "distribution" ? "text-[#FF5B00]" : "text-zinc-500"}`} />
            {language === "zh" ? "地理分布与分子制图" : "Geographic & Molecular Mapping"}
          </button>

          {/* Tab 3: Simulator */}
          <button
            onClick={() => setActiveModule("simulator")}
            className={`px-5 py-3 text-xs md:text-sm font-mono tracking-wider font-semibold transition-all duration-300 border-b-2 flex items-center gap-2 ${
              activeModule === "simulator"
                ? "border-[#FF5B00] text-[#FF5B00] bg-[#FF5B00]/5"
                : "border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/30"
            }`}
          >
            <Flame className={`w-4 h-4 ${activeModule === "simulator" ? "text-[#FF5B00]" : "text-zinc-500"}`} />
            {language === "zh" ? "气候变暖生存仿真器" : "Climate Survival Simulator"}
          </button>

          {/* Tab 4: Terminal */}
          <button
            onClick={() => setActiveModule("terminal")}
            className={`px-5 py-3 text-xs md:text-sm font-mono tracking-wider font-semibold transition-all duration-300 border-b-2 flex items-center gap-2 ${
              activeModule === "terminal"
                ? "border-[#FF5B00] text-[#FF5B00] bg-[#FF5B00]/5"
                : "border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/30"
            }`}
          >
            <TermIcon className={`w-4 h-4 ${activeModule === "terminal" ? "text-[#FF5B00]" : "text-zinc-500"}`} />
            {language === "zh" ? "赛博雨林生态研判" : "Cyber-Rainforest Eco-Analysis"}
          </button>

        </nav>

        {/* Modules Render Stage */}
        <section className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              {activeModule === "dossier" && <DossierSection language={language} />}
              {activeModule === "distribution" && <DistributionSection language={language} />}
              {activeModule === "simulator" && <ClimateSimulator language={language} />}
              {activeModule === "terminal" && <EcologistTerminal language={language} />}
            </motion.div>
          </AnimatePresence>
        </section>

      </main>

      {/* Unified Digital Science Narrative Footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-10 mt-16 relative z-10 text-center font-mono text-xs text-zinc-600">
        <div className="max-w-7xl mx-auto px-4 space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Shield className="w-4 h-4 text-[#FF5B00]" />
            <span className="text-zinc-400 font-bold">
              {language === "zh" ? "三叶虫红萤数字化生态监察计划" : "Platerodrilus Digital Ecological Surveillance Program"}
            </span>
          </div>
          <p className="max-w-3xl mx-auto leading-relaxed text-[11px] text-zinc-500">
            {language === "zh" ? (
              "本项目依托 WebGL、地理信息插值法（GIS）与大语言模型算力，揭示底栖弱迁移物种对宏观陆地气候改变的微环境响应机制。三叶虫红萤不仅是地质时代的“活化石”，更是评估原始热带雨林郁闭度与健康特征不可替代的“环境传感器”。"
            ) : (
              "Leveraging WebGL, GIS spatial interpolation, and large language model computation, this project reveals the micro-environmental response mechanisms of flightless benthic species under macroclimatic variations. Platerodrilus is not only a geologic relic but an irreplaceable environmental sensor for assessing forest canopy density and ecosystem health."
            )}
          </p>
          <div className="text-[10px] text-zinc-700 pt-2">
            {language === "zh" 
              ? "© 2026 数字赛博雨林生态科学研究会 // ALL SYSTEMS NOMINAL // TERM_ID: 94D7" 
              : "© 2026 Digital Cyber-Rainforest Ecological Research Society // ALL SYSTEMS NOMINAL // TERM_ID: 94D7"}
          </div>
        </div>
      </footer>

    </div>
  );
}
