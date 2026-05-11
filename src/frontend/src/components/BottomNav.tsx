import { useLanguage } from "@/context/LanguageContext";
import { Link, useRouterState } from "@tanstack/react-router";
import { BarChart2, Cpu, Home, User } from "lucide-react";

const navItems = [
  { to: "/home", icon: Home, labelKey: "home" as const },
  { to: "/disease", icon: Cpu, labelKey: "aiTools" as const },
  { to: "/reports", icon: BarChart2, labelKey: "reports" as const },
  { to: "/profile", icon: User, labelKey: "profile" as const },
];

export function BottomNav() {
  const { t } = useLanguage();
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border safe-area-bottom"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      data-ocid="bottom_nav"
    >
      <div className="flex items-stretch max-w-lg mx-auto">
        {navItems.map(({ to, icon: Icon, labelKey }) => {
          const isActive =
            pathname === to ||
            (to === "/disease" &&
              (pathname === "/disease" || pathname === "/crop"));
          return (
            <Link
              key={to}
              to={to}
              className={[
                "flex flex-col items-center justify-center flex-1 gap-1 py-3 min-h-[60px] transition-smooth text-xs font-medium",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground",
              ].join(" ")}
              data-ocid={`nav.${labelKey}`}
            >
              <Icon
                size={22}
                className={isActive ? "text-primary" : "text-muted-foreground"}
              />
              <span>{t(labelKey)}</span>
              {isActive && (
                <span className="absolute bottom-0 w-8 h-0.5 rounded-full bg-primary" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
