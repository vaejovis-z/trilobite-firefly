export interface SpeciesDetail {
  scientificName: string;
  chineseName?: string;
  englishName?: string;
  authority: string;
  classification: {
    kingdom: string;
    phylum: string;
    class: string;
    order: string;
    family: string;
    genus: string;
  };
  habits: string[];
  diet: string[];
  dimorphism: {
    female: {
      bodyLength: string;
      morphology: string;
      locomotion: string;
      lifespan: string;
    };
    male: {
      bodyLength: string;
      morphology: string;
      locomotion: string;
      lifespan: string;
    };
  };
  distribution: {
    regions: string[];
    elevationRange: string;
    humidityPreference: string;
  };
  evolutionaryHistory?: {
    originAge: string;
    scientificIntro: string;
    timeline: {
      period: string;
      title: string;
      description: string;
    }[];
  };
}

export interface ClimateDataPoint {
  year: number;
  tempAnomaly: number; // in Celsius change
  humidityDrop: number; // in relative percentage drop
  suitableHabitat: number; // percentage of original habitat remaining (0-100)
  extinctionRisk: number; // percentage (0-100)
}

export interface ClimateScenario {
  id: "rcp26" | "rcp45" | "rcp85";
  name: string;
  description: string;
  warmingFactor: number; // Multiplier
  data: ClimateDataPoint[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "model" | "system";
  content: string;
  timestamp: string;
}

export interface GeoLocationPoint {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  elevation: number;
  speciesFound: string;
  description: string;
}
