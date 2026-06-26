import { SpeciesDetail, ClimateScenario, GeoLocationPoint } from "../types";

export const TRILOBITE_DOSSIER: SpeciesDetail = {
  scientificName: "Platerodrilus",
  chineseName: "三叶虫红萤属",
  authority: "Pic, 1921",
  classification: {
    kingdom: "动物界 Animalia",
    phylum: "节肢动物门 Arthropoda",
    class: "昆虫纲 Insecta",
    order: "鞘翅目 Coleoptera",
    family: "红萤科 Lycidae",
    genus: "三叶虫红萤属 Platerodrilus",
  },
  habits: [
    "喜阴暗潮湿的原生热带雨林或山地雨林底栖环境。",
    "白天隐匿于潮湿腐朽的巨型倒木缝隙、落叶堆或腐殖土层中。",
    "雌萤与幼虫行动极为迟缓，主要依靠胸足在腐质表层缓慢爬行，活动范围极小。",
    "具有强烈的避光性和避热性，对温度波动和湿度干旱高度敏感。",
    "当受到干扰或掠食者威胁时，由于没有飞翔或快速逃逸能力，它们会蜷缩身体，依靠坚硬的几丁质外骨骼进行消极防御，并释放刺鼻的防御性化学物质。"
  ],
  diet: [
    "雌性成虫和幼虫均长有极其特殊的、高度退化的吸针状口器（Micro-needle stylet）。",
    "无法咀嚼或吞咽固体食物，完全营流质吸食生活（Fluid-feeding）。",
    "主要吸食高度腐烂木材中渗出的多糖汁液、真菌菌丝体（Fungal hyphae）胞内液、以及黏菌（Slime molds）质团。",
    "亦可吸食落叶层微小微生物群落水膜中的悬浮营养物。",
    "雄性成虫羽化后口器完全退化，终生不进食，仅依靠幼虫期储存的能量维持极短的交配生命周期。"
  ],
  dimorphism: {
    female: {
      bodyLength: "60.0 - 80.0 mm",
      morphology: "表现出极端的幼态持续（Neoteny）。终生保持幼虫状外观，无任何翅膀或鞘翅遗迹。身体由一节节坚硬的、形似远古三叶虫的鳞片状几丁质硬甲板拼合而成。每块背板边缘往往具有耀眼的亮橙色、亮红色、或亮黄色的警告斑块，体侧分布有深邃的橙黄色气门孔（Spiracles）。体型巨大，犹如微型的史前怪兽。",
      locomotion: "完全依靠六只粗短的胸足在树皮、湿土或腐烂落叶上缓慢滑行式爬行，平均时速小于5米。",
      lifespan: "可长达 1.5 - 2 年，大部分时间以缓慢生长的幼体和新幼态成虫形式度过。",
    },
    male: {
      bodyLength: "5.0 - 9.0 mm",
      morphology: "经历完全变态发育（蛹期）。羽化后为典型的鞘翅目甲虫结构。拥有完整的、通常为黑色、纤薄半透明的有翅双翼（鞘翅与膜翅）。复眼极其发达（便于在漆黑的雨林林冠层中搜寻雌萤释放的性外激素）。体型极小，与庞大的雌萤相比，体积相差数十倍至上百倍，外观形同两类截然不同的物种。",
      locomotion: "具有高效的空中飞翔能力，能在森林底层和树冠间作快速穿梭飞行，寻找地面上的雌萤。",
      lifespan: "仅有 3 - 7 天。羽化后唯一目的即是交配，交配完成后即迅速走向生命终点。",
    }
  },
  distribution: {
    regions: ["婆罗洲（沙巴、沙捞越、加里曼丹）", "苏门答腊雨林地区", "马来半岛原生林", "爪哇山地雨林"],
    elevationRange: "海拔 300m - 1800m 之间的湿润原生雨林带",
    humidityPreference: "相对湿度 85% - 98% 的极高饱和度微气候",
  },
  evolutionaryHistory: {
    originAge: "约 1.0 亿年前（白垩纪中期 - Cretaceous）",
    scientificIntro: "三叶虫红萤（Platerodrilus）是鞘翅目红萤科（Lycidae）中最具传奇色彩的远古遗存支系。尽管其外壳特征与二亿多年前早已灭绝的海洋无脊椎动物“三叶虫”极其神似，但这并非直接亲缘继承，而是极其完美的【趋同演化（Convergent Evolution）】范例。为了适应长期恒定湿润的原生落叶层微环境，雌萤放弃了完全变态的羽化飞翔能力，退化为无翅的重甲幼态外观，从而将生物能利用率发挥到了极致。这种历经一亿年考验的特化机制，在如今全球气候干旱与森林片段化的冲击下，正面临前所未有的生存洗牌。",
    timeline: [
      {
        period: "约 1.25 亿 - 1.0 亿年前 (中生代白垩纪)",
        title: "分化与流质口器的诞生",
        description: "在冈瓦纳大陆分裂及被子植物大爆发时期，红萤科祖先在原始雨林底层繁衍。三叶虫红萤支系率先特化出了微小针吸式口器，放弃了祖先的咀嚼猎食性，转向吸食朽木中的黏菌与菌丝胞内流质，奠定了其底栖生态位。"
      },
      {
        period: "约 6600 万年前 (白垩纪末期大灭绝)",
        title: "微气候庇护所的奇迹幸存",
        description: "行星撞击导致全球森林大面积枯萎与黑暗纪元，但赤道雨林深处的地下落叶层与巨型朽木内部保持了湿润的局部温度缓冲区。三叶虫红萤祖先凭借极低的底栖代谢消耗和荫庇需求，奇迹般地避开了这场大灭绝。"
      },
      {
        period: "约 4500 万 - 3000 万年前 (始新世至渐新世)",
        title: "幼态持续（Neoteny）与翅膀退化",
        description: "东南亚赤道林带处于长期的恒温恒湿状态。雌萤为了将超过 90% 的身体能量直接分配给卵巢发育以繁育极大量的后代，演化出了发育定格——终生保留幼体外观，翅膀、膜翅和鞘翅完全退化。其坚硬的、带 warning coloration（警戒色）的三叶虫状背板，成为其陆地避敌的唯一重甲护盾。"
      },
      {
        period: "约 1500 万年前 (中新世至今)",
        title: "巽他古陆的生态辐射与物种隔离",
        description: "冰期和间冰期交替导致巽他古陆（Sundaland）数度在连通与群岛化之间交替。由于没有飞行能力，各地区的雌萤种群随着地理隔离被永久封锁在独立山脉中，从而在婆罗洲、苏门答腊及马来半岛辐射分化出几十个形态各异的 Platerodrilus 亚种。"
      },
      {
        period: "近现代 (全新世与人类世)",
        title: "特化桎梏与现代化灭绝风险",
        description: "人类世的森林采伐、森林火灾以及全球变暖导致的微气候干燥，彻底动摇了数千万年不变的稳定温室。昔日最省能、最安全的“无翅避重就轻”演化智慧，如今却因散布能力为零，使它们被锁死在极易消亡的零星落叶堆孤岛中。"
      }
    ]
  }
};

export const CLIMATE_SCENARIOS: ClimateScenario[] = [
  {
    id: "rcp26",
    name: "低碳排放情境 (RCP 2.6)",
    description: "严格温室气体控制。到 2100 年全球均温升幅控制在 1.5℃-2.0℃ 左右。雨林相对湿度降幅极小，保护区生态链基本保持稳态。",
    warmingFactor: 1.0,
    data: [
      { year: 2026, tempAnomaly: 0.1, humidityDrop: 0.5, suitableHabitat: 98, extinctionRisk: 3 },
      { year: 2050, tempAnomaly: 0.6, humidityDrop: 1.2, suitableHabitat: 92, extinctionRisk: 8 },
      { year: 2075, tempAnomaly: 1.1, humidityDrop: 1.8, suitableHabitat: 86, extinctionRisk: 12 },
      { year: 2100, tempAnomaly: 1.4, humidityDrop: 2.2, suitableHabitat: 82, extinctionRisk: 15 },
    ]
  },
  {
    id: "rcp45",
    name: "中碳排放情境 (RCP 4.5)",
    description: "温室气体排放于本世纪中期达到峰值后缓慢下降。到 2100 年均温上升 2.5℃-3.0℃。雨林季节性干旱加剧，低海拔边缘栖息地退化萎缩。",
    warmingFactor: 2.0,
    data: [
      { year: 2026, tempAnomaly: 0.2, humidityDrop: 1.0, suitableHabitat: 95, extinctionRisk: 5 },
      { year: 2050, tempAnomaly: 1.2, humidityDrop: 3.5, suitableHabitat: 75, extinctionRisk: 22 },
      { year: 2075, tempAnomaly: 2.1, humidityDrop: 5.8, suitableHabitat: 55, extinctionRisk: 45 },
      { year: 2100, tempAnomaly: 2.8, humidityDrop: 7.2, suitableHabitat: 42, extinctionRisk: 62 },
    ]
  },
  {
    id: "rcp85",
    name: "高碳排放情境 (RCP 8.5)",
    description: "无限制的化石能源消费（Business as Usual）。到 2100 年均温攀升 4.5℃-5.2℃。热带雨林严重干燥化、森林火灾频发。无翅雌萤因无法迁徙面临灭顶之灾。",
    warmingFactor: 3.5,
    data: [
      { year: 2026, tempAnomaly: 0.3, humidityDrop: 1.5, suitableHabitat: 92, extinctionRisk: 10 },
      { year: 2050, tempAnomaly: 1.8, humidityDrop: 6.8, suitableHabitat: 52, extinctionRisk: 48 },
      { year: 2075, tempAnomaly: 3.4, humidityDrop: 11.2, suitableHabitat: 24, extinctionRisk: 85 },
      { year: 2100, tempAnomaly: 4.8, humidityDrop: 15.5, suitableHabitat: 5, extinctionRisk: 98 },
    ]
  }
];

export const OBS_POINTS: GeoLocationPoint[] = [
  {
    id: "gp1",
    name: "沙巴基纳巴卢山 (Mount Kinabalu, Sabah)",
    latitude: 6.0753,
    longitude: 116.5588,
    elevation: 1560,
    speciesFound: "Platerodrilus rufus",
    description: "主要分布于海拔 1200-1800m 之间的云雾森林（Cloud Forest）底层。这里常年多雾、气温清凉，是三叶虫红萤最经典的山地适生区。雌性多活动于湿润的树皮表面。",
  },
  {
    id: "gp2",
    name: "沙捞越姆鲁山 (Mount Mulu, Sarawak)",
    latitude: 4.0483,
    longitude: 114.8872,
    elevation: 450,
    speciesFound: "Platerodrilus foliaceous",
    description: "发现于世界文化遗产姆鲁山喀斯特地貌周边的原生石灰岩混交热带雨林，由于多石灰岩腐叶、多天然荫庇，局部微湿度极大，形成了天然温室般的生态孤岛。",
  },
  {
    id: "gp3",
    name: "苏门答腊巴里桑山脉 (Barisan Mountains, Sumatra)",
    latitude: -2.3167,
    longitude: 102.1667,
    elevation: 850,
    speciesFound: "Platerodrilus sumatrensis",
    description: "分布于苏门答腊中南部陡峭山褶地带的原生雨林落叶堆中。由于经常受到火山泥流和次生扰动影响，该地区的三叶虫红萤种群呈现典型的片段化、斑块状孤立分布。",
  },
  {
    id: "gp4",
    name: "马来半岛大汉山国家公园 (Taman Negara, Pahang)",
    latitude: 4.3833,
    longitude: 102.4000,
    elevation: 320,
    speciesFound: "Platerodrilus major",
    description: "生存于世界上最古老的热带雨林之一。这里的雌萤体型可达惊人的 8.2 厘米，外壳呈深褐色带亮黄警戒斑。它们深度依赖公园核心区巨大的远古腐木和林冠遮盖。",
  },
  {
    id: "gp5",
    name: "新加坡武吉知马自然保护区 (Bukit Timah, Singapore)",
    latitude: 1.3547,
    longitude: 103.7762,
    elevation: 160,
    speciesFound: "Platerodrilus sp. (Historical)",
    description: "由于城市化扩张和森林片段化，该处的历史观察记录已急剧减少。当前种群极为微弱，已被列为重点濒危监测级别，用以探究极端低地岛屿化下的生存压力极限。"
  }
];

export const TRILOBITE_DOSSIER_EN: SpeciesDetail = {
  scientificName: "Platerodrilus",
  englishName: "Trilobite Beetles",
  authority: "Pic, 1921",
  classification: {
    kingdom: "Kingdom: Animalia (Animals)",
    phylum: "Phylum: Arthropoda (Arthropods)",
    class: "Class: Insecta (Insects)",
    order: "Order: Coleoptera (Beetles)",
    family: "Family: Lycidae (Net-winged Beetles)",
    genus: "Genus: Platerodrilus",
  },
  habits: [
    "Prefer dark, humid benthic environments of pristine tropical rainforests or montane cloud forests.",
    "Hide during the day in crevices of damp, decaying giant logs, leaf litter piles, or organic humus soil layers.",
    "Females and larvae move extremely slowly, crawling using their short thoracic legs, resulting in a very restricted home range.",
    "Display strong photophobia and thermophobicity, remaining highly sensitive to microclimate temperature spikes and humidity droughts.",
    "When disturbed or threatened, lacking flight or rapid escape abilities, they curl up defensively, relying on their rigid chitinous exoskeleton and releasing pungent defensive chemical compounds."
  ],
  diet: [
    "Both neotenic females and larvae possess highly specialized, reduced micro-needle stylet mouthparts.",
    "Incapable of chewing or swallowing solid organic matter, they are strictly fluid-feeders (suctorial).",
    "Feed mainly on polysaccharide sap oozing from rotting logs, fungal hyphae intracellular fluids, and slime mold plasmodia.",
    "Capable of filtering suspended organic nutrients from the microscopic water film on forest floor litter.",
    "Adult males have degenerated, non-functional mouthparts and do not feed, relying entirely on larval energy reserves to complete their short reproductive cycle."
  ],
  dimorphism: {
    female: {
      bodyLength: "60.0 - 80.0 mm",
      morphology: "Exhibits extreme neoteny (larval preservation). Females remain in an wingless, larval-like stage for life. The dorsal side consists of segmented, heavy chitinous plates mimicking ancient marine trilobites. Each plate features vibrant warning coloration (orange, red, or yellow highlights) along the margins, paired with highly visible lateral spiracles.",
      locomotion: "Rely entirely on six small thoracic legs to crawl slowly across rotting timber, moist soils, or leaf clutter, with an average speed under 5 m/h.",
      lifespan: "1.5 - 2 years, living primarily as slow-developing larvae and neotenic adults.",
    },
    male: {
      bodyLength: "5.0 - 9.0 mm",
      morphology: "Undergoes complete metamorphosis. Ecloses into a typical winged beetle with a compact, fragile form. Possesses functional black, translucent wings (elytra and flight wings) and massive compound eyes designed to locate pheromone trails in the pitch-black understory. They are physically dozens of times smaller than females, appearing to be an entirely different species.",
      locomotion: "Highly agile fliers, maneuvering easily through low-altitude forest vegetation to locate receptive females.",
      lifespan: "3 - 7 days. Mating is the sole objective after eclosion, after which they die immediately.",
    }
  },
  distribution: {
    regions: ["Borneo (Sabah, Sarawak, Kalimantan)", "Sumatran Rainforests", "Malay Peninsula Forests", "Java Mountain Rain Forest"],
    elevationRange: "Wet pristine forest zones between 300m and 1800m elevation",
    humidityPreference: "Extremely high microclimate humidity between 85% and 98% RH",
  },
  evolutionaryHistory: {
    originAge: "Approx. 100 Million Years Ago (Mid-Cretaceous)",
    scientificIntro: "The Trilobite Beetle (Platerodrilus) is a legendary relic lineage of net-winged beetles (Lycidae). While their heavy segmentation closely mirrors marine trilobites extinct for over 250 million years, this is not direct ancestry but a classic display of Convergent Evolution. To thrive in the stable, permanently humid leaf-litter of ancient Gondwanan floor zones, females abandoned flight and full metamorphosis, locking themselves into wingless heavy armor. This 100-million-year-old specialization is now facing severe stress due to modern deforestation and rapid climate changes.",
    timeline: [
      {
        period: "125M - 100M Years Ago (Cretaceous)",
        title: "Divergence & Suctorial Origins",
        description: "Lycid ancestors diversified on the damp forest floors of splitting supercontinents. The Platerodrilus lineage developed specialized needle-like mouthparts, transitioning from active predation to sucking fungal hyphae fluids, solidifying their benthic niche."
      },
      {
        period: "66M Years Ago (K-Pg Extinction)",
        title: "Miraculous Survival in Deep Refugia",
        description: "As an asteroid impact triggered global forest diebacks and prolonged cooling, deep forest floor layers and giant decaying logs acted as thermal buffers. Platerodrilus ancestors survived due to extremely low metabolic rates and protective subterranean sheltering."
      },
      {
        period: "45M - 30M Years Ago (Eocene - Oligocene)",
        title: "Neoteny and Wing Loss",
        description: "Southeast Asia maintained millions of years of stable, warm rainforest conditions. To channel over 90% of their bio-energy directly into massive egg production, females stopped development at the larval stage, losing flight entirely. Their warning-colored, trilobite-like tergites became their sole shield."
      },
      {
        period: "15M Years Ago (Miocene to Present)",
        title: "Sundaic Fragmentation & Isolation",
        description: "Glacial fluctuations caused the Sunda Shelf to connect and isolate. Flightless females were permanently trapped on isolated volcanic ridges, driving geographic speciation into separate endemic species in Borneo, Sumatra, and the Malay Peninsula."
      },
      {
        period: "Modern Era (Anthropocene)",
        title: "The Specialization Trap",
        description: "Modern logging, forest fires, and global warming-induced droughts are drying up the forest floor. The beetles' once highly efficient flightless strategy has turned into a prison; lacking dispersal ability, they are locked on rapidly disappearing humid litter islands."
      }
    ]
  }
};

export const CLIMATE_SCENARIOS_EN: ClimateScenario[] = [
  {
    id: "rcp26",
    name: "Low Emissions Scenario (RCP 2.6)",
    description: "Strict greenhouse gas controls. Temperature rise is limited to 1.5°C-2.0°C by 2100. Rainforest humidity remains stable, preserving floor habitats with minimal stress.",
    warmingFactor: 1.0,
    data: [
      { year: 2026, tempAnomaly: 0.1, humidityDrop: 0.5, suitableHabitat: 98, extinctionRisk: 3 },
      { year: 2050, tempAnomaly: 0.6, humidityDrop: 1.2, suitableHabitat: 92, extinctionRisk: 8 },
      { year: 2075, tempAnomaly: 1.1, humidityDrop: 1.8, suitableHabitat: 86, extinctionRisk: 12 },
      { year: 2100, tempAnomaly: 1.4, humidityDrop: 2.2, suitableHabitat: 82, extinctionRisk: 15 },
    ]
  },
  {
    id: "rcp45",
    name: "Moderate Emissions Scenario (RCP 4.5)",
    description: "Emissions peak mid-century and then slowly decline. Temperature increases by 2.5°C-3.0°C by 2100. Seasonal droughts intensify, causing low-elevation fringe habitats to dry up.",
    warmingFactor: 2.0,
    data: [
      { year: 2026, tempAnomaly: 0.2, humidityDrop: 1.0, suitableHabitat: 95, extinctionRisk: 5 },
      { year: 2050, tempAnomaly: 1.2, humidityDrop: 3.5, suitableHabitat: 75, extinctionRisk: 22 },
      { year: 2075, tempAnomaly: 2.1, humidityDrop: 5.8, suitableHabitat: 55, extinctionRisk: 45 },
      { year: 2100, tempAnomaly: 2.8, humidityDrop: 7.2, suitableHabitat: 42, extinctionRisk: 62 },
    ]
  },
  {
    id: "rcp85",
    name: "High Emissions Scenario (RCP 8.5)",
    description: "Uncontrolled fossil fuel usage (Business as Usual). Temperature rises 4.5°C-5.2°C by 2100. Rainforests dry up severely, and forest fires surge. Flightless females face rapid extinction.",
    warmingFactor: 3.5,
    data: [
      { year: 2026, tempAnomaly: 0.3, humidityDrop: 1.5, suitableHabitat: 92, extinctionRisk: 10 },
      { year: 2050, tempAnomaly: 1.8, humidityDrop: 6.8, suitableHabitat: 52, extinctionRisk: 48 },
      { year: 2075, tempAnomaly: 3.4, humidityDrop: 11.2, suitableHabitat: 24, extinctionRisk: 85 },
      { year: 2100, tempAnomaly: 4.8, humidityDrop: 15.5, suitableHabitat: 5, extinctionRisk: 98 },
    ]
  }
];

export const OBS_POINTS_EN: GeoLocationPoint[] = [
  {
    id: "gp1",
    name: "Mount Kinabalu, Sabah",
    latitude: 6.0753,
    longitude: 116.5588,
    elevation: 1560,
    speciesFound: "Platerodrilus rufus",
    description: "Found in cloud forest understories between 1200-1800m. Cool temperatures and constant fog make this a classic montane habitat. Females crawl slowly on wet tree trunk mosses.",
  },
  {
    id: "gp2",
    name: "Mount Mulu, Sarawak",
    latitude: 4.0483,
    longitude: 114.8872,
    elevation: 450,
    speciesFound: "Platerodrilus foliaceous",
    description: "Spotted in mixed limestone forest litter near Mount Mulu. High shading and calcified organic waste form a rich, humid, greenhouse-like subterranean microhabitat.",
  },
  {
    id: "gp3",
    name: "Barisan Mountains, Sumatra",
    latitude: -2.3167,
    longitude: 102.1667,
    elevation: 850,
    speciesFound: "Platerodrilus sumatrensis",
    description: "Observed in wet leaf litter piles across steep valleys. Frequent mudslides and active geological disturbances create isolated, highly fragmented, local populations.",
  },
  {
    id: "gp4",
    name: "Taman Negara, Pahang",
    latitude: 4.3833,
    longitude: 102.4000,
    elevation: 320,
    speciesFound: "Platerodrilus major",
    description: "Inhabits one of the world's oldest pristine rainforests. Adult females here grow up to 8.2 cm, featuring deep brown tergites with neon yellow borders. Highly dependent on ancient log decay.",
  },
  {
    id: "gp5",
    name: "Bukit Timah Nature Reserve, Singapore",
    latitude: 1.3547,
    longitude: 103.7762,
    elevation: 160,
    speciesFound: "Platerodrilus sp. (Historical)",
    description: "Due to massive urban expansion and edge-effects, historical sight records have decreased drastically. This remnant population is closely studied to understand lower-bound lowland extinction risks.",
  }
];
