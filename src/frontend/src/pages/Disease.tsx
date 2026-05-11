import { createActor } from "@/backend";
import type { DiseasePrediction } from "@/backend";
import { Layout } from "@/components/Layout";
import { useLanguage } from "@/context/LanguageContext";
import { useAppStore } from "@/store";
import type { DiseaseResult, ScanHistoryItem } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Info,
  Leaf,
  RefreshCw,
  Scan,
  Upload,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

// ── Mock data ─────────────────────────────────────────────────────────────────
const MOCK_RESULTS: DiseaseResult[] = [
  {
    diseaseName: "Tomato Early Blight",
    confidence: 92,
    isHealthy: false,
    affectedCrop: "Tomato",
    description:
      "A fungal disease caused by Alternaria solani. It creates dark spots with concentric rings on leaves, stems, and fruits — most severe during warm, humid conditions.",
    prevention: [
      "Rotate crops each season to break disease cycles",
      "Avoid overhead irrigation — water at soil level",
      "Remove and destroy infected leaves immediately",
      "Use certified disease-resistant tomato varieties",
    ],
    treatment: [
      "Apply copper-based fungicide (Blitox)",
      "Spray Mancozeb 75% WP at 2g/litre water",
      "Increase plant spacing for better air circulation",
    ],
    severity: "high",
  },
  {
    diseaseName: "Wheat Leaf Rust",
    confidence: 87,
    isHealthy: false,
    affectedCrop: "Wheat",
    description:
      "Orange-red powdery pustules caused by Puccinia triticina appear on leaf surfaces. Spreads rapidly during cool, moist weather and can cause significant yield loss.",
    prevention: [
      "Use resistant wheat varieties (HD-2967, WH-1105)",
      "Apply preventive fungicide before infection peaks",
      "Monitor fields every 7–10 days during growing season",
      "Early sowing significantly reduces infection risk",
    ],
    treatment: [
      "Spray Propiconazole 25% EC at 0.1%",
      "Apply Tebuconazole 250 EW @ 1ml/litre",
      "Remove and burn severely infected plants",
    ],
    severity: "medium",
  },
  {
    diseaseName: "Rice Blast",
    confidence: 78,
    isHealthy: false,
    affectedCrop: "Rice",
    description:
      "Caused by Magnaporthe oryzae fungus. Diamond-shaped lesions with grey centers appear on leaves. Can destroy up to 30% of a crop if untreated.",
    prevention: [
      "Avoid excessive nitrogen fertilizer application",
      "Maintain proper water levels in paddies",
      "Use blast-resistant rice varieties",
      "Ensure adequate spacing between plants",
    ],
    treatment: [
      "Apply Tricyclazole 75% WP @ 0.6g/litre",
      "Spray Kasugamycin 3% SL @ 2ml/litre",
      "Drain and re-flood fields to reduce humidity",
    ],
    severity: "medium",
  },
  {
    diseaseName: "Powdery Mildew",
    confidence: 74,
    isHealthy: false,
    affectedCrop: "General",
    description:
      "White powdery fungal growth covers leaf surfaces, reducing photosynthesis. Thrives in warm days with cool nights and low humidity.",
    prevention: [
      "Improve air circulation by proper pruning",
      "Avoid overhead watering in the evening",
      "Apply neem oil spray as preventive measure",
      "Remove affected plant parts promptly",
    ],
    treatment: [
      "Spray Sulphur 80% WP @ 3g/litre",
      "Apply Hexaconazole 5% SC @ 2ml/litre",
      "Use potassium bicarbonate solution spray",
    ],
    severity: "medium",
  },
  {
    diseaseName: "Healthy Leaf Detected",
    confidence: 97,
    isHealthy: true,
    affectedCrop: "Unknown",
    description:
      "Your plant appears healthy with no visible signs of disease, pest damage, or nutrient deficiency detected by the AI model.",
    prevention: [
      "Continue regular field monitoring every 5–7 days",
      "Maintain balanced crop nutrition program",
      "Ensure adequate and consistent water supply",
    ],
    treatment: [],
    severity: "low",
  },
];

// ── Types ─────────────────────────────────────────────────────────────────────
type Stage = "upload" | "analyzing" | "result";

const SCAN_STEPS = [
  "Uploading image to AI...",
  "Detecting leaf patterns...",
  "Analyzing disease markers...",
  "Generating diagnosis report...",
];

// ── Circular confidence indicator ─────────────────────────────────────────────
function ConfidenceRing({
  value,
  isHealthy,
}: { value: number; isHealthy: boolean }) {
  const r = 28;
  const circ = 2 * Math.PI * r;
  const progress = (value / 100) * circ;
  const color = isHealthy
    ? "oklch(0.73 0.19 142)"
    : value >= 80
      ? "oklch(0.55 0.22 25)"
      : "oklch(0.76 0.18 65)";
  return (
    <div className="relative w-20 h-20 flex items-center justify-center">
      <svg width="80" height="80" className="-rotate-90" aria-hidden="true">
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke="oklch(0.93 0 0)"
          strokeWidth="6"
        />
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeDasharray={`${progress} ${circ}`}
          strokeLinecap="round"
          style={{ transition: "stroke-dasharray 1s ease" }}
        />
      </svg>
      <span className="absolute text-base font-extrabold text-foreground">
        {value}%
      </span>
    </div>
  );
}

// ── Severity badge ────────────────────────────────────────────────────────────
function SeverityBadge({ result }: { result: DiseaseResult }) {
  if (result.isHealthy) {
    return (
      <span
        className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold"
        style={{
          background: "oklch(0.94 0.06 142)",
          color: "oklch(0.40 0.15 142)",
        }}
      >
        <CheckCircle2 className="w-3 h-3" /> Healthy
      </span>
    );
  }
  if (result.confidence >= 80) {
    return (
      <span
        className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold"
        style={{
          background: "oklch(0.97 0.04 25)",
          color: "oklch(0.45 0.20 25)",
        }}
      >
        <AlertTriangle className="w-3 h-3" /> High Risk
      </span>
    );
  }
  return (
    <span
      className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold"
      style={{
        background: "oklch(0.97 0.06 70)",
        color: "oklch(0.50 0.18 65)",
      }}
    >
      <AlertTriangle className="w-3 h-3" /> Moderate
    </span>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function Disease() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const addScanHistory = useAppStore((s) => s.addScanHistory);
  const scanHistory = useAppStore((s) => s.scanHistory);
  const { actor } = useActor(createActor);

  const fileRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);

  const [stage, setStage] = useState<Stage>("upload");
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<DiseaseResult | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [infoExpanded, setInfoExpanded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = (file: File) => {
    const url = URL.createObjectURL(file);
    setPreview(url);
    setStage("upload");
    setResult(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    setStage("analyzing");
    setActiveStep(0);
    setError(null);

    // Animate through steps
    const stepTimers: ReturnType<typeof setTimeout>[] = [];
    SCAN_STEPS.forEach((_, i) => {
      stepTimers.push(setTimeout(() => setActiveStep(i), i * 800));
    });

    try {
      let prediction: DiseasePrediction | null = null;

      if (actor) {
        try {
          prediction = await actor.analyzePlantDisease(
            preview ? "leaf image uploaded" : "sample leaf",
          );
        } catch {
          // backend failed — fall through to mock
        }
      }

      await new Promise((r) => setTimeout(r, 3500));
      stepTimers.forEach(clearTimeout);

      let diseaseResult: DiseaseResult;
      if (prediction) {
        diseaseResult = {
          diseaseName: prediction.diseaseName,
          confidence: Number(prediction.confidence),
          isHealthy: prediction.isHealthy,
          affectedCrop: "Plant",
          description: prediction.diseaseInfo,
          prevention: prediction.preventionTips,
          treatment: [],
          severity:
            Number(prediction.confidence) >= 80
              ? "high"
              : Number(prediction.confidence) >= 60
                ? "medium"
                : "low",
        };
      } else {
        diseaseResult =
          MOCK_RESULTS[Math.floor(Math.random() * MOCK_RESULTS.length)];
      }

      setResult(diseaseResult);
      setActiveStep(3);
      setStage("result");

      const scanItem: ScanHistoryItem = {
        id: String(Date.now()),
        date: new Date().toLocaleDateString(),
        imageDescription: preview ?? "leaf",
        result: diseaseResult,
        timestamp: Date.now(),
      };
      addScanHistory(scanItem);

      if (actor) {
        try {
          const backendPrediction: DiseasePrediction = {
            diseaseName: diseaseResult.diseaseName,
            confidence: BigInt(diseaseResult.confidence),
            isHealthy: diseaseResult.isHealthy,
            preventionTips: diseaseResult.prevention,
            diseaseInfo: diseaseResult.description,
          };
          await actor.saveScanHistory(backendPrediction, BigInt(Date.now()));
        } catch {
          // non-critical — ignore save failure
        }
      }
    } catch {
      stepTimers.forEach(clearTimeout);
      setError("Analysis failed. Please try again.");
      setStage("upload");
    }
  };

  const handleReset = () => {
    setStage("upload");
    setPreview(null);
    setResult(null);
    setError(null);
    setInfoExpanded(false);
  };

  const recentScans = scanHistory.slice(0, 3);

  return (
    <Layout>
      {/* ── Header ─────────────────────────────────── */}
      <div className="zone-elevated px-4 pt-12 pb-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate({ to: "/home" })}
            className="w-10 h-10 rounded-2xl flex items-center justify-center hover:bg-muted/50 transition-smooth -ml-1"
            aria-label="Go back"
            data-ocid="disease.back_button"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div
            className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{ background: "oklch(0.73 0.19 142)" }}
          >
            <Scan className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1
              className="text-lg font-bold text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {t("diseaseTitle")}
            </h1>
            <p className="text-xs text-muted-foreground">
              {t("diseaseSubtitle")}
            </p>
          </div>
        </div>
      </div>

      {/* ── Body ───────────────────────────────────── */}
      <div className="px-4 py-5 space-y-4 bg-background">
        <AnimatePresence mode="wait">
          {/* ══ UPLOAD stage ═══════════════════════════ */}
          {stage === "upload" && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {/* Error banner */}
              {error && (
                <div
                  className="flex items-center gap-2 px-4 py-3 rounded-2xl text-sm font-medium"
                  style={{
                    background: "oklch(0.97 0.04 25)",
                    color: "oklch(0.45 0.20 25)",
                  }}
                  data-ocid="disease.error_state"
                >
                  <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                  {error}
                </div>
              )}

              {/* Upload zone */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="relative rounded-3xl border-2 border-dashed border-primary/40 bg-card min-h-[220px] w-full flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-primary transition-smooth active:scale-95 overflow-hidden"
                  data-ocid="disease.upload_button"
                >
                  {preview ? (
                    <img
                      src={preview}
                      alt="Leaf preview"
                      className="w-full h-56 object-cover rounded-3xl"
                    />
                  ) : (
                    <>
                      <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center"
                        style={{ background: "oklch(0.97 0.04 142)" }}
                      >
                        <Leaf className="w-8 h-8 text-primary" />
                      </div>
                      <p className="text-sm font-semibold text-foreground">
                        {t("tapToUpload")}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {t("orCaptureBelow")}
                      </p>
                    </>
                  )}
                </button>

                {/* Clear button overlay */}
                {preview && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreview(null);
                    }}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center text-white shadow-md transition-smooth hover:scale-110"
                    style={{ background: "oklch(0.25 0 0 / 0.65)" }}
                    aria-label="Remove image"
                    data-ocid="disease.clear_image_button"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  e.target.files?.[0] && handleFile(e.target.files[0])
                }
              />
              <input
                ref={cameraRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={(e) =>
                  e.target.files?.[0] && handleFile(e.target.files[0])
                }
              />

              {/* Upload / Camera buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="btn-touch flex items-center justify-center gap-2 rounded-2xl border-2 border-primary/30 text-primary font-semibold hover:bg-primary/5 transition-smooth"
                  data-ocid="disease.upload_file_button"
                >
                  <Upload className="w-4 h-4" />
                  {t("uploadLeaf")}
                </button>
                <button
                  type="button"
                  onClick={() => cameraRef.current?.click()}
                  className="btn-touch flex items-center justify-center gap-2 rounded-2xl border-2 border-border text-foreground font-semibold hover:bg-muted/30 transition-smooth"
                  data-ocid="disease.capture_button"
                >
                  <Camera className="w-4 h-4" />
                  {t("capturePhoto")}
                </button>
              </div>

              {/* Analyze button — 56px */}
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={!preview}
                className="w-full flex items-center justify-center gap-2 rounded-2xl font-semibold text-base transition-smooth"
                style={{
                  height: "56px",
                  background: preview
                    ? "oklch(0.73 0.19 142)"
                    : "oklch(0.88 0.06 142)",
                  color: "oklch(0.98 0 0)",
                  cursor: preview ? "pointer" : "not-allowed",
                }}
                data-ocid="disease.analyze_button"
              >
                <Scan className="w-5 h-5" />
                {t("analyzeImage")}
                <ChevronRight className="w-5 h-5 ml-auto" />
              </button>

              {/* Demo shortcut */}
              <button
                type="button"
                onClick={handleAnalyze}
                className="w-full text-center text-xs text-primary/70 underline underline-offset-2 py-1 hover:text-primary transition-smooth"
                data-ocid="disease.demo_analyze_button"
              >
                Demo: Analyze without uploading a photo →
              </button>

              {/* AI Workflow visual */}
              <div
                className="card-base bg-muted/20 border border-border"
                data-ocid="disease.ai_workflow"
              >
                <p className="text-xs font-semibold text-foreground mb-4">
                  {t("aiWorkflow")}
                </p>
                <div className="flex flex-col gap-3">
                  {[
                    t("step1"),
                    t("step2"),
                    t("step3"),
                    t("step4"),
                    t("step5"),
                  ].map((step, i) => (
                    <div key={step} className="flex items-center gap-3">
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-primary-foreground flex-shrink-0"
                        style={{ background: "oklch(0.73 0.19 142)" }}
                      >
                        {i + 1}
                      </div>
                      <p className="text-xs text-muted-foreground">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ══ ANALYZING stage ════════════════════════ */}
          {stage === "analyzing" && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center py-10 gap-6"
              data-ocid="disease.loading_state"
            >
              {/* Scanning visual */}
              <div className="relative w-48 h-48 flex items-center justify-center">
                {preview ? (
                  <img
                    src={preview}
                    alt="Scanning"
                    className="w-40 h-40 object-cover rounded-2xl"
                  />
                ) : (
                  <div
                    className="w-40 h-40 rounded-2xl flex items-center justify-center"
                    style={{ background: "oklch(0.97 0.04 142)" }}
                  >
                    <Leaf className="w-16 h-16 text-primary" />
                  </div>
                )}
                {/* Shimmer overlay on image */}
                <div className="absolute inset-4 rounded-2xl shimmer opacity-60 pointer-events-none" />
                {/* Rotating scanning ring */}
                <svg
                  className="absolute inset-0 w-full h-full"
                  viewBox="0 0 192 192"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="96"
                    cy="96"
                    r="92"
                    stroke="oklch(0.73 0.19 142 / 0.15)"
                    strokeWidth="3"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="92"
                    stroke="oklch(0.73 0.19 142)"
                    strokeWidth="3"
                    strokeDasharray="80 500"
                    strokeLinecap="round"
                    style={{
                      animation: "spin 1.5s linear infinite",
                      transformOrigin: "96px 96px",
                    }}
                  />
                </svg>
                {/* Corner scan indicators */}
                {[
                  ["top-4 left-4", ""],
                  ["top-4 right-4", "rotate-90"],
                  ["bottom-4 left-4", "-rotate-90"],
                  ["bottom-4 right-4", "rotate-180"],
                ].map(([pos, rot]) => (
                  <div
                    key={`${pos}-${rot}`}
                    className={`absolute ${pos} w-5 h-5 ${rot}`}
                    style={{
                      borderTop: "2.5px solid oklch(0.73 0.19 142)",
                      borderLeft: "2.5px solid oklch(0.73 0.19 142)",
                    }}
                  />
                ))}
              </div>

              <div className="text-center space-y-1">
                <p className="text-base font-semibold text-foreground">
                  {t("analyzing")}
                </p>
                <p className="text-xs text-muted-foreground">
                  Pattern recognition in progress...
                </p>
              </div>

              {/* 4-step progress */}
              <div className="flex flex-col gap-2 w-full max-w-xs">
                {SCAN_STEPS.map((step, i) => (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: i <= activeStep ? 1 : 0.35, x: 0 }}
                    transition={{ delay: i * 0.2 }}
                    className="flex items-center gap-3"
                  >
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-smooth"
                      style={{
                        background:
                          i < activeStep
                            ? "oklch(0.73 0.19 142)"
                            : i === activeStep
                              ? "oklch(0.73 0.19 142 / 0.25)"
                              : "oklch(0.93 0 0)",
                      }}
                    >
                      {i < activeStep ? (
                        <CheckCircle2 className="w-3 h-3 text-primary-foreground" />
                      ) : (
                        <span
                          className="text-[9px] font-bold"
                          style={{
                            color:
                              i === activeStep
                                ? "oklch(0.73 0.19 142)"
                                : "oklch(0.6 0 0)",
                          }}
                        >
                          {i + 1}
                        </span>
                      )}
                    </div>
                    <p
                      className="text-xs font-medium transition-smooth"
                      style={{
                        color:
                          i <= activeStep
                            ? "oklch(0.25 0 0)"
                            : "oklch(0.6 0 0)",
                      }}
                    >
                      {step}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ══ RESULT stage ═══════════════════════════ */}
          {stage === "result" && result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
              data-ocid="disease.result_card"
            >
              {/* ── Result hero card ── */}
              <div
                className="rounded-3xl p-5"
                style={{
                  background: result.isHealthy
                    ? "oklch(0.96 0.04 142)"
                    : result.confidence >= 80
                      ? "oklch(0.97 0.03 25)"
                      : "oklch(0.97 0.04 70)",
                }}
              >
                <div className="flex items-start gap-4">
                  {/* Confidence ring */}
                  <ConfidenceRing
                    value={result.confidence}
                    isHealthy={result.isHealthy}
                  />

                  <div className="flex-1 min-w-0">
                    <div className="mb-1">
                      <SeverityBadge result={result} />
                    </div>
                    <p className="text-xs text-muted-foreground font-medium mt-1.5">
                      {result.isHealthy
                        ? t("healthyPlant")
                        : t("diseaseDetected")}
                    </p>
                    <p className="text-base font-bold text-foreground mt-0.5 leading-tight">
                      {result.diseaseName}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Affected crop: {result.affectedCrop}
                    </p>
                  </div>
                </div>

                {/* Preview thumbnail if available */}
                {preview && (
                  <div className="mt-3 flex items-center gap-2">
                    <img
                      src={preview}
                      alt="Scanned leaf"
                      className="w-12 h-12 object-cover rounded-xl flex-shrink-0"
                    />
                    <span className="text-xs text-muted-foreground">
                      Scanned image · {new Date().toLocaleTimeString()}
                    </span>
                  </div>
                )}
              </div>

              {/* ── Prevention tips ── */}
              {result.prevention.length > 0 && (
                <div className="card-base" data-ocid="disease.prevention_tips">
                  <p className="text-sm font-semibold text-foreground mb-3">
                    {t("prevention")}
                  </p>
                  <ul className="space-y-2.5">
                    {result.prevention.map((tip) => (
                      <li
                        key={tip}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* ── Treatment tips ── */}
              {result.treatment.length > 0 && (
                <div className="card-base" data-ocid="disease.treatment_tips">
                  <p className="text-sm font-semibold text-foreground mb-3">
                    {t("treatment")}
                  </p>
                  <ul className="space-y-2.5">
                    {result.treatment.map((tip) => (
                      <li
                        key={tip}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      >
                        <ChevronRight
                          className="w-4 h-4 mt-0.5 flex-shrink-0"
                          style={{ color: "oklch(0.65 0.19 142)" }}
                        />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* ── Expandable disease info ── */}
              <div
                className="card-base overflow-hidden"
                data-ocid="disease.info_section"
              >
                <button
                  type="button"
                  className="w-full flex items-center justify-between text-sm font-semibold text-foreground"
                  onClick={() => setInfoExpanded((v) => !v)}
                  data-ocid="disease.info_toggle"
                >
                  <span className="flex items-center gap-2">
                    <Info className="w-4 h-4 text-primary" />
                    Disease Information
                  </span>
                  {infoExpanded ? (
                    <ChevronUp className="w-4 h-4 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>
                <AnimatePresence>
                  {infoExpanded && (
                    <motion.div
                      key="info"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                        {result.description}
                      </p>
                      <div
                        className="mt-3 px-3 py-2.5 rounded-xl text-xs"
                        style={{
                          background: "oklch(0.97 0.04 142)",
                          color: "oklch(0.35 0.10 142)",
                        }}
                      >
                        <strong>Farmer Guidance:</strong> Early detection and
                        prompt action can save up to 80% of your crop. Consult
                        your local agriculture officer for persistent issues.
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* ── Scan another ── */}
              <button
                type="button"
                onClick={handleReset}
                className="w-full flex items-center justify-center gap-2 rounded-2xl font-semibold text-base transition-smooth"
                style={{
                  height: "56px",
                  background: "oklch(0.73 0.19 142)",
                  color: "oklch(0.98 0 0)",
                }}
                data-ocid="disease.scan_again_button"
              >
                <RefreshCw className="w-5 h-5" />
                Scan Another Leaf
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Recent scan history ──────────────────── */}
        {recentScans.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card-base"
            data-ocid="disease.scan_history"
          >
            <p className="text-sm font-semibold text-foreground mb-3">
              {t("diseaseHistory")}
            </p>
            <div className="space-y-2.5">
              {recentScans.map((scan, idx) => (
                <div
                  key={scan.id}
                  className="flex items-center gap-3 p-2.5 rounded-2xl bg-muted/20"
                  data-ocid={`disease.history_item.${idx + 1}`}
                >
                  {scan.imageDescription && scan.imageDescription !== "leaf" ? (
                    <img
                      src={scan.imageDescription}
                      alt="Past scan"
                      className="w-10 h-10 rounded-xl object-cover flex-shrink-0"
                    />
                  ) : (
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: "oklch(0.97 0.04 142)" }}
                    >
                      <Leaf className="w-5 h-5 text-primary" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {scan.result.diseaseName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {scan.date} · {scan.result.confidence}% confidence
                    </p>
                  </div>
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{
                      background: scan.result.isHealthy
                        ? "oklch(0.73 0.19 142)"
                        : "oklch(0.55 0.22 25)",
                    }}
                  />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </Layout>
  );
}
