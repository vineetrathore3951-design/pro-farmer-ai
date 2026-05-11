import { Layout } from "@/components/Layout";
import { useLanguage } from "@/context/LanguageContext";
import { useAppStore } from "@/store";
import type { Language } from "@/types";
import {
  Bell,
  ChevronRight,
  Edit3,
  Globe,
  HelpCircle,
  Info,
  LogOut,
  MapPin,
  MessageSquare,
  Phone,
  Star,
  User,
  Wheat,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

type ModalType = "help" | "about" | "feedback" | "logout" | null;

const CROP_TYPES = [
  "Rice",
  "Wheat",
  "Cotton",
  "Vegetables",
  "Mixed",
  "Maize",
  "Sugarcane",
  "Pulses",
];

const FUTURE_FEATURES = [
  {
    emoji: "🐄",
    title: "Animal Disease Detection",
    desc: "AI-powered livestock health diagnosis",
  },
  {
    emoji: "🐰",
    title: "Animal Behavior Analysis",
    desc: "Monitor animal patterns for early alerts",
  },
  {
    emoji: "⛅",
    title: "Weather Alerts",
    desc: "Hyper-local farm weather forecasts",
  },
  {
    emoji: "💧",
    title: "Smart Irrigation AI",
    desc: "Automate watering based on soil sensors",
  },
  {
    emoji: "🚁",
    title: "Drone Crop Monitoring",
    desc: "Aerial field analysis via drone AI",
  },
  {
    emoji: "🎤",
    title: "AI Voice Assistant",
    desc: "Ask farming questions in Hindi & English",
  },
  {
    emoji: "🏛️",
    title: "Govt Scheme Assistant",
    desc: "Navigate subsidies and government schemes",
  },
  {
    emoji: "📶",
    title: "Live Crop Health Monitor",
    desc: "Real-time field vitals via IoT sensors",
  },
];

function Modal({
  open,
  onClose,
  title,
  children,
  ocid,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  ocid: string;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-foreground/30 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed inset-x-4 bottom-4 z-50 max-w-lg mx-auto rounded-3xl bg-card shadow-2xl overflow-hidden"
            data-ocid={ocid}
          >
            <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-border">
              <h2
                className="text-base font-bold text-foreground"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-muted transition-smooth"
                data-ocid={`${ocid}.close_button`}
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
            <div className="px-5 pb-6 overflow-y-auto max-h-[70vh]">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function Profile() {
  const { t, language, setLanguage } = useLanguage();
  const { profile, setProfile, currentUser, setCurrentUser } = useAppStore(
    (s) => ({
      profile: s.profile,
      setProfile: s.setProfile,
      currentUser: s.currentUser,
      setCurrentUser: s.setCurrentUser,
    }),
  );

  const [name, setName] = useState(profile?.name ?? currentUser?.name ?? "");
  const [village, setVillage] = useState(profile?.village ?? "");
  const [cropType, setCropType] = useState(profile?.cropType ?? CROP_TYPES[0]);
  const [phone, setPhone] = useState(profile?.phone ?? "");
  const [notifications, setNotifications] = useState(
    profile?.notifications ?? true,
  );
  const [modal, setModal] = useState<ModalType>(null);
  const [rating, setRating] = useState(0);
  const [feedbackText, setFeedbackText] = useState("");

  const initials =
    name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "F";

  const handleSave = () => {
    setProfile({ name, village, cropType, phone, language, notifications });
    setCurrentUser({
      name: name || currentUser?.name || "Farmer",
      isGuest: currentUser?.isGuest ?? true,
    });
    toast.success(t("profileSaved"), { icon: "🌿" });
  };

  const handleFeedbackSubmit = () => {
    toast.success("Thank you for your feedback!", { icon: "🙏" });
    setFeedbackText("");
    setRating(0);
    setModal(null);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setModal(null);
    toast("Logged out successfully");
    window.location.href = "/welcome";
  };

  const menuItems = [
    {
      icon: HelpCircle,
      label: t("helpSupport"),
      ocid: "profile.help_button",
      modal: "help" as ModalType,
    },
    {
      icon: Info,
      label: t("aboutApp"),
      ocid: "profile.about_button",
      modal: "about" as ModalType,
    },
    {
      icon: MessageSquare,
      label: t("feedback"),
      ocid: "profile.feedback_button",
      modal: "feedback" as ModalType,
    },
  ];

  return (
    <Layout>
      {/* Header */}
      <div className="zone-elevated px-5 pt-12 pb-5">
        <div className="flex items-start gap-4">
          <div className="relative">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-primary-foreground text-xl font-bold shadow-md"
              style={{ background: "oklch(0.73 0.19 142)" }}
            >
              {initials}
            </div>
            <button
              type="button"
              className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center bg-card border-2 border-border shadow-sm"
              onClick={() => document.getElementById("profile-name")?.focus()}
              data-ocid="profile.edit_avatar_button"
            >
              <Edit3 className="w-3 h-3 text-muted-foreground" />
            </button>
          </div>
          <div>
            <h1
              className="text-lg font-bold text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {name || t("farmer")}
            </h1>
            <p className="text-xs text-muted-foreground">
              {currentUser?.isGuest ? "अतिथि | Guest" : "रजिस्टर्ड किसान"}
            </p>
            {village && (
              <div className="flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-muted-foreground" />
                <p className="text-xs text-muted-foreground">{village}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div
        className="px-4 py-5 space-y-4 bg-background"
        data-ocid="profile.page"
      >
        {/* Form */}
        <div className="card-base space-y-4" data-ocid="profile.form">
          <h2
            className="text-sm font-semibold text-foreground"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Farmer Information
          </h2>

          <div className="space-y-1.5">
            <label
              htmlFor="profile-name"
              className="text-xs font-medium text-foreground flex items-center gap-1.5"
            >
              <User className="w-3.5 h-3.5" />
              {t("farmerName")}
            </label>
            <input
              id="profile-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ramesh Kumar"
              className="w-full rounded-xl border border-input bg-background px-3 py-3 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-smooth"
              data-ocid="profile.name_input"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="profile-village"
              className="text-xs font-medium text-foreground flex items-center gap-1.5"
            >
              <MapPin className="w-3.5 h-3.5" />
              {t("village")}
            </label>
            <input
              id="profile-village"
              type="text"
              value={village}
              onChange={(e) => setVillage(e.target.value)}
              placeholder="e.g. Rampur, UP"
              className="w-full rounded-xl border border-input bg-background px-3 py-3 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-smooth"
              data-ocid="profile.village_input"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label
                htmlFor="profile-crop"
                className="text-xs font-medium text-foreground flex items-center gap-1.5"
              >
                <Wheat className="w-3.5 h-3.5" />
                {t("cropTypeField")}
              </label>
              <select
                id="profile-crop"
                value={cropType}
                onChange={(e) => setCropType(e.target.value)}
                className="w-full rounded-xl border border-input bg-background px-3 py-3 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-smooth appearance-none"
                data-ocid="profile.crop_select"
              >
                {CROP_TYPES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="profile-phone"
                className="text-xs font-medium text-foreground flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                {t("phoneNumber")}
              </label>
              <input
                id="profile-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 9876..."
                className="w-full rounded-xl border border-input bg-background px-3 py-3 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-smooth"
                data-ocid="profile.phone_input"
              />
            </div>
          </div>

          {/* Language */}
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-foreground flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" />
              {t("language")}
            </p>
            <div className="flex gap-2">
              {(["en", "hi"] as Language[]).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  className={[
                    "flex-1 py-3 rounded-xl text-sm font-medium border transition-smooth",
                    language === lang
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-muted-foreground border-input hover:border-primary/50",
                  ].join(" ")}
                  data-ocid={`profile.lang_${lang}`}
                >
                  {lang === "en" ? "🇬🇧 English" : "🇮🇳 हिंदी"}
                </button>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-foreground">
                {t("notificationSettings")}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setNotifications(!notifications)}
              className={[
                "w-12 h-6 rounded-full relative transition-smooth",
                notifications ? "bg-primary" : "bg-muted",
              ].join(" ")}
              data-ocid="profile.notifications_switch"
            >
              <span
                className={[
                  "absolute top-0.5 w-5 h-5 bg-card rounded-full shadow transition-smooth",
                  notifications ? "left-6" : "left-0.5",
                ].join(" ")}
              />
            </button>
          </div>

          <button
            type="button"
            onClick={handleSave}
            className="btn-touch btn-primary w-full rounded-2xl"
            data-ocid="profile.save_button"
          >
            {t("saveProfile")}
          </button>
        </div>

        {/* Settings Menu */}
        <div className="card-base space-y-1 p-2">
          {menuItems.map(({ icon: Icon, label, ocid, modal: m }) => (
            <button
              key={label}
              type="button"
              onClick={() => setModal(m)}
              className="w-full flex items-center gap-3 px-3 py-3.5 rounded-xl hover:bg-muted/50 transition-smooth text-left"
              data-ocid={ocid}
            >
              <Icon className="w-4 h-4 text-muted-foreground" />
              <span className="flex-1 text-sm text-foreground">{label}</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => setModal("logout")}
            className="w-full flex items-center gap-3 px-3 py-3.5 rounded-xl hover:bg-destructive/10 transition-smooth text-left"
            data-ocid="profile.logout_button"
          >
            <LogOut className="w-4 h-4 text-destructive" />
            <span className="flex-1 text-sm text-destructive">
              {t("logout")}
            </span>
          </button>
        </div>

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

      {/* Help & Support Modal */}
      <Modal
        open={modal === "help"}
        onClose={() => setModal(null)}
        title="📞 Help & Support"
        ocid="profile.help_dialog"
      >
        <div className="space-y-4 pt-4">
          <div
            className="rounded-2xl p-4"
            style={{ background: "oklch(0.97 0.04 142)" }}
          >
            <p className="text-sm font-semibold text-foreground">
              Toll-Free Helpline
            </p>
            <p
              className="text-xl font-bold mt-1"
              style={{ color: "oklch(0.5 0.18 142)" }}
            >
              1800-XXX-XXXX
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Available Mon–Sat, 9am–6pm
            </p>
          </div>
          <div className="space-y-3">
            {[
              {
                icon: "📱",
                title: "WhatsApp Support",
                desc: "Chat with us on +91 98765 43210",
              },
              {
                icon: "📧",
                title: "Email Support",
                desc: "support@profarmer.ai",
              },
              {
                icon: "📚",
                title: "User Guide",
                desc: "Step-by-step app tutorials in Hindi",
              },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3">
                <span className="text-xl">{icon}</span>
                <div>
                  <p className="text-sm font-medium text-foreground">{title}</p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setModal(null)}
            className="btn-touch btn-primary w-full rounded-2xl mt-2"
            data-ocid="profile.help_dialog.close_button"
          >
            Got it, thanks!
          </button>
        </div>
      </Modal>

      {/* About App Modal */}
      <Modal
        open={modal === "about"}
        onClose={() => setModal(null)}
        title="🌿 About Pro Farmer AI"
        ocid="profile.about_dialog"
      >
        <div className="space-y-5 pt-4">
          <div
            className="rounded-2xl p-4"
            style={{ background: "oklch(0.97 0.04 142)" }}
          >
            <p className="text-sm text-foreground leading-relaxed">
              Pro Farmer AI is an AI-powered smart agriculture support platform
              designed to help farmers through plant disease detection, crop
              recommendation, and intelligent farming assistance.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
              Our Vision
            </h3>
            <p className="text-sm text-foreground">
              To empower every farmer with intelligent technology — making
              expert agricultural knowledge accessible to rural communities
              across India.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
              Social Impact
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: "40%", label: "Less Crop Loss" },
                { value: "25%", label: "Higher Yield" },
                { value: "10M", label: "Farmers by 2027" },
              ].map(({ value, label }) => (
                <div
                  key={label}
                  className="rounded-xl p-3 text-center"
                  style={{ background: "oklch(0.97 0.06 90)" }}
                >
                  <p
                    className="text-lg font-bold"
                    style={{ color: "oklch(0.5 0.18 142)" }}
                  >
                    {value}
                  </p>
                  <p className="text-[10px] text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">
              Coming Soon Features
            </h3>
            <div className="space-y-2">
              {FUTURE_FEATURES.map(({ emoji, title, desc }) => (
                <div key={title} className="flex items-center gap-3">
                  <span className="text-base w-6 text-center">{emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground">
                      {title}
                    </p>
                    <p className="text-[10px] text-muted-foreground truncate">
                      {desc}
                    </p>
                  </div>
                  <span
                    className="flex-shrink-0 text-[9px] font-semibold px-1.5 py-0.5 rounded-full"
                    style={{
                      background: "oklch(0.97 0.04 142)",
                      color: "oklch(0.5 0.18 142)",
                    }}
                  >
                    Soon
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[10px] text-muted-foreground text-center">
            Version 1.0.0 • Built for Innovation Competitions
          </p>
        </div>
      </Modal>

      {/* Feedback Modal */}
      <Modal
        open={modal === "feedback"}
        onClose={() => setModal(null)}
        title="💬 Send Feedback"
        ocid="profile.feedback_dialog"
      >
        <div className="space-y-5 pt-4">
          <div>
            <p className="text-sm font-medium text-foreground mb-3">
              How would you rate Pro Farmer AI?
            </p>
            <div className="flex gap-2 justify-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="w-12 h-12 rounded-xl flex items-center justify-center transition-smooth hover:scale-110"
                  style={{
                    background:
                      star <= rating
                        ? "oklch(0.97 0.08 75)"
                        : "oklch(0.96 0 0)",
                  }}
                  data-ocid={`profile.feedback_star.${star}`}
                >
                  <Star
                    className="w-6 h-6"
                    style={{
                      color:
                        star <= rating
                          ? "oklch(0.75 0.18 75)"
                          : "oklch(0.7 0 0)",
                      fill:
                        star <= rating ? "oklch(0.75 0.18 75)" : "transparent",
                    }}
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="feedback-text"
              className="text-xs font-medium text-foreground"
            >
              Share your thoughts (optional)
            </label>
            <textarea
              id="feedback-text"
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              placeholder="Tell us how we can improve for farmers..."
              rows={3}
              className="w-full rounded-xl border border-input bg-background px-3 py-3 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-smooth resize-none"
              data-ocid="profile.feedback_textarea"
            />
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setModal(null)}
              className="flex-1 py-3 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:bg-muted/50 transition-smooth"
              data-ocid="profile.feedback_dialog.cancel_button"
            >
              {t("cancel")}
            </button>
            <button
              type="button"
              onClick={handleFeedbackSubmit}
              className="flex-1 btn-touch btn-primary rounded-xl"
              data-ocid="profile.feedback_dialog.submit_button"
            >
              Send Feedback
            </button>
          </div>
        </div>
      </Modal>

      {/* Logout Confirmation Modal */}
      <Modal
        open={modal === "logout"}
        onClose={() => setModal(null)}
        title="🚪 Logout"
        ocid="profile.logout_dialog"
      >
        <div className="space-y-4 pt-4">
          <p className="text-sm text-foreground">
            Are you sure you want to logout? Your local data will be saved.
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setModal(null)}
              className="flex-1 py-3 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:bg-muted/50 transition-smooth"
              data-ocid="profile.logout_dialog.cancel_button"
            >
              {t("cancel")}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="flex-1 py-3 rounded-xl text-sm font-semibold text-destructive-foreground transition-smooth"
              style={{ background: "oklch(0.55 0.22 25)" }}
              data-ocid="profile.logout_dialog.confirm_button"
            >
              Yes, Logout
            </button>
          </div>
        </div>
      </Modal>
    </Layout>
  );
}
