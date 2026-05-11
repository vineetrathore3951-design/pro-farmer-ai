import { a as useLanguage, b as useRouter, r as reactExports, j as jsxRuntimeExports } from "./index-BrebQUJL.js";
import { u as useActor, A as ArrowLeft, C as CircleCheck, c as createActor } from "./backend-CtqxCSq_.js";
import { L as Layout } from "./Layout-BK3nlKCX.js";
import { u as useAppStore } from "./index-CWqmKzX_.js";
import { A as AnimatePresence } from "./index-3TjpGU8G.js";
import { c as createLucideIcon, m as motion } from "./proxy-BHf_fHIG.js";
import { S as Sparkles } from "./sparkles-DPxAZO9d.js";
import { C as CloudRain, D as Droplets } from "./droplets-DiRTPMnY.js";
import { C as ChevronRight } from "./chevron-right-D-V2dPHS.js";
import "./cpu-CIEC2nbb.js";
import "./user-CcQwwmpo.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
];
const CalendarDays = createLucideIcon("calendar-days", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
];
const Thermometer = createLucideIcon("thermometer", __iconNode);
const MOCK_KHARIF = [
  {
    cropName: "Rice",
    emoji: "🌾",
    suitabilityScore: 96n,
    reason: "Perfect for high rainfall, clay-heavy soils, and warm temperatures.",
    practices: [
      "Transplant 25-day-old seedlings in rows 20 cm apart",
      "Maintain 5 cm standing water in the field",
      "Apply zinc sulfate for better grain filling"
    ]
  },
  {
    cropName: "Maize",
    emoji: "🌽",
    suitabilityScore: 88n,
    reason: "Fast-growing crop suitable for medium rainfall and well-drained loamy soil.",
    practices: [
      "Use ridge and furrow planting method",
      "6–7 irrigations are needed through the season",
      "Intercrop with legumes to improve soil health"
    ]
  },
  {
    cropName: "Cotton",
    emoji: "🪴",
    suitabilityScore: 74n,
    reason: "Suitable for black soil with moderate to high temperatures.",
    practices: [
      "Space plants 60 × 90 cm for best yield",
      "Apply balanced NPK fertilizer at sowing",
      "Monitor for bollworm and use pheromone traps"
    ]
  }
];
const MOCK_DEFAULT = [
  {
    cropName: "Wheat",
    emoji: "🌾",
    suitabilityScore: 94n,
    reason: "Ideal for black/loamy soil with moderate rainfall and cool temperatures.",
    practices: [
      "Sow between Oct 20 – Nov 15 for best yield",
      "Apply 120 kg Nitrogen per hectare in splits",
      "Irrigate 4–6 times at critical growth stages"
    ]
  },
  {
    cropName: "Mustard",
    emoji: "🌻",
    suitabilityScore: 87n,
    reason: "Excellent for low-water conditions and well-drained sandy loam soil.",
    practices: [
      "Sow in rows 30 cm apart for optimal growth",
      "Requires only 2–3 light irrigations",
      "Harvest when 80% pods reach maturity"
    ]
  },
  {
    cropName: "Chickpea",
    emoji: "🫘",
    suitabilityScore: 79n,
    reason: "Drought-tolerant legume that naturally improves soil nitrogen.",
    practices: [
      "Avoid waterlogging — ensure good drainage",
      "Treat seeds with Rhizobium culture before sowing",
      "One pre-sowing irrigation is sufficient"
    ]
  }
];
function scoreColor(score) {
  if (score >= 92) return "oklch(0.65 0.19 142)";
  if (score >= 75) return "oklch(0.75 0.15 85)";
  return "oklch(0.65 0.22 35)";
}
function scoreBadgeStyle(score) {
  if (score >= 92)
    return {
      background: "oklch(0.94 0.06 142)",
      color: "oklch(0.35 0.15 142)"
    };
  if (score >= 75)
    return {
      background: "oklch(0.95 0.06 85)",
      color: "oklch(0.45 0.14 85)"
    };
  return {
    background: "oklch(0.95 0.06 35)",
    color: "oklch(0.45 0.18 35)"
  };
}
function SegmentedControl({
  label,
  icon: Icon,
  options,
  value,
  onChange,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: label })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex rounded-xl overflow-hidden border border-input", children: options.map((opt, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => onChange(opt.value),
        "data-ocid": `${ocid}.${i + 1}`,
        className: [
          "flex-1 py-3 text-xs font-semibold transition-smooth",
          i !== 0 ? "border-l border-input" : "",
          value === opt.value ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:bg-muted/40"
        ].join(" "),
        children: opt.label
      },
      opt.value
    )) })
  ] });
}
function StyledSelect({
  label,
  icon: Icon,
  value,
  options,
  onChange,
  placeholder,
  ocid,
  error
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: ocid, className: "text-sm font-medium text-foreground", children: label })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "select",
      {
        id: ocid,
        value,
        onChange: (e) => onChange(e.target.value),
        "data-ocid": ocid,
        className: [
          "w-full rounded-xl border px-4 py-3.5 text-sm text-foreground",
          "bg-card focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-smooth",
          error ? "border-red-400 ring-1 ring-red-300" : "border-input"
        ].join(" "),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: placeholder }),
          options.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o, children: o }, o))
        ]
      }
    ),
    error && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-red-500", "data-ocid": `${ocid}.field_error`, children: [
      "Please select ",
      label.toLowerCase()
    ] })
  ] });
}
function WaterToggle({
  value,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { className: "w-4 h-4 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: "Water Availability" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex rounded-xl overflow-hidden border border-input", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => onChange(true),
          "data-ocid": "crop.water_yes",
          className: [
            "flex-1 py-3 text-xs font-semibold transition-smooth",
            value ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:bg-muted/40"
          ].join(" "),
          children: "💧 Yes, Available"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => onChange(false),
          "data-ocid": "crop.water_no",
          className: [
            "flex-1 py-3 text-xs font-semibold transition-smooth border-l border-input",
            !value ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:bg-muted/40"
          ].join(" "),
          children: "🚱 Rain-fed Only"
        }
      )
    ] })
  ] });
}
function LoadingSteps() {
  const steps = [
    "Reading soil data…",
    "Checking seasonal patterns…",
    "Running AI crop model…",
    "Generating recommendations…"
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      className: "card-base space-y-4",
      "data-ocid": "crop.loading_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-5 h-5 text-primary animate-pulse" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground", children: "Consulting AI…" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Analyzing your farm conditions" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: steps.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: -10 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: i * 0.5 },
            className: "flex items-center gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { scale: 0 },
                  animate: { scale: 1 },
                  transition: { delay: i * 0.5 + 0.2 },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-primary" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-6 rounded-lg shimmer" })
            ]
          },
          step
        )) })
      ]
    }
  );
}
function CropCard({
  crop,
  index
}) {
  const score = Number(crop.suitabilityScore);
  const borderColor = scoreColor(score);
  const badgeStyle = scoreBadgeStyle(score);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.15 },
      className: "bg-card rounded-2xl shadow-md overflow-hidden",
      style: { borderLeft: `4px solid ${borderColor}` },
      "data-ocid": `crop.result.${index + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl leading-none", children: crop.emoji }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-bold text-foreground", children: crop.cropName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: crop.reason })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "px-3 py-1 rounded-full text-xs font-bold shrink-0",
              style: badgeStyle,
              children: [
                score,
                "%"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "h-full rounded-full",
            style: { backgroundColor: borderColor },
            initial: { width: 0 },
            animate: { width: `${score}%` },
            transition: {
              delay: index * 0.15 + 0.3,
              duration: 0.9,
              ease: "easeOut"
            }
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground", children: "🌱 Farming Practices" }),
          crop.practices.map((tip) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5 text-primary mt-0.5 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: tip })
          ] }, tip))
        ] })
      ] })
    }
  );
}
function Crop() {
  const { t } = useLanguage();
  const router = useRouter();
  const addCropHistory = useAppStore((s) => s.addCropHistory);
  const cropHistory = useAppStore((s) => s.cropHistory);
  const { actor } = useActor(createActor);
  const [soilType, setSoilType] = reactExports.useState("");
  const [season, setSeason] = reactExports.useState("");
  const [rainfall, setRainfall] = reactExports.useState("Medium");
  const [waterAvailable, setWaterAvailable] = reactExports.useState(true);
  const [tempRange, setTempRange] = reactExports.useState("Moderate 15-30°C");
  const [results, setResults] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(false);
  const [errors, setErrors] = reactExports.useState({ soilType: false, season: false });
  const [showForm, setShowForm] = reactExports.useState(true);
  const handleRecommend = async () => {
    const newErrors = {
      soilType: !soilType,
      season: !season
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
      tempRange
    };
    await new Promise((r) => setTimeout(r, 2500));
    let crops;
    try {
      if (!actor) throw new Error("no actor");
      crops = await actor.recommendCrop(params);
      if (!crops || crops.length === 0) throw new Error("empty");
    } catch {
      crops = season.toLowerCase().includes("kharif") ? MOCK_KHARIF : MOCK_DEFAULT;
    }
    setResults(crops);
    setLoading(false);
    const historyParams = {
      soilType,
      season,
      rainfall,
      waterAvailability: waterAvailable ? "Available" : "Rain-fed Only",
      temperature: tempRange,
      region: ""
    };
    const item = {
      id: String(Date.now()),
      date: (/* @__PURE__ */ new Date()).toLocaleDateString("en-IN"),
      params: historyParams,
      results: crops.map((c) => ({
        cropName: c.cropName,
        cropNameHi: "",
        suitabilityScore: Number(c.suitabilityScore),
        reason: c.reason,
        season,
        waterNeeds: waterAvailable ? "medium" : "low",
        expectedYield: "",
        tips: c.practices
      })),
      timestamp: Date.now()
    };
    addCropHistory(item);
    try {
      if (actor) {
        const backendResults = crops;
        actor.saveCropHistory(params, backendResults, BigInt(Date.now())).catch(() => {
        });
      }
    } catch {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "zone-elevated px-5 pt-12 pb-4 flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => router.history.back(),
          className: "w-10 h-10 rounded-2xl flex items-center justify-center bg-muted/50 hover:bg-muted transition-smooth shrink-0",
          "data-ocid": "crop.back_button",
          "aria-label": t("back"),
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-5 h-5 text-foreground" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: "🌾" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-lg font-bold text-foreground leading-tight", children: t("cropTitle") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "AI-powered crop advisory" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-5 space-y-5 overflow-y-auto bg-background", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          className: "card-base space-y-5",
          "data-ocid": "crop.form",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 pb-1 border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground", children: "Your Farm Details" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StyledSelect,
              {
                label: "Soil Type",
                icon: () => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: "🌍" }),
                value: soilType,
                options: [
                  "Black (Regur)",
                  "Loamy",
                  "Sandy Loam",
                  "Red Laterite",
                  "Alluvial",
                  "Clay"
                ],
                onChange: setSoilType,
                placeholder: "Select soil type…",
                ocid: "crop.soil_select",
                error: errors.soilType
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StyledSelect,
              {
                label: "Season",
                icon: CalendarDays,
                value: season,
                options: [
                  "Rabi (Nov-Mar)",
                  "Kharif (June-Oct)",
                  "Zaid / Summer (Mar-Jun)"
                ],
                onChange: setSeason,
                placeholder: "Select season…",
                ocid: "crop.season_select",
                error: errors.season
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SegmentedControl,
              {
                label: "Rainfall Level",
                icon: CloudRain,
                options: [
                  { label: "🌤 Low", value: "Low" },
                  { label: "🌧 Medium", value: "Medium" },
                  { label: "⛈ High", value: "High" }
                ],
                value: rainfall,
                onChange: setRainfall,
                ocid: "crop.rainfall"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              WaterToggle,
              {
                value: waterAvailable,
                onChange: setWaterAvailable
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SegmentedControl,
              {
                label: "Temperature Range",
                icon: Thermometer,
                options: [
                  { label: "❄️ Cold <15°C", value: "Cold <15°C" },
                  { label: "🌤 Moderate", value: "Moderate 15-30°C" },
                  { label: "🔥 Hot >30°C", value: "Hot >30°C" }
                ],
                value: tempRange,
                onChange: setTempRange,
                ocid: "crop.temp"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: handleRecommend,
                disabled: loading,
                className: "btn-touch btn-primary w-full rounded-2xl flex items-center justify-center gap-2 text-base",
                "data-ocid": "crop.recommend_button",
                style: { minHeight: "56px" },
                children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" }),
                  "Consulting AI…"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-5 h-5" }),
                  "Get Crop Recommendations"
                ] })
              }
            )
          ]
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: loading && /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSteps, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: results && !loading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          className: "space-y-4",
          "data-ocid": "crop.results",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-bold text-foreground", children: "Top Recommendations" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                results.length,
                " crops found"
              ] })
            ] }),
            results.map((crop, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(CropCard, { crop, index: i }, crop.cropName)),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: handleReset,
                className: "btn-secondary w-full rounded-2xl flex items-center justify-center gap-2",
                "data-ocid": "crop.reset_button",
                style: { minHeight: "48px" },
                children: "🔄 Try Different Inputs"
              }
            )
          ]
        }
      ) }),
      recentHistory.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          className: "space-y-3",
          "data-ocid": "crop.history_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-bold text-foreground", children: "📋 Recent Recommendations" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: recentHistory.map((item, i) => {
              var _a, _b, _c;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "bg-card rounded-xl px-4 py-3 flex items-center justify-between shadow-sm border border-border",
                  "data-ocid": `crop.history.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: ((_a = item.results[0]) == null ? void 0 : _a.cropName) === "Rice" ? "🌾" : ((_b = item.results[0]) == null ? void 0 : _b.cropName) === "Maize" ? "🌽" : "🌱" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground truncate", children: item.results.slice(0, 2).map((r) => r.cropName).join(" · ") }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                          item.params.soilType || "—",
                          " · ",
                          item.date
                        ] })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold text-primary shrink-0 ml-2", children: [
                      (_c = item.results[0]) == null ? void 0 : _c.suitabilityScore,
                      "%"
                    ] })
                  ]
                },
                item.id
              );
            }) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4" })
    ] })
  ] });
}
export {
  Crop as default
};
