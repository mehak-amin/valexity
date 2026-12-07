import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Cookie, ShieldCheck, X } from "lucide-react";

const STORAGE_KEY = "valexity_cookie_preferences";

const DEFAULT_PREFERENCES = {
  essential: true,
  analytics: false,
  targeting: false,
  functional: true,
};

function loadPreferences() {
  if (typeof window === "undefined") return DEFAULT_PREFERENCES;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(raw);
    return {
      essential: true,
      analytics: Boolean(parsed.analytics),
      targeting: Boolean(parsed.targeting),
      functional: parsed.functional !== undefined ? Boolean(parsed.functional) : true,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

const PreferenceToggle = ({ checked, onChange, label }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={() => onChange(!checked)}
    className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#af52de] focus-visible:ring-offset-2 ${
      checked
        ? "bg-gradient-to-r from-[#d978fc] via-[#af52de] to-[#7e22ce] shadow-sm shadow-[#af52de]/35"
        : "bg-slate-200 hover:bg-slate-300"
    }`}
  >
    <span
      className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-md transition-transform duration-300 ${
        checked ? "translate-x-5" : "translate-x-0"
      }`}
    />
  </button>
);

export default function CookiePreferencesModal({ isOpen, onClose }) {
  const [preferences, setPreferences] = useState(loadPreferences);

  useEffect(() => {
    if (!isOpen) return;
    setPreferences(loadPreferences());
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const saveAndClose = (nextPrefs) => {
    const payload = {
      ...nextPrefs,
      essential: true,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      window.dispatchEvent(new CustomEvent("cookie-preferences-updated", { detail: payload }));
    } catch {
      // Ignore storage quota / privacy mode failures gracefully
    }
    setPreferences(payload);
    onClose();
  };

  const handleRejectAll = () => {
    saveAndClose({
      essential: true,
      analytics: false,
      targeting: false,
      functional: false,
    });
  };

  const handleAcceptAll = () => {
    saveAndClose({
      essential: true,
      analytics: true,
      targeting: true,
      functional: true,
    });
  };

  const handleSavePreferences = () => {
    saveAndClose(preferences);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 font-open-sans"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-preferences-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#170425]/65 backdrop-blur-xs"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            className="relative z-10 w-full max-w-[660px] rounded-3xl bg-white border border-[#edd5f8] shadow-[0_24px_80px_rgba(42,9,66,0.34)] overflow-hidden"
          >
            {/* Top Valexity Gradient Accent */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#d978fc] via-[#af52de] to-[#7e22ce]" />

            <div className="p-6 sm:p-9 max-h-[88vh] overflow-y-auto">
              {/* Header */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#faf3fd] text-[#af52de] border border-[#edd5f8] mb-3 font-montserrat">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Your Privacy Choices
                  </span>
                  <h2
                    id="cookie-preferences-title"
                    className="text-xl sm:text-2xl font-extrabold text-[#2a0942] font-montserrat tracking-tight flex items-center gap-2.5"
                  >
                    <span>Cookie Preferences</span>
                    <Cookie className="w-5 h-5 text-[#af52de]" />
                  </h2>
                  <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    Choose which tracking technologies you allow. Your choices are saved for future visits.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Cookie Preferences"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-slate-400 hover:text-[#af52de] hover:bg-[#faf3fd] border border-transparent hover:border-[#edd5f8] transition cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Preference Categories */}
              <div className="mt-7 divide-y divide-[#edd5f8]/75 border-b border-[#edd5f8]/75">
                {/* Essential */}
                <div className="py-5 flex items-center justify-between gap-5">
                  <div className="pr-2">
                    <h3 className="text-base font-bold text-[#2a0942] font-montserrat">
                      Essential (Always Active)
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Required for the website to function. Cannot be disabled.
                    </p>
                  </div>
                  <span className="shrink-0 inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 font-montserrat">
                    Always On
                  </span>
                </div>

                {/* Analytics */}
                <div className="py-5 flex items-center justify-between gap-5">
                  <div className="pr-2">
                    <h3 className="text-base font-bold text-[#2a0942] font-montserrat">
                      Analytics
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Google Analytics &amp; Pagesense — help us understand how visitors use the site. No personal data is sold.
                    </p>
                  </div>
                  <PreferenceToggle
                    checked={preferences.analytics}
                    onChange={(val) => setPreferences((prev) => ({ ...prev, analytics: val }))}
                    label="Toggle Analytics cookies"
                  />
                </div>

                {/* Targeting / Marketing */}
                <div className="py-5 flex items-center justify-between gap-5">
                  <div className="pr-2">
                    <h3 className="text-base font-bold text-[#2a0942] font-montserrat">
                      Targeting / Marketing
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Apollo — identifies companies visiting our site for business outreach. Enabling this means visit data may be shared with Apollo.io.
                    </p>
                  </div>
                  <PreferenceToggle
                    checked={preferences.targeting}
                    onChange={(val) => setPreferences((prev) => ({ ...prev, targeting: val }))}
                    label="Toggle Targeting and Marketing cookies"
                  />
                </div>

                {/* Functional */}
                <div className="py-5 flex items-center justify-between gap-5">
                  <div className="pr-2">
                    <h3 className="text-base font-bold text-[#2a0942] font-montserrat">
                      Functional
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Chatbase — powers our support chat widget.
                    </p>
                  </div>
                  <PreferenceToggle
                    checked={preferences.functional}
                    onChange={(val) => setPreferences((prev) => ({ ...prev, functional: val }))}
                    label="Toggle Functional cookies"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4 font-montserrat">
                <button
                  type="button"
                  onClick={handleRejectAll}
                  className="px-6 py-2.5 rounded-full text-sm font-semibold border border-[#af52de]/60 text-[#7e22ce] bg-white hover:bg-[#faf3fd] hover:border-[#af52de] transition cursor-pointer"
                >
                  Reject All
                </button>

                <button
                  type="button"
                  onClick={handleSavePreferences}
                  className="px-6 py-2.5 rounded-full text-sm font-semibold border border-[#af52de]/60 text-[#7e22ce] bg-white hover:bg-[#faf3fd] hover:border-[#af52de] transition cursor-pointer"
                >
                  Save Preferences
                </button>

                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="px-7 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#d978fc] via-[#af52de] to-[#7e22ce] hover:brightness-105 shadow-md shadow-[#af52de]/25 transition cursor-pointer"
                >
                  Accept All
                </button>
              </div>

              {/* Policy Footer Link */}
              <p className="mt-5 text-center text-xs sm:text-sm text-slate-500">
                Learn more in our{" "}
                <Link
                  to="/privacy-policy"
                  onClick={onClose}
                  className="text-[#af52de] hover:text-[#7e22ce] font-semibold underline transition"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
