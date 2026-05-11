import { u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-BrebQUJL.js";
import { m as motion } from "./proxy-BHf_fHIG.js";
import { L as Leaf } from "./leaf-T7qeKUyZ.js";
import { C as Cpu } from "./cpu-CIEC2nbb.js";
import { S as Sprout } from "./sprout-DgWwdcTe.js";
function CornerLeaf({
  className,
  flip = false,
  style
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 120 120",
      className,
      style: flip ? { transform: "scaleX(-1) scaleY(-1)", ...style } : style,
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M10 110 Q40 60 80 40 Q60 80 50 110 Z",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.5",
            opacity: "0.4"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M20 110 Q55 55 100 30 Q75 75 60 110 Z",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1",
            opacity: "0.25"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "80", cy: "40", r: "3", fill: "currentColor", opacity: "0.3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "100", cy: "30", r: "2", fill: "currentColor", opacity: "0.2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "50", cy: "70", r: "2", fill: "currentColor", opacity: "0.2" })
      ]
    }
  );
}
function Particle({
  style,
  delay
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: "absolute w-1 h-1 rounded-full",
      style: { background: "oklch(0.85 0.15 142 / 0.6)", ...style },
      animate: {
        y: [0, -20, 0],
        opacity: [0.3, 0.8, 0.3],
        scale: [1, 1.4, 1]
      },
      transition: {
        duration: 3 + delay,
        repeat: Number.POSITIVE_INFINITY,
        delay,
        ease: "easeInOut"
      }
    }
  );
}
const PARTICLES = [
  { top: "15%", left: "8%", delay: 0 },
  { top: "25%", right: "12%", delay: 0.5 },
  { top: "55%", left: "5%", delay: 1 },
  { top: "70%", right: "8%", delay: 0.3 },
  { top: "40%", left: "15%", delay: 1.5 },
  { top: "80%", left: "20%", delay: 0.8 },
  { top: "20%", right: "20%", delay: 1.2 },
  { top: "65%", right: "18%", delay: 0.6 },
  { top: "45%", right: "5%", delay: 1.8 },
  { top: "85%", right: "25%", delay: 0.2 }
];
function Splash() {
  const navigate = useNavigate();
  const [progress, setProgress] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const total = 2600;
    const interval = 30;
    const step = interval / total * 100;
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      setProgress(Math.min(current, 100));
      if (current >= 100) {
        clearInterval(timer);
        setTimeout(() => navigate({ to: "/welcome" }), 200);
      }
    }, interval);
    return () => clearInterval(timer);
  }, [navigate]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen flex flex-col items-center justify-center relative overflow-hidden",
      style: {
        background: "linear-gradient(145deg, oklch(0.35 0.18 145) 0%, oklch(0.27 0.17 142) 50%, oklch(0.18 0.1 148) 100%)"
      },
      "data-ocid": "splash.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0",
            style: {
              backgroundImage: "radial-gradient(circle, oklch(0.9 0 0 / 0.07) 1px, transparent 1px)",
              backgroundSize: "28px 28px"
            }
          }
        ),
        PARTICLES.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Particle,
          {
            delay: p.delay,
            style: {
              top: p.top,
              ..."left" in p ? { left: p.left } : { right: p.right }
            }
          },
          p.delay
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CornerLeaf,
          {
            className: "absolute top-0 left-0 w-28 h-28",
            style: { color: "oklch(0.85 0.18 142)" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CornerLeaf,
          {
            className: "absolute top-0 right-0 w-28 h-28",
            flip: true,
            style: { color: "oklch(0.85 0.18 142)" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CornerLeaf,
          {
            className: "absolute bottom-0 left-0 w-24 h-24",
            style: {
              color: "oklch(0.85 0.18 80)",
              transform: "scaleY(-1)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CornerLeaf,
          {
            className: "absolute bottom-0 right-0 w-24 h-24",
            flip: true,
            style: {
              color: "oklch(0.85 0.18 80)",
              transform: "scaleX(-1)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute w-72 h-72 rounded-full",
            style: {
              background: "radial-gradient(circle, oklch(0.65 0.2 142 / 0.25) 0%, transparent 70%)",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -60%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "relative z-10 flex flex-col items-center gap-7 px-8 text-center",
            initial: { opacity: 0, scale: 0.85 },
            animate: { opacity: 1, scale: 1 },
            transition: { duration: 0.75, ease: [0.34, 1.56, 0.64, 1] },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    className: "absolute inset-0 rounded-full",
                    style: {
                      background: "radial-gradient(circle, oklch(0.7 0.2 142 / 0.4) 0%, transparent 70%)",
                      width: "160px",
                      height: "160px",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)"
                    },
                    animate: { scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] },
                    transition: {
                      duration: 2.5,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    className: "relative z-10 w-28 h-28 rounded-3xl flex items-center justify-center",
                    style: { background: "oklch(0.55 0.2 142 / 0.5)" },
                    animate: { y: [0, -8, 0] },
                    transition: {
                      duration: 3.5,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-16 h-16", style: { color: "oklch(0.98 0 0)" } }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.div,
                        {
                          className: "absolute -top-2 -right-2 w-9 h-9 rounded-xl flex items-center justify-center",
                          style: { background: "oklch(0.85 0.18 80)" },
                          animate: { rotate: [0, 8, -8, 0] },
                          transition: {
                            duration: 4,
                            repeat: Number.POSITIVE_INFINITY
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Cpu,
                            {
                              className: "w-5 h-5",
                              style: { color: "oklch(0.18 0.05 140)" }
                            }
                          )
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.div,
                        {
                          className: "absolute -bottom-2 -left-2 w-8 h-8 rounded-xl flex items-center justify-center",
                          style: { background: "oklch(0.65 0.22 142)" },
                          animate: { rotate: [0, -8, 8, 0] },
                          transition: {
                            duration: 5,
                            repeat: Number.POSITIVE_INFINITY,
                            delay: 1
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Sprout,
                            {
                              className: "w-4 h-4",
                              style: { color: "oklch(0.98 0 0)" }
                            }
                          )
                        }
                      )
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  className: "space-y-2",
                  initial: { opacity: 0, y: 15 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.3, duration: 0.6 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h1",
                      {
                        className: "text-4xl font-bold tracking-tight",
                        style: {
                          color: "oklch(0.98 0 0)",
                          fontFamily: "var(--font-display)",
                          textShadow: "0 2px 16px oklch(0 0 0 / 0.3)"
                        },
                        children: "Pro Farmer AI"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "p",
                      {
                        className: "text-sm leading-relaxed max-w-xs",
                        style: { color: "oklch(0.88 0.04 142)" },
                        children: [
                          "Smart Farming Powered by",
                          " ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              style: {
                                color: "oklch(0.88 0.16 80)",
                                fontWeight: 600
                              },
                              children: "Artificial Intelligence"
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs pt-1", style: { color: "oklch(0.72 0.05 142)" }, children: "कृत्रिम बुद्धिमत्ता से स्मार्ट खेती" })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "absolute bottom-14 left-8 right-8",
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.6 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "relative h-1.5 rounded-full overflow-hidden",
                style: { background: "oklch(0.5 0.08 142 / 0.4)" },
                role: "progressbar",
                tabIndex: 0,
                "aria-valuemin": 0,
                "aria-valuemax": 100,
                "aria-valuenow": Math.round(progress),
                "aria-label": "Loading Pro Farmer AI",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      className: "absolute left-0 top-0 h-full rounded-full",
                      style: {
                        width: `${progress}%`,
                        background: "linear-gradient(90deg, oklch(0.75 0.2 142), oklch(0.85 0.18 80))"
                      },
                      transition: { duration: 0.1 }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      className: "absolute top-0 h-full w-12 rounded-full",
                      style: {
                        background: "linear-gradient(90deg, transparent, oklch(0.98 0 0 / 0.4), transparent)",
                        left: `${Math.max(0, progress - 8)}%`
                      }
                    }
                  )
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "absolute bottom-5 text-xs",
            style: { color: "oklch(0.6 0.04 142)" },
            children: "v1.0 Beta"
          }
        )
      ]
    }
  );
}
export {
  Splash as default
};
