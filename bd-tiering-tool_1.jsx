import { useState, useMemo, useEffect } from "react";
import { ChevronDown, TrendingUp, MapPin, Briefcase, Users, Target } from "lucide-react";

// ----- Data extracted from BD Tiering Tool Q4 2025 -----

const REGION_FORMAT_LINKEDIN = [
  ["Nordics", "All Formats", 99, 9.4],
  ["Spain", "All Formats", 85, 8.0],
  ["France", "All Formats", 72, 6.6],
  ["Germany", "All Formats", 70, 6.4],
  ["UK", "All Formats", 62, 5.6],
  ["Benelux", "All Formats", 60, 5.4],
  ["Switzerland", "All Formats", 50, 4.4],
  ["NAMER", "All Formats", 49, 4.3],
  ["APAC", "All Formats", 45, 3.9],
  ["US", "All Formats", 44, 3.8],
  ["Eastern Europe", "All Formats", 39, 3.3],
  ["EMEA", "All Formats", 33, 2.7],
  ["Middle East", "All Formats", 32, 2.6],
  ["UK", "Large", 79, 7.3],
  ["France", "Large", 67, 6.1],
  ["NAMER", "Large", 44, 3.9],
  ["Middle East", "Large", 45, 3.9],
  ["Benelux", "Large", 16, 1.0],
  ["Germany", "Large", 33, 2.7],
  ["Nordics", "Large", 33, 2.7],
  ["Spain", "Large", 33, 2.7],
  ["EMEA", "Large", 33, 2.7],
  ["Switzerland", "Large", 33, 2.7],
  ["APAC", "Large", 33, 2.7],
  ["Eastern Europe", "Large", 33, 2.7],
  ["US", "Large", 33, 2.7],
  ["France", "On-Demand", 76, 7.0],
  ["Nordics", "On-Demand", 75, 6.9],
  ["Germany", "On-Demand", 39, 3.3],
  ["Eastern Europe", "On-Demand", 39, 3.3],
  ["EMEA", "On-Demand", 33, 2.7],
  ["NAMER", "On-Demand", 28, 2.1],
  ["UK", "On-Demand", 28, 2.1],
  ["Spain", "On-Demand", 33, 2.7],
  ["Benelux", "On-Demand", 33, 2.7],
  ["Middle East", "On-Demand", 33, 2.7],
  ["Switzerland", "On-Demand", 33, 2.7],
  ["APAC", "On-Demand", 33, 2.7],
  ["US", "On-Demand", 28, 2.1],
  ["Nordics", "Small", 105, 10.0],
  ["France", "Small", 87, 8.2],
  ["Benelux", "Small", 87, 8.2],
  ["Spain", "Small", 85, 8.0],
  ["NAMER", "Small", 71, 6.5],
  ["Germany", "Small", 66, 6.0],
  ["Switzerland", "Small", 50, 4.4],
  ["UK", "Small", 49, 4.3],
  ["APAC", "Small", 45, 3.9],
  ["Middle East", "Small", 25, 1.9],
  ["EMEA", "Small", 54, 5.1],
  ["Eastern Europe", "Small", 54, 5.1],
  ["US", "Small", 71, 6.5],
  ["France", "Virtual", 76, 7.0],
  ["Nordics", "Virtual", 75, 6.9],
  ["Germany", "Virtual", 39, 3.3],
  ["Eastern Europe", "Virtual", 39, 3.3],
  ["EMEA", "Virtual", 33, 2.7],
  ["NAMER", "Virtual", 28, 2.1],
  ["UK", "Virtual", 28, 2.1],
  ["Spain", "Virtual", 33, 2.7],
  ["Benelux", "Virtual", 33, 2.7],
  ["Middle East", "Virtual", 33, 2.7],
  ["Switzerland", "Virtual", 33, 2.7],
  ["APAC", "Virtual", 33, 2.7],
  ["US", "Virtual", 28, 2.1],
];

const REGION_FORMAT_DIALS = [
  ["Benelux", "Small", 190, 10],
  ["Switzerland", "Small", 166, 8.61],
  ["APAC", "Small", 111.71, 5.45],
  ["Eastern Europe", "Small", 111.71, 5.45],
  ["EMEA", "Small", 111.71, 5.45],
  ["France", "Small", 111.71, 5.45],
  ["NAMER", "Small", 105, 5.06],
  ["NAMER", "Large", 103, 4.95],
  ["UK", "Small", 98, 4.66],
  ["Middle East", "Virtual", 84, 3.85],
  ["Middle East", "On-Demand", 84, 3.85],
  ["NAMER", "All Formats", 83, 3.79],
  ["APAC", "Virtual", 82, 3.73],
  ["Benelux", "Virtual", 82, 3.73],
  ["Eastern Europe", "Virtual", 82, 3.73],
  ["EMEA", "Virtual", 82, 3.73],
  ["France", "Virtual", 82, 3.73],
  ["Germany", "Virtual", 82, 3.73],
  ["Nordics", "Virtual", 82, 3.73],
  ["Spain", "Virtual", 82, 3.73],
  ["Switzerland", "Virtual", 82, 3.73],
  ["UK", "Virtual", 82, 3.73],
  ["APAC", "On-Demand", 82, 3.73],
  ["Benelux", "On-Demand", 82, 3.73],
  ["Eastern Europe", "On-Demand", 82, 3.73],
  ["EMEA", "On-Demand", 82, 3.73],
  ["France", "On-Demand", 82, 3.73],
  ["Germany", "On-Demand", 82, 3.73],
  ["Nordics", "On-Demand", 82, 3.73],
  ["Spain", "On-Demand", 82, 3.73],
  ["Switzerland", "On-Demand", 82, 3.73],
  ["UK", "On-Demand", 82, 3.73],
  ["Middle East", "Small", 78, 3.5],
  ["NAMER", "Virtual", 78, 3.5],
  ["NAMER", "On-Demand", 78, 3.5],
  ["APAC", "All Formats", 76.57, 3.41],
  ["Benelux", "All Formats", 76.57, 3.41],
  ["Eastern Europe", "All Formats", 76.57, 3.41],
  ["EMEA", "All Formats", 76.57, 3.41],
  ["France", "All Formats", 76.57, 3.41],
  ["Germany", "All Formats", 76.57, 3.41],
  ["Middle East", "All Formats", 76.57, 3.41],
  ["Nordics", "All Formats", 76.57, 3.41],
  ["Spain", "All Formats", 76.57, 3.41],
  ["Switzerland", "All Formats", 76.57, 3.41],
  ["UK", "All Formats", 76.57, 3.41],
  ["Nordics", "Small", 73, 3.21],
  ["Germany", "Small", 47, 1.7],
  ["APAC", "Large", 36, 1.06],
  ["Benelux", "Large", 36, 1.06],
  ["Eastern Europe", "Large", 36, 1.06],
  ["EMEA", "Large", 36, 1.06],
  ["France", "Large", 36, 1.06],
  ["Germany", "Large", 36, 1.06],
  ["Middle East", "Large", 36, 1.06],
  ["Nordics", "Large", 36, 1.06],
  ["Spain", "Large", 36, 1.06],
  ["Switzerland", "Large", 36, 1.06],
  ["UK", "Large", 36, 1.06],
  ["Spain", "Small", 35, 1],
  ["US", "Small", 105, 5.06],
  ["US", "Large", 103, 4.95],
  ["US", "Virtual", 78, 3.5],
  ["US", "On-Demand", 78, 3.5],
  ["US", "All Formats", 83, 3.79],
];

const CITY_SCORES = {
  "Munich": 3.57, "Hartford": 9.95, "Copenhagen": 9.0, "NYC": 2.95,
  "London": 3.38, "Philadelphia": 10.0, "Paris": 3.81, "Barcelona": 7.57,
  "Toronto": 4.95, "Denver": 6.38, "Helsinki": 5.71, "Seattle": 8.95,
  "Dallas": 2.71, "Amsterdam": 3.19, "Madrid": 4.05, "Chicago": 3.48,
  "Boston": 1.29, "Los Angeles": 4.52, "Las Vegas": 1.71, "Tel Aviv": 3.43,
  "San Francisco": 2.24, "Princeton": 2.95, "Zurich": 2.81, "Stockholm": 2.81,
  "Singapore": 2.57, "Riyadh": 2.95, "Miami": 2.19, "Washington DC": 1.95,
  "Dubai": 1.0, "Atlanta": 1.86,
};

const TITLE_SCORES = {
  "Security": 6.02,
  "Engineering / Architecture": 2.0,
  "Data / AI / Analytics": 4.0,
  "Product / Program / Project": 1.5,
  "Marketing": 5.5,
  "Executive Leadership": 6.0,
  "Digital Transformation": 1.0,
  "HR / People": 3.0,
};

const REGIONS = ["US", "UK", "NAMER", "France", "Germany", "Spain", "Nordics", "Benelux", "Switzerland", "APAC", "EMEA", "Eastern Europe", "Middle East"];
const FORMATS = ["Large", "Small", "Virtual", "On-Demand", "All Formats"];

// ----- Lookups -----

function lookupLinkedIn(region, format) {
  const row = REGION_FORMAT_LINKEDIN.find(r => r[0] === region && r[1] === format);
  return row ? { leadPerReg: row[2], score: row[3] } : { leadPerReg: 0, score: 0 };
}

function lookupDials(region, format) {
  const row = REGION_FORMAT_DIALS.find(r => r[0] === region && r[1] === format);
  return row ? { dialsPerReg: row[2], score: row[3] } : { dialsPerReg: 0, score: 0 };
}

// ----- Tier calculation (mirrors B19 of Tool sheet) -----

function calcTier(format, overall) {
  if (format === "On-Demand") return "E";
  if (format === "Virtual") return overall > 5 ? "C" : "D";
  if (overall > 5) return "A";
  if (overall > 3.6) return "B";
  return "C";
}

const TIER_META = {
  A: { label: "Hardest",   bg: "bg-rose-950",    accent: "text-rose-300",   ring: "ring-rose-500/30" },
  B: { label: "Medium",    bg: "bg-amber-900",   accent: "text-amber-200",  ring: "ring-amber-500/30" },
  C: { label: "Easiest",   bg: "bg-emerald-900", accent: "text-emerald-200", ring: "ring-emerald-500/30" },
  D: { label: "Virtual",   bg: "bg-sky-950",     accent: "text-sky-200",    ring: "ring-sky-500/30" },
  E: { label: "On-Demand", bg: "bg-slate-800",   accent: "text-slate-200",  ring: "ring-slate-500/30" },
};

// ----- Component -----

export default function BDTieringTool() {
  const [region, setRegion] = useState("US");
  const [format, setFormat] = useState("Large");
  const [city, setCity] = useState("NYC");
  const [title, setTitle] = useState("Data / AI / Analytics");
  const [regRequired, setRegRequired] = useState(20);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap";
    document.head.appendChild(link);
    return () => { document.head.removeChild(link); };
  }, []);

  const result = useMemo(() => {
    const linkedin = lookupLinkedIn(region, format);
    const dials = lookupDials(region, format);
    const cityScore = CITY_SCORES[city] ?? 0;
    const titleScore = TITLE_SCORES[title] ?? 0;

    const phoneScore = dials.score;
    const liScore = linkedin.score;

    // Mirrors B16 formula: weighted avg, denominator only counts non-zero components
    const numerator = phoneScore * 0.4 + liScore * 0.4 + cityScore * 0.1 + titleScore * 0.1;
    const denominator =
      (phoneScore !== 0 ? 0.4 : 0) +
      (liScore !== 0 ? 0.4 : 0) +
      (cityScore !== 0 ? 0.1 : 0) +
      (titleScore !== 0 ? 0.1 : 0);
    const overall = denominator > 0 ? numerator / denominator : 0;

    const leadsNeeded = linkedin.leadPerReg * regRequired * 0.75;
    const dialsNeeded = dials.dialsPerReg * regRequired * 0.75;

    const tier = calcTier(format, overall);

    return {
      leadPerReg: linkedin.leadPerReg,
      dialsPerReg: dials.dialsPerReg,
      leadsNeeded, dialsNeeded,
      phoneScore, liScore, cityScore, titleScore,
      overall, tier,
    };
  }, [region, format, city, title, regRequired]);

  const tierInfo = TIER_META[result.tier];

  return (
    <div
      className="min-h-screen bg-stone-50 text-stone-900 p-6 md:p-10"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-10 pb-6 border-b border-stone-300">
          <div className="flex items-baseline justify-between flex-wrap gap-2">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-stone-500 mb-2">Business Development</p>
              <h1
                className="text-5xl md:text-6xl text-stone-900 leading-none"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                Event Categorisation Tool
              </h1>
            </div>
            <div className="text-right text-sm text-stone-500" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              <div>v.2025.4</div>
              <div className="text-stone-400">est. propensity model</div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* LEFT — Inputs */}
          <section className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-xs uppercase tracking-[0.25em] text-stone-500 mb-4 flex items-center gap-2">
                <span className="w-6 h-px bg-stone-400" /> Inputs
              </h2>

              <div className="space-y-4">
                <Field icon={<MapPin size={14} />} label="Region">
                  <Select value={region} onChange={setRegion} options={REGIONS} />
                </Field>

                <Field icon={<Users size={14} />} label="Format">
                  <Select value={format} onChange={setFormat} options={FORMATS} />
                </Field>

                <Field icon={<MapPin size={14} />} label="City">
                  <Select value={city} onChange={setCity} options={["—", ...Object.keys(CITY_SCORES).sort()]} />
                </Field>

                <Field icon={<Briefcase size={14} />} label="Target Titles">
                  <Select value={title} onChange={setTitle} options={["—", ...Object.keys(TITLE_SCORES)]} />
                </Field>

                <Field icon={<Target size={14} />} label="Registrations Required">
                  <input
                    type="number"
                    min="1"
                    value={regRequired}
                    onChange={e => setRegRequired(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full bg-white border border-stone-300 px-4 py-3 text-stone-900 focus:outline-none focus:border-stone-900 transition-colors"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  />
                </Field>
              </div>
            </div>
          </section>

          {/* RIGHT — Results */}
          <section className="lg:col-span-3 space-y-6">
            {/* Tier hero — simplified */}
            <div className={`relative ${tierInfo.bg} text-white p-8 md:p-10 overflow-hidden ring-1 ${tierInfo.ring}`}>
              <div className="absolute inset-0 opacity-[0.04]" style={{
                backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                backgroundSize: "24px 24px",
              }} />
              <div className="relative">
                <p className="text-xs uppercase tracking-[0.25em] text-white/60 mb-3">Assigned Tier</p>
                <div className="flex items-baseline gap-6">
                  <span
                    className="text-[10rem] md:text-[12rem] leading-none font-normal tracking-tighter"
                    style={{ fontFamily: "'Instrument Serif', serif" }}
                  >
                    {result.tier}
                  </span>
                  <div className={`text-2xl md:text-3xl pb-4 ${tierInfo.accent}`} style={{ fontFamily: "'Instrument Serif', serif" }}>
                    <em>{tierInfo.label}</em>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <footer className="mt-12 pt-6 border-t border-stone-300 text-xs text-stone-400 flex justify-between">
          <span>Event Categorisation Tool · Q4 2025</span>
          <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{region} · {format} · {city} · {title.split(" ")[0]}</span>
        </footer>
      </div>
    </div>
  );
}

// ----- Subcomponents -----

function Field({ icon, label, children }) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-widest text-stone-500 mb-1.5 flex items-center gap-1.5">
        {icon} {label}
      </span>
      {children}
    </label>
  );
}

function Select({ value, onChange, options }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full appearance-none bg-white border border-stone-300 px-4 py-3 pr-10 text-stone-900 focus:outline-none focus:border-stone-900 transition-colors cursor-pointer"
      >
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
    </div>
  );
}
