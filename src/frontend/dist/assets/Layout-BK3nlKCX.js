import { a as useLanguage, a8 as useRouterState, j as jsxRuntimeExports, a9 as Link } from "./index-BrebQUJL.js";
import { c as createLucideIcon } from "./proxy-BHf_fHIG.js";
import { C as Cpu } from "./cpu-CIEC2nbb.js";
import { U as User } from "./user-CcQwwmpo.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["line", { x1: "18", x2: "18", y1: "20", y2: "10", key: "1xfpm4" }],
  ["line", { x1: "12", x2: "12", y1: "20", y2: "4", key: "be30l9" }],
  ["line", { x1: "6", x2: "6", y1: "20", y2: "14", key: "1r4le6" }]
];
const ChartNoAxesColumn = createLucideIcon("chart-no-axes-column", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
];
const House = createLucideIcon("house", __iconNode);
const navItems = [
  { to: "/home", icon: House, labelKey: "home" },
  { to: "/disease", icon: Cpu, labelKey: "aiTools" },
  { to: "/reports", icon: ChartNoAxesColumn, labelKey: "reports" },
  { to: "/profile", icon: User, labelKey: "profile" }
];
function BottomNav() {
  const { t } = useLanguage();
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "nav",
    {
      className: "fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border safe-area-bottom",
      style: { paddingBottom: "env(safe-area-inset-bottom, 0px)" },
      "data-ocid": "bottom_nav",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-stretch max-w-lg mx-auto", children: navItems.map(({ to, icon: Icon, labelKey }) => {
        const isActive = pathname === to || to === "/disease" && (pathname === "/disease" || pathname === "/crop");
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to,
            className: [
              "flex flex-col items-center justify-center flex-1 gap-1 py-3 min-h-[60px] transition-smooth text-xs font-medium",
              isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
            ].join(" "),
            "data-ocid": `nav.${labelKey}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Icon,
                {
                  size: 22,
                  className: isActive ? "text-primary" : "text-muted-foreground"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t(labelKey) }),
              isActive && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-0 w-8 h-0.5 rounded-full bg-primary" })
            ]
          },
          to
        );
      }) })
    }
  );
}
function Layout({
  children,
  showNav = true,
  className = "",
  "data-ocid": ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background flex flex-col max-w-lg mx-auto relative",
      "data-ocid": ocid,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "main",
          {
            className: [
              "flex-1 flex flex-col",
              showNav ? "pb-[76px]" : "",
              className
            ].join(" "),
            children
          }
        ),
        showNav && /* @__PURE__ */ jsxRuntimeExports.jsx(BottomNav, {})
      ]
    }
  );
}
export {
  ChartNoAxesColumn as C,
  Layout as L
};
