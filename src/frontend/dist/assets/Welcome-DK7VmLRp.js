import { u as useNavigate, a as useLanguage, r as reactExports, j as jsxRuntimeExports } from "./index-BrebQUJL.js";
import { u as useAppStore } from "./index-CWqmKzX_.js";
import { c as createLucideIcon, m as motion } from "./proxy-BHf_fHIG.js";
import { G as Globe } from "./globe-D2AYnVoj.js";
import { L as Leaf } from "./leaf-T7qeKUyZ.js";
import { S as Sparkles } from "./sparkles-DPxAZO9d.js";
import { U as User } from "./user-CcQwwmpo.js";
import { W as Wheat } from "./wheat-Dcz6PGwn.js";
import { Z as Zap } from "./zap-CJeZRtxi.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m10 17 5-5-5-5", key: "1bsop3" }],
  ["path", { d: "M15 12H3", key: "6jk70r" }],
  ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }]
];
const LogIn = createLucideIcon("log-in", __iconNode);
function FeatureCard({ icon, title, desc, delay }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "flex flex-col items-center gap-2 p-3 rounded-2xl text-center",
      style: { background: "oklch(0.73 0.19 142 / 0.08)" },
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { delay, duration: 0.45 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-10 h-10 rounded-xl flex items-center justify-center",
            style: { background: "oklch(0.73 0.19 142 / 0.15)" },
            children: icon
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground leading-tight", children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-tight", children: desc })
      ]
    }
  );
}
const FEATURE_CARDS_EN = [
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-5 h-5 text-primary" }),
    title: "AI Detection",
    desc: "Instant plant disease diagnosis"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wheat, { className: "w-5 h-5 text-primary" }),
    title: "Crop Advice",
    desc: "Best crops for your soil & season"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5 text-primary" }),
    title: "Free to Use",
    desc: "No cost, no subscription needed"
  }
];
const FEATURE_CARDS_HI = [
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-5 h-5 text-primary" }),
    title: "AI पहचान",
    desc: "तत्काल पौध रोग निदान"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wheat, { className: "w-5 h-5 text-primary" }),
    title: "फसल सलाह",
    desc: "आपकी मिट्टी के लिए सर्वोत्तम फसल"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5 text-primary" }),
    title: "निःशुल्क",
    desc: "कोई शुल्क नहीं, कोई सदस्यता नहीं"
  }
];
function Welcome() {
  const navigate = useNavigate();
  const { t, language, setLanguage } = useLanguage();
  const setCurrentUser = useAppStore((s) => s.setCurrentUser);
  const [loading, setLoading] = reactExports.useState(false);
  const featureCards = language === "hi" ? FEATURE_CARDS_HI : FEATURE_CARDS_EN;
  const handleGuest = () => {
    setLoading(true);
    setCurrentUser({ name: "किसान मित्र", isGuest: true });
    setTimeout(() => navigate({ to: "/home" }), 400);
  };
  const handleLogin = () => {
    setLoading(true);
    setCurrentUser({ name: "Farmer", isGuest: false });
    setTimeout(() => navigate({ to: "/home" }), 400);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen flex flex-col bg-background",
      "data-ocid": "welcome.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative overflow-hidden px-6 pt-10 pb-10 flex flex-col items-center text-center",
            style: {
              background: "linear-gradient(160deg, oklch(0.35 0.18 145) 0%, oklch(0.45 0.18 142) 60%, oklch(0.55 0.17 140) 100%)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute top-[-50px] right-[-50px] w-48 h-48 rounded-full opacity-20",
                  style: { background: "oklch(0.8 0.16 142)" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute bottom-[-30px] left-[-30px] w-36 h-36 rounded-full opacity-15",
                  style: { background: "oklch(0.85 0.14 80)" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  className: "absolute top-4 right-4 flex items-center gap-1 rounded-full p-1",
                  style: { background: "oklch(0.98 0 0 / 0.12)" },
                  initial: { opacity: 0, x: 20 },
                  animate: { opacity: 1, x: 0 },
                  transition: { delay: 0.3 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Globe,
                      {
                        className: "w-3.5 h-3.5 ml-1.5",
                        style: { color: "oklch(0.9 0 0)" }
                      }
                    ),
                    ["en", "hi"].map((lang) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setLanguage(lang),
                        className: "px-3 py-1 rounded-full text-xs font-medium transition-smooth",
                        style: {
                          background: language === lang ? "oklch(0.98 0 0)" : "transparent",
                          color: language === lang ? "oklch(0.3 0.15 142)" : "oklch(0.88 0 0)"
                        },
                        "data-ocid": `welcome.lang_${lang}`,
                        children: lang === "en" ? "EN" : "हिंदी"
                      },
                      lang
                    ))
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  className: "relative z-10 flex flex-col items-center gap-5",
                  initial: { opacity: 0, y: 25 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.65, ease: "easeOut" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-20 h-20 rounded-3xl flex items-center justify-center shadow-xl",
                        style: { background: "oklch(0.55 0.2 142 / 0.6)" },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-11 h-11", style: { color: "oklch(0.98 0 0)" } })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Sparkles,
                          {
                            className: "w-4 h-4",
                            style: { color: "oklch(0.88 0.18 80)" }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "text-xs font-semibold tracking-wider uppercase",
                            style: { color: "oklch(0.88 0.18 80)" },
                            children: "Pro Farmer AI"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Sparkles,
                          {
                            className: "w-4 h-4",
                            style: { color: "oklch(0.88 0.18 80)" }
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "h1",
                        {
                          className: "text-2xl font-bold leading-tight",
                          style: {
                            color: "oklch(0.98 0 0)",
                            fontFamily: "var(--font-display)"
                          },
                          children: language === "hi" ? "नमस्ते, किसान मित्र!" : "Welcome, Farmer Friend!"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", style: { color: "oklch(0.85 0.05 142)" }, children: t("welcomeSubtitle") })
                    ] })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "flex-1 flex flex-col px-6 py-7 gap-5 bg-card",
            initial: { opacity: 0, y: 30 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5, delay: 0.2 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: handleLogin,
                  disabled: loading,
                  className: "flex items-center justify-center gap-3 rounded-2xl text-base font-semibold transition-smooth disabled:opacity-60",
                  style: {
                    minHeight: "56px",
                    background: "oklch(0.73 0.19 142)",
                    color: "oklch(0.98 0 0)",
                    boxShadow: "0 4px 20px oklch(0.55 0.2 142 / 0.35)"
                  },
                  "data-ocid": "welcome.login_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-5 h-5" }),
                    t("loginWithId")
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: language === "hi" ? "या" : "or" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: handleGuest,
                  disabled: loading,
                  className: "flex items-center justify-center gap-3 rounded-2xl text-base font-semibold border-2 transition-smooth disabled:opacity-60",
                  style: {
                    minHeight: "56px",
                    borderColor: "oklch(0.73 0.19 142 / 0.4)",
                    color: "oklch(0.55 0.18 142)",
                    background: "transparent"
                  },
                  "data-ocid": "welcome.guest_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-5 h-5" }),
                    t("continueAsGuest")
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2 mt-1", children: featureCards.map((card, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                FeatureCard,
                {
                  icon: card.icon,
                  title: card.title,
                  desc: card.desc,
                  delay: 0.4 + i * 0.1
                },
                card.title
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground mt-auto pt-2", children: language === "hi" ? "किसानों के लिए, प्रौद्योगिकी द्वारा" : "For Farmers, By Technology" })
            ]
          }
        )
      ]
    }
  );
}
export {
  Welcome as default
};
