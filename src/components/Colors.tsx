"use client";

import { useEffect, useRef } from "react";
import { useLang } from "@/lib/LanguageContext";
import type { TranslationKey } from "@/lib/i18n";
import { COLORS, ids, type ColorId } from "@/app/pesan/order";

// Same colours as the /pesan picker; add or remove them in order.ts.
const nameKeys: Record<ColorId, TranslationKey> = {
  hitam: "colorBlack",
  bone: "colorBone",
  kuning: "colorSunflower",
  birumuda: "colorCyan",
  marun: "colorDarkred",
  abu: "colorAsh",
  cokelat: "colorBrown",
  pink: "colorPink",
  oranye: "colorOrange",
  birutua: "colorNavy",
  zaitun: "colorOlive",
};

const swatches = ids.colors.map((id) => ({ hex: COLORS[id].hex, nameKey: nameKeys[id] }));

export default function Colors() {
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

  return (
    <section className="py-24 sm:py-32 px-6 bg-cream-dark" ref={sectionRef}>
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl mb-12 sm:mb-16 reveal">
          <p className="text-sm font-medium tracking-[0.2em] uppercase text-pine mb-4">
            {t("colorsLabel")}
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl text-bark mb-5">
            {t("colorsTitle")}
          </h2>
          <p className="text-lg text-bark-light/70 leading-relaxed">
            {t("colorsDesc")}
          </p>
        </div>

        <ul className="reveal reveal-delay-1 grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6">
          {swatches.map((swatch) => (
            <li key={swatch.nameKey} className="group">
              <div
                className="aspect-[4/3] rounded-xl border border-bark/10 shadow-sm transition-transform duration-300 group-hover:-translate-y-1"
                style={{ backgroundColor: swatch.hex }}
                aria-hidden="true"
              />
              <p className="mt-3 text-sm font-medium text-bark-light/80">
                {t(swatch.nameKey)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
