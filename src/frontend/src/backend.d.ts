import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface FarmerProfile {
    notifications: boolean;
    name: string;
    language: string;
    village: string;
    cropType: string;
}
export type Timestamp = bigint;
export interface CropHistoryRecord {
    id: Id;
    soilType: string;
    crops: Array<string>;
    season: string;
    timestamp: Timestamp;
}
export type Id = bigint;
export interface DiseasePrediction {
    isHealthy: boolean;
    diseaseInfo: string;
    diseaseName: string;
    confidence: bigint;
    preventionTips: Array<string>;
}
export interface CropRecommendation {
    practices: Array<string>;
    emoji: string;
    cropName: string;
    suitabilityScore: bigint;
    reason: string;
}
export interface CropParams {
    tempRange: string;
    soilType: string;
    waterAvailable: boolean;
    season: string;
    rainfall: string;
}
export interface ScanRecord {
    id: Id;
    isHealthy: boolean;
    diseaseName: string;
    timestamp: Timestamp;
    confidence: bigint;
}
export interface backendInterface {
    analyzePlantDisease(imageDescription: string): Promise<DiseasePrediction>;
    getCropHistory(): Promise<Array<CropHistoryRecord>>;
    getProfile(): Promise<FarmerProfile | null>;
    getScanHistory(): Promise<Array<ScanRecord>>;
    recommendCrop(params: CropParams): Promise<Array<CropRecommendation>>;
    saveCropHistory(params: CropParams, results: Array<CropRecommendation>, timestamp: Timestamp): Promise<void>;
    saveProfile(profile: FarmerProfile): Promise<void>;
    saveScanHistory(result: DiseasePrediction, timestamp: Timestamp): Promise<void>;
}
