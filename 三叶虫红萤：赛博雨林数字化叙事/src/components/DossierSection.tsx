import { useState, useEffect, useRef } from "react";
import { TRILOBITE_DOSSIER, TRILOBITE_DOSSIER_EN } from "../data/trilobiteData";
import { motion, AnimatePresence } from "motion/react";
import { Shield, Info, Activity, Dna, ArrowRight, Sparkles, Feather, Compass } from "lucide-react";

// Import the generated images
import heroImg from "../assets/images/trilobite_real.jpg";
import bgImg from "../assets/images/cyber_rainforest_bg_1782436150639.jpg";
import femaleImg from "../assets/images/红萤母.jpg";
import maleImg from "../assets/images/红萤公.jpg";
import mouthpartImg from "../assets/images/口器2.jpg";

export default function DossierSection({ language = "zh" }: { language?: "zh" | "en" }) {
  const [activeTab, setActiveTab] = useState<"dimorphism" | "habits" | "diet" | "taxonomy" | "evolution">("dimorphism");
  const [selectedGender, setSelectedGender] = useState<"female" | "male">("female");
  const [highlightedSection, setHighlightedSection] = useState<string | null>(null);
  const [lightboxImg, setLightboxImg] = useState<{ src: string; title: string } | null>(null);
  const isScrollingRef = useRef(false);

  const isZH = language === "zh";
  const dossier = isZH ? TRILOBITE_DOSSIER : TRILOBITE_DOSSIER_EN;

  // Set up intersection observer for scroll-spy (navigation highlight based on scrolling)
  useEffect(() => {
    const sections = ["sec-dimorphism", "sec-habits", "sec-diet", "sec-taxonomy", "sec-evolution"];
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -45% 0px", // triggers when section is in the focal area of viewport
      threshold: 0.1,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      if (isScrollingRef.current) return; // ignore observer events during active smooth scrolls

      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          if (id === "sec-dimorphism") setActiveTab("dimorphism");
          else if (id === "sec-habits") setActiveTab("habits");
          else if (id === "sec-diet") setActiveTab("diet");
          else if (id === "sec-taxonomy") setActiveTab("taxonomy");
          else if (id === "sec-evolution") setActiveTab("evolution");
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  // Smooth scroll handler to jump to corresponding scientific card
  const handleScrollTo = (tab: "dimorphism" | "habits" | "diet" | "taxonomy" | "evolution") => {
    setActiveTab(tab);
    isScrollingRef.current = true;
    const element = document.getElementById(`sec-${tab}`);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }

    // Set highlighted section to trigger a high-tech glowing border pulse
    setHighlightedSection(tab);
    const timeoutId = setTimeout(() => {
      setHighlightedSection((prev) => (prev === tab ? null : prev));
    }, 2000);

    // Release the manual scroll lock after smooth scroll completes
    setTimeout(() => {
      isScrollingRef.current = false;
    }, 850);
  };

  // Class helper for sidebar nav items
  const tabClass = (tab: typeof activeTab) =>
    `w-full text-left px-4 py-2.5 text-xs font-mono font-medium transition-all duration-300 relative rounded border ${
      activeTab === tab
        ? "text-white bg-[#FF5B00]/15 border-[#FF5B00] shadow-[0_0_15px_rgba(255,91,0,0.15)]"
        : "text-zinc-400 border-zinc-900/60 hover:text-white hover:bg-zinc-800/30"
    }`;

  return (
    <div className="space-y-8" id="dossier-root">
      
      {/* Immersive Micro-Macro Scientific Visual Banner */}
      <div className="relative h-[320px] md:h-[380px] rounded-xl overflow-hidden border border-zinc-800/80 shadow-[0_8px_32px_rgba(0,0,0,0.6)] group">
        
        {/* Specimen Picture */}
        <img
          src={heroImg}
          alt={isZH ? "三叶虫红萤 - Platerodrilus" : "Trilobite Beetles - Platerodrilus"}
          className="w-full h-full object-cover opacity-85 transition-transform duration-[1.5s] group-hover:scale-[1.03]"
          referrerPolicy="no-referrer"
        />
        
        {/* Ambient Dark Gradient Vapour Layer */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/45 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/20 via-transparent to-transparent"></div>

        {/* Reticle Focus HUD simulating research camera lens */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20 group-hover:opacity-30 transition-opacity duration-500">
          <div className="w-24 h-24 border border-dashed border-zinc-500 rounded-full flex items-center justify-center">
            <span className="w-1.5 h-1.5 bg-[#FF5B00] rounded-full animate-ping"></span>
          </div>
          <div className="absolute w-[95%] h-[90%] border border-zinc-800/40"></div>
        </div>

        {/* Technical Corner Brackets */}
        <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#FF5B00]/50"></div>
        <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-[#FF5B00]/50"></div>
        <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-[#FF5B00]/50"></div>
        <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[#FF5B00]/50"></div>

        {/* Micro-Camera Ticker */}
        <div className="absolute top-4 left-6 flex items-center gap-4 text-[9px] font-mono text-zinc-400">
          <span className="flex items-center gap-1.5">
            <Compass className="w-3 h-3 text-[#FF5B00] animate-spin-slow" /> COORD: 6.075°N 116.558°E
          </span>
          <span className="text-zinc-700">//</span>
          <span className="hidden sm:inline">LENS: MACRO NIKKOR 105mm</span>
          <span className="hidden sm:inline text-zinc-700">//</span>
          <span>{isZH ? "镜头倍率: 4.5:1 实物微距" : "MAGNIFICATION: 4.5:1 SPECIMEN"}</span>
        </div>

        {/* Floating Cyber HUD Specimen Badge */}
        <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 text-[9px] uppercase font-mono tracking-wider bg-[#FF5B00] text-black font-semibold rounded">
                Specimen 01 - Platerodrilus Ruficollis
              </span>
              <span className="text-[10px] text-green-400 font-mono flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> {isZH ? "地理实测分子流" : "GEOGRAPHIC LIVE MATRIX"}
              </span>
            </div>
            <h1 className="text-2xl md:text-4xl font-sans font-bold tracking-tight text-white flex flex-wrap items-baseline gap-x-3 gap-y-1">
              {isZH ? dossier.chineseName : dossier.englishName}
              <span className="text-sm md:text-lg font-mono text-zinc-400 font-normal">
                {dossier.scientificName} <span className="text-xs italic">{dossier.authority}</span>
              </span>
            </h1>
          </div>
          
          <div className="flex gap-4 font-mono text-[10px] text-zinc-400 border-l border-zinc-800 pl-4 shrink-0">
            <div>
              <p className="text-zinc-500 uppercase tracking-wider text-[8px]">{isZH ? "特有生境" : "Endemism Habitat"}</p>
              <p className="text-white font-medium">{isZH ? "婆罗洲雨林底层" : "Borneo Rainforest canopy"}</p>
            </div>
            <div>
              <p className="text-zinc-500 uppercase tracking-wider text-[8px]">{isZH ? "海拔高度带" : "Elevational Range"}</p>
              <p className="text-[#FF5B00] font-medium">{dossier.distribution.elevationRange}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Sidebar Column - Interactive Scientific Index */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit space-y-6">
          <div className="bg-zinc-950/85 backdrop-blur-md border border-zinc-900 p-5 rounded-xl space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-xs uppercase font-mono tracking-widest text-[#FF5B00] flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 animate-pulse" /> {isZH ? "数字化科研档案导航" : "DIGITAL DOSSIER INDEX"}
              </h2>
              <span className="text-[9px] font-mono text-zinc-600">[SCROLL MONITOR]</span>
            </div>
            
            <div className="flex flex-col gap-2">
              <button onClick={() => handleScrollTo("dimorphism")} className={tabClass("dimorphism")}>
                <span className="flex items-center gap-2.5">
                  <Dna className="w-3.5 h-3.5 text-[#FF5B00]" /> {isZH ? "01. 极端雌雄二象性" : "01. Sexual Dimorphism"}
                </span>
                {activeTab === "dimorphism" && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#FF5B00] rounded-full animate-ping"></span>
                )}
              </button>
              
              <button onClick={() => handleScrollTo("habits")} className={tabClass("habits")}>
                <span className="flex items-center gap-2.5">
                  <Shield className="w-3.5 h-3.5 text-[#FF5B00]" /> {isZH ? "02. 生物习性记录" : "02. Biological Habits"}
                </span>
                {activeTab === "habits" && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#FF5B00] rounded-full animate-ping"></span>
                )}
              </button>
              
              <button onClick={() => handleScrollTo("diet")} className={tabClass("diet")}>
                <span className="flex items-center gap-2.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#FF5B00]" /> {isZH ? "03. 针吸流质食性" : "03. Suctorial Feeding"}
                </span>
                {activeTab === "diet" && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#FF5B00] rounded-full animate-ping"></span>
                )}
              </button>
              
              <button onClick={() => handleScrollTo("taxonomy")} className={tabClass("taxonomy")}>
                <span className="flex items-center gap-2.5">
                  <Info className="w-3.5 h-3.5 text-[#FF5B00]" /> {isZH ? "04. 分类学信息索引" : "04. Taxon Registry Info"}
                </span>
                {activeTab === "taxonomy" && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#FF5B00] rounded-full animate-ping"></span>
                )}
              </button>

              <button onClick={() => handleScrollTo("evolution")} className={tabClass("evolution")}>
                <span className="flex items-center gap-2.5">
                  <Compass className="w-3.5 h-3.5 text-[#FF5B00]" /> {isZH ? "05. 远古演化历史" : "05. Evolutionary History"}
                </span>
                {activeTab === "evolution" && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#FF5B00] rounded-full animate-ping"></span>
                )}
              </button>
            </div>
            
            {/* Quick Microclimate Stat Card */}
            <div className="mt-4 p-4 rounded-lg bg-zinc-900/40 border border-zinc-900 font-mono text-[11px] space-y-2">
              <div className="text-zinc-500 uppercase flex justify-between text-[9px] tracking-wider">
                <span>Microclimatic Cap</span>
                <span className="text-[#FF5B00]">Extreme Specimen</span>
              </div>
              <div className="flex justify-between items-end border-b border-zinc-900 pb-1.5">
                <span className="text-zinc-400">{isZH ? "最适相对湿度" : "Pref. Humidity"}</span>
                <span className="text-white font-semibold">{dossier.distribution.humidityPreference}</span>
              </div>
              <div className="flex justify-between items-end">
                <span className="text-zinc-400">{isZH ? "微观小栖息地" : "Micro-Habitat"}</span>
                <span className="text-white font-medium max-w-[130px] truncate text-right">
                  {isZH ? "原生林冠荫蔽" : "Primary Canopy Shade"}
                </span>
              </div>
            </div>
          </div>

          {/* Abstract background decorative widget */}
          <div className="relative rounded-xl overflow-hidden border border-zinc-900 aspect-video group shadow-inner bg-zinc-950">
            <img
              src={bgImg}
              alt="Cyber Rainforest Veins"
              className="w-full h-full object-cover opacity-15 scale-105 transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-zinc-950/20"></div>
            <div className="absolute inset-0 p-4 flex flex-col justify-end font-mono text-[10px] text-zinc-500">
              <div className="flex justify-between">
                <span>{isZH ? "卫星遥感野外扫描" : "SATELLITE REMOTE FIELD SCAN"}</span>
                <span className="text-[#FF5B00] animate-pulse">OK</span>
              </div>
              <p className="mt-1 leading-relaxed text-[9px]">
                {isZH 
                  ? "由于雌虫终生没有飞行翅，它们的扩散距离极其有限，导致林冠缺口、土壤沙化或微气候干旱对其会产生毁灭性阻断。"
                  : "Because adult females lack flight wings, their dispersal ability is extremely limited. Canopy gaps, soil desertification, and microclimate droughts pose severe, irreversible barriers to their survival."}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column - Sequential Interactive Scientific Content Stack */}
        <div className="lg:col-span-8 space-y-10">
          
          {/* Section 1: Dimorphism */}
          <section
            id="sec-dimorphism"
            className={`bg-zinc-950 border p-6 md:p-8 rounded-xl relative shadow-xl transition-all duration-500 ${
              highlightedSection === "dimorphism"
                ? "border-[#FF5B00] ring-2 ring-[#FF5B00]/30 shadow-[0_0_35px_rgba(255,91,0,0.25)] scale-[1.01]"
                : activeTab === "dimorphism"
                ? "border-[#FF5B00]/40 ring-1 ring-[#FF5B00]/10 shadow-[0_0_25px_rgba(255,91,0,0.04)]"
                : "border-zinc-900"
            }`}
          >
            {/* Visual Indicator of Focus */}
            <div className={`absolute top-4 right-4 font-mono text-[9px] tracking-wider pointer-events-none select-none ${
              activeTab === "dimorphism" ? "text-[#FF5B00]" : "text-zinc-700"
            }`}>
              [ACTIVE_SECTION // DIMORPHISM]
            </div>

            <div className="space-y-6">
              <div className="border-b border-zinc-900 pb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="text-[#FF5B00]">01.</span> {isZH ? "极端雌雄二象性" : "Extreme Sexual Dimorphism"} <span className="text-[10px] font-mono px-2 py-0.5 bg-zinc-900 border border-zinc-800 rounded text-zinc-400">Sexual Dimorphism / Neoteny</span>
                </h3>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  {isZH 
                    ? "这是大自然中最不可思议的演化奇观之一。三叶虫红萤的雌雄两性在变态发育上产生了极为剧烈的退化和辐射，使它们的成年个体无论从尺寸、外骨骼还是行为方式上看都像是截然不同的生物类别。"
                    : "This is one of nature's most incredible evolutionary anomalies. Platerodrilus males and females undergo drastically divergent pupal and metamorphical development, resulting in adults that appear to belong to completely different biological families."}
                </p>
              </div>

              {/* Sub-selector Gender */}
              <div className="flex rounded-md p-1 bg-zinc-900 border border-zinc-800 w-fit">
                <button
                  onClick={() => setSelectedGender("female")}
                  className={`px-3.5 py-1.5 rounded text-[11px] font-mono font-medium transition-colors ${
                    selectedGender === "female"
                      ? "bg-[#FF5B00] text-black font-semibold"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {isZH ? "雌萤 ✦ 幼态持续 (Neotenic Female)" : "Female ✦ Neoteny (Neotenic Female)"}
                </button>
                <button
                  onClick={() => setSelectedGender("male")}
                  className={`px-3.5 py-1.5 rounded text-[11px] font-mono font-medium transition-colors ${
                    selectedGender === "male"
                      ? "bg-[#FF5B00] text-black font-semibold"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {isZH ? "雄萤 ✦ 有翅甲虫 (Alate Male)" : "Male ✦ Winged Beetle (Alate Male)"}
                </button>
              </div>

              <AnimatePresence mode="wait">
                {selectedGender === "female" ? (
                  <motion.div
                    key="female"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-zinc-900/20 p-5 rounded-lg border border-zinc-900"
                  >
                    <div className="space-y-4 md:col-span-3">
                      <div className="font-mono text-xs">
                        <span className="text-zinc-500 uppercase tracking-wider text-[9px]">{isZH ? "体长范围:" : "Body Length:"}</span>
                        <span className="text-[#FF5B00] block text-base font-bold mt-1">{dossier.dimorphism.female.bodyLength}</span>
                      </div>
                      <div className="font-mono text-xs">
                        <span className="text-zinc-500 uppercase tracking-wider text-[9px]">{isZH ? "活动模式:" : "Movement Pattern:"}</span>
                        <span className="text-zinc-300 block mt-1 leading-relaxed">{dossier.dimorphism.female.locomotion}</span>
                      </div>
                      <div className="font-mono text-xs">
                        <span className="text-zinc-500 uppercase tracking-wider text-[9px]">{isZH ? "生命周期:" : "Life Cycle Span:"}</span>
                        <span className="text-zinc-300 block mt-1">{dossier.dimorphism.female.lifespan}</span>
                      </div>
                    </div>
                    <div className="space-y-3 md:col-span-5">
                      <h4 className="text-xs font-mono text-[#FF5B00] uppercase border-b border-zinc-900 pb-1">
                        {isZH ? "形态演化解析 (Morphology)" : "Morphology Evolution (Female)"}
                      </h4>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        {dossier.dimorphism.female.morphology}
                      </p>
                      <div className="flex items-center gap-2 mt-2 p-2 bg-[#FF5B00]/5 border border-[#FF5B00]/10 rounded text-[10px] text-zinc-400">
                        <Info className="w-3.5 h-3.5 text-[#FF5B00] shrink-0" />
                        <span>
                          {isZH 
                            ? "其形态形似三叶虫（Trilobite），这一趋同硬质甲壳也保护了没有飞行能力的虫体逃避地面天敌。"
                            : "Their morphology resembles ancient trilobites. This convergence of rigid tergite armor shields the flightless beetle from ground predators."}
                        </span>
                      </div>
                    </div>
                    <div className="md:col-span-4 flex flex-col justify-between h-full bg-zinc-950/40 p-2 rounded border border-zinc-900/60 overflow-hidden group">
                      <div 
                        className="relative flex-1 w-full min-h-[220px] rounded overflow-hidden border border-zinc-900 bg-zinc-950 cursor-zoom-in"
                        onClick={() => setLightboxImg({ src: femaleImg, title: isZH ? "雌性三叶虫红萤 (Neotenic Female Specimen) 生态实拍记录" : "Neotenic Female Platerodrilus Specimen Field Record" })}
                      >
                        <img
                          src={femaleImg}
                          alt="雌性三叶虫红萤实物实拍"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent pointer-events-none"></div>
                      </div>
                      <p className="text-[9px] text-zinc-500 font-mono text-center mt-2 tracking-wide uppercase">
                        {isZH ? "✦ 雌性成虫生态实拍记录 (点击放大) ✦" : "✦ Neotenic Female Field Record (Click to enlarge) ✦"}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="male"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-zinc-900/20 p-5 rounded-lg border border-zinc-900"
                  >
                    <div className="space-y-4 md:col-span-3">
                      <div className="font-mono text-xs">
                        <span className="text-zinc-500 uppercase tracking-wider text-[9px]">{isZH ? "体长范围:" : "Body Length:"}</span>
                        <span className="text-[#FF5B00] block text-base font-bold mt-1">{dossier.dimorphism.male.bodyLength}</span>
                      </div>
                      <div className="font-mono text-xs">
                        <span className="text-zinc-500 uppercase tracking-wider text-[9px]">{isZH ? "活动模式:" : "Movement Pattern:"}</span>
                        <span className="text-zinc-300 block mt-1 leading-relaxed">{dossier.dimorphism.male.locomotion}</span>
                      </div>
                      <div className="font-mono text-xs">
                        <span className="text-zinc-500 uppercase tracking-wider text-[9px]">{isZH ? "生命周期:" : "Life Cycle Span:"}</span>
                        <span className="text-zinc-300 block mt-1">{dossier.dimorphism.male.lifespan}</span>
                      </div>
                    </div>
                    <div className="space-y-3 md:col-span-5">
                      <h4 className="text-xs font-mono text-[#FF5B00] uppercase border-b border-zinc-900 pb-1">
                        {isZH ? "变态羽化解析 (Morphology)" : "Metamorphosis Analysis (Male)"}
                      </h4>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        {dossier.dimorphism.male.morphology}
                      </p>
                      <div className="flex items-center gap-2 mt-2 p-2 bg-[#FF5B00]/5 border border-[#FF5B00]/10 rounded text-[10px] text-zinc-400">
                        <Feather className="w-3.5 h-3.5 text-[#FF5B00] shrink-0" />
                        <span>
                          {isZH 
                            ? "极度微型化有利于降低能量需求，并更敏捷地飞跃叶冠层定位地表的雌萤气味。"
                            : "Extreme dwarfism minimizes nutrient requirements and enables agile low-altitude flight to seek ground pheromone trails."}
                        </span>
                      </div>
                    </div>
                    <div className="md:col-span-4 flex flex-col justify-between h-full bg-zinc-950/40 p-2 rounded border border-zinc-900/60 overflow-hidden group">
                      <div 
                        className="relative flex-1 w-full min-h-[220px] rounded overflow-hidden border border-zinc-900 bg-zinc-950 cursor-zoom-in"
                        onClick={() => setLightboxImg({ src: maleImg, title: isZH ? "雄性三叶虫红萤 (Alate Male Specimen) 生态实拍记录" : "Alate Male Platerodrilus Specimen Field Record" })}
                      >
                        <img
                          src={maleImg}
                          alt="雄性三叶虫红萤实物实拍"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent pointer-events-none"></div>
                      </div>
                      <p className="text-[9px] text-zinc-500 font-mono text-center mt-2 tracking-wide uppercase">
                        {isZH ? "✦ 雄性成虫生态实拍记录 (点击放大) ✦" : "✦ Alate Male Field Record (Click to enlarge) ✦"}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Explanatory concept note */}
              <div className="bg-zinc-900/10 border border-zinc-900 p-4 rounded-lg flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#FF5B00]/10 flex items-center justify-center shrink-0 border border-[#FF5B00]/20">
                  <Dna className="w-4 h-4 text-[#FF5B00]" />
                </div>
                <div>
                  <h5 className="text-xs font-semibold text-white">
                    {isZH ? "为何保持幼态持续？(Evolutionary Theory)" : "Why retain larval neoteny? (Evolutionary Theory)"}
                  </h5>
                  <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                    {isZH 
                      ? "生物学家推测，雌萤不经过蛹期和羽化期能节省大量的生物能量，从而能够将宝贵的养分和脂肪储备完全优先用于繁衍极大量的卵细胞。没有飞翔能力固然限制了迁移，但在极度稳定和潮湿的原生落叶层微环境内，这一劣势被最大程度抵消。"
                      : "Biologists hypothesize that skipping pupation and wing development saves tremendous bio-energy. This allows the female to prioritize reserves strictly for producing massive egg clutches. While flightlessness limits dispersal, this disadvantage is offset by the stable, humid understory floor."}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Habits */}
          <section
            id="sec-habits"
            className={`bg-zinc-950 border p-6 md:p-8 rounded-xl relative shadow-xl transition-all duration-500 ${
              highlightedSection === "habits"
                ? "border-[#FF5B00] ring-2 ring-[#FF5B00]/30 shadow-[0_0_35px_rgba(255,91,0,0.25)] scale-[1.01]"
                : activeTab === "habits"
                ? "border-[#FF5B00]/40 ring-1 ring-[#FF5B00]/10 shadow-[0_0_25px_rgba(255,91,0,0.04)]"
                : "border-zinc-900"
            }`}
          >
            <div className={`absolute top-4 right-4 font-mono text-[9px] tracking-wider pointer-events-none select-none ${
              activeTab === "habits" ? "text-[#FF5B00]" : "text-zinc-700"
            }`}>
              [ACTIVE_SECTION // HABITS]
            </div>

            <div className="space-y-6">
              <div className="border-b border-zinc-900 pb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="text-[#FF5B00]">02.</span> {isZH ? "生态习性记录" : "Biological Habits"} <span className="text-[10px] font-mono px-2 py-0.5 bg-zinc-900 border border-zinc-800 rounded text-zinc-400">Biological Habits</span>
                </h3>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  {isZH 
                    ? "三叶虫红萤在数千万年的进化史中完美契合了原始雨林的特定微地形。其缓慢、稳定的生命活动需要极致湿润、遮蔽和腐烂倒木基质。"
                    : "Over tens of millions of years of evolution, Platerodrilus has perfectly adapted to micro-terrains in ancient rainforests. Their slow metabolism requires constant moisture, deep canopy shading, and giant decaying log substrates."}
                </p>
              </div>

              <div className="space-y-4">
                {dossier.habits.map((habit, i) => (
                  <div key={i} className="flex gap-3 bg-zinc-900/20 p-4 border border-zinc-900 hover:border-zinc-800/60 rounded-lg transition-colors">
                    <div className="w-5 h-5 rounded bg-[#FF5B00]/10 border border-[#FF5B00]/20 text-[#FF5B00] flex items-center justify-center text-[10px] font-mono shrink-0">
                      0{i+1}
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed">{habit}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 3: Diet */}
          <section
            id="sec-diet"
            className={`bg-zinc-950 border p-6 md:p-8 rounded-xl relative shadow-xl transition-all duration-500 ${
              highlightedSection === "diet"
                ? "border-[#FF5B00] ring-2 ring-[#FF5B00]/30 shadow-[0_0_35px_rgba(255,91,0,0.25)] scale-[1.01]"
                : activeTab === "diet"
                ? "border-[#FF5B00]/40 ring-1 ring-[#FF5B00]/10 shadow-[0_0_25px_rgba(255,91,0,0.04)]"
                : "border-zinc-900"
            }`}
          >
            <div className={`absolute top-4 right-4 font-mono text-[9px] tracking-wider pointer-events-none select-none ${
              activeTab === "diet" ? "text-[#FF5B00]" : "text-zinc-700"
            }`}>
              [ACTIVE_SECTION // FEEDING]
            </div>

            <div className="space-y-6">
              <div className="border-b border-zinc-900 pb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="text-[#FF5B00]">03.</span> {isZH ? "针吸流质食性" : "Suctorial Fluid Feeding"} <span className="text-[10px] font-mono px-2 py-0.5 bg-zinc-900 border border-zinc-800 rounded text-zinc-400">Dietary Feeders</span>
                </h3>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  {isZH 
                    ? "三叶虫红萤并非通常人们认为的林地猎手，相反它们有着高度专一且极为特殊的流体无损吸取食性。"
                    : "Platerodrilus are not woodland hunters as commonly assumed. Instead, they possess a highly specialized, non-destructive fluid suction mechanism."}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 space-y-4">
                  {dossier.diet.map((dietInfo, i) => (
                    <div key={i} className="bg-zinc-900/20 p-4 rounded-lg border border-zinc-900 flex flex-col justify-between hover:border-zinc-800 transition-colors">
                      <p className="text-xs text-zinc-300 leading-relaxed">{dietInfo}</p>
                      <span className="text-[9px] font-mono text-[#FF5B00] mt-2.5 uppercase tracking-wider block text-right">
                        // Dietary Mechanism 0{i+1}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="lg:col-span-5 flex flex-col justify-between bg-zinc-900/10 p-3 rounded-lg border border-zinc-900/60 overflow-hidden group">
                  <div 
                    className="relative aspect-[4/3] lg:aspect-square w-full rounded overflow-hidden border border-zinc-900 bg-zinc-950 cursor-zoom-in"
                    onClick={() => setLightboxImg({ src: mouthpartImg, title: isZH ? "三叶虫红萤特化针吸式口器 (Suctorial Mouthparts) 微距实物实拍" : "Suctorial Mouthparts Microscopic Field Record" })}
                  >
                    <img
                      src={mouthpartImg}
                      alt="三叶虫红萤针吸式口器微距摄影"
                      className="w-full h-full object-contain p-1 transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent pointer-events-none"></div>
                  </div>
                  <div className="mt-3">
                    <h4 className="text-xs font-semibold text-white flex items-center gap-1.5">
                      <Info className="w-3.5 h-3.5 text-[#FF5B00] shrink-0" />
                      {isZH ? "特化微型针吸口器 (Suctorial Mouthparts)" : "Specialized Needle Stylet Mouthparts"}
                    </h4>
                    <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed">
                      {isZH 
                        ? "幼态雌萤与幼虫仅能吸食液体。其上颚和下颚退化并愈合成细长的针状吸管，能刺入高度腐烂的倒木、苔藓层和黏菌胞体，吸取富含营养的水分与微生物流体。(点击图片放大查看)"
                        : "Neotenic females and larvae feed exclusively on liquids. Their mandibles are modified and fused into slender stylet straws, allowing them to puncture rotting logs, moss layers, and slime molds to filter nutrients. (Click to enlarge)"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Taxonomy */}
          <section
            id="sec-taxonomy"
            className={`bg-zinc-950 border p-6 md:p-8 rounded-xl relative shadow-xl transition-all duration-500 ${
              highlightedSection === "taxonomy"
                ? "border-[#FF5B00] ring-2 ring-[#FF5B00]/30 shadow-[0_0_35px_rgba(255,91,0,0.25)] scale-[1.01]"
                : activeTab === "taxonomy"
                ? "border-[#FF5B00]/40 ring-1 ring-[#FF5B00]/10 shadow-[0_0_25px_rgba(255,91,0,0.04)]"
                : "border-zinc-900"
            }`}
          >
            <div className={`absolute top-4 right-4 font-mono text-[9px] tracking-wider pointer-events-none select-none ${
              activeTab === "taxonomy" ? "text-[#FF5B00]" : "text-zinc-700"
            }`}>
              [ACTIVE_SECTION // TAXONOMY]
            </div>

            <div className="space-y-6">
              <div className="border-b border-zinc-900 pb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="text-[#FF5B00]">04.</span> {isZH ? "分类学信息索引" : "Taxonomic Classification"} <span className="text-[10px] font-mono px-2 py-0.5 bg-zinc-900 border border-zinc-800 rounded text-zinc-400">Taxon Registry</span>
                </h3>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  {isZH 
                    ? "通过系统发育学树（Phylogenetic Tree）检索，可以发现其与红萤科（Lycidae）中其他典型的具有完整翅膀的红萤有着紧密的共同祖先，其极端退化源自环境压力造成的发育定格。"
                    : "Phylogenetic reconstruction shows they share common ancestry with typical winged Lycidae beetles. Their radical wingless state is a result of developmental pause (paedomorphosis) driven by habitat stability."}
                </p>
              </div>

              {/* Vertical Interactive Taxonomy Tree Layout */}
              <div className="bg-zinc-900/10 p-6 rounded-lg border border-zinc-900 font-mono text-xs space-y-3 relative overflow-hidden">
                {/* Decorative glowing green-orange vine line */}
                <div className="absolute top-8 left-[23px] bottom-8 w-0.5 bg-gradient-to-b from-[#FF5B00]/30 to-green-800/10"></div>

                <div className="flex items-center gap-3 relative z-10">
                  <span className="w-5 h-5 rounded-full bg-[#FF5B00]/10 border border-[#FF5B00]/40 flex items-center justify-center text-[10px] font-bold text-[#FF5B00]">K</span>
                  <span className="text-zinc-500 uppercase text-[10px]">{isZH ? "界 Kingdom:" : "Kingdom:"}</span>
                  <span className="text-white font-medium">{dossier.classification.kingdom}</span>
                </div>

                <div className="flex items-center gap-3 relative z-10 pl-3">
                  <span className="w-5 h-5 rounded-full bg-[#FF5B00]/10 border border-[#FF5B00]/40 flex items-center justify-center text-[10px] font-bold text-[#FF5B00]">P</span>
                  <span className="text-zinc-500 uppercase text-[10px]">{isZH ? "门 Phylum:" : "Phylum:"}</span>
                  <span className="text-white font-medium">{dossier.classification.phylum}</span>
                </div>

                <div className="flex items-center gap-3 relative z-10 pl-6">
                  <span className="w-5 h-5 rounded-full bg-[#FF5B00]/10 border border-[#FF5B00]/40 flex items-center justify-center text-[10px] font-bold text-[#FF5B00]">C</span>
                  <span className="text-zinc-500 uppercase text-[10px]">{isZH ? "纲 Class:" : "Class:"}</span>
                  <span className="text-white font-medium">{dossier.classification.class}</span>
                </div>

                <div className="flex items-center gap-3 relative z-10 pl-9">
                  <span className="w-5 h-5 rounded-full bg-[#FF5B00]/10 border border-[#FF5B00]/40 flex items-center justify-center text-[10px] font-bold text-[#FF5B00]">O</span>
                  <span className="text-zinc-500 uppercase text-[10px]">{isZH ? "目 Order:" : "Order:"}</span>
                  <span className="text-white font-medium">{dossier.classification.order}</span>
                </div>

                <div className="flex items-center gap-3 relative z-10 pl-12">
                  <span className="w-5 h-5 rounded-full bg-[#FF5B00]/10 border border-[#FF5B00]/40 flex items-center justify-center text-[10px] font-bold text-[#FF5B00]">F</span>
                  <span className="text-zinc-500 uppercase text-[10px]">{isZH ? "科 Family:" : "Family:"}</span>
                  <span className="text-white font-medium">{dossier.classification.family}</span>
                </div>

                <div className="flex items-center gap-3 relative z-10 pl-16">
                  <span className="w-5 h-5 rounded-full bg-[#FF5B00]/10 border border-[#FF5B00]/40 flex items-center justify-center text-[10px] font-bold text-[#FF5B00]">G</span>
                  <span className="text-zinc-500 uppercase text-[10px]">{isZH ? "属 Genus:" : "Genus:"}</span>
                  <span className="text-[#FF5B00] font-bold tracking-wide">{dossier.classification.genus}</span>
                </div>
              </div>

              <div className="text-[11px] text-zinc-500 italic flex items-center gap-1.5 pl-1">
                <ArrowRight className="w-3 h-3 text-[#FF5B00] shrink-0" />
                <span>
                  {isZH 
                    ? "红萤科昆虫大多体表带毒（放毒腺体），亮橙色是典型的警戒色（Aposematism）。"
                    : "Most net-winged beetles are unpalatable (releasing toxins). The vibrant neon margins serve as effective warning coloration (aposematism)."}
                </span>
              </div>
            </div>
          </section>

          {/* Section 5: Evolution */}
          {dossier.evolutionaryHistory && (
            <section
              id="sec-evolution"
              className={`bg-zinc-950 border p-6 md:p-8 rounded-xl relative shadow-xl transition-all duration-500 ${
                highlightedSection === "evolution"
                  ? "border-[#FF5B00] ring-2 ring-[#FF5B00]/30 shadow-[0_0_35px_rgba(255,91,0,0.25)] scale-[1.01]"
                  : activeTab === "evolution"
                  ? "border-[#FF5B00]/40 ring-1 ring-[#FF5B00]/10 shadow-[0_0_25px_rgba(255,91,0,0.04)]"
                  : "border-zinc-900"
              }`}
            >
              <div className={`absolute top-4 right-4 font-mono text-[9px] tracking-wider pointer-events-none select-none ${
                activeTab === "evolution" ? "text-[#FF5B00]" : "text-zinc-700"
              }`}>
                [ACTIVE_SECTION // EVOLUTION]
              </div>

              <div className="space-y-6">
                <div className="border-b border-zinc-900 pb-4">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span className="text-[#FF5B00]">05.</span> {isZH ? "远古演化历史" : "Deep Evolutionary History"} <span className="text-[10px] font-mono px-2 py-0.5 bg-zinc-900 border border-zinc-800 rounded text-zinc-400">Evolutionary Trajectory</span>
                  </h3>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                    {isZH 
                      ? "三叶虫红萤在漫长地质年代中的演化印记。它既是大自然的“活化石”，也是极致适应稳定环境的完美生命模组。"
                      : "The evolutionary marks of Platerodrilus through deep geologic time. They serve as a walking relic and a perfect biological module adapted to rainforest stasis."}
                  </p>
                </div>

                {/* Micro origin badge */}
                <div className="p-4 bg-[#FF5B00]/5 border border-[#FF5B00]/15 rounded-lg flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{isZH ? "Origin Chronology / 演化起源点" : "Origin Chronology"}</p>
                    <p className="text-sm font-semibold text-white">{dossier.evolutionaryHistory.originAge}</p>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#FF5B00]/10 border border-[#FF5B00]/20 flex items-center justify-center shrink-0">
                    <Compass className="w-4 h-4 text-[#FF5B00] animate-spin-slow" />
                  </div>
                </div>

                <div className="bg-zinc-900/15 p-4.5 rounded-lg border border-zinc-900 text-xs text-zinc-300 leading-relaxed">
                  {dossier.evolutionaryHistory.scientificIntro}
                </div>

                {/* Detailed Timeline */}
                <div className="space-y-6 relative pl-6 before:absolute before:top-2 before:bottom-2 before:left-2 before:w-[1px] before:bg-gradient-to-b before:from-[#FF5B00]/40 before:via-[#FF5B00]/10 before:to-transparent">
                  {dossier.evolutionaryHistory.timeline.map((event, i) => (
                    <div key={i} className="relative group/item">
                      {/* Timeline dot */}
                      <span className="absolute -left-[22px] top-1.5 w-2.5 h-2.5 rounded-full bg-zinc-950 border-2 border-[#FF5B00] group-hover/item:scale-125 transition-transform duration-300 z-10"></span>

                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="text-[10px] font-mono text-[#FF5B00] font-semibold bg-[#FF5B00]/10 px-1.5 py-0.5 rounded border border-[#FF5B00]/15">
                            {event.period}
                          </span>
                          <h4 className="text-xs font-bold text-white group-hover/item:text-[#FF5B00] transition-colors">
                            {event.title}
                          </h4>
                        </div>
                        <p className="text-xs text-zinc-400 leading-relaxed pl-1">
                          {event.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-zinc-900/10 border border-zinc-900 p-4 rounded-lg flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-950/20 flex items-center justify-center shrink-0 border border-red-900/30">
                    <Activity className="w-4 h-4 text-red-500" />
                  </div>
                  <div>
                    <h5 className="text-xs font-semibold text-white">
                      {isZH ? "演化警示：过度特化的危险 (The Specialization Trap)" : "Evolutionary Caution: The Specialization Trap"}
                    </h5>
                    <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                      {isZH 
                        ? "演化上的极致成功往往导致后期的路径锁定（Path-dependence）。三叶虫红萤深度特化于恒定的高湿腐殖底层，几乎失去了向干旱或次生干扰林扩散的能力。全球变暖所诱发的林分干旱，将极易打破其维系了一亿年的生命奇迹。"
                        : "Extreme adaptation often leads to evolutionary path-dependency. Trapped in a niche of ultra-humid rotting logs, Platerodrilus cannot survive outside pristine forests. Modern droughts induced by global warming threaten to shatter this 100-million-year-old biological miracle."}
                    </p>
                  </div>
                </div>

              </div>
            </section>
          )}

        </div>

      </div>

      {/* Lightbox / Image Zoom Modal Overlay */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            className="fixed inset-0 bg-black/95 z-50 flex flex-col items-center justify-center p-4 md:p-8 backdrop-blur-md cursor-zoom-out"
          >
            {/* Close button */}
            <button
              onClick={() => setLightboxImg(null)}
              className="absolute top-4 right-4 md:top-6 md:right-6 text-zinc-400 hover:text-white p-2.5 rounded-full bg-zinc-900/80 border border-zinc-800 backdrop-blur-sm transition-colors cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            {/* Lightbox container */}
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()} // don't close when clicking the content
              className="relative max-w-5xl max-h-[85vh] flex flex-col items-center"
            >
              <img
                src={lightboxImg.src}
                alt={lightboxImg.title}
                className="max-w-full max-h-[75vh] object-contain rounded-lg border border-zinc-800 shadow-2xl bg-zinc-950"
                referrerPolicy="no-referrer"
              />
              <div className="mt-4 text-center">
                <h4 className="text-sm font-semibold text-white">{lightboxImg.title}</h4>
                <p className="text-xs text-zinc-500 mt-1">
                  {isZH ? "点击任意空白区域或右上角关闭" : "Click anywhere or the top-right button to close"}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
