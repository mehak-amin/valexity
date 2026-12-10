/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/**
 * Shared clean Bento card used across the homepage, service pillars, and capability grids.
 * Stays crisp white at rest and highlights with Valexity purple accents on hover.
 */
export default function BentoFeatureCard({
  icon: Icon,
  badgeText,
  headerRight,
  title,
  description,
  bullets = [],
  ctaLabel,
  ctaTo,
  ctaHref,
  ctaExternal = false,
  onCtaClick,
  ctaIcon: CtaIcon,
  ctaPreNote,
  className = "",
}) {
  const buttonClass =
    "group/btn w-full py-2.5 px-4 rounded-xl bg-[#faf5ff] hover:bg-gradient-to-r hover:from-[#6b21a8] hover:to-[#9333ea] group-hover:bg-gradient-to-r group-hover:from-[#6b21a8] group-hover:to-[#9333ea] border border-[#e9d5ff] group-hover:border-transparent hover:border-transparent text-[#6b21a8] group-hover:text-white hover:text-white font-bold text-xs sm:text-[13px] flex items-center justify-between gap-2 transition-all duration-200 cursor-pointer";

  const buttonInner = (
    <>
      <span className="flex items-center gap-2">
        {CtaIcon && <CtaIcon className="w-4 h-4 shrink-0" />}
        <span>{ctaLabel}</span>
      </span>
      <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1" />
    </>
  );

  return (
    <div
      className={`group relative h-full rounded-2xl bg-white border border-slate-200/90 shadow-[0_8px_26px_rgba(15,23,42,0.05)] hover:border-[#af52de]/60 hover:shadow-[0_18px_40px_rgba(126,34,206,0.12)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden ${className}`}
    >
      {/* Top Gradient Accent Bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#6b21a8] via-[#9333ea] to-[#d978fc] opacity-70 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Header Row */}
          <div className="flex items-center justify-between gap-3 mb-5">
            {Icon && (
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6b21a8] to-[#9333ea] text-white flex items-center justify-center shrink-0 shadow-md shadow-[#6b21a8]/20 group-hover:scale-105 transition-transform duration-300">
                <Icon className="w-5 h-5" strokeWidth={2} />
              </div>
            )}

            {headerRight
              ? headerRight
              : badgeText && (
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#faf5ff] text-[#7e22ce] border border-[#edd5f8]">
                    {badgeText}
                  </span>
                )}
          </div>

          {/* Title & Description */}
          <h3 className="text-xl font-extrabold tracking-tight text-slate-950 group-hover:text-[#5b21b6] transition-colors">
            {title}
          </h3>
          <p className="mt-2.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
            {description}
          </p>

          {/* Bullets / Clickable Sub-Service Chips */}
          {bullets.length > 0 && (
            <div className="mt-5 space-y-2">
              {bullets.map((bullet, idx) => {
                if (typeof bullet === "string") {
                  return (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#faf8fd] border border-[#f1e8fb] text-xs font-semibold text-slate-700"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9333ea] shrink-0" />
                      <span>{bullet}</span>
                    </div>
                  );
                }

                const inner = (
                  <>
                    <span className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9333ea] shrink-0" />
                      <span>{bullet.label}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#9333ea] opacity-60 group-hover/item:opacity-100 group-hover/item:translate-x-0.5 transition-all shrink-0" />
                  </>
                );

                const rowClass =
                  "group/item flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#faf8fd] hover:bg-[#f3e8ff] border border-[#f1e8fb] hover:border-[#d8b4fe] text-xs font-semibold text-slate-700 hover:text-[#5b21b6] transition-all duration-200";

                return bullet.isAnchor ? (
                  <a key={bullet.label} href={bullet.route} className={rowClass}>
                    {inner}
                  </a>
                ) : (
                  <Link key={bullet.label} to={bullet.route} className={rowClass}>
                    {inner}
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        {ctaLabel && (
          <div className="mt-6 pt-4 border-t border-slate-100 space-y-2.5">
            {ctaPreNote && (
              <p className="text-[11px] font-semibold text-slate-400 text-center">
                {ctaPreNote}
              </p>
            )}
            {onCtaClick ? (
              <button type="button" onClick={onCtaClick} className={buttonClass}>
                {buttonInner}
              </button>
            ) : ctaHref ? (
              <a
                href={ctaHref}
                {...(ctaExternal
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={buttonClass}
              >
                {buttonInner}
              </a>
            ) : (
              <Link to={ctaTo || "/contact"} className={buttonClass}>
                {buttonInner}
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
