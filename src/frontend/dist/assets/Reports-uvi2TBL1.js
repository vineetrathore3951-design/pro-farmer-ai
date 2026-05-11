import { a as useLanguage, j as jsxRuntimeExports } from "./index-BrebQUJL.js";
import { L as Layout, C as ChartNoAxesColumn } from "./Layout-BK3nlKCX.js";
import { u as useAppStore } from "./index-CWqmKzX_.js";
import { u as ue } from "./index-7viXLm3F.js";
import { S as Scan } from "./scan-BXiNiGye.js";
import { S as Sprout } from "./sprout-DgWwdcTe.js";
import { c as createLucideIcon, m as motion } from "./proxy-BHf_fHIG.js";
import { T as TrendingUp } from "./trending-up-DiqgtpWm.js";
import { L as Leaf } from "./leaf-T7qeKUyZ.js";
import "./cpu-CIEC2nbb.js";
import "./user-CcQwwmpo.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode);
function getDayLabel(daysAgo) {
  const d = /* @__PURE__ */ new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toLocaleDateString("en", { weekday: "short" });
}
function buildWeeklyActivity(scanTs, cropTs) {
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = /* @__PURE__ */ new Date();
    d.setDate(d.getDate() - (6 - i));
    d.setHours(0, 0, 0, 0);
    return { start: d.getTime(), label: getDayLabel(6 - i) };
  });
  const dayMs = 864e5;
  const result = days.map(({ start, label }) => {
    const scans = scanTs.filter((t) => t >= start && t < start + dayMs).length;
    const crops = cropTs.filter((t) => t >= start && t < start + dayMs).length;
    return { day: label, scans, crops, max: 0 };
  });
  const maxVal = Math.max(...result.map((r) => r.scans + r.crops), 1);
  return result.map((r) => ({ ...r, max: maxVal }));
}
function Reports() {
  const { t } = useLanguage();
  const scanHistory = useAppStore((s) => s.scanHistory);
  const cropHistory = useAppStore((s) => s.cropHistory);
  scanHistory.filter((s) => s.result.isHealthy).length;
  const lastActivity = scanHistory.length > 0 || cropHistory.length > 0 ? (() => {
    const ts = [
      ...scanHistory.map((s) => s.timestamp),
      ...cropHistory.map((c) => c.timestamp)
    ];
    const latest = Math.max(...ts);
    return new Date(latest).toLocaleDateString("en", {
      day: "numeric",
      month: "short"
    });
  })() : "—";
  const weeklyData = buildWeeklyActivity(
    scanHistory.map((s) => s.timestamp),
    cropHistory.map((c) => c.timestamp)
  );
  const hasActivity = weeklyData.some((d) => d.scans + d.crops > 0);
  const stats = [
    {
      label: t("totalScans"),
      value: scanHistory.length,
      icon: Scan,
      color: "oklch(0.73 0.19 142)",
      bg: "oklch(0.97 0.04 142)"
    },
    {
      label: "Crop Recs",
      value: cropHistory.length,
      icon: Sprout,
      color: "oklch(0.65 0.2 90)",
      bg: "oklch(0.97 0.06 90)"
    },
    {
      label: "Last Activity",
      value: lastActivity,
      icon: Calendar,
      color: "oklch(0.6 0.15 250)",
      bg: "oklch(0.97 0.04 250)",
      isText: true
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "zone-elevated px-5 pt-12 pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-10 h-10 rounded-2xl flex items-center justify-center",
            style: { background: "oklch(0.97 0.04 142)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { className: "w-5 h-5 text-primary" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "text-lg font-bold text-foreground",
              style: { fontFamily: "var(--font-display)" },
              children: t("reportsTitle")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Your farming activity history" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => ue("Export Report — Coming Soon!", { icon: "📊" }),
          className: "flex items-center gap-1.5 px-3 py-2 rounded-xl border border-border text-xs font-medium text-muted-foreground hover:border-primary hover:text-primary transition-smooth",
          "data-ocid": "reports.export_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3.5 h-3.5" }),
            "Export"
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "px-4 py-5 space-y-5 bg-background",
        "data-ocid": "reports.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: stats.map(({ label, value, icon: Icon, color, bg, isText }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: i * 0.08 },
              className: "card-base flex flex-col items-center gap-1 py-4 px-2 text-center",
              "data-ocid": "reports.stat_card",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-8 h-8 rounded-xl flex items-center justify-center mb-1",
                    style: { background: bg },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4", style: { color } })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: [
                      "font-bold text-foreground leading-tight",
                      isText ? "text-sm" : "text-2xl"
                    ].join(" "),
                    children: value
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-tight", children: label })
              ]
            },
            label
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "reports.activity_chart", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-semibold text-foreground mb-3 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4 text-primary" }),
              "7-Day Activity"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-base", children: [
              !hasActivity ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2 py-6 text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { className: "w-8 h-8 text-muted-foreground/30" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "No activity yet — start scanning!" })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end justify-between gap-1.5 h-24", children: weeklyData.map((d) => {
                const total = d.scans + d.crops;
                const heightPct = total > 0 ? Math.max(12, total / d.max * 100) : 4;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex-1 flex flex-col items-center gap-1",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full flex flex-col justify-end h-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-full rounded-t-md transition-all duration-500",
                          style: {
                            height: `${heightPct}%`,
                            background: total > 0 ? "oklch(0.73 0.19 142)" : "oklch(0.93 0 0)"
                          }
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: d.day })
                    ]
                  },
                  d.day
                );
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mt-3 pt-3 border-t border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-2.5 h-2.5 rounded-sm",
                      style: { background: "oklch(0.73 0.19 142)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Scans" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-2.5 h-2.5 rounded-sm",
                      style: { background: "oklch(0.65 0.2 90)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Crop Recs" })
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "reports.disease_history", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-semibold text-foreground mb-3 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Scan, { className: "w-4 h-4 text-primary" }),
              t("diseaseHistory"),
              scanHistory.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "ml-auto text-xs font-medium px-2 py-0.5 rounded-full text-primary-foreground",
                  style: { background: "oklch(0.73 0.19 142)" },
                  children: scanHistory.length
                }
              )
            ] }),
            scanHistory.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "card-base flex flex-col items-center gap-3 py-10 text-center",
                "data-ocid": "reports.disease_empty_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-16 h-16 rounded-2xl flex items-center justify-center",
                      style: { background: "oklch(0.97 0.04 142)" },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-8 h-8 text-primary opacity-40" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: t("noScansYet") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("noScansDesc") })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: scanHistory.slice(0, 10).map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, x: -10 },
                animate: { opacity: 1, x: 0 },
                transition: { delay: i * 0.05 },
                className: "card-base flex items-center gap-3 py-3 px-4",
                "data-ocid": `reports.scan.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0",
                      style: {
                        background: item.result.isHealthy ? "oklch(0.97 0.04 142)" : "oklch(0.98 0.02 25)"
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Leaf,
                        {
                          className: "w-4 h-4",
                          style: {
                            color: item.result.isHealthy ? "oklch(0.73 0.19 142)" : "oklch(0.55 0.22 25)"
                          }
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: item.result.diseaseName }),
                      item.result.isHealthy && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "flex-shrink-0 text-[10px] font-semibold px-1.5 py-0.5 rounded-full",
                          style: {
                            background: "oklch(0.97 0.04 142)",
                            color: "oklch(0.73 0.19 142)"
                          },
                          children: "✓ Healthy"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-0.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 text-muted-foreground" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: item.date })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right flex-shrink-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "p",
                      {
                        className: "text-sm font-bold",
                        style: {
                          color: item.result.isHealthy ? "oklch(0.73 0.19 142)" : "oklch(0.55 0.22 25)"
                        },
                        children: [
                          item.result.confidence,
                          "%"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "confidence" })
                  ] })
                ]
              },
              item.id
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "reports.crop_history", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-semibold text-foreground mb-3 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Sprout, { className: "w-4 h-4 text-primary" }),
              t("cropHistory"),
              cropHistory.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "ml-auto text-xs font-medium px-2 py-0.5 rounded-full text-primary-foreground",
                  style: { background: "oklch(0.65 0.2 90)" },
                  children: cropHistory.length
                }
              )
            ] }),
            cropHistory.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "card-base flex flex-col items-center gap-3 py-10 text-center",
                "data-ocid": "reports.crop_empty_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-16 h-16 rounded-2xl flex items-center justify-center",
                      style: { background: "oklch(0.97 0.06 90)" },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Sprout,
                        {
                          className: "w-8 h-8 opacity-40",
                          style: { color: "oklch(0.65 0.2 90)" }
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: t("noCropYet") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("noCropDesc") })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: cropHistory.slice(0, 10).map((item, i) => {
              var _a;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, x: -10 },
                  animate: { opacity: 1, x: 0 },
                  transition: { delay: i * 0.05 },
                  className: "card-base flex items-center gap-3 py-3 px-4",
                  "data-ocid": `reports.crop.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-lg",
                        style: { background: "oklch(0.97 0.06 90)" },
                        children: "🌾"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground truncate", children: [
                        ((_a = item.results[0]) == null ? void 0 : _a.cropName) ?? "—",
                        item.results.length > 1 && ` +${item.results.length - 1} more`
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-0.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "text-[10px] px-1.5 py-0.5 rounded-md font-medium",
                            style: {
                              background: "oklch(0.97 0.06 90)",
                              color: "oklch(0.5 0.18 90)"
                            },
                            children: item.params.soilType
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "text-[10px] px-1.5 py-0.5 rounded-md font-medium",
                            style: {
                              background: "oklch(0.97 0.04 142)",
                              color: "oklch(0.4 0.15 142)"
                            },
                            children: item.params.season
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 text-muted-foreground" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: item.date })
                    ] })
                  ]
                },
                item.id
              );
            }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground pb-2", children: [
            "© ",
            (/* @__PURE__ */ new Date()).getFullYear(),
            ".",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
                target: "_blank",
                rel: "noreferrer",
                className: "hover:text-primary transition-smooth",
                children: "Built with love using caffeine.ai"
              }
            )
          ] })
        ]
      }
    )
  ] });
}
export {
  Reports as default
};
