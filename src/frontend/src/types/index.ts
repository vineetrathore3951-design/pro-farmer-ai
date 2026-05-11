export interface FarmerProfile {
  name: string;
  village: string;
  cropType: string;
  phone: string;
  language: "en" | "hi";
  notifications: boolean;
}

export interface DiseaseResult {
  diseaseName: string;
  confidence: number;
  isHealthy: boolean;
  affectedCrop: string;
  description: string;
  prevention: string[];
  treatment: string[];
  severity: "low" | "medium" | "high";
}

export interface CropResult {
  cropName: string;
  cropNameHi: string;
  suitabilityScore: number;
  reason: string;
  season: string;
  waterNeeds: "low" | "medium" | "high";
  expectedYield: string;
  tips: string[];
}

export interface ScanHistoryItem {
  id: string;
  date: string;
  imageDescription: string;
  result: DiseaseResult;
  timestamp: number;
}

export interface CropHistoryItem {
  id: string;
  date: string;
  params: CropParams;
  results: CropResult[];
  timestamp: number;
}

export interface CropParams {
  soilType: string;
  season: string;
  rainfall: string;
  waterAvailability: string;
  temperature: string;
  region: string;
}

export type Language = "en" | "hi";
