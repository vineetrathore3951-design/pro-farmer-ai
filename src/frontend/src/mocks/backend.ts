import type { backendInterface } from "../backend";

export const mockBackend: backendInterface = {
  analyzePlantDisease: async (_imageDescription: string) => ({
    isHealthy: false,
    diseaseInfo: "Tomato Early Blight is a fungal disease caused by Alternaria solani. It affects leaves, stems and fruits.",
    diseaseName: "Tomato Early Blight",
    confidence: BigInt(92),
    preventionTips: [
      "Use fungicide spray every 7-10 days",
      "Remove and destroy infected leaves",
      "Avoid overhead watering",
      "Rotate crops each season",
    ],
  }),

  getCropHistory: async () => [
    {
      id: BigInt(1),
      soilType: "Black Soil",
      crops: ["Wheat", "Mustard"],
      season: "Rabi",
      timestamp: BigInt(Date.now()) * BigInt(1_000_000),
    },
    {
      id: BigInt(2),
      soilType: "Loamy Soil",
      crops: ["Rice", "Maize"],
      season: "Kharif",
      timestamp: BigInt(Date.now() - 86400000) * BigInt(1_000_000),
    },
  ],

  getProfile: async () => ({
    name: "Ramesh Kumar",
    village: "Bhilwara, Rajasthan",
    cropType: "Wheat & Mustard",
    language: "Hindi",
    notifications: true,
  }),

  getScanHistory: async () => [
    {
      id: BigInt(1),
      isHealthy: false,
      diseaseName: "Tomato Early Blight",
      timestamp: BigInt(Date.now()) * BigInt(1_000_000),
      confidence: BigInt(92),
    },
    {
      id: BigInt(2),
      isHealthy: true,
      diseaseName: "Healthy",
      timestamp: BigInt(Date.now() - 86400000) * BigInt(1_000_000),
      confidence: BigInt(98),
    },
  ],

  recommendCrop: async (_params) => [
    {
      practices: [
        "Apply nitrogen fertilizer at sowing",
        "Irrigate 4-6 times during crop period",
        "Use certified seeds for better yield",
      ],
      emoji: "🌾",
      cropName: "Wheat",
      suitabilityScore: BigInt(94),
      reason: "Highly suitable for black soil with medium rainfall and cool winter temperatures.",
    },
    {
      practices: [
        "Sow in rows 45 cm apart",
        "Apply phosphate fertilizer at base",
        "Harvest when pods turn brown",
      ],
      emoji: "🌻",
      cropName: "Mustard",
      suitabilityScore: BigInt(87),
      reason: "Well adapted to dryland conditions with moderate water availability.",
    },
  ],

  saveCropHistory: async () => undefined,
  saveProfile: async () => undefined,
  saveScanHistory: async () => undefined,
};
