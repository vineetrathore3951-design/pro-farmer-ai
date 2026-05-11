import { createActor } from "@/backend";
import type { CropRecommendation } from "@/backend.d.ts";
import { Layout } from "@/components/Layout";
import { useLanguage } from "@/context/LanguageContext";
import { useAppStore } from "@/store";
import type { CropHistoryItem, CropParams } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useRouter } from "@tanstack/react-router";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  CloudRain,
  Droplets,
  Sparkles,
  Thermometer,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { type CSSProperties, useState } from "react";

// ─── Mock fallback data ───────────────────────────────────────────────────────
const MOCK_KHARIF: CropRecommendation[] = [
  {
    cropName: "Rice",
    emoji: "🌾",
    suitabilityScore: 96n,
    reason:
      "Perfect for high rainfall, clay-heavy soils, and warm temperatures.",
    practices: [
      "Transplant 25-day-old seedlings in rows 20 cm apart",
      "Maintain 5 cm standing water in the field",
      "Apply zinc sulfate for better grain filling",
    ],
  },
  {
    cropName: "Maize",
    emoji: "🌽",
    suitabilityScore: 88n,
    reason:
      "Fast-growing crop suitable for medium rainfall and well-drained loamy soil.",
    practices: [
      "Use ridge and furrow planting method",
      "6–7 irrigations are needed through the season",
      "Intercrop with legumes to improve soil health",
    ],
  },
  {
    cropName: "Cotton",
    emoji: "🪴",
    suitabilityScore: 74n,
    reason: "Suitable for black soil with moderate to high temperatures.",
    practices: [
      "Space plants 60 × 90 cm for best yield",
      "Apply balanced NPK fertilizer at sowing",
      "Monitor for bollworm and use pheromone traps",
    ],
  },
];

const MOCK_DEFAULT: CropRecommendation[] = [
  {
    cropName: "Wheat",
    emoji: "🌾",
    suitabilityScore: 94n,
    reason:
      "Ideal for black/loamy soil with moderate rainfall and cool temperatures.",
    practices: [
      "Sow between Oct 20 – Nov 15 for best yield",
      "Apply 120 kg Nitrogen per hectare in splits",
      "Irrigate 4–6 times at critical growth stages",
    ],
  },
  {
    cropName: "Mustard",
    emoji: "🌻",
    suitabilityScore: 87n,
    reason:
      "Excellent for low-water conditions and well-drained sandy loam soil.",
    practices: [
      "Sow in rows 30 cm apart for optimal growth",
      "Requires only 2–3 light irrigations",
      "Harvest when 80% pods reach maturity",
    ],
  },
  {
    cropName: "Chickpea",
    emoji: "🫘",
    suitabilityScore: 79n,
    reason: "Drought-tolerant legume that naturally improves soil nitrogen.",
    practices: [
      "Avoid waterlogging — ensure good drainage",
      "Treat seeds with Rhizobium culture before sowing",
      "One pre-sowing irrigation is sufficient",
    ],
  },
];

// ─── Score helpers ────────────────────────────────────────────────────────────
function scoreColor(score: number): string {
  if (score >= 92) return "oklch(0.65 0.19 142)"; // green
  if (score >= 75) return "oklch(0.75 0.15 85)"; // amber
  return "oklch(0.65 0.22 35)"; // orange
}

function scoreBadgeStyle(score: number): React.CSSProperties {
  if (score >= 92)
    return {
      background: "oklch(0.94 0.06 142)",
      color: "oklch(0.35 0.15 142)",
    };
  if (score >= 75)
    return {
      background: "oklch(0.95 0.06 85)",
      color: "oklch(0.45 0.14 85)",
    };
  return {
    background: "oklch(0.95 0.06 35)",
    color: "oklch(0.45 0.18 35)",
  };
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function SegmentedControl({
  label,
  icon: Icon,
  options,
  value,
  onChange,
  ocid,
}: {
  label: string;
  icon: React.ElementType;
  options: { label: string; value: string }[];
  value: string;
  onChange: (v: string) => void;
  ocid: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5">
        <Icon className="w-4 h-4 text-primary" />
        <span className="text-sm font-medium text-foreground">{label}</span>
      </div>
      <div className="flex rounded-xl overflow-hidden border border-input">
        {options.map((opt, i) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            data-ocid={`${ocid}.${i + 1}`}
            className={[
              "flex-1 py-3 text-xs font-semibold transition-smooth",
              i !== 0 ? "border-l border-input" : "",
              value === opt.value
                ? "bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground hover:bg-muted/40",
            ].join(" ")}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function StyledSelect({
  label,
  icon: Icon,
  value,
  options,
  onChange,
  placeholder,
  ocid,
  error,
}: {
  label: string;
  icon: React.ElementType;
  value: string;
  options: string[];
  onChange: (v: string) => void;
  placeholder: string;
  ocid: string;
  error?: boolean;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5">
        <Icon className="w-4 h-4 text-primary" />
        <label htmlFor={ocid} className="text-sm font-medium text-foreground">
          {label}
        </label>
      </div>
      <select
        id={ocid}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        data-ocid={ocid}
        className={[
          "w-full rounded-xl border px-4 py-3.5 text-sm text-foreground",
          "bg-card focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-smooth",
          error ? "border-red-400 ring-1 ring-red-300" : "border-input",
        ].join(" ")}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {error && (
        <p className="text-xs text-red-500" data-ocid={`${ocid}.field_error`}>
          Please select {label.toLowerCase()}
        </p>
      )}
    </div>
  );
}

function WaterToggle({
  value,
  onChange,
}: {
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5">
        <Droplets className="w-4 h-4 text-primary" />
        <span className="text-sm font-medium text-foreground">
          Water Availability
        </span>
      </div>
      <div className="flex rounded-xl overflow-hidden border border-input">
        <button
          type="button"
          onClick={() => onChange(true)}
          data-ocid="crop.water_yes"
          className={[
            "flex-1 py-3 text-xs font-semibold transition-smooth",
            value
              ? "bg-primary text-primary-foreground"
              : "bg-card text-muted-foreground hover:bg-muted/40",
          ].join(" ")}
        >
          💧 Yes, Available
        </button>
        <button
          type="button"
          onClick={() => onChange(false)}
          data-ocid="crop.water_no"
          className={[
            "flex-1 py-3 text-xs font-semibold transition-smooth border-l border-input",
            !value
              ? "bg-primary text-primary-foreground"
              : "bg-card text-muted-foreground hover:bg-muted/40",
          ].join(" ")}
        >
          🚱 Rain-fed Only
        </button>
      </div>
    </div>
  );
}

function LoadingSteps() {
  const steps = [
    "Reading soil data…",
    "Checking seasonal patterns…",
    "Running AI crop model…",
    "Generating recommendations…",
  ];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="card-base space-y-4"
      data-ocid="crop.loading_state"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-primary animate-pulse" />
        </div>
        <div>
          <p className="text-sm font-bold text-foreground">Consulting AI…</p>
          <p className="text-xs text-muted-foreground">
            Analyzing your farm conditions
          </p>
        </div>
      </div>
      <div className="space-y-2">
        {steps.map((step, i) => (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.5 }}
            className="flex items-center gap-3"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.5 + 0.2 }}
            >
              <CheckCircle2 className="w-4 h-4 text-primary" />
            </motion.div>
            <div className="flex-1 h-6 rounded-lg shimmer" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function CropCard({
  crop,
  index,
}: {
  crop: CropRecommendation;
  index: number;
}) {
  const score = Number(crop.suitabilityScore);
  const borderColor = scoreColor(score);
  const badgeStyle = scoreBadgeStyle(score);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15 }}
      className="bg-card rounded-2xl shadow-md overflow-hidden"
      style={{ borderLeft: `4px solid ${borderColor}` }}
      data-ocid={`crop.result.${index + 1}`}
    >
      <div className="p-5 space-y-3">
        {/* Header row */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="text-3xl leading-none">{crop.emoji}</span>
            <div>
              <p className="text-base font-bold text-foreground">
                {crop.cropName}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {crop.reason}
              </p>
            </div>
          </div>
          <div
            className="px-3 py-1 rounded-full text-xs font-bold shrink-0"
            style={badgeStyle}
          >
            {score}%
          </div>
        </div>

        {/* Suitability bar */}
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: borderColor }}
            initial={{ width: 0 }}
            animate={{ width: `${score}%` }}
            transition={{
              delay: index * 0.15 + 0.3,
              duration: 0.9,
              ease: "easeOut",
            }}
          />
        </div>

        {/* Tips */}
        <div className="space-y-1.5 pt-1">
          <p className="text-xs font-semibold text-foreground">
            🌱 Farming Practices
          </p>
          {crop.practices.map((tip) => (
            <div key={tip} className="flex items-start gap-2">
              <ChevronRight className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
              <p className="text-xs text-muted-foreground">{tip}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function Crop() {
  const { t } = useLanguage();
  const router = useRouter();
  const addCropHistory = useAppStore((s) => s.addCropHistory);
  const cropHistory = useAppStore((s) => s.cropHistory);
  const { actor } = useActor(createActor);

  const [soilType, setSoilType] = useState("");
  const [season, setSeason] = useState("");
  const [rainfall, setRainfall] = useState("Medium");
  const [waterAvailable, setWaterAvailable] = useState(true);
  const [tempRange, setTempRange] = useState("Moderate 15-30°C");

  const [results, setResults] = useState<CropRecommendation[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({ soilType: false, season: false });
  const [showForm, setShowForm] = useState(true);

  const handleRecommend = async () => {
    const newErrors = {
      soilType: !soilType,
      season: !season,
    };
    setErrors(newErrors);
    if (newErrors.soilType || newErrors.season) return;

    setLoading(true);
    setResults(null);
    setShowForm(true);

    const params = {
      soilType,
      season,
      rainfall,
      waterAvailable,
      tempRange,
    };

    // Attempt backend call, fall back to mock
    await new Promise((r) => setTimeout(r, 2500));
    let crops: CropRecommendation[];
    try {
      if (!actor) throw new Error("no actor");
      crops = await actor.recommendCrop(params);
      if (!crops || crops.length === 0) throw new Error("empty");
    } catch {
      crops = season.toLowerCase().includes("kharif")
        ? MOCK_KHARIF
        : MOCK_DEFAULT;
    }

    setResults(crops);
    setLoading(false);

    // Persist history
    const historyParams: CropParams = {
      soilType,
      season,
      rainfall,
      waterAvailability: waterAvailable ? "Available" : "Rain-fed Only",
      temperature: tempRange,
      region: "",
    };

    // Map to frontend CropResult for store
    const item: CropHistoryItem = {
      id: String(Date.now()),
      date: new Date().toLocaleDateString("en-IN"),
      params: historyParams,
      results: crops.map((c) => ({
        cropName: c.cropName,
        cropNameHi: "",
        suitabilityScore: Number(c.suitabilityScore),
        reason: c.reason,
        season,
        waterNeeds: waterAvailable ? "medium" : "low",
        expectedYield: "",
        tips: c.practices,
      })),
      timestamp: Date.now(),
    };
    addCropHistory(item);

    // Save to backend (fire-and-forget)
    try {
      if (actor) {
        const backendResults = crops;
        actor
          .saveCropHistory(params, backendResults, BigInt(Date.now()))
          .catch(() => {});
      }
    } catch {
      // ignore
    }
  };

  const handleReset = () => {
    setSoilType("");
    setSeason("");
    setRainfall("Medium");
    setWaterAvailable(true);
    setTempRange("Moderate 15-30°C");
    setResults(null);
    setErrors({ soilType: false, season: false });
    setShowForm(true);
  };

  const recentHistory = cropHistory.slice(0, 3);

  return (
    <Layout>
      {/* ── Header ─────────────────────────────────────── */}
      <div className="zone-elevated px-5 pt-12 pb-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => router.history.back()}
          className="w-10 h-10 rounded-2xl flex items-center justify-center bg-muted/50 hover:bg-muted transition-smooth shrink-0"
          data-ocid="crop.back_button"
          aria-label={t("back")}
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center">
            <span className="text-xl">🌾</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground leading-tight">
              {t("cropTitle")}
            </h1>
            <p className="text-xs text-muted-foreground">
              AI-powered crop advisory
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 py-5 space-y-5 overflow-y-auto bg-background">
        {/* ── Form card ──────────────────────────────────── */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-base space-y-5"
              data-ocid="crop.form"
            >
              <div className="flex items-center gap-2 pb-1 border-b border-border">
                <Sparkles className="w-4 h-4 text-primary" />
                <p className="text-sm font-bold text-foreground">
                  Your Farm Details
                </p>
              </div>

              {/* Soil Type */}
              <StyledSelect
                label="Soil Type"
                icon={() => <span className="text-base">🌍</span>}
                value={soilType}
                options={[
                  "Black (Regur)",
                  "Loamy",
                  "Sandy Loam",
                  "Red Laterite",
                  "Alluvial",
                  "Clay",
                ]}
                onChange={setSoilType}
                placeholder="Select soil type…"
                ocid="crop.soil_select"
                error={errors.soilType}
              />

              {/* Season */}
              <StyledSelect
                label="Season"
                icon={CalendarDays}
                value={season}
                options={[
                  "Rabi (Nov-Mar)",
                  "Kharif (June-Oct)",
                  "Zaid / Summer (Mar-Jun)",
                ]}
                onChange={setSeason}
                placeholder="Select season…"
                ocid="crop.season_select"
                error={errors.season}
              />

              {/* Rainfall */}
              <SegmentedControl
                label="Rainfall Level"
                icon={CloudRain}
                options={[
                  { label: "🌤 Low", value: "Low" },
                  { label: "🌧 Medium", value: "Medium" },
                  { label: "⛈ High", value: "High" },
                ]}
                value={rainfall}
                onChange={setRainfall}
                ocid="crop.rainfall"
              />

              {/* Water Availability */}
              <WaterToggle
                value={waterAvailable}
                onChange={setWaterAvailable}
              />

              {/* Temperature */}
              <SegmentedControl
                label="Temperature Range"
                icon={Thermometer}
                options={[
                  { label: "❄️ Cold <15°C", value: "Cold <15°C" },
                  { label: "🌤 Moderate", value: "Moderate 15-30°C" },
                  { label: "🔥 Hot >30°C", value: "Hot >30°C" },
                ]}
                value={tempRange}
                onChange={setTempRange}
                ocid="crop.temp"
              />

              {/* Submit */}
              <button
                type="button"
                onClick={handleRecommend}
                disabled={loading}
                className="btn-touch btn-primary w-full rounded-2xl flex items-center justify-center gap-2 text-base"
                data-ocid="crop.recommend_button"
                style={{ minHeight: "56px" }}
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" />
                    Consulting AI…
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Get Crop Recommendations
                  </>
                )}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Loading steps ───────────────────────────────── */}
        <AnimatePresence>{loading && <LoadingSteps />}</AnimatePresence>

        {/* ── Results ─────────────────────────────────────── */}
        <AnimatePresence>
          {results && !loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
              data-ocid="crop.results"
            >
              {/* Results header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <h2 className="text-base font-bold text-foreground">
                    Top Recommendations
                  </h2>
                </div>
                <span className="text-xs text-muted-foreground">
                  {results.length} crops found
                </span>
              </div>

              {/* Result cards */}
              {results.map((crop, i) => (
                <CropCard key={crop.cropName} crop={crop} index={i} />
              ))}

              {/* Reset button */}
              <button
                type="button"
                onClick={handleReset}
                className="btn-secondary w-full rounded-2xl flex items-center justify-center gap-2"
                data-ocid="crop.reset_button"
                style={{ minHeight: "48px" }}
              >
                🔄 Try Different Inputs
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Past Recommendations ─────────────────────────── */}
        {recentHistory.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
            data-ocid="crop.history_section"
          >
            <h3 className="text-sm font-bold text-foreground">
              📋 Recent Recommendations
            </h3>
            <div className="space-y-2">
              {recentHistory.map((item, i) => (
                <div
                  key={item.id}
                  className="bg-card rounded-xl px-4 py-3 flex items-center justify-between shadow-sm border border-border"
                  data-ocid={`crop.history.item.${i + 1}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-base">
                        {item.results[0]?.cropName === "Rice"
                          ? "🌾"
                          : item.results[0]?.cropName === "Maize"
                            ? "🌽"
                            : "🌱"}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-foreground truncate">
                        {item.results
                          .slice(0, 2)
                          .map((r) => r.cropName)
                          .join(" · ")}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.params.soilType || "—"} · {item.date}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-primary shrink-0 ml-2">
                    {item.results[0]?.suitabilityScore}%
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Bottom spacer */}
        <div className="h-4" />
      </div>
    </Layout>
  );
}
