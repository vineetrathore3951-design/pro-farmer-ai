import { Layout } from "@/components/Layout";
import { useLanguage } from "@/context/LanguageContext";
import { useAppStore } from "@/store";
import {
  BarChart2,
  Calendar,
  Clock,
  Download,
  Leaf,
  Scan,
  Sprout,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

function getDayLabel(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toLocaleDateString("en", { weekday: "short" });
}

function buildWeeklyActivity(
  scanTs: number[],
  cropTs: number[],
): { day: string; scans: number; crops: number; max: number }[] {
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    d.setHours(0, 0, 0, 0);
    return { start: d.getTime(), label: getDayLabel(6 - i) };
  });
  const dayMs = 86_400_000;
  const result = days.map(({ start, label }) => {
    const scans = scanTs.filter((t) => t >= start && t < start + dayMs).length;
    const crops = cropTs.filter((t) => t >= start && t < start + dayMs).length;
    return { day: label, scans, crops, max: 0 };
  });
  const maxVal = Math.max(...result.map((r) => r.scans + r.crops), 1);
  return result.map((r) => ({ ...r, max: maxVal }));
}

export default function Reports() {
  const { t } = useLanguage();
  const scanHistory = useAppStore((s) => s.scanHistory);
  const cropHistory = useAppStore((s) => s.cropHistory);

  const _healthyCount = scanHistory.filter((s) => s.result.isHealthy).length;
  const lastActivity =
    scanHistory.length > 0 || cropHistory.length > 0
      ? (() => {
          const ts = [
            ...scanHistory.map((s) => s.timestamp),
            ...cropHistory.map((c) => c.timestamp),
          ];
          const latest = Math.max(...ts);
          return new Date(latest).toLocaleDateString("en", {
            day: "numeric",
            month: "short",
          });
        })()
      : "—";

  const weeklyData = buildWeeklyActivity(
    scanHistory.map((s) => s.timestamp),
    cropHistory.map((c) => c.timestamp),
  );

  const hasActivity = weeklyData.some((d) => d.scans + d.crops > 0);

  const stats = [
    {
      label: t("totalScans"),
      value: scanHistory.length,
      icon: Scan,
      color: "oklch(0.73 0.19 142)",
      bg: "oklch(0.97 0.04 142)",
    },
    {
      label: "Crop Recs",
      value: cropHistory.length,
      icon: Sprout,
      color: "oklch(0.65 0.2 90)",
      bg: "oklch(0.97 0.06 90)",
    },
    {
      label: "Last Activity",
      value: lastActivity,
      icon: Calendar,
      color: "oklch(0.6 0.15 250)",
      bg: "oklch(0.97 0.04 250)",
      isText: true,
    },
  ];

  return (
    <Layout>
      {/* Header */}
      <div className="zone-elevated px-5 pt-12 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center"
              style={{ background: "oklch(0.97 0.04 142)" }}
            >
              <BarChart2 className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1
                className="text-lg font-bold text-foreground"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {t("reportsTitle")}
              </h1>
              <p className="text-xs text-muted-foreground">
                Your farming activity history
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              toast("Export Report — Coming Soon!", { icon: "📊" })
            }
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-border text-xs font-medium text-muted-foreground hover:border-primary hover:text-primary transition-smooth"
            data-ocid="reports.export_button"
          >
            <Download className="w-3.5 h-3.5" />
            Export
          </button>
        </div>
      </div>

      <div
        className="px-4 py-5 space-y-5 bg-background"
        data-ocid="reports.page"
      >
        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-3">
          {stats.map(({ label, value, icon: Icon, color, bg, isText }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="card-base flex flex-col items-center gap-1 py-4 px-2 text-center"
              data-ocid="reports.stat_card"
            >
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center mb-1"
                style={{ background: bg }}
              >
                <Icon className="w-4 h-4" style={{ color }} />
              </div>
              <p
                className={[
                  "font-bold text-foreground leading-tight",
                  isText ? "text-sm" : "text-2xl",
                ].join(" ")}
              >
                {value}
              </p>
              <p className="text-xs text-muted-foreground leading-tight">
                {label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 7-Day Activity Chart */}
        <section data-ocid="reports.activity_chart">
          <h2 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary" />
            7-Day Activity
          </h2>
          <div className="card-base">
            {!hasActivity ? (
              <div className="flex flex-col items-center gap-2 py-6 text-center">
                <BarChart2 className="w-8 h-8 text-muted-foreground/30" />
                <p className="text-xs text-muted-foreground">
                  No activity yet — start scanning!
                </p>
              </div>
            ) : (
              <div className="flex items-end justify-between gap-1.5 h-24">
                {weeklyData.map((d) => {
                  const total = d.scans + d.crops;
                  const heightPct =
                    total > 0 ? Math.max(12, (total / d.max) * 100) : 4;
                  return (
                    <div
                      key={d.day}
                      className="flex-1 flex flex-col items-center gap-1"
                    >
                      <div className="w-full flex flex-col justify-end h-16">
                        <div
                          className="w-full rounded-t-md transition-all duration-500"
                          style={{
                            height: `${heightPct}%`,
                            background:
                              total > 0
                                ? "oklch(0.73 0.19 142)"
                                : "oklch(0.93 0 0)",
                          }}
                        />
                      </div>
                      <p className="text-[10px] text-muted-foreground">
                        {d.day}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
            <div className="flex items-center gap-4 mt-3 pt-3 border-t border-border">
              <div className="flex items-center gap-1.5">
                <div
                  className="w-2.5 h-2.5 rounded-sm"
                  style={{ background: "oklch(0.73 0.19 142)" }}
                />
                <span className="text-xs text-muted-foreground">Scans</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div
                  className="w-2.5 h-2.5 rounded-sm"
                  style={{ background: "oklch(0.65 0.2 90)" }}
                />
                <span className="text-xs text-muted-foreground">Crop Recs</span>
              </div>
            </div>
          </div>
        </section>

        {/* Disease scan history */}
        <section data-ocid="reports.disease_history">
          <h2 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <Scan className="w-4 h-4 text-primary" />
            {t("diseaseHistory")}
            {scanHistory.length > 0 && (
              <span
                className="ml-auto text-xs font-medium px-2 py-0.5 rounded-full text-primary-foreground"
                style={{ background: "oklch(0.73 0.19 142)" }}
              >
                {scanHistory.length}
              </span>
            )}
          </h2>
          {scanHistory.length === 0 ? (
            <div
              className="card-base flex flex-col items-center gap-3 py-10 text-center"
              data-ocid="reports.disease_empty_state"
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{ background: "oklch(0.97 0.04 142)" }}
              >
                <Leaf className="w-8 h-8 text-primary opacity-40" />
              </div>
              <p className="text-sm font-medium text-foreground">
                {t("noScansYet")}
              </p>
              <p className="text-xs text-muted-foreground">
                {t("noScansDesc")}
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {scanHistory.slice(0, 10).map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="card-base flex items-center gap-3 py-3 px-4"
                  data-ocid={`reports.scan.${i + 1}`}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: item.result.isHealthy
                        ? "oklch(0.97 0.04 142)"
                        : "oklch(0.98 0.02 25)",
                    }}
                  >
                    <Leaf
                      className="w-4 h-4"
                      style={{
                        color: item.result.isHealthy
                          ? "oklch(0.73 0.19 142)"
                          : "oklch(0.55 0.22 25)",
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-foreground truncate">
                        {item.result.diseaseName}
                      </p>
                      {item.result.isHealthy && (
                        <span
                          className="flex-shrink-0 text-[10px] font-semibold px-1.5 py-0.5 rounded-full"
                          style={{
                            background: "oklch(0.97 0.04 142)",
                            color: "oklch(0.73 0.19 142)",
                          }}
                        >
                          ✓ Healthy
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <Clock className="w-3 h-3 text-muted-foreground" />
                      <p className="text-xs text-muted-foreground">
                        {item.date}
                      </p>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p
                      className="text-sm font-bold"
                      style={{
                        color: item.result.isHealthy
                          ? "oklch(0.73 0.19 142)"
                          : "oklch(0.55 0.22 25)",
                      }}
                    >
                      {item.result.confidence}%
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      confidence
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* Crop Recommendations History */}
        <section data-ocid="reports.crop_history">
          <h2 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <Sprout className="w-4 h-4 text-primary" />
            {t("cropHistory")}
            {cropHistory.length > 0 && (
              <span
                className="ml-auto text-xs font-medium px-2 py-0.5 rounded-full text-primary-foreground"
                style={{ background: "oklch(0.65 0.2 90)" }}
              >
                {cropHistory.length}
              </span>
            )}
          </h2>
          {cropHistory.length === 0 ? (
            <div
              className="card-base flex flex-col items-center gap-3 py-10 text-center"
              data-ocid="reports.crop_empty_state"
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{ background: "oklch(0.97 0.06 90)" }}
              >
                <Sprout
                  className="w-8 h-8 opacity-40"
                  style={{ color: "oklch(0.65 0.2 90)" }}
                />
              </div>
              <p className="text-sm font-medium text-foreground">
                {t("noCropYet")}
              </p>
              <p className="text-xs text-muted-foreground">{t("noCropDesc")}</p>
            </div>
          ) : (
            <div className="space-y-2">
              {cropHistory.slice(0, 10).map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="card-base flex items-center gap-3 py-3 px-4"
                  data-ocid={`reports.crop.${i + 1}`}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
                    style={{ background: "oklch(0.97 0.06 90)" }}
                  >
                    🌾
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {item.results[0]?.cropName ?? "—"}
                      {item.results.length > 1 &&
                        ` +${item.results.length - 1} more`}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span
                        className="text-[10px] px-1.5 py-0.5 rounded-md font-medium"
                        style={{
                          background: "oklch(0.97 0.06 90)",
                          color: "oklch(0.5 0.18 90)",
                        }}
                      >
                        {item.params.soilType}
                      </span>
                      <span
                        className="text-[10px] px-1.5 py-0.5 rounded-md font-medium"
                        style={{
                          background: "oklch(0.97 0.04 142)",
                          color: "oklch(0.4 0.15 142)",
                        }}
                      >
                        {item.params.season}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">{item.date}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground pb-2">
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noreferrer"
            className="hover:text-primary transition-smooth"
          >
            Built with love using caffeine.ai
          </a>
        </p>
      </div>
    </Layout>
  );
}
