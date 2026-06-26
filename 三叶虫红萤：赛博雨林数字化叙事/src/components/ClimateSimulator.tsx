import { useState, useEffect } from "react";
import { CLIMATE_SCENARIOS, CLIMATE_SCENARIOS_EN } from "../data/trilobiteData";
import { ClimateScenario, ClimateDataPoint } from "../types";
import { motion } from "motion/react";
import { Flame, Droplets, Grid, Shield, Plus, Check, RefreshCw, AlertTriangle } from "lucide-react";

export default function ClimateSimulator({ language = "zh" }: { language?: "zh" | "en" }) {
  const [selectedScenarioId, setSelectedScenarioId] = useState<"rcp26" | "rcp45" | "rcp85">("rcp45");
  const [timelineYear, setTimelineYear] = useState<number>(2050);

  // Conservation toggles state
  const [corridorsActive, setCorridorsActive] = useState(false);
  const [refugiaActive, setRefugiaActive] = useState(false);
  const [matrixActive, setMatrixActive] = useState(false);

  const isZH = language === "zh";
  const climateScenarios = isZH ? CLIMATE_SCENARIOS : CLIMATE_SCENARIOS_EN;

  const activeScenario = climateScenarios.find((s) => s.id === selectedScenarioId) || climateScenarios[1];

  // Align active scenarios when language switches
  useEffect(() => {
    // Just force rendering with translated dataset
  }, [language]);

  // Helper to interpolate climate data based on year slider
  const getInterpolatedData = (scenario: ClimateScenario, year: number): ClimateDataPoint => {
    const dataPoints = scenario.data;
    if (year <= dataPoints[0].year) return dataPoints[0];
    if (year >= dataPoints[dataPoints.length - 1].year) return dataPoints[dataPoints.length - 1];

    for (let i = 0; i < dataPoints.length - 1; i++) {
      const p1 = dataPoints[i];
      const p2 = dataPoints[i + 1];
      if (year >= p1.year && year <= p2.year) {
        const ratio = (year - p1.year) / (p2.year - p1.year);
        return {
          year: year,
          tempAnomaly: p1.tempAnomaly + (p2.tempAnomaly - p1.tempAnomaly) * ratio,
          humidityDrop: p1.humidityDrop + (p2.humidityDrop - p1.humidityDrop) * ratio,
          suitableHabitat: p1.suitableHabitat + (p2.suitableHabitat - p1.suitableHabitat) * ratio,
          extinctionRisk: p1.extinctionRisk + (p2.extinctionRisk - p1.extinctionRisk) * ratio,
        };
      }
    }
    return dataPoints[1];
  };

  const rawData = getInterpolatedData(activeScenario, timelineYear);

  // Apply conservation interventions multipliers
  let resilienceBonus = 0;
  let riskMitigation = 0;

  if (corridorsActive) {
    resilienceBonus += 12; // +12% suitable habitat saved
    riskMitigation += 15;  // -15% extinction risk
  }
  if (refugiaActive) {
    resilienceBonus += 18; // +18% habitat saved via altitudinal migration
    riskMitigation += 20;  // -20% risk
  }
  if (matrixActive) {
    resilienceBonus += 8;  // +8% logs saved
    riskMitigation += 10;  // -10% risk
  }

  // Calculate final adjusted results
  const adjustedHabitat = Math.min(100, Math.max(0, rawData.suitableHabitat + resilienceBonus));
  const adjustedRisk = Math.min(100, Math.max(2, rawData.extinctionRisk - riskMitigation));

  // Determine status classification
  const getStatus = (risk: number) => {
    if (risk < 15) {
      return { 
        label: isZH ? "低风险-安全 (SAFE)" : "Low Risk - Safe", 
        color: "text-green-400 border-green-950 bg-green-950/10" 
      };
    }
    if (risk < 40) {
      return { 
        label: isZH ? "关注-中度威胁 (VULNERABLE)" : "Vulnerable", 
        color: "text-yellow-400 border-yellow-950 bg-yellow-950/10" 
      };
    }
    if (risk < 75) {
      return { 
        label: isZH ? "濒危-极度高危 (ENDANGERED)" : "Endangered", 
        color: "text-orange-400 border-orange-950 bg-orange-950/10" 
      };
    }
    return { 
      label: isZH ? "毁灭边缘-极其绝望 (CRITICALLY ENDANGERED)" : "Critically Endangered", 
      color: "text-red-500 border-red-950/50 bg-red-950/10 animate-pulse" 
    };
  };

  const currentStatus = getStatus(adjustedRisk);

  return (
    <div className="space-y-8" id="simulator-root">
      {/* HUD Controller Panel */}
      <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-xl space-y-6 shadow-xl relative">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-900 pb-4">
          <div>
            <h2 className="text-sm font-mono text-[#FF5B00] uppercase tracking-widest flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-[#FF5B00]" /> CLIMATE EMISSION TRAJECTORY INTERFACE
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              {isZH 
                ? "通过物理模型，模拟全球温室气体排放对三叶虫红萤及所在雨林生态系统的长期演变扰动。"
                : "Using physical models to simulate the long-term impact of global greenhouse gas emissions on Platerodrilus and its rainforest floor ecosystem."}
            </p>
          </div>
          
          <button 
            onClick={() => {
              setCorridorsActive(false);
              setRefugiaActive(false);
              setMatrixActive(false);
              setTimelineYear(2026);
            }}
            className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded text-zinc-400 hover:text-white transition-all text-xs font-mono flex items-center gap-1.5 self-start md:self-center cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" /> {isZH ? "重置仿真器 (RESET)" : "RESET SIMULATOR"}
          </button>
        </div>

        {/* Core Controls Row: Scenario Picker + Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* 1. Scenario Selector */}
          <div className="lg:col-span-5 space-y-3">
            <label className="text-xs font-mono text-zinc-500 uppercase block">
              {isZH ? "1. 选定碳排放通路 (Pathway Select)" : "1. Select Carbon Pathway"}
            </label>
            <div className="grid grid-cols-1 gap-2.5">
              {climateScenarios.map((sc) => (
                <button
                  key={sc.id}
                  onClick={() => setSelectedScenarioId(sc.id as "rcp26" | "rcp45" | "rcp85")}
                  className={`p-3 rounded text-left border transition-all cursor-pointer ${
                    selectedScenarioId === sc.id
                      ? "bg-[#FF5B00]/10 border-[#FF5B00] text-white shadow-[0_0_10px_rgba(255,91,0,0.1)]"
                      : "bg-zinc-900/40 border-zinc-900 text-zinc-400 hover:bg-zinc-900/80"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold">{sc.name}</span>
                    <span className="text-[10px] font-mono text-[#FF5B00]">Warming: x{sc.warmingFactor.toFixed(1)}</span>
                  </div>
                  <p className="text-[10px] text-zinc-500 mt-1 leading-relaxed">{sc.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Timeline Progress Slider */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-end">
                <label className="text-xs font-mono text-zinc-500 uppercase block">
                  {isZH ? "2. 时间轴推移 (Chronological Progress)" : "2. Chronological Progress"}
                </label>
                <span className="text-3xl font-mono font-black text-[#FF5B00] tracking-wider animate-pulse">
                  {timelineYear} <span className="text-xs font-normal text-zinc-500">YEAR</span>
                </span>
              </div>

              {/* Styled Range Slider */}
              <div className="relative pt-2">
                <input
                  type="range"
                  min="2026"
                  max="2100"
                  step="1"
                  value={timelineYear}
                  onChange={(e) => setTimelineYear(parseInt(e.target.value))}
                  className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#FF5B00]"
                />
                <div className="flex justify-between font-mono text-[10px] text-zinc-600 mt-2">
                  <span>2026 {isZH ? "(当前观测)" : "(Current)"}</span>
                  <span>2050 {isZH ? "(本世纪中叶)" : "(Mid-Century)"}</span>
                  <span>2075 {isZH ? "(深度演变)" : "(Deep Shift)"}</span>
                  <span>2100 {isZH ? "(世纪末生存判决)" : "(Late-Century)"}</span>
                </div>
              </div>
            </div>

            {/* Scientific Parameters Dashboard */}
            <div className="bg-zinc-900/50 border border-zinc-900 p-4 rounded-lg grid grid-cols-2 md:grid-cols-4 gap-4">
              {/* Temp anomaly */}
              <div className="space-y-1">
                <span className="text-[9px] font-mono text-zinc-500 uppercase block">{isZH ? "均温增幅 (Temp Anomaly)" : "Temp Anomaly"}</span>
                <div className="flex items-baseline gap-1 text-[#FF5B00] font-mono">
                  <span className="text-lg font-bold">+{rawData.tempAnomaly.toFixed(1)}</span>
                  <span className="text-[9px] text-zinc-500">℃</span>
                </div>
                <div className="w-full bg-zinc-950 h-1 rounded overflow-hidden">
                  <div 
                    className="bg-[#FF5B00] h-full" 
                    style={{ width: `${Math.min(100, (rawData.tempAnomaly / 5) * 100)}%` }}
                  ></div>
                </div>
              </div>

              {/* Humidity decline */}
              <div className="space-y-1">
                <span className="text-[9px] font-mono text-zinc-500 uppercase block">{isZH ? "湿度流失 (RH Depletion)" : "RH Depletion"}</span>
                <div className="flex items-baseline gap-1 text-zinc-300 font-mono">
                  <span className="text-lg font-bold">-{rawData.humidityDrop.toFixed(1)}</span>
                  <span className="text-[9px] text-zinc-500">%</span>
                </div>
                <div className="w-full bg-zinc-950 h-1 rounded overflow-hidden">
                  <div 
                    className="bg-zinc-600 h-full" 
                    style={{ width: `${Math.min(100, (rawData.humidityDrop / 18) * 100)}%` }}
                  ></div>
                </div>
              </div>

              {/* Habitat area remaining */}
              <div className="space-y-1">
                <span className="text-[9px] font-mono text-zinc-500 uppercase block">{isZH ? "适生区 (Habitat Rem.)" : "Habitat Rem."}</span>
                <div className="flex items-baseline gap-1 text-green-400 font-mono">
                  <span className="text-lg font-bold">{rawData.suitableHabitat.toFixed(0)}</span>
                  <span className="text-[9px] text-zinc-500">%</span>
                </div>
                <div className="w-full bg-zinc-950 h-1 rounded overflow-hidden">
                  <div 
                    className="bg-green-500 h-full" 
                    style={{ width: `${rawData.suitableHabitat}%` }}
                  ></div>
                </div>
              </div>

              {/* Raw Extinction Risk */}
              <div className="space-y-1">
                <span className="text-[9px] font-mono text-zinc-500 uppercase block">{isZH ? "基础灭绝率 (Raw Risk)" : "Raw Risk"}</span>
                <div className="flex items-baseline gap-1 text-red-400 font-mono">
                  <span className="text-lg font-bold">{rawData.extinctionRisk.toFixed(0)}</span>
                  <span className="text-[9px] text-zinc-500">%</span>
                </div>
                <div className="w-full bg-zinc-950 h-1 rounded overflow-hidden">
                  <div 
                    className="bg-red-500 h-full" 
                    style={{ width: `${rawData.extinctionRisk}%` }}
                  ></div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Main Results HUD Panel: Toggled Interventions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Interactive Conservation Measures */}
        <div className="lg:col-span-5 bg-zinc-950 border border-zinc-800 p-5 rounded-xl space-y-4">
          <div className="border-b border-zinc-900 pb-2">
            <h3 className="text-xs font-mono uppercase text-[#FF5B00] tracking-wider flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5" /> {isZH ? "生态保护数字化人工干预 (INTERVENTIONS)" : "Active Conservation Interventions"}
            </h3>
            <p className="text-[10px] text-zinc-500 mt-1">
              {isZH 
                ? "通过积极的保育对策，为无法迁移的雌萤和幼虫提供局部相对稳定的“微环境缓冲带”。"
                : "Apply conservation strategies to provide relative microclimate stasis for flightless females and larvae."}
            </p>
          </div>

          <div className="space-y-3">
            {/* Corridor Intervention */}
            <button
              onClick={() => setCorridorsActive(!corridorsActive)}
              className={`w-full p-3.5 rounded-lg border text-left flex items-start gap-3 transition-all cursor-pointer ${
                corridorsActive 
                  ? "border-green-500/50 bg-green-950/10 text-white" 
                  : "border-zinc-850 bg-zinc-900/30 text-zinc-400 hover:bg-zinc-900/50"
              }`}
            >
              <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border ${
                corridorsActive ? "bg-green-500 text-black border-green-500" : "border-zinc-700 bg-zinc-950"
              }`}>
                {corridorsActive ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3 h-3 text-zinc-500" />}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-zinc-200">
                    {isZH ? "林冠荫庇微气候走廊 (Canopy Corridors)" : "Canopy Shade Corridors (Canopy Corridors)"}
                  </span>
                  <span className="text-[8px] font-mono px-1.5 py-0.5 bg-green-950 text-green-400 rounded">RECOVERY +12%</span>
                </div>
                <p className="text-[10px] text-zinc-500 leading-relaxed">
                  {isZH 
                    ? "通过退耕还林、人工增植顶层乔木，编织完整阴影链，阻断地表直接日光暴晒，维持落叶层局部湿度。"
                    : "Weave continuous canopy shades by reforesting top-tier timbers, reducing solar radiation and retaining soil moisture."}
                </p>
              </div>
            </button>

            {/* Refugia Intervention */}
            <button
              onClick={() => setRefugiaActive(!refugiaActive)}
              className={`w-full p-3.5 rounded-lg border text-left flex items-start gap-3 transition-all cursor-pointer ${
                refugiaActive 
                  ? "border-green-500/50 bg-green-950/10 text-white" 
                  : "border-zinc-850 bg-zinc-900/30 text-zinc-400 hover:bg-zinc-900/50"
              }`}
            >
              <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border ${
                refugiaActive ? "bg-green-500 text-black border-green-500" : "border-zinc-700 bg-zinc-950"
              }`}>
                {refugiaActive ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3 h-3 text-zinc-500" />}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-zinc-200">
                    {isZH ? "高海拔山地生态庇护所 (Altitudinal Refugia)" : "Montane Cloud Forest Refugia (Altitudinal Refugia)"}
                  </span>
                  <span className="text-[8px] font-mono px-1.5 py-0.5 bg-green-950 text-green-400 rounded">RECOVERY +18%</span>
                </div>
                <p className="text-[10px] text-zinc-500 leading-relaxed">
                  {isZH 
                    ? "在海拔 1200m 以上高寒区圈定绝对禁止扰动的云雾森林保护红线，作为低海拔种群的自然演变迁入地。"
                    : "Establish absolute zero-disturbance redlines above 1200m cloud forest to act as safe-harbor zones for altitudinal shifts."}
                </p>
              </div>
            </button>

            {/* Matrix Intervention */}
            <button
              onClick={() => setMatrixActive(!matrixActive)}
              className={`w-full p-3.5 rounded-lg border text-left flex items-start gap-3 transition-all cursor-pointer ${
                matrixActive 
                  ? "border-green-500/50 bg-green-950/10 text-white" 
                  : "border-zinc-850 bg-zinc-900/30 text-zinc-400 hover:bg-zinc-900/50"
              }`}
            >
              <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border ${
                matrixActive ? "bg-green-500 text-black border-green-500" : "border-zinc-700 bg-zinc-950"
              }`}>
                {matrixActive ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3 h-3 text-zinc-500" />}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-zinc-200">
                    {isZH ? "落叶腐木基质人工补给 (Substrate Refeed)" : "Decaying Log Substrate Refill (Substrate Refeed)"}
                  </span>
                  <span className="text-[8px] font-mono px-1.5 py-0.5 bg-green-950 text-green-400 rounded">RECOVERY +8%</span>
                </div>
                <p className="text-[10px] text-zinc-500 leading-relaxed">
                  {isZH 
                    ? "在林地小气候观测站周围人工堆砌阔叶腐倒木，注入人工真菌菌丝，提供干旱期流质食物供给源。"
                    : "Refeed broadleaf logs around microclimate stations and seed fungal mycelium to guarantee fluid food in dry spells."}
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Right Column: Dynamic Recalculated Output Metrics */}
        <div className="lg:col-span-7 bg-zinc-950 border border-zinc-800 p-6 rounded-xl flex flex-col justify-between space-y-6 relative shadow-2xl">
          <div className="border-b border-zinc-900 pb-2 flex justify-between items-center">
            <span className="text-xs font-mono uppercase text-zinc-400">
              {isZH ? "实时演变估算输出 (SIMULATION RESULT)" : "Real-Time Forecast Output (SIMULATION RESULT)"}
            </span>
            <span className="text-[9px] font-mono text-zinc-600">MODEL_SPEED: 0.05s</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            
            {/* Glowing Big Status Dial */}
            <div className="flex flex-col items-center justify-center bg-zinc-900/30 p-5 rounded-lg border border-zinc-900 text-center relative overflow-hidden h-[180px]">
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider block mb-1">
                {isZH ? "三叶虫红萤生存研判状态" : "Platerodrilus Survival Status"}
              </span>
              
              <motion.div 
                key={adjustedRisk}
                initial={{ scale: 0.95, opacity: 0.8 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`text-xs font-bold border px-3 py-1 rounded-full uppercase tracking-wider mt-2 mb-3 max-w-full text-center ${currentStatus.color}`}
              >
                {currentStatus.label}
              </motion.div>

              <div className="text-5xl font-mono font-black tracking-tight flex items-baseline gap-1 text-[#FF5B00]">
                {adjustedHabitat.toFixed(0)}
                <span className="text-lg font-normal text-zinc-500">%</span>
              </div>
              <span className="text-[10px] text-zinc-500 uppercase font-mono mt-1">
                {isZH ? "适生栖息地剩余比例 (Habitat Remaining)" : "Habitat Remaining Ratio"}
              </span>
            </div>

            {/* Combined Metrics Dashboard Bar */}
            <div className="space-y-5">
              
              {/* Habitat Loss Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-zinc-500 uppercase">{isZH ? "实际适生栖息地 (Active Habitat Area)" : "Adjusted Habitat Remaining"}</span>
                  <span className="text-green-400 font-bold">{adjustedHabitat.toFixed(0)}%</span>
                </div>
                <div className="w-full h-2.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-850">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${adjustedHabitat}%` }}
                    className="h-full bg-gradient-to-r from-green-500/50 to-green-400"
                    transition={{ duration: 0.4 }}
                  ></motion.div>
                </div>
                <div className="flex justify-between text-[9px] font-mono text-zinc-600">
                  <span>0% {isZH ? "(全域灭绝)" : "(Extinction)"}</span>
                  <span>100% {isZH ? "(基准健康)" : "(Base Health)"}</span>
                </div>
              </div>

              {/* Extinction Risk Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-zinc-500 uppercase">{isZH ? "系统灭绝危机 (Survival Risk Ratio)" : "Survival Risk Ratio"}</span>
                  <span className={`font-bold ${adjustedRisk > 70 ? "text-red-500" : adjustedRisk > 40 ? "text-orange-400" : "text-green-400"}`}>
                    {adjustedRisk.toFixed(0)}%
                  </span>
                </div>
                <div className="w-full h-2.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-850">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${adjustedRisk}%` }}
                    className={`h-full bg-gradient-to-r ${adjustedRisk > 70 ? "from-red-500 to-red-400" : "from-orange-500 to-[#FF5B00]"}`}
                    transition={{ duration: 0.4 }}
                  ></motion.div>
                </div>
                <div className="flex justify-between text-[9px] font-mono text-zinc-600">
                  <span>0% {isZH ? "(安全繁衍)" : "(Safe)"}</span>
                  <span>100% {isZH ? "(物种崩解)" : "(Extinct)"}</span>
                </div>
              </div>

            </div>
          </div>

          {/* Conservation commentary */}
          <div className="bg-[#FF5B00]/5 border border-[#FF5B00]/20 p-3 rounded text-[11px] text-zinc-400 flex items-start gap-2">
            <AlertTriangle className="w-3.5 h-3.5 text-[#FF5B00] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              {adjustedRisk > 80 ? (
                isZH 
                  ? "【危机警报】在当前模拟节点，雌萤栖息地已发生极度孤立破碎，物种基因库面临永久断层毁灭。请立刻激活左侧[林冠走廊]与[生态庇护所]等人工干预措施进行缓冲！"
                  : "【CRITICAL ALERT】At this simulation coordinate, female habitats are severely fragmented and face permanent genomic collapse. Please immediately activate conservation measures like [Canopy Corridors] and [Altitudinal Refugia] to buffer the stress!"
              ) : (
                isZH 
                  ? "【模型研判】数据展示，虽然宏观气候趋势不可阻挡，但精细的林冠复原和海拔避难所边界划分能有效降低林底温度1.2℃至2.0℃，这对于不具备迁徙能力的红萤而言是至关重要的生存火种。"
                  : "【MODEL INSIGHT】While macroclimatic trends are unyielding, fine-scale canopy restoration and high-elevation cloud forest boundaries can effectively lower forest-floor temperatures by 1.2°C to 2.0°C. For flightless beetles, this is their absolute line of survival."
              )}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
