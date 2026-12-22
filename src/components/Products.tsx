"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLang } from "@/lib/LanguageContext";

export default function Products() {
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

  const products = [
    {
      nameKey: "plaqueName" as const,
      taglineKey: "plaqueTagline" as const,
      descKey: "plaqueDesc" as const,
      details: [t("plaqueDetail1"), t("plaqueDetail2"), t("plaqueDetail3")],
      priceKey: "plaquePrice" as const,
      image: "/pesan/F07_plakat-merah-rute-hitam.jpg",
      accent: "bg-pine",
      rotate: false,
    },
    {
      nameKey: "terrainName" as const,
      taglineKey: "terrainTagline" as const,
      descKey: "terrainDesc" as const,
      details: [t("terrainDetail1"), t("terrainDetail2"), t("terrainDetail3")],
      priceKey: "terrainPrice" as const,
      image: "/products/terrain-iso.jpeg",
      accent: "bg-sage",
      rotate: false,
    },
    {
      nameKey: "puzzleName" as const,
      taglineKey: "puzzleTagline" as const,
      descKey: "puzzleDesc" as const,
      details: [t("puzzleDetail1"), t("puzzleDetail2"), t("puzzleDetail3")],
      priceKey: "puzzlePrice" as const,
      image: "/pesan/P01_puzzle-hexagon-hitam-oranye.jpg",
      accent: "bg-pine",
      rotate: false,
    },
    {
      nameKey: "keychainName" as const,
      taglineKey: "keychainTagline" as const,
      descKey: "keychainDesc" as const,
      details: [t("keychainDetail1"), t("keychainDetail2"), t("keychainDetail3")],
      priceKey: "keychainPrice" as const,
      image: "/products/keychain-black.jpeg",
      accent: "bg-clay",
      rotate: false,
    },
  ];

  return (
    <section
      id="products"
      className="py-24 sm:py-32 px-6 bg-gradient-to-b from-cream to-cream-dark"
      ref={sectionRef}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 sm:mb-20 reveal">
          <p className="text-sm font-medium tracking-[0.2em] uppercase text-pine mb-4">
            {t("productsLabel")}
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl text-bark">
            {t("productsTitle")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {products.map((product, i) => (
            <div
              key={product.nameKey}
              className={`reveal reveal-delay-${(i % 2) + 1} group relative rounded-2xl bg-warm-white border border-sand/60 overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-bark/[0.04] hover:-translate-y-1`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-sand-light">
                <Image
                  src={product.image}
                  alt={t(product.nameKey)}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={`object-cover transition-transform duration-700 group-hover:scale-105 ${product.rotate ? "rotate-90 scale-125" : ""}`}
                />
              </div>

              <div className="p-8 sm:p-10">
                <h3 className="font-heading text-3xl text-bark mb-1">
                  {t(product.nameKey)}
                </h3>
                <p className="text-sm font-medium text-pine mb-4">
                  {t(product.taglineKey)}
                </p>
                <p className="text-bark-light/70 leading-relaxed mb-5">
                  {t(product.descKey)}
                </p>
                <p className="flex items-baseline gap-2 mb-6">
                  <span className="text-xs uppercase tracking-wider text-bark-light/50">
                    {t("priceFrom")}
                  </span>
                  <span className="font-heading text-2xl text-pine">
                    {t(product.priceKey)}
                  </span>
                </p>
                <ul className="space-y-2">
                  {product.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-2 text-sm text-bark-light/60">
                      <div className={`w-1 h-1 rounded-full ${product.accent}`} />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <p className="reveal mt-12 text-center text-sm text-bark-light/60 max-w-md mx-auto">
          {t("priceNote")}
        </p>
      </div>
    </section>
  );
}
