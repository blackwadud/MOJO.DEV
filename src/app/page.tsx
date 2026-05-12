"use client";

import { useEffect, useState } from "react";

type LinkItem = {
  label: string;
  href: string;
  meta?: string;
};

type Lang = "en" | "ja";

const works: LinkItem[] = [
  { label: "FundastA", meta: "(2025)", href: "https://fundasta.co.jp/home" },
  { label: "CashMatrix", meta: "(2024)", href: "https://cashmatrix.ng/" },
  { label: "Lytical Tech", meta: "(2023)", href: "https://www.lyticaltechnology.com/" },
  { label: "Zercom Systems", meta: "(2021)", href: "https://zercomsystems.com/" },
  { label: "OffMyChest", meta: "(2020)", href: "#" },
];

const contacts: LinkItem[] = [
  { label: "X", href: "https://x.com/blackwadud" },
  { label: "Instagram", href: "https://instagram.com/wadud.bakare" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/blackwadud" },
  { label: "Medium", href: "https://medium.com/@blackwadud" },
  { label: "GitHub", href: "https://github.com/blackwadud" },
  { label: "Email", href: "mailto:bakaretim18@gmail.com" },
];

const text = {
  en: {
    title1: "Software",
    title2: "Engineer",
    comingSoon: "Full site soon",
    recentWorks: "Recent works",
    contact: "Contact",
    credit: "Inspired by Udoh Idorenyin",
    langToggle: "日本語",
  },
  ja: {
    // Japanese + English meaning (you asked for Japanese + English)
    title1: "ソフトウェア", // Software
    title2: "エンジニア", // Engineer
    comingSoon: "近日公開", // Coming soon
    recentWorks: "最近の制作", // Recent works
    contact: "連絡先", // Contact
    credit: "Udoh Idorenyin にインスパイアされました", // Inspired by Udoh Idorenyin
    langToggle: "EN",
  },
} as const;

export default function Home() {
  const [isDark, setIsDark] = useState(false);
  const [lang, setLang] = useState<Lang>("en");

  // theme init (sync from html.dark)
  useEffect(() => {
    const dark = document.documentElement.classList.contains("dark");
    setIsDark(dark);

    const savedTheme = localStorage.getItem("theme");
    if (!savedTheme) localStorage.setItem("theme", dark ? "dark" : "light");

    const savedLang = localStorage.getItem("lang") as Lang | null;
    if (savedLang === "en" || savedLang === "ja") setLang(savedLang);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem("lang", lang);
  }, [lang]);

  const t = text[lang];

  return (
    <main className="h-screen overflow-hidden px-5 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-10">
      {/* ===== MOBILE HEADER (visible < lg) ===== */}
      <div className="mb-10 flex items-start justify-between lg:hidden">
        <div>
          <h1 className="text-[34px] font-semibold leading-[0.95] tracking-tight sm:text-[42px]">
            Abdulwadud
            <br />
            Bakare
          </h1>
          <h2 className="mt-6 text-[34px] font-semibold leading-[0.95] tracking-tight sm:text-[42px]">
            {t.title1}
            <br />
            {t.title2}
          </h2>

          {/* When Japanese is selected, show the English meaning too (small) */}
          {lang === "ja" && (
            <p className="mt-2 text-xs font-medium opacity-70">
              Software Engineer
            </p>
          )}
        </div>

        <div className="flex flex-col items-end gap-4">
          <p className="text-sm font-medium opacity-80">{t.comingSoon}</p>

          <div className="flex items-center gap-4">
            {/* Language toggle */}
            <button
              onClick={() => setLang((v) => (v === "en" ? "ja" : "en"))}
              className="text-xs font-medium opacity-70 hover:opacity-100 transition"
              aria-label="Toggle language"
            >
              {t.langToggle}
            </button>

            {/* Theme toggle */}
            <button
              onClick={() => setIsDark((v) => !v)}
              aria-label="Toggle theme"
              className="h-3 w-3 rounded-full border border-current"
              style={{ backgroundColor: isDark ? "currentColor" : "transparent" }}
            />
          </div>
        </div>
      </div>

      {/* ===== DESKTOP GRID (lg+) ===== */}
      <div className="hidden h-full grid-cols-12 lg:grid">
        {/* LEFT (fixed) */}
        <aside className="col-span-4">
          <h1 className="text-[52px] font-semibold leading-[0.95] tracking-tight xl:text-[64px] xl:leading-[0.9]">
            Abdulwadud
            <br />
            Bakare
          </h1>
        </aside>

        {/* RIGHT (scroll only) */}
        <section className="no-scrollbar col-span-8 overflow-y-auto">
          <div className="grid grid-cols-12">
            {/* Header row */}
            <div className="col-span-12">
              <div className="grid grid-cols-12 items-start">
                <div className="col-span-6 col-start-2">
                  <h2 className="text-[52px] font-semibold leading-[0.95] tracking-tight xl:text-[64px] xl:leading-[0.9]">
                    {t.title1}
                    <br />
                    {t.title2}
                  </h2>

                  {/* When Japanese is selected, show the English meaning too (small) */}
                  {lang === "ja" && (
                    <p className="mt-2 text-xs font-medium opacity-70">
                      Software Engineer
                    </p>
                  )}
                </div>

                <div className="col-span-3 col-start-10 flex items-center justify-end gap-6 text-right">
                  {/* Coming soon */}
                  <p className="text-sm font-medium">{t.comingSoon}</p>

                  {/* Language toggle */}
                  <button
                    onClick={() => setLang((v) => (v === "en" ? "ja" : "en"))}
                    className="text-xs font-medium opacity-70 hover:opacity-100 transition"
                    aria-label="Toggle language"
                  >
                    {t.langToggle}
                  </button>

                  {/* Theme toggle */}
                  <button
                    onClick={() => setIsDark((v) => !v)}
                    aria-label="Toggle theme"
                    className="h-3 w-3 rounded-full border border-current"
                    style={{
                      backgroundColor: isDark ? "currentColor" : "transparent",
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="col-span-12 h-44" />

            {/* Recent works */}
            <div className="col-span-6 col-start-2">
              <p className="mb-6 text-xs font-medium">{t.recentWorks}</p>

              <ul className="space-y-1 text-[64px] font-semibold leading-[0.9] tracking-tight">
                {works.map((w) => (
                  <li key={w.label} className="group">
                    <a
                      href={w.href}
                      target={w.href.startsWith("http") ? "_blank" : undefined}
                      rel={w.href.startsWith("http") ? "noreferrer" : undefined}
                      className="web3-link inline-block"
                    >
                      {w.label}
                    </a>

                    {w.meta && (
                      <span className="ml-3 align-top text-sm font-medium opacity-0 transition-opacity duration-150 group-hover:opacity-60">
                        {w.meta}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-12 h-32" />

            {/* Contact */}
            <div className="col-span-6 col-start-2">
              <p className="mb-6 text-xs font-medium">{t.contact}</p>

              <ul className="space-y-1 text-[64px] font-semibold leading-[0.9] tracking-tight">
                {contacts.map((c) => (
                  <li key={c.label} className="group">
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                      className="web3-link inline-block"
                    >
                      {c.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-12 h-52" />
          </div>
        </section>
      </div>

      {/* ===== MOBILE CONTENT (scrollable) ===== */}
      <div className="no-scrollbar h-[calc(100vh-160px)] overflow-y-auto lg:hidden">
        {/* Recent works */}
        <div className="mt-10">
          <p className="mb-5 text-xs font-medium opacity-80">{t.recentWorks}</p>

          <ul className="space-y-3 text-[34px] font-semibold leading-[0.95] tracking-tight sm:text-[42px]">
            {works.map((w) => (
              <li key={w.label} className="group">
                <a
                  href={w.href}
                  target={w.href.startsWith("http") ? "_blank" : undefined}
                  rel={w.href.startsWith("http") ? "noreferrer" : undefined}
                  className="web3-link inline-block"
                >
                  {w.label}
                </a>

                {w.meta && (
                  <span className="ml-3 align-top text-sm font-medium opacity-60 sm:text-base">
                    {w.meta}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="h-16" />

        {/* Contact */}
        <div>
          <p className="mb-5 text-xs font-medium opacity-80">{t.contact}</p>

          <ul className="space-y-3 text-[34px] font-semibold leading-[0.95] tracking-tight sm:text-[42px]">
            {contacts.map((c) => (
              <li key={c.label} className="group">
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                  className="web3-link inline-block"
                >
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="h-20" />
      </div>

      {/* Credit */}
      <div className="pointer-events-none fixed bottom-5 right-5 text-xs opacity-60 lg:bottom-6 lg:right-8">
        {t.credit}
        {lang === "ja" && <span className="ml-2 opacity-70">/ Inspired by Udoh Idorenyin</span>}
      </div>
    </main>
  );
}
