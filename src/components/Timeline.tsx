"use client";

import { useEffect, useRef } from "react";
import { useLang } from "@/lib/LanguageContext";

export default function Timeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { t } = useLang();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const steps = [
    { label: t("timelineStep1"), time: "" },
    { label: t("timelineStep2"), time: t("timelineTime2") },
    { label: t("timelineStep3"), time: t("timelineTime3") },
    { label: t("timelineStep4"), time: t("timelineTime4") },
  ];

  return (
    <section className="py-16 sm:py-20 px-6 bg-cream-dark" ref={sectionRef}>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12 reveal">
          <p className="text-sm font-medium tracking-[0.2em] uppercase text-pine mb-3">
            {t("timelineTitle")}
          </p>
        </div>

        <div className="reveal reveal-delay-1 relative">
          {/* Continuous line */}
          <div className="absolute top-6 left-0 right-0 h-px bg-pine/20" />

          {/* Steps */}
          <div className="flex justify-between">
            {steps.map((step, i) => (
              <div key={step.label} className="flex flex-col items-center relative z-10">
                <div className="w-12 h-12 rounded-full bg-cream border-2 border-pine/30 flex items-center justify-center text-pine font-heading font-bold text-sm">
                  {i + 1}
                </div>
                <div className="mt-4 text-center">
                  <p className="font-medium text-bark text-sm">{step.label}</p>
                  {step.time && (
                    <p className="text-xs text-pine mt-1">{step.time}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
