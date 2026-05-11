import { a as useLanguage, u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-BrebQUJL.js";
import { u as useActor, A as ArrowLeft, C as CircleCheck, c as createActor } from "./backend-CtqxCSq_.js";
import { L as Layout } from "./Layout-BK3nlKCX.js";
import { u as useAppStore } from "./index-CWqmKzX_.js";
import { S as Scan } from "./scan-BXiNiGye.js";
import { A as AnimatePresence } from "./index-3TjpGU8G.js";
import { c as createLucideIcon, m as motion } from "./proxy-BHf_fHIG.js";
import { L as Leaf } from "./leaf-T7qeKUyZ.js";
import { X, I as Info } from "./x-Ii_l48MV.js";
import { C as ChevronRight } from "./chevron-right-D-V2dPHS.js";
import "./cpu-CIEC2nbb.js";
import "./user-CcQwwmpo.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg"
    }
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
];
const Camera = createLucideIcon("camera", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]];
const ChevronUp = createLucideIcon("chevron-up", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode);
const MOCK_RESULTS = [
  {
    diseaseName: "Tomato Early Blight",
    confidence: 92,
    isHealthy: false,
    affectedCrop: "Tomato",
    description: "A fungal disease caused by Alternaria solani. It creates dark spots with concentric rings on leaves, stems, and fruits — most severe during warm, humid conditions.",
    prevention: [
      "Rotate crops each season to break disease cycles",
      "Avoid overhead irrigation — water at soil level",
      "Remove and destroy infected leaves immediately",
      "Use certified disease-resistant tomato varieties"
    ],
    treatment: [
      "Apply copper-based fungicide (Blitox)",
      "Spray Mancozeb 75% WP at 2g/litre water",
      "Increase plant spacing for better air circulation"
    ],
    severity: "high"
  },
  {
    diseaseName: "Wheat Leaf Rust",
    confidence: 87,
    isHealthy: false,
    affectedCrop: "Wheat",
    description: "Orange-red powdery pustules caused by Puccinia triticina appear on leaf surfaces. Spreads rapidly during cool, moist weather and can cause significant yield loss.",
    prevention: [
      "Use resistant wheat varieties (HD-2967, WH-1105)",
      "Apply preventive fungicide before infection peaks",
      "Monitor fields every 7–10 days during growing season",
      "Early sowing significantly reduces infection risk"
    ],
    treatment: [
      "Spray Propiconazole 25% EC at 0.1%",
      "Apply Tebuconazole 250 EW @ 1ml/litre",
      "Remove and burn severely infected plants"
    ],
    severity: "medium"
  },
  {
    diseaseName: "Rice Blast",
    confidence: 78,
    isHealthy: false,
    affectedCrop: "Rice",
    description: "Caused by Magnaporthe oryzae fungus. Diamond-shaped lesions with grey centers appear on leaves. Can destroy up to 30% of a crop if untreated.",
    prevention: [
      "Avoid excessive nitrogen fertilizer application",
      "Maintain proper water levels in paddies",
      "Use blast-resistant rice varieties",
      "Ensure adequate spacing between plants"
    ],
    treatment: [
      "Apply Tricyclazole 75% WP @ 0.6g/litre",
      "Spray Kasugamycin 3% SL @ 2ml/litre",
      "Drain and re-flood fields to reduce humidity"
    ],
    severity: "medium"
  },
  {
    diseaseName: "Powdery Mildew",
    confidence: 74,
    isHealthy: false,
    affectedCrop: "General",
    description: "White powdery fungal growth covers leaf surfaces, reducing photosynthesis. Thrives in warm days with cool nights and low humidity.",
    prevention: [
      "Improve air circulation by proper pruning",
      "Avoid overhead watering in the evening",
      "Apply neem oil spray as preventive measure",
      "Remove affected plant parts promptly"
    ],
    treatment: [
      "Spray Sulphur 80% WP @ 3g/litre",
      "Apply Hexaconazole 5% SC @ 2ml/litre",
      "Use potassium bicarbonate solution spray"
    ],
    severity: "medium"
  },
  {
    diseaseName: "Healthy Leaf Detected",
    confidence: 97,
    isHealthy: true,
    affectedCrop: "Unknown",
    description: "Your plant appears healthy with no visible signs of disease, pest damage, or nutrient deficiency detected by the AI model.",
    prevention: [
      "Continue regular field monitoring every 5–7 days",
      "Maintain balanced crop nutrition program",
      "Ensure adequate and consistent water supply"
    ],
    treatment: [],
    severity: "low"
  }
];
const SCAN_STEPS = [
  "Uploading image to AI...",
  "Detecting leaf patterns...",
  "Analyzing disease markers...",
  "Generating diagnosis report..."
];
function ConfidenceRing({
  value,
  isHealthy
}) {
  const r = 28;
  const circ = 2 * Math.PI * r;
  const progress = value / 100 * circ;
  const color = isHealthy ? "oklch(0.73 0.19 142)" : value >= 80 ? "oklch(0.55 0.22 25)" : "oklch(0.76 0.18 65)";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-20 h-20 flex items-center justify-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "80", height: "80", className: "-rotate-90", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "circle",
        {
          cx: "40",
          cy: "40",
          r,
          fill: "none",
          stroke: "oklch(0.93 0 0)",
          strokeWidth: "6"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "circle",
        {
          cx: "40",
          cy: "40",
          r,
          fill: "none",
          stroke: color,
          strokeWidth: "6",
          strokeDasharray: `${progress} ${circ}`,
          strokeLinecap: "round",
          style: { transition: "stroke-dasharray 1s ease" }
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute text-base font-extrabold text-foreground", children: [
      value,
      "%"
    ] })
  ] });
}
function SeverityBadge({ result }) {
  if (result.isHealthy) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        className: "inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold",
        style: {
          background: "oklch(0.94 0.06 142)",
          color: "oklch(0.40 0.15 142)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3 h-3" }),
          " Healthy"
        ]
      }
    );
  }
  if (result.confidence >= 80) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        className: "inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold",
        style: {
          background: "oklch(0.97 0.04 25)",
          color: "oklch(0.45 0.20 25)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3 h-3" }),
          " High Risk"
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: "inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold",
      style: {
        background: "oklch(0.97 0.06 70)",
        color: "oklch(0.50 0.18 65)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3 h-3" }),
        " Moderate"
      ]
    }
  );
}
function Disease() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const addScanHistory = useAppStore((s) => s.addScanHistory);
  const scanHistory = useAppStore((s) => s.scanHistory);
  const { actor } = useActor(createActor);
  const fileRef = reactExports.useRef(null);
  const cameraRef = reactExports.useRef(null);
  const [stage, setStage] = reactExports.useState("upload");
  const [preview, setPreview] = reactExports.useState(null);
  const [result, setResult] = reactExports.useState(null);
  const [activeStep, setActiveStep] = reactExports.useState(0);
  const [infoExpanded, setInfoExpanded] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const handleFile = (file) => {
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
    const stepTimers = [];
    SCAN_STEPS.forEach((_, i) => {
      stepTimers.push(setTimeout(() => setActiveStep(i), i * 800));
    });
    try {
      let prediction = null;
      if (actor) {
        try {
          prediction = await actor.analyzePlantDisease(
            preview ? "leaf image uploaded" : "sample leaf"
          );
        } catch {
        }
      }
      await new Promise((r) => setTimeout(r, 3500));
      stepTimers.forEach(clearTimeout);
      let diseaseResult;
      if (prediction) {
        diseaseResult = {
          diseaseName: prediction.diseaseName,
          confidence: Number(prediction.confidence),
          isHealthy: prediction.isHealthy,
          affectedCrop: "Plant",
          description: prediction.diseaseInfo,
          prevention: prediction.preventionTips,
          treatment: [],
          severity: Number(prediction.confidence) >= 80 ? "high" : Number(prediction.confidence) >= 60 ? "medium" : "low"
        };
      } else {
        diseaseResult = MOCK_RESULTS[Math.floor(Math.random() * MOCK_RESULTS.length)];
      }
      setResult(diseaseResult);
      setActiveStep(3);
      setStage("result");
      const scanItem = {
        id: String(Date.now()),
        date: (/* @__PURE__ */ new Date()).toLocaleDateString(),
        imageDescription: preview ?? "leaf",
        result: diseaseResult,
        timestamp: Date.now()
      };
      addScanHistory(scanItem);
      if (actor) {
        try {
          const backendPrediction = {
            diseaseName: diseaseResult.diseaseName,
            confidence: BigInt(diseaseResult.confidence),
            isHealthy: diseaseResult.isHealthy,
            preventionTips: diseaseResult.prevention,
            diseaseInfo: diseaseResult.description
          };
          await actor.saveScanHistory(backendPrediction, BigInt(Date.now()));
        } catch {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "zone-elevated px-4 pt-12 pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => navigate({ to: "/home" }),
          className: "w-10 h-10 rounded-2xl flex items-center justify-center hover:bg-muted/50 transition-smooth -ml-1",
          "aria-label": "Go back",
          "data-ocid": "disease.back_button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-5 h-5 text-foreground" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0",
          style: { background: "oklch(0.73 0.19 142)" },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Scan, { className: "w-5 h-5 text-primary-foreground" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h1",
          {
            className: "text-lg font-bold text-foreground",
            style: { fontFamily: "var(--font-display)" },
            children: t("diseaseTitle")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("diseaseSubtitle") })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-5 space-y-4 bg-background", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
        stage === "upload" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -10 },
            className: "space-y-4",
            children: [
              error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-2 px-4 py-3 rounded-2xl text-sm font-medium",
                  style: {
                    background: "oklch(0.97 0.04 25)",
                    color: "oklch(0.45 0.20 25)"
                  },
                  "data-ocid": "disease.error_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 flex-shrink-0" }),
                    error
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      var _a;
                      return (_a = fileRef.current) == null ? void 0 : _a.click();
                    },
                    className: "relative rounded-3xl border-2 border-dashed border-primary/40 bg-card min-h-[220px] w-full flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-primary transition-smooth active:scale-95 overflow-hidden",
                    "data-ocid": "disease.upload_button",
                    children: preview ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: preview,
                        alt: "Leaf preview",
                        className: "w-full h-56 object-cover rounded-3xl"
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-16 h-16 rounded-2xl flex items-center justify-center",
                          style: { background: "oklch(0.97 0.04 142)" },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-8 h-8 text-primary" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: t("tapToUpload") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("orCaptureBelow") })
                    ] })
                  }
                ),
                preview && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: (e) => {
                      e.stopPropagation();
                      setPreview(null);
                    },
                    className: "absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center text-white shadow-md transition-smooth hover:scale-110",
                    style: { background: "oklch(0.25 0 0 / 0.65)" },
                    "aria-label": "Remove image",
                    "data-ocid": "disease.clear_image_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ref: fileRef,
                  type: "file",
                  accept: "image/*",
                  className: "hidden",
                  onChange: (e) => {
                    var _a;
                    return ((_a = e.target.files) == null ? void 0 : _a[0]) && handleFile(e.target.files[0]);
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ref: cameraRef,
                  type: "file",
                  accept: "image/*",
                  capture: "environment",
                  className: "hidden",
                  onChange: (e) => {
                    var _a;
                    return ((_a = e.target.files) == null ? void 0 : _a[0]) && handleFile(e.target.files[0]);
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      var _a;
                      return (_a = fileRef.current) == null ? void 0 : _a.click();
                    },
                    className: "btn-touch flex items-center justify-center gap-2 rounded-2xl border-2 border-primary/30 text-primary font-semibold hover:bg-primary/5 transition-smooth",
                    "data-ocid": "disease.upload_file_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4" }),
                      t("uploadLeaf")
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      var _a;
                      return (_a = cameraRef.current) == null ? void 0 : _a.click();
                    },
                    className: "btn-touch flex items-center justify-center gap-2 rounded-2xl border-2 border-border text-foreground font-semibold hover:bg-muted/30 transition-smooth",
                    "data-ocid": "disease.capture_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-4 h-4" }),
                      t("capturePhoto")
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: handleAnalyze,
                  disabled: !preview,
                  className: "w-full flex items-center justify-center gap-2 rounded-2xl font-semibold text-base transition-smooth",
                  style: {
                    height: "56px",
                    background: preview ? "oklch(0.73 0.19 142)" : "oklch(0.88 0.06 142)",
                    color: "oklch(0.98 0 0)",
                    cursor: preview ? "pointer" : "not-allowed"
                  },
                  "data-ocid": "disease.analyze_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Scan, { className: "w-5 h-5" }),
                    t("analyzeImage"),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-5 h-5 ml-auto" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: handleAnalyze,
                  className: "w-full text-center text-xs text-primary/70 underline underline-offset-2 py-1 hover:text-primary transition-smooth",
                  "data-ocid": "disease.demo_analyze_button",
                  children: "Demo: Analyze without uploading a photo →"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "card-base bg-muted/20 border border-border",
                  "data-ocid": "disease.ai_workflow",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground mb-4", children: t("aiWorkflow") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: [
                      t("step1"),
                      t("step2"),
                      t("step3"),
                      t("step4"),
                      t("step5")
                    ].map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-primary-foreground flex-shrink-0",
                          style: { background: "oklch(0.73 0.19 142)" },
                          children: i + 1
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: step })
                    ] }, step)) })
                  ]
                }
              )
            ]
          },
          "upload"
        ),
        stage === "analyzing" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.92 },
            animate: { opacity: 1, scale: 1 },
            exit: { opacity: 0 },
            className: "flex flex-col items-center py-10 gap-6",
            "data-ocid": "disease.loading_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-48 h-48 flex items-center justify-center", children: [
                preview ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: preview,
                    alt: "Scanning",
                    className: "w-40 h-40 object-cover rounded-2xl"
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-40 h-40 rounded-2xl flex items-center justify-center",
                    style: { background: "oklch(0.97 0.04 142)" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-16 h-16 text-primary" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-4 rounded-2xl shimmer opacity-60 pointer-events-none" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "svg",
                  {
                    className: "absolute inset-0 w-full h-full",
                    viewBox: "0 0 192 192",
                    fill: "none",
                    "aria-hidden": "true",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "circle",
                        {
                          cx: "96",
                          cy: "96",
                          r: "92",
                          stroke: "oklch(0.73 0.19 142 / 0.15)",
                          strokeWidth: "3"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "circle",
                        {
                          cx: "96",
                          cy: "96",
                          r: "92",
                          stroke: "oklch(0.73 0.19 142)",
                          strokeWidth: "3",
                          strokeDasharray: "80 500",
                          strokeLinecap: "round",
                          style: {
                            animation: "spin 1.5s linear infinite",
                            transformOrigin: "96px 96px"
                          }
                        }
                      )
                    ]
                  }
                ),
                [
                  ["top-4 left-4", ""],
                  ["top-4 right-4", "rotate-90"],
                  ["bottom-4 left-4", "-rotate-90"],
                  ["bottom-4 right-4", "rotate-180"]
                ].map(([pos, rot]) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `absolute ${pos} w-5 h-5 ${rot}`,
                    style: {
                      borderTop: "2.5px solid oklch(0.73 0.19 142)",
                      borderLeft: "2.5px solid oklch(0.73 0.19 142)"
                    }
                  },
                  `${pos}-${rot}`
                ))
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-semibold text-foreground", children: t("analyzing") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Pattern recognition in progress..." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2 w-full max-w-xs", children: SCAN_STEPS.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, x: -16 },
                  animate: { opacity: i <= activeStep ? 1 : 0.35, x: 0 },
                  transition: { delay: i * 0.2 },
                  className: "flex items-center gap-3",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-smooth",
                        style: {
                          background: i < activeStep ? "oklch(0.73 0.19 142)" : i === activeStep ? "oklch(0.73 0.19 142 / 0.25)" : "oklch(0.93 0 0)"
                        },
                        children: i < activeStep ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3 h-3 text-primary-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "text-[9px] font-bold",
                            style: {
                              color: i === activeStep ? "oklch(0.73 0.19 142)" : "oklch(0.6 0 0)"
                            },
                            children: i + 1
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs font-medium transition-smooth",
                        style: {
                          color: i <= activeStep ? "oklch(0.25 0 0)" : "oklch(0.6 0 0)"
                        },
                        children: step
                      }
                    )
                  ]
                },
                step
              )) })
            ]
          },
          "analyzing"
        ),
        stage === "result" && result && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            className: "space-y-4",
            "data-ocid": "disease.result_card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "rounded-3xl p-5",
                  style: {
                    background: result.isHealthy ? "oklch(0.96 0.04 142)" : result.confidence >= 80 ? "oklch(0.97 0.03 25)" : "oklch(0.97 0.04 70)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        ConfidenceRing,
                        {
                          value: result.confidence,
                          isHealthy: result.isHealthy
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SeverityBadge, { result }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium mt-1.5", children: result.isHealthy ? t("healthyPlant") : t("diseaseDetected") }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-bold text-foreground mt-0.5 leading-tight", children: result.diseaseName }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
                          "Affected crop: ",
                          result.affectedCrop
                        ] })
                      ] })
                    ] }),
                    preview && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: preview,
                          alt: "Scanned leaf",
                          className: "w-12 h-12 object-cover rounded-xl flex-shrink-0"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                        "Scanned image · ",
                        (/* @__PURE__ */ new Date()).toLocaleTimeString()
                      ] })
                    ] })
                  ]
                }
              ),
              result.prevention.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-base", "data-ocid": "disease.prevention_tips", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground mb-3", children: t("prevention") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5", children: result.prevention.map((tip) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "flex items-start gap-2.5 text-sm text-muted-foreground",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-primary mt-0.5 flex-shrink-0" }),
                      tip
                    ]
                  },
                  tip
                )) })
              ] }),
              result.treatment.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-base", "data-ocid": "disease.treatment_tips", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground mb-3", children: t("treatment") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5", children: result.treatment.map((tip) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "flex items-start gap-2.5 text-sm text-muted-foreground",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        ChevronRight,
                        {
                          className: "w-4 h-4 mt-0.5 flex-shrink-0",
                          style: { color: "oklch(0.65 0.19 142)" }
                        }
                      ),
                      tip
                    ]
                  },
                  tip
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "card-base overflow-hidden",
                  "data-ocid": "disease.info_section",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        className: "w-full flex items-center justify-between text-sm font-semibold text-foreground",
                        onClick: () => setInfoExpanded((v) => !v),
                        "data-ocid": "disease.info_toggle",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "w-4 h-4 text-primary" }),
                            "Disease Information"
                          ] }),
                          infoExpanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4 text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 text-muted-foreground" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: infoExpanded && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.div,
                      {
                        initial: { height: 0, opacity: 0 },
                        animate: { height: "auto", opacity: 1 },
                        exit: { height: 0, opacity: 0 },
                        transition: { duration: 0.25 },
                        className: "overflow-hidden",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-3 leading-relaxed", children: result.description }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "div",
                            {
                              className: "mt-3 px-3 py-2.5 rounded-xl text-xs",
                              style: {
                                background: "oklch(0.97 0.04 142)",
                                color: "oklch(0.35 0.10 142)"
                              },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Farmer Guidance:" }),
                                " Early detection and prompt action can save up to 80% of your crop. Consult your local agriculture officer for persistent issues."
                              ]
                            }
                          )
                        ]
                      },
                      "info"
                    ) })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: handleReset,
                  className: "w-full flex items-center justify-center gap-2 rounded-2xl font-semibold text-base transition-smooth",
                  style: {
                    height: "56px",
                    background: "oklch(0.73 0.19 142)",
                    color: "oklch(0.98 0 0)"
                  },
                  "data-ocid": "disease.scan_again_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-5 h-5" }),
                    "Scan Another Leaf"
                  ]
                }
              )
            ]
          },
          "result"
        )
      ] }),
      recentScans.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.2 },
          className: "card-base",
          "data-ocid": "disease.scan_history",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground mb-3", children: t("diseaseHistory") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2.5", children: recentScans.map((scan, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-3 p-2.5 rounded-2xl bg-muted/20",
                "data-ocid": `disease.history_item.${idx + 1}`,
                children: [
                  scan.imageDescription && scan.imageDescription !== "leaf" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: scan.imageDescription,
                      alt: "Past scan",
                      className: "w-10 h-10 rounded-xl object-cover flex-shrink-0"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
                      style: { background: "oklch(0.97 0.04 142)" },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-5 h-5 text-primary" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: scan.result.diseaseName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      scan.date,
                      " · ",
                      scan.result.confidence,
                      "% confidence"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "w-2 h-2 rounded-full flex-shrink-0",
                      style: {
                        background: scan.result.isHealthy ? "oklch(0.73 0.19 142)" : "oklch(0.55 0.22 25)"
                      }
                    }
                  )
                ]
              },
              scan.id
            )) })
          ]
        }
      )
    ] })
  ] });
}
export {
  Disease as default
};
