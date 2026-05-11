import { useLanguage } from "@/context/LanguageContext";
import { useAppStore } from "@/store";
import { useNavigate } from "@tanstack/react-router";
import {
  Bell,
  Brain,
  ChevronRight,
  CloudRain,
  Cpu,
  Droplets,
  Eye,
  FileText,
  Heart,
  Leaf,
  Lock,
  Mic,
  Scan,
  ShieldCheck,
  Sprout,
  Sun,
  TrendingUp,
  Wheat,
  Wind,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const weatherData = {
  temp: "28°C",
  humidity: "65%",
  wind: "12 km/h",
  condition: "Sunny",
  location: "Your Farm",
};

const workflowSteps = [
  { num: 1, icon: Scan, labelEn: "Upload Image", labelHi: "फ़ोटो अपलोड" },
  { num: 2, icon: Brain, labelEn: "AI Analysis", labelHi: "AI विश्लेषण" },
  { num: 3, icon: Cpu, labelEn: "ML Processing", labelHi: "ML प्रसंस्करण" },
  { num: 4, icon: Eye, labelEn: "Disease ID", labelHi: "रोग पहचान" },
  { num: 5, icon: ShieldCheck, labelEn: "Guidance", labelHi: "मार्गदर्शन" },
];

export default function Home() {
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const currentUser = useAppStore((s) => s.currentUser);

  const hour = new Date().getHours();
  const greeting =
    hour < 12
      ? t("greeting")
      : hour < 17
        ? t("greetingAfternoon")
        : t("greetingEvening");

  const isHindi = language === "hi";

  const mainFeatures = [
    {
      key: "disease",
      icon: Scan,
      title: t("featureDisease"),
      desc: isHindi
        ? "पत्ती की फोटो से तुरंत AI निदान पाएं"
        : "Scan your crops for instant diagnosis & treatments",
      to: "/disease",
    },
    {
      key: "crop",
      icon: Sprout,
      title: t("featureCrop"),
      desc: isHindi
        ? "अपनी मिट्टी के लिए सर्वश्रेष्ठ फसल जानें"
        : "Find the best crops for your soil & conditions",
      to: "/crop",
    },
  ];

  const comingFeatures = [
    {
      icon: Heart,
      title: isHindi ? "पशु स्वास्थ्य" : "Animal Health Monitoring",
      desc: isHindi ? "AI से पशु निगरानी" : "Monitor livestock with AI",
    },
    {
      icon: CloudRain,
      title: isHindi ? "मौसम अलर्ट" : "Weather Alerts",
      desc: isHindi ? "स्मार्ट मौसम पूर्वानुमान" : "Smart weather forecasts",
    },
    {
      icon: Droplets,
      title: isHindi ? "स्मार्ट सिंचाई" : "Smart Irrigation",
      desc: isHindi ? "AI सेंसर से सिंचाई" : "AI-automated watering",
    },
    {
      icon: TrendingUp,
      title: isHindi ? "बाज़ार भाव" : "Market Prices",
      desc: isHindi ? "फसल मूल्य पूर्वानुमान" : "AI crop price forecasts",
    },
  ];

  const futureModules = [
    { icon: Zap, title: isHindi ? "ड्रोन निगरानी" : "Drone Monitoring" },
    { icon: Mic, title: isHindi ? "AI वॉयस असिस्टेंट" : "AI Voice Assistant" },
    { icon: FileText, title: isHindi ? "सरकारी योजनाएं" : "Govt. Schemes" },
    { icon: Leaf, title: isHindi ? "लाइव फसल स्वास्थ्य" : "Live Crop Health" },
  ];

  return (
    <div
      className="min-h-screen bg-background flex flex-col max-w-lg mx-auto relative pb-[76px] overflow-x-hidden"
      data-ocid="home.page"
    >
      {/* ─── HEADER ─────────────────────────────────────────────── */}
      <motion.div
        className="zone-elevated px-5 pt-12 pb-5"
        data-ocid="home.header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground font-medium tracking-wide uppercase">
              {greeting} 🌱
            </p>
            <h1 className="text-2xl font-bold text-foreground mt-0.5 truncate font-display">
              {currentUser?.name ?? (isHindi ? "किसान" : "Farmer")}
            </h1>
          </div>
          <div className="flex items-center gap-2 ml-3">
            <button
              type="button"
              className="w-11 h-11 rounded-2xl flex items-center justify-center bg-muted/40 hover:bg-muted transition-smooth relative"
              aria-label="Notifications"
              data-ocid="home.notifications_button"
            >
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-primary" />
            </button>
            <button
              type="button"
              onClick={() => navigate({ to: "/profile" })}
              className="w-11 h-11 rounded-2xl flex items-center justify-center bg-primary/10 hover:bg-primary/20 transition-smooth"
              aria-label="Profile"
              data-ocid="home.profile_button"
            >
              <span className="text-sm font-bold text-primary">
                {(currentUser?.name ?? "F").charAt(0).toUpperCase()}
              </span>
            </button>
          </div>
        </div>

        {/* Weather widget */}
        <motion.div
          className="rounded-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          data-ocid="home.weather_widget"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.32 0.14 145) 0%, oklch(0.24 0.18 155) 60%, oklch(0.20 0.15 200) 100%)",
          }}
        >
          <div className="px-4 pt-4 pb-3 flex items-center justify-between">
            <div className="flex-1">
              <p
                className="text-xs font-medium mb-1"
                style={{ color: "oklch(0.78 0.06 142)" }}
              >
                {isHindi ? "📍 आपका खेत" : "📍 Your Farm"}
              </p>
              <div className="flex items-end gap-2">
                <p
                  className="text-3xl font-bold"
                  style={{ color: "oklch(0.97 0 0)" }}
                >
                  {weatherData.temp}
                </p>
                <p
                  className="text-sm mb-1 font-medium"
                  style={{ color: "oklch(0.82 0.04 142)" }}
                >
                  {isHindi ? "धूप" : weatherData.condition}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <Sun
                className="w-10 h-10"
                style={{ color: "oklch(0.88 0.18 80)" }}
              />
              <div className="flex gap-3">
                <div className="flex items-center gap-1">
                  <Droplets
                    className="w-3 h-3"
                    style={{ color: "oklch(0.78 0.12 220)" }}
                  />
                  <span className="text-xs" style={{ color: "oklch(0.8 0 0)" }}>
                    {weatherData.humidity}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Wind
                    className="w-3 h-3"
                    style={{ color: "oklch(0.8 0 0)" }}
                  />
                  <span className="text-xs" style={{ color: "oklch(0.8 0 0)" }}>
                    {weatherData.wind}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div
            className="px-4 py-2 flex items-center gap-2"
            style={{ background: "oklch(0.18 0.1 145 / 0.5)" }}
          >
            <span className="text-xs" style={{ color: "oklch(0.72 0.08 142)" }}>
              {isHindi
                ? "🌿 खेती के लिए अच्छा दिन"
                : "🌿 Good day for field activities"}
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* ─── MAIN CONTENT ────────────────────────────────────────── */}
      <div className="flex-1 bg-background">
        {/* AI Tools section */}
        <div className="px-4 pt-5 pb-2" data-ocid="home.ai_tools_section">
          <div className="flex items-center justify-between mb-1">
            <div>
              <h2 className="text-lg font-bold text-foreground">
                {isHindi ? "AI टूल्स" : "AI Tools"}
              </h2>
              <p className="text-xs text-muted-foreground">
                {isHindi
                  ? "स्मार्ट खेती अब आपकी उंगलियों पर"
                  : "Smart farming at your fingertips"}
              </p>
            </div>
            <span className="flex items-center gap-1 text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              {isHindi ? "2 सक्रिय" : "2 Active"}
            </span>
          </div>
        </div>

        {/* Primary feature cards */}
        <div
          className="px-4 pb-5 grid grid-cols-2 gap-3"
          data-ocid="home.primary_features"
        >
          {mainFeatures.map(({ key, icon: Icon, title, desc, to }, i) => (
            <motion.button
              key={key}
              type="button"
              onClick={() => navigate({ to })}
              className="rounded-2xl p-4 text-left flex flex-col gap-3 min-h-[160px] active:scale-95 transition-smooth shadow-md"
              style={{
                background:
                  i === 0
                    ? "linear-gradient(145deg, oklch(0.65 0.2 142) 0%, oklch(0.55 0.22 148) 100%)"
                    : "linear-gradient(145deg, oklch(0.60 0.21 148) 0%, oklch(0.50 0.23 152) 100%)",
              }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.12, duration: 0.45 }}
              data-ocid={`home.feature.${key}`}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ background: "oklch(1 0 0 / 0.18)" }}
              >
                <Icon
                  className="w-5 h-5"
                  style={{ color: "oklch(0.97 0 0)" }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p
                  className="text-sm font-bold line-clamp-2 leading-tight"
                  style={{ color: "oklch(0.97 0 0)" }}
                >
                  {title}
                </p>
                <p
                  className="text-xs mt-1 line-clamp-3 leading-relaxed"
                  style={{ color: "oklch(0.88 0 0 / 0.9)" }}
                >
                  {desc}
                </p>
              </div>
              <div
                className="flex items-center gap-1 text-xs font-semibold"
                style={{ color: "oklch(0.94 0.06 142)" }}
              >
                <span>{isHindi ? "उपयोग करें" : "Tap to Use"}</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            </motion.button>
          ))}
        </div>

        {/* Coming Soon section */}
        <div className="px-4 pb-5" data-ocid="home.coming_soon_section">
          <div className="flex items-center gap-2 mb-3">
            <h2 className="text-base font-bold text-foreground">
              {isHindi ? "जल्द आ रहा है" : "Coming Soon"}
            </h2>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-accent/60 text-accent-foreground border border-border">
              🔒 {isHindi ? "शीघ्र" : "Soon"}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {comingFeatures.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                className="rounded-2xl p-4 bg-card border border-border flex flex-col gap-2 relative overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 0.75, y: 0 }}
                transition={{ delay: 0.4 + i * 0.08, duration: 0.4 }}
                data-ocid={`home.coming.${i + 1}`}
              >
                <div className="absolute top-2 right-2">
                  <Lock className="w-3 h-3 text-muted-foreground" />
                </div>
                <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center">
                  <Icon className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-foreground line-clamp-2 pr-4">
                    {title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                    {desc}
                  </p>
                </div>
                <span className="self-start px-2 py-0.5 rounded-full text-xs bg-muted text-muted-foreground font-medium">
                  {isHindi ? "जल्द आएगा" : "Coming Soon"}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* AI Workflow Visualization */}
        <motion.div
          className="px-4 pb-5"
          data-ocid="home.ai_workflow_section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <div className="mb-3">
            <h2 className="text-base font-bold text-foreground">
              {isHindi ? "AI कैसे काम करता है?" : "How AI Analysis Works"}
            </h2>
            <p className="text-xs text-muted-foreground">
              {isHindi ? "5 आसान चरणों में" : "5 simple steps"}
            </p>
          </div>

          {/* Horizontal scroll workflow */}
          <div className="overflow-x-auto -mx-4 px-4 pb-2">
            <div className="flex gap-2 w-max">
              {workflowSteps.map(({ num, icon: Icon, labelEn, labelHi }, i) => (
                <motion.div
                  key={num}
                  className="flex flex-col items-center w-[90px]"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.65 + i * 0.1, duration: 0.4 }}
                  data-ocid={`home.workflow.step.${num}`}
                >
                  <div className="relative flex flex-col items-center w-full">
                    {/* Connector line */}
                    {i < workflowSteps.length - 1 && (
                      <div
                        className="absolute top-5 left-[calc(50%+20px)] h-0.5 w-[50px]"
                        style={{
                          background:
                            "linear-gradient(to right, oklch(0.73 0.19 142), oklch(0.73 0.19 142 / 0.3))",
                        }}
                      />
                    )}
                    {/* Icon circle */}
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center shadow-sm relative z-10"
                      style={{
                        background: `linear-gradient(135deg, oklch(${0.72 - i * 0.04} 0.19 142) 0%, oklch(${0.62 - i * 0.04} 0.22 148) 100%)`,
                      }}
                    >
                      <Icon
                        className="w-4 h-4"
                        style={{ color: "oklch(0.97 0 0)" }}
                      />
                    </div>
                    {/* Step number badge */}
                    <div
                      className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold z-20"
                      style={{
                        background: "oklch(0.97 0 0)",
                        color: "oklch(0.45 0.19 142)",
                        border: "1.5px solid oklch(0.73 0.19 142)",
                      }}
                    >
                      {num}
                    </div>
                  </div>
                  <p className="text-[10px] font-semibold text-center mt-2 text-foreground leading-tight">
                    {isHindi ? labelHi : labelEn}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Educational note */}
          <div
            className="mt-3 rounded-xl p-3 flex items-start gap-3"
            style={{ background: "oklch(0.97 0.04 142 / 0.6)" }}
          >
            <Cpu className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              {isHindi
                ? "हमारा AI मॉडल 50,000+ रोगग्रस्त पौधों की छवियों पर प्रशिक्षित है और 95%+ सटीकता के साथ रोगों की पहचान करता है।"
                : "Our AI model is trained on 50,000+ diseased plant images and identifies diseases with 95%+ accuracy using machine learning."}
            </p>
          </div>
        </motion.div>

        {/* Future modules strip */}
        <motion.div
          className="px-4 pb-5"
          data-ocid="home.future_modules_section"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.4 }}
        >
          <h2 className="text-base font-bold text-foreground mb-3">
            {isHindi ? "भविष्य के मॉड्यूल" : "Future Modules"}
          </h2>
          <div className="overflow-x-auto -mx-4 px-4 pb-1">
            <div className="flex gap-3 w-max">
              {futureModules.map(({ icon: Icon, title }, i) => (
                <div
                  key={title}
                  className="flex flex-col items-center gap-2 w-[80px]"
                  data-ocid={`home.future.${i + 1}`}
                >
                  <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center border border-border">
                    <Icon className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <p className="text-[10px] font-medium text-muted-foreground text-center leading-tight">
                    {title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Quick CTA Banner */}
        <motion.div
          className="mx-4 mb-6 rounded-2xl overflow-hidden"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.4 }}
          data-ocid="home.cta_banner"
        >
          <button
            type="button"
            onClick={() => navigate({ to: "/disease" })}
            className="w-full px-5 py-4 text-left transition-smooth active:scale-95"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.68 0.19 142) 0%, oklch(0.55 0.22 155) 100%)",
            }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p
                  className="text-xs font-medium mb-0.5"
                  style={{ color: "oklch(0.88 0.08 142)" }}
                >
                  {isHindi ? "अभी शुरू करें" : "Start Now"}
                </p>
                <p
                  className="text-base font-bold"
                  style={{ color: "oklch(0.97 0 0)" }}
                >
                  {isHindi ? "📸 अपनी फसल को स्कैन करें" : "📸 Scan Your Crop Now"}
                </p>
                <p
                  className="text-xs mt-0.5"
                  style={{ color: "oklch(0.84 0.06 142)" }}
                >
                  {isHindi
                    ? "मुफ़्त AI विश्लेषण, तुरंत परिणाम"
                    : "Free AI analysis · Instant results"}
                </p>
              </div>
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: "oklch(1 0 0 / 0.15)" }}
              >
                <Wheat
                  className="w-6 h-6"
                  style={{ color: "oklch(0.97 0 0)" }}
                />
              </div>
            </div>
          </button>
        </motion.div>

        {/* Bottom nav spacer brand text */}
        <div className="px-4 pb-3 flex items-center justify-center">
          <p className="text-xs text-muted-foreground text-center">
            {isHindi
              ? "AI-संचालित कृषि सहायक"
              : "AI-powered agriculture assistant"}
          </p>
        </div>
      </div>

      {/* Bottom Nav */}
      <BottomNavBar
        activeRoute="/home"
        onNavigate={navigate}
        isHindi={isHindi}
      />
    </div>
  );
}

function BottomNavBar({
  activeRoute,
  onNavigate,
  isHindi,
}: {
  activeRoute: string;
  onNavigate: ReturnType<typeof useNavigate>;
  isHindi: boolean;
}) {
  const navItems = [
    { to: "/home", icon: Sprout, label: isHindi ? "होम" : "Home" },
    { to: "/disease", icon: Scan, label: isHindi ? "AI टूल्स" : "AI Tools" },
    { to: "/reports", icon: FileText, label: isHindi ? "रिपोर्ट" : "Reports" },
    { to: "/profile", icon: Wheat, label: isHindi ? "प्रोफाइल" : "Profile" },
  ];

  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg bg-card border-t border-border z-50"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 8px)" }}
      data-ocid="home.bottom_nav"
    >
      <div className="flex items-center justify-around py-2">
        {navItems.map(({ to, icon: Icon, label }) => {
          const isActive = activeRoute === to;
          return (
            <button
              key={to}
              type="button"
              onClick={() => onNavigate({ to })}
              className="flex flex-col items-center gap-1 min-w-[56px] py-1 transition-smooth"
              data-ocid={`home.nav.${to.replace("/", "")}`}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-smooth"
                style={{
                  background: isActive
                    ? "oklch(0.73 0.19 142 / 0.15)"
                    : "transparent",
                }}
              >
                <Icon
                  className="w-5 h-5 transition-smooth"
                  style={{
                    color: isActive ? "oklch(0.55 0.22 142)" : "oklch(0.6 0 0)",
                  }}
                />
              </div>
              <span
                className="text-[10px] font-medium"
                style={{
                  color: isActive ? "oklch(0.55 0.22 142)" : "oklch(0.65 0 0)",
                }}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
