import { useEffect, useState } from "react";
import { OBS_POINTS, OBS_POINTS_EN } from "../data/trilobiteData";
import { GeoLocationPoint } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Info, ArrowUpRight, Compass, ShieldAlert, Navigation, Sparkles } from "lucide-react";

interface MapFilter {
  id: string;
  labelZH: string;
  labelEN: string;
  name: string;
  filterValue: string;
  descZH: string;
  descEN: string;
}

const MAP_FILTERS: MapFilter[] = [
  {
    id: "cyber-amber",
    labelZH: "赛博橙金",
    labelEN: "Cyber Amber",
    name: "CYBER AMBER // INVERTED_OPTICAL",
    filterValue: "invert(0.92) hue-rotate(145deg) saturate(1.4) brightness(0.95) contrast(1.15)",
    descZH: "滤镜机理：反转底板亮度，将常规白蓝色调地形重构为深黑底图与高对比度橙红金分子标记，完美契合实验终端风格。",
    descEN: "Filter Mechanism: Inverts base map brightness to restructure light terrains into stark dark canvases with high-contrast amber-gold molecular overlays."
  },
  {
    id: "bio-moss",
    labelZH: "生态苔绿",
    labelEN: "Rainforest Moss",
    name: "RAINFOREST MOSS // INVERTED_OPTICAL",
    filterValue: "invert(0.92) hue-rotate(85deg) saturate(1.5) brightness(0.92) contrast(1.2)",
    descZH: "滤镜机理：反转底色并偏移谱线，使水域及路网呈现深绿和苔藓色相，突显婆罗洲林冠野外科研环境氛围。",
    descEN: "Filter Mechanism: Inverts background colors and shifts spectrums to colorize waterways and roads into mossy green hues, emphasizing Borneo canopy aesthetics."
  },
  {
    id: "cyan-depth",
    labelZH: "深渊靛蓝",
    labelEN: "Cyan Depth",
    name: "CYAN DEPTH // INVERTED_OPTICAL",
    filterValue: "invert(0.92) hue-rotate(195deg) saturate(1.3) brightness(0.9) contrast(1.12)",
    descZH: "滤镜机理：深邃靛青与冷光蓝，适合夜晚或弱光下对高海拔物种特有性过渡区进行系统分析。",
    descEN: "Filter Mechanism: Implements deep indigo and luminescent cyan, optimized for analyzing highland endemic transition zones in low-light environments."
  },
  {
    id: "original",
    labelZH: "原始标准",
    labelEN: "Standard GIS",
    name: "ORIGINAL GIS CHART // PASS_THROUGH",
    filterValue: "none",
    descZH: "常规直通：无额外滤镜渲染，加载 Flourish 云端原本的浅白地形及基础配色标准图层。",
    descEN: "Conventional Pass-Through: Renders standard light-colored GIS terrain directly from Flourish servers with default color configurations."
  }
];

export default function DistributionSection({ language = "zh" }: { language?: "zh" | "en" }) {
  const isZH = language === "zh";
  const obsPoints = isZH ? OBS_POINTS : OBS_POINTS_EN;

  const [selectedPoint, setSelectedPoint] = useState<GeoLocationPoint>(obsPoints[0]);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [activeFilter, setActiveFilter] = useState<MapFilter>(MAP_FILTERS[0]);

  // Keep selected point aligned if language changes
  useEffect(() => {
    const matched = obsPoints.find(p => p.id === selectedPoint.id);
    if (matched) {
      setSelectedPoint(matched);
    }
  }, [language]);

  // Dynamically load the Flourish embed script
  useEffect(() => {
    const existingScript = document.querySelector(
      'script[src="https://public.flourish.studio/resources/embed.js"]'
    );
    
    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://public.flourish.studio/resources/embed.js";
      script.async = true;
      script.onload = () => setMapLoaded(true);
      document.body.appendChild(script);
    } else {
      setMapLoaded(true);
      // If Flourish is already defined, re-initialize it to scan for our new element
      if ((window as any).Flourish && typeof (window as any).Flourish.init === "function") {
        try {
          (window as any).Flourish.init();
        } catch (e) {
          console.warn("Flourish re-initialization failed, typical on consecutive renders.", e);
        }
      }
    }
  }, []);

  return (
    <div className="space-y-8" id="distribution-root">
      {/* Intro Header */}
      <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-xl">
        <h2 className="text-xs uppercase font-mono tracking-widest text-[#FF5B00] mb-2 flex items-center gap-2">
          <Compass className="w-4 h-4 animate-spin-slow text-[#FF5B00]" /> 
          {isZH ? "历史地理分布与演化制图" : "Historical Distribution & Evolutionary Mapping"}
        </h2>
        <p className="text-sm text-zinc-300 leading-relaxed max-w-4xl">
          {isZH ? (
            <>
              由于三叶虫红萤的雌萤终身无翅、只能在湿润地表缓慢爬行，它们无法跨越海洋、宽阔江河或高寒山脊。这一极端的生理局限，使得该属甲虫呈现极其明显的
              <span className="text-[#FF5B00] font-semibold"> 区域特有性 (Endemism) </span> 与斑块化孤立演化特征。
              下方数字地图详细展示了东南亚原生雨林中代表性种群的分子地理分布规律与采样点位。
            </>
          ) : (
            <>
              Because adult females lack flight wings and crawl slowly on damp floor surfaces, they cannot cross open seas, wide rivers, or high mountain ridges. This severe physiological limitation makes Platerodrilus highly 
              <span className="text-[#FF5B00] font-semibold"> endemic </span> and fragmented. The interactive GIS map below details the molecular geographic distribution and sampling locations of representative populations in Southeast Asia.
            </>
          )}
        </p>
      </div>

      {/* Main Grid: Left is map, Right is point details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Flourish Embedded Map */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl flex flex-col relative overflow-hidden group shadow-2xl min-h-[450px]">
            {/* Map metadata ticker */}
            <div className="flex justify-between items-center border-b border-zinc-900 pb-2 mb-4 font-mono text-[10px]">
              <span className="text-zinc-500">DATABASE: GIS_MAPPING_V2 // EXT</span>
              <span className="flex items-center gap-1 text-[#FF5B00]">
                <span className="w-1.5 h-1.5 bg-[#FF5B00] rounded-full animate-ping"></span>
                LIVE EMBEDDED RENDER
              </span>
            </div>

            {/* Flourish Embed Code Element */}
            <div className="w-full flex-1 rounded-lg overflow-hidden bg-zinc-900/50 flex flex-col justify-center relative min-h-[380px] border border-zinc-900">
              {/* If Flourish script takes time, show a loading spinner */}
              {!mapLoaded && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950/90 z-20 font-mono text-xs text-zinc-500">
                  <div className="w-8 h-8 rounded-full border-2 border-t-[#FF5B00] border-zinc-800 animate-spin mb-3"></div>
                  <span>{isZH ? "连接 Flourish 生态制图云端中..." : "Connecting to Flourish GIS Cloud..."}</span>
                </div>
              )}

              {/* Flourish embed raw div wrapper with filter applied */}
              <div 
                className="w-full h-full min-h-[360px] transition-all duration-[800ms] ease-in-out"
                style={{ filter: activeFilter.filterValue }}
              >
                <div 
                  className="flourish-embed flourish-map w-full h-full min-h-[360px]" 
                  data-src="visualisation/29418313"
                  id="flourish-map-container"
                >
                  {/* Fallback image */}
                  <noscript>
                    <img 
                      src="https://public.flourish.studio/visualisation/29418313/thumbnail" 
                      width="100%" 
                      alt="map visualization" 
                      referrerPolicy="no-referrer"
                      className="w-full rounded-lg"
                    />
                  </noscript>
                </div>
              </div>
            </div>

            {/* High-tech interactive map optical filters controller */}
            <div className="mt-4 p-4 bg-zinc-900/40 rounded-xl border border-zinc-900/80 space-y-3">
              <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#FF5B00] animate-pulse" /> 
                  {isZH ? "GIS 地图数字光学滤镜" : "GIS Optical Lens Overlays"}
                </span>
                <span className="text-[9px] font-mono text-[#FF5B00] bg-[#FF5B00]/10 border border-[#FF5B00]/20 px-2 py-0.5 rounded uppercase">
                  {activeFilter.name}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {MAP_FILTERS.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-3 py-2 rounded text-[11px] font-mono font-medium transition-all duration-300 border text-center cursor-pointer flex flex-col justify-center items-center gap-1 ${
                      activeFilter.id === filter.id
                        ? "bg-[#FF5B00]/15 border-[#FF5B00] text-white shadow-[0_0_15px_rgba(255,91,0,0.15)]"
                        : "bg-zinc-950/60 border-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800/40"
                    }`}
                  >
                    <span>{isZH ? filter.labelZH : filter.labelEN}</span>
                    <span className="text-[8px] text-zinc-500 opacity-80 uppercase font-normal">{filter.id.replace("-", " ")}</span>
                  </button>
                ))}
              </div>
              <p className="text-[10px] font-mono text-zinc-500 leading-relaxed bg-zinc-950/20 p-2 rounded border border-zinc-900/50">
                {isZH ? activeFilter.descZH : activeFilter.descEN}
              </p>
            </div>

            {/* Map instructions */}
            <div className="mt-3 text-[11px] font-mono text-zinc-500 flex justify-between">
              <span>{isZH ? "* 数据源自 2026 联合热带生物学普查小组" : "* Data Compiled by 2026 Joint Biology Census Group"}</span>
              <span>{isZH ? "支持平移/缩放交互点位" : "Interactive map supports pan & zoom"}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Observation Station Details & Altitude HUD */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-zinc-900/60 backdrop-blur-md border border-zinc-800 p-5 rounded-xl space-y-4">
            <h3 className="text-xs font-mono uppercase text-[#FF5B00] tracking-wider border-b border-zinc-800 pb-2">
              {isZH ? "野外科学观测观测点位检索" : "Scientific Observation Stations"}
            </h3>
            
            {/* Quick point list buttons */}
            <div className="space-y-1.5">
              {obsPoints.map((pt) => (
                <button
                  key={pt.id}
                  onClick={() => setSelectedPoint(pt)}
                  className={`w-full text-left p-2.5 rounded text-xs transition-all duration-200 border flex items-center justify-between ${
                    selectedPoint.id === pt.id
                      ? "bg-[#FF5B00]/10 border-[#FF5B00] text-white shadow-[0_0_8px_rgba(255,91,0,0.15)] font-medium"
                      : "bg-zinc-950/40 border-zinc-800/60 text-zinc-400 hover:text-white hover:bg-zinc-800/30"
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <MapPin className={`w-3.5 h-3.5 shrink-0 ${selectedPoint.id === pt.id ? "text-[#FF5B00]" : "text-zinc-600"}`} />
                    <span className="truncate">{pt.name.split(" (")[0]}</span>
                  </span>
                  <Navigation className="w-3 h-3 opacity-40 shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Selected Station Detailed HUD Display */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedPoint.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="bg-zinc-950 border border-[#FF5B00]/30 p-5 rounded-xl space-y-4 shadow-xl relative"
            >
              {/* Diagonal HUD border marks */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#FF5B00]"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#FF5B00]"></div>

              <div>
                <span className="text-[10px] font-mono text-zinc-500 uppercase">Field Station //</span>
                <h4 className="text-sm font-bold text-white mt-0.5">{selectedPoint.name}</h4>
              </div>

              {/* Geographic numbers block */}
              <div className="grid grid-cols-2 gap-3 font-mono text-xs bg-zinc-900/50 p-3 rounded border border-zinc-900">
                <div>
                  <p className="text-zinc-500 uppercase text-[9px]">{isZH ? "地球经纬" : "Coordinates"}</p>
                  <p className="text-white mt-0.5 text-[11px]">
                    {selectedPoint.latitude.toFixed(4)}°N, {selectedPoint.longitude.toFixed(4)}°E
                  </p>
                </div>
                <div>
                  <p className="text-zinc-500 uppercase text-[9px]">{isZH ? "海拔 (Elevation)" : "Elevation"}</p>
                  <p className="text-[#FF5B00] font-bold mt-0.5 text-[11px]">
                    {selectedPoint.elevation}m <span className="text-[9px] font-normal text-zinc-500">AMSL</span>
                  </p>
                </div>
              </div>

              {/* Species Found & Description */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                  <span className="text-xs font-mono text-zinc-400">{isZH ? "鉴定种 (Recorded Species):" : "Recorded Species:"}</span>
                  <span className="text-xs font-bold text-white italic">{selectedPoint.speciesFound}</span>
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed bg-zinc-900/20 p-2.5 rounded border border-zinc-800/40">
                  {selectedPoint.description}
                </p>
              </div>

              {/* Altitude Profile Visual Diagram (Custom SVG HUD) */}
              <div className="space-y-1.5">
                <span className="text-[9px] font-mono text-zinc-500 uppercase block">
                  {isZH ? "海拔生态分布图 (Altitudinal Belt)" : "Altitudinal Profile"}
                </span>
                <div className="h-24 bg-zinc-950 border border-zinc-900 rounded-md relative overflow-hidden flex flex-col justify-end">
                  {/* Grid lines */}
                  <div className="absolute inset-x-0 top-1/4 border-t border-zinc-900/40"></div>
                  <div className="absolute inset-x-0 top-2/4 border-t border-zinc-900/40"></div>
                  <div className="absolute inset-x-0 top-3/4 border-t border-zinc-900/40"></div>
                  
                  {/* Peak SVG representation */}
                  <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                    {/* Background mountain slope */}
                    <path d="M 0 96 L 100 60 L 200 30 L 300 96 Z" fill="rgba(24, 24, 27, 0.5)" stroke="rgba(63, 63, 70, 0.4)" strokeWidth="1" />
                    {/* Optimum habitat band highlight */}
                    <rect x="0" y="45" width="300" height="25" fill="rgba(255, 91, 0, 0.06)" />
                    <line x1="0" y1="45" x2="300" y2="45" stroke="rgba(255, 91, 0, 0.2)" strokeDasharray="2,4" />
                    <line x1="0" y1="70" x2="300" y2="70" stroke="rgba(255, 91, 0, 0.2)" strokeDasharray="2,4" />
                  </svg>

                  {/* Red/Orange pin marker representing current altitude */}
                  <div 
                    className="absolute z-20 flex flex-col items-center transition-all duration-500"
                    style={{
                      left: `${Math.min(90, Math.max(10, (selectedPoint.elevation / 2000) * 100))}%`,
                      bottom: `${Math.min(90, Math.max(10, (selectedPoint.elevation / 2000) * 80))}%`
                    }}
                  >
                    <div className="w-2.5 h-2.5 bg-[#FF5B00] rounded-full ring-4 ring-[#FF5B00]/20 animate-pulse border border-white"></div>
                    <span className="text-[8px] font-mono text-[#FF5B00] bg-zinc-950 px-1 rounded border border-zinc-800 mt-1 shadow-md shrink-0">
                      {selectedPoint.elevation}m
                    </span>
                  </div>

                  {/* Ecological zones captions on side */}
                  <div className="absolute left-2 top-2 text-[8px] font-mono text-zinc-600 flex flex-col gap-0.5 pointer-events-none">
                    <span>2000m - {isZH ? "亚高山针叶林" : "Subalpine Zone"}</span>
                    <span className="text-[#FF5B00]/80">1200m-1800m - {isZH ? "最佳适生带" : "Optimum Lycid Band"}</span>
                    <span>300m - {isZH ? "低地雨林" : "Lowland Rain Forest"}</span>
                  </div>
                </div>
              </div>

              {/* Extinction Alert warning for low elevation or island habitat */}
              {selectedPoint.elevation < 500 && (
                <div className="p-2 bg-red-950/20 border border-red-900/40 rounded flex items-center gap-2 text-[10px] text-red-400">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {isZH 
                      ? "极高生存压力区：低海拔原生林极易受到温度扰动与人类农垦扩张，其湿度稳定层最易碎。"
                      : "Extreme Survival Stress: Lowland forest is highly vulnerable to temperature spikes and agricultural expansion. Its moisture buffer is fragile."}
                  </span>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
