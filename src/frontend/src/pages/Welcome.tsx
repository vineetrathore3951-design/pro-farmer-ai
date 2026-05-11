import { useLanguage } from "@/context/LanguageContext";
import { useAppStore } from "@/store";
import type { Language } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import { Globe, Leaf, LogIn, Sparkles, User, Wheat, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
  delay: number;
}

function FeatureCard({ icon, title, desc, delay }: FeatureCardProps) {
  return (
    <motion.div
      className="flex flex-col items-center gap-2 p-3 rounded-2xl text-center"
      style={{ background: "oklch(0.73 0.19 142 / 0.08)" }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.45 }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center"
        style={{ background: "oklch(0.73 0.19 142 / 0.15)" }}
      >
        {icon}
      </div>
      <p className="text-xs font-semibold text-foreground leading-tight">
        {title}
      </p>
      <p className="text-xs text-muted-foreground leading-tight">{desc}</p>
    </motion.div>
  );
}

const FEATURE_CARDS_EN = [
  {
    icon: <Leaf className="w-5 h-5 text-primary" />,
    title: "AI Detection",
    desc: "Instant plant disease diagnosis",
  },
  {
    icon: <Wheat className="w-5 h-5 text-primary" />,
    title: "Crop Advice",
    desc: "Best crops for your soil & season",
  },
  {
    icon: <Zap className="w-5 h-5 text-primary" />,
    title: "Free to Use",
    desc: "No cost, no subscription needed",
  },
];

const FEATURE_CARDS_HI = [
  {
    icon: <Leaf className="w-5 h-5 text-primary" />,
    title: "AI पहचान",
    desc: "तत्काल पौध रोग निदान",
  },
  {
    icon: <Wheat className="w-5 h-5 text-primary" />,
    title: "फसल सलाह",
    desc: "आपकी मिट्टी के लिए सर्वोत्तम फसल",
  },
  {
    icon: <Zap className="w-5 h-5 text-primary" />,
    title: "निःशुल्क",
    desc: "कोई शुल्क नहीं, कोई सदस्यता नहीं",
  },
];

export default function Welcome() {
  const navigate = useNavigate();
  const { t, language, setLanguage } = useLanguage();
  const setCurrentUser = useAppStore((s) => s.setCurrentUser);
  const [loading, setLoading] = useState(false);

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

  return (
    <div
      className="min-h-screen flex flex-col bg-background"
      data-ocid="welcome.page"
    >
      {/* Header hero */}
      <div
        className="relative overflow-hidden px-6 pt-10 pb-10 flex flex-col items-center text-center"
        style={{
          background:
            "linear-gradient(160deg, oklch(0.35 0.18 145) 0%, oklch(0.45 0.18 142) 60%, oklch(0.55 0.17 140) 100%)",
        }}
      >
        {/* Background decorative circles */}
        <div
          className="absolute top-[-50px] right-[-50px] w-48 h-48 rounded-full opacity-20"
          style={{ background: "oklch(0.8 0.16 142)" }}
        />
        <div
          className="absolute bottom-[-30px] left-[-30px] w-36 h-36 rounded-full opacity-15"
          style={{ background: "oklch(0.85 0.14 80)" }}
        />

        {/* Language toggle — top right */}
        <motion.div
          className="absolute top-4 right-4 flex items-center gap-1 rounded-full p-1"
          style={{ background: "oklch(0.98 0 0 / 0.12)" }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Globe
            className="w-3.5 h-3.5 ml-1.5"
            style={{ color: "oklch(0.9 0 0)" }}
          />
          {(["en", "hi"] as Language[]).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setLanguage(lang)}
              className="px-3 py-1 rounded-full text-xs font-medium transition-smooth"
              style={{
                background:
                  language === lang ? "oklch(0.98 0 0)" : "transparent",
                color:
                  language === lang ? "oklch(0.3 0.15 142)" : "oklch(0.88 0 0)",
              }}
              data-ocid={`welcome.lang_${lang}`}
            >
              {lang === "en" ? "EN" : "हिंदी"}
            </button>
          ))}
        </motion.div>

        <motion.div
          className="relative z-10 flex flex-col items-center gap-5"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          {/* Logo */}
          <div
            className="w-20 h-20 rounded-3xl flex items-center justify-center shadow-xl"
            style={{ background: "oklch(0.55 0.2 142 / 0.6)" }}
          >
            <Leaf className="w-11 h-11" style={{ color: "oklch(0.98 0 0)" }} />
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-center gap-2">
              <Sparkles
                className="w-4 h-4"
                style={{ color: "oklch(0.88 0.18 80)" }}
              />
              <span
                className="text-xs font-semibold tracking-wider uppercase"
                style={{ color: "oklch(0.88 0.18 80)" }}
              >
                Pro Farmer AI
              </span>
              <Sparkles
                className="w-4 h-4"
                style={{ color: "oklch(0.88 0.18 80)" }}
              />
            </div>
            <h1
              className="text-2xl font-bold leading-tight"
              style={{
                color: "oklch(0.98 0 0)",
                fontFamily: "var(--font-display)",
              }}
            >
              {language === "hi"
                ? "नमस्ते, किसान मित्र!"
                : "Welcome, Farmer Friend!"}
            </h1>
            <p className="text-sm" style={{ color: "oklch(0.85 0.05 142)" }}>
              {t("welcomeSubtitle")}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Action section */}
      <motion.div
        className="flex-1 flex flex-col px-6 py-7 gap-5 bg-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {/* Login button */}
        <button
          type="button"
          onClick={handleLogin}
          disabled={loading}
          className="flex items-center justify-center gap-3 rounded-2xl text-base font-semibold transition-smooth disabled:opacity-60"
          style={{
            minHeight: "56px",
            background: "oklch(0.73 0.19 142)",
            color: "oklch(0.98 0 0)",
            boxShadow: "0 4px 20px oklch(0.55 0.2 142 / 0.35)",
          }}
          data-ocid="welcome.login_button"
        >
          <LogIn className="w-5 h-5" />
          {t("loginWithId")}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-border" />
          <span className="text-xs text-muted-foreground font-medium">
            {language === "hi" ? "या" : "or"}
          </span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Guest button */}
        <button
          type="button"
          onClick={handleGuest}
          disabled={loading}
          className="flex items-center justify-center gap-3 rounded-2xl text-base font-semibold border-2 transition-smooth disabled:opacity-60"
          style={{
            minHeight: "56px",
            borderColor: "oklch(0.73 0.19 142 / 0.4)",
            color: "oklch(0.55 0.18 142)",
            background: "transparent",
          }}
          data-ocid="welcome.guest_button"
        >
          <User className="w-5 h-5" />
          {t("continueAsGuest")}
        </button>

        {/* Feature highlights */}
        <div className="grid grid-cols-3 gap-2 mt-1">
          {featureCards.map((card, i) => (
            <FeatureCard
              key={card.title}
              icon={card.icon}
              title={card.title}
              desc={card.desc}
              delay={0.4 + i * 0.1}
            />
          ))}
        </div>

        {/* Footer tagline */}
        <p className="text-center text-xs text-muted-foreground mt-auto pt-2">
          {language === "hi"
            ? "किसानों के लिए, प्रौद्योगिकी द्वारा"
            : "For Farmers, By Technology"}
        </p>
      </motion.div>
    </div>
  );
}
