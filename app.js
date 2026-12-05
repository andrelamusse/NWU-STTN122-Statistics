/**
 * ============================================================================
 * STTN122 — Introductory Statistics Exam Mastery & Past Paper Platform
 * Core Application Engine, KaTeX + Fallback Math Renderer, SVG Chart Generator,
 * Statistical Tables Engine, & Fast-Key Controller
 * ============================================================================
 */
(function () {
  "use strict";

  // --------------------------------------------------------------------------
  // 1. APPLICATION STATE
  // --------------------------------------------------------------------------
  const state = {
    activeView: "questions", // "questions" | "chapters" | "definitions" | "formulas"
    selectedChapter: "all",  // "all" | "2".."11"
    searchQuery: "",

    // Question Bank Filters & Fast-Key State
    sessionMode: "practice", // "practice" | "exam"
    sourcePaperFilter: "all",
    difficultyFilter: "all",
    statusFilter: "all",
    questionMode: "focus",   // "focus" | "list"
    showGrid: false,
    shuffleOptions: false,
    shuffledOrders: {},      // { [questionId]: number[] (permutation of original option indices) }
    filteredQuestions: [],
    currentIndex: 0,

    // Exam Simulation Mode State (Grades at End)
    examPreset: "blueprint35",
    examQuestions: [],
    examAnswers: {},         // { [questionId]: { selectedLetter, selectedOrigIndex, flagged } }
    examSubmitted: false,
    examElapsedSec: 0,
    examTimerId: null,
    examReviewFilter: "all", // "all" | "wrong"

    // Side Reference Drawer State (Formulae Sheet & Z/t Tables)
    refDrawerOpen: false,
    refDrawerTab: "formulae", // "formulae" | "zpos" | "zneg" | "t"
    refDrawerWide: false,

    // Per-question user interaction state:
    // { [questionId]: { selectedLetter: "A"|null, selectedOrigIndex: number|null, submitted: boolean, isCorrect: boolean, bookmarked: boolean } }
    progress: {},
    streak: 0,

    // Definitions & Formulas Filters
    defCategoryFilter: "all",
    formulaSubTab: "sheet",  // "sheet" | "trees" | "tables"
    activeLookupTable: "z",  // "z" | "t"
  };

  const STORAGE_KEY = "STTN122_MASTERY_PROGRESS_V1";

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          state.progress = parsed.progress || {};
          state.streak = parsed.streak || 0;
        }
      }
    } catch (_) {
      // Ignore storage restriction on strict file:// environments
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ progress: state.progress, streak: state.streak })
      );
    } catch (_) {}
  }

  // --------------------------------------------------------------------------
  // 2. MATHEMATICAL RENDERING ENGINE (KaTeX + Offline Unicode/HTML Fallback)
  // --------------------------------------------------------------------------
  function renderLatexFallback(tex, displayMode) {
    let s = String(tex || "");
    const greekMap = {
      "\\alpha": "α", "\\beta": "β", "\\gamma": "γ", "\\delta": "δ",
      "\\epsilon": "ε", "\\theta": "θ", "\\lambda": "λ", "\\mu": "μ",
      "\\nu": "ν", "\\pi": "π", "\\rho": "ρ", "\\sigma": "σ",
      "\\tau": "τ", "\\phi": "φ", "\\chi": "χ", "\\psi": "ψ", "\\omega": "ω",
      "\\Delta": "Δ", "\\Sigma": "Σ", "\\Phi": "Φ", "\\Omega": "Ω",
      "\\sum": "∑", "\\prod": "∏", "\\int": "∫",
      "\\neq": "≠", "\\ne": "≠", "\\leq": "≤", "\\le": "≤",
      "\\geq": "≥", "\\ge": "≥", "\\approx": "≈", "\\pm": "±",
      "\\times": "×", "\\cdot": "·", "\\div": "÷", "\\infty": "∞",
      "\\sim": "∼", "\\in": "∈", "\\cup": "∪", "\\cap": "∩",
      "\\subset": "⊂", "\\subseteq": "⊆", "\\mid": "|",
      "\\rightarrow": "→", "\\to": "→", "\\Rightarrow": "⇒", "\\dots": "…", "\\cdots": "⋯"
    };
    s = s.replace(/\\bar\{([a-zA-Z0-9]+)\}/g, "$1\u0304");
    s = s.replace(/\\hat\{([a-zA-Z0-9]+)\}/g, "$1\u0302");
    s = s.replace(/\\text\{([^}]*)\}/g, "$1");
    s = s.replace(/\\mathrm\{([^}]*)\}/g, "$1");
    s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, "($1)/($2)");
    s = s.replace(/\\sqrt\{([^{}]+)\}/g, "√($1)");
    s = s.replace(/\^\{([^{}]+)\}/g, "<sup>$1</sup>");
    s = s.replace(/\^([0-9a-zA-Z+-])/g, "<sup>$1</sup>");
    s = s.replace(/_\{([^{}]+)\}/g, "<sub>$1</sub>");
    s = s.replace(/_([0-9a-zA-Z+-])/g, "<sub>$1</sub>");
    Object.keys(greekMap).forEach((k) => {
      s = s.split(k).join(greekMap[k]);
    });
    s = s.replace(/\\left|\\right/g, "");
    s = s.replace(/\\,/g, "\u2009");
    return displayMode
      ? `<div class="math-fallback-block">${s}</div>`
      : `<span class="math-fallback-inline">${s}</span>`;
  }

  function renderSingleTex(tex, displayMode) {
    const cleanTex = String(tex || "").trim();
    if (window.katex && typeof window.katex.renderToString === "function") {
      try {
        return window.katex.renderToString(cleanTex, {
          displayMode: Boolean(displayMode),
          throwOnError: false,
          strict: false
        });
      } catch (_) {
        return renderLatexFallback(cleanTex, displayMode);
      }
    }
    return renderLatexFallback(cleanTex, displayMode);
  }

  /**
   * Renders rich text containing $$...$$ display math, $...$ inline math,
   * and **bold** markdown while sanitizing any raw ASCII math patterns.
   */
  function renderMathText(input) {
    if (input === null || input === undefined) return "";
    let str = String(input);

    // Protect $$...$$ blocks first
    const blocks = [];
    str = str.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
      const idx = blocks.length;
      blocks.push(renderSingleTex(tex, true));
      return `@@MATH_BLOCK_${idx}@@`;
    });

    // Protect $...$ inline math
    const inlines = [];
    str = str.replace(/\$([^$\n]+?)\$/g, (_, tex) => {
      const idx = inlines.length;
      inlines.push(renderSingleTex(tex, false));
      return `@@MATH_INLINE_${idx}@@`;
    });

    // Safety net against any accidental un-delimited raw ASCII math
    str = str
      .replace(/\*\*2\b/g, "²")
      .replace(/\^2\b/g, "²")
      .replace(/\^3\b/g, "³")
      .replace(/sqrt\(([^)]+)\)/g, "√($1)")
      .replace(/\bx_bar\b/g, "x̄")
      .replace(/!=/g, "≠");

    // Render Markdown bold **...**
    str = str.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");

    // Restore inline math and display math
    str = str.replace(/@@MATH_INLINE_(\d+)@@/g, (_, i) => inlines[Number(i)]);
    str = str.replace(/@@MATH_BLOCK_(\d+)@@/g, (_, i) => blocks[Number(i)]);

    return str;
  }

  // --------------------------------------------------------------------------
  // 3. NATIVE INLINE SVG CONCEPTUAL & DISTRIBUTION VISUALIZER ENGINE
  // --------------------------------------------------------------------------
  function normPDF(z) {
    return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
  }

  function normCDF(z) {
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const d = 0.3989422804014327 * Math.exp((-z * z) / 2);
    const p =
      d *
      t *
      (0.31938153 +
        t *
          (-0.356563782 +
            t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return z > 0 ? 1 - p : p;
  }

  // Rational approximation for inverse standard normal (Acklam / Beasley-Springer-Moro)
  function normInv(p) {
    if (p <= 0) return -4;
    if (p >= 1) return 4;
    const a1 = -39.6968302866538, a2 = 220.946098424521, a3 = -275.928510446969;
    const a4 = 138.357751867269, a5 = -30.6647980661472, a6 = 2.50662827745924;
    const b1 = -54.4760987982241, b2 = 161.585836858041, b3 = -155.698979859887;
    const b4 = 66.8013118877197, b5 = -13.2806815528857;
    const c1 = -0.00778489400243029, c2 = -0.322396458041136, c3 = -2.40075827716184;
    const c4 = -2.54973253934373, c5 = 4.37466414146497, c6 = 2.93816398269878;
    const d1 = 0.00778469570904146, d2 = 0.32246712907004, d3 = 2.445134137143;
    const d4 = 3.75440866190742;
    const pLow = 0.02425, pHigh = 1 - pLow;
    let q, r;
    if (p < pLow) {
      q = Math.sqrt(-2 * Math.log(p));
      return (((((c1 * q + c2) * q + c3) * q + c4) * q + c5) * q + c6) /
             ((((d1 * q + d2) * q + d3) * q + d4) * q + 1);
    } else if (p <= pHigh) {
      q = p - 0.5;
      r = q * q;
      return (((((a1 * r + a2) * r + a3) * r + a4) * r + a5) * r + a6) * q /
             (((((b1 * r + b2) * r + b3) * r + b4) * r + b5) * r + 1);
    } else {
      q = Math.sqrt(-2 * Math.log(1 - p));
      return -(((((c1 * q + c2) * q + c3) * q + c4) * q + c5) * q + c6) /
              ((((d1 * q + d2) * q + d3) * q + d4) * q + 1);
    }
  }

  // Exact small-df table + Cornish-Fisher expansion for Student's t critical value t_{alpha, df}
  const EXACT_SMALL_T = {
    1: { "0.1": 3.078, "0.05": 6.314, "0.025": 12.706, "0.01": 31.821, "0.005": 63.657 },
    2: { "0.1": 1.886, "0.05": 2.920, "0.025": 4.303, "0.01": 6.965, "0.005": 9.925 },
    3: { "0.1": 1.638, "0.05": 2.353, "0.025": 3.182, "0.01": 4.541, "0.005": 5.841 },
    4: { "0.1": 1.533, "0.05": 2.132, "0.025": 2.776, "0.01": 3.747, "0.005": 4.604 },
    5: { "0.1": 1.476, "0.05": 2.015, "0.025": 2.571, "0.01": 3.365, "0.005": 4.032 }
  };

  function tInvUpper(alpha, df) {
    const roundedA = String(Number(alpha.toFixed(4)));
    if (EXACT_SMALL_T[df] && EXACT_SMALL_T[df][roundedA] !== undefined) {
      return EXACT_SMALL_T[df][roundedA];
    }
    const z = normInv(1 - alpha);
    if (df > 500) return z;
    const z2 = z * z, z3 = z2 * z, z5 = z3 * z2, z7 = z5 * z2;
    const g1 = (z3 + z) / 4;
    const g2 = (5 * z5 + 16 * z3 + 3 * z) / 96;
    const g3 = (3 * z7 + 19 * z5 + 17 * z3 - 15 * z) / 384;
    return z + g1 / df + g2 / (df * df) + g3 / (df * df * df);
  }

  function renderScalableSVGPanel(svgTypeOrMarkup) {
    const svgHTML = renderChapterSVG(svgTypeOrMarkup);
    if (!svgHTML) return "";
    return `
      <div class="svg-showcase-panel">
        <button type="button" class="svg-expand-corner-btn svg-expand-btn" title="Open Fullscreen Vector Inspector (Up to 300% Zoom)">🔍 Zoom</button>
        <div class="svg-viewport">
          <div class="svg-stage">${svgHTML}</div>
        </div>
      </div>
    `;
  }

  function renderChapterSVG(svgType) {
    if (typeof svgType === "string" && svgType.trim().startsWith("<svg")) {
      return svgType;
    }
    switch (svgType) {
      case "sampling-methods":
        return `
          <svg class="scalable-graph-svg" width="100%" viewBox="0 0 760 220" role="img" aria-label="Stratified vs Cluster vs Systematic Sampling Diagram">
            <rect width="760" height="220" rx="10" fill="#0f172a"/>
            <!-- Panel 1: Stratified -->
            <g transform="translate(20, 20)">
              <rect width="225" height="180" rx="8" fill="#1e293b" stroke="#3b82f6" stroke-width="1.5"/>
              <text x="112" y="24" text-anchor="middle" fill="#60a5fa" font-size="13.5" font-weight="700">Stratified Random Sampling</text>
              <text x="112" y="42" text-anchor="middle" fill="#cbd5e1" font-size="11">Homogeneous Strata • Sample from ALL</text>
              <rect x="18" y="54" width="58" height="95" rx="5" fill="#0f172a" stroke="#38bdf8"/>
              <text x="47" y="70" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">Stratum 1</text>
              <circle cx="34" cy="90" r="6" fill="#38bdf8"/><circle cx="58" cy="95" r="5" fill="#475569"/>
              <circle cx="42" cy="118" r="6" fill="#38bdf8"/><circle cx="58" cy="128" r="5" fill="#475569"/>
              <rect x="84" y="54" width="58" height="95" rx="5" fill="#0f172a" stroke="#a855f7"/>
              <text x="113" y="70" text-anchor="middle" fill="#a855f7" font-size="11" font-weight="700">Stratum 2</text>
              <circle cx="102" cy="92" r="6" fill="#a855f7"/><circle cx="124" cy="90" r="5" fill="#475569"/>
              <circle cx="114" cy="122" r="6" fill="#a855f7"/>
              <rect x="150" y="54" width="58" height="95" rx="5" fill="#0f172a" stroke="#10b981"/>
              <text x="179" y="70" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">Stratum 3</text>
              <circle cx="168" cy="95" r="6" fill="#10b981"/><circle cx="188" cy="120" r="5" fill="#475569"/>
              <text x="112" y="168" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">n_i = (N_i / N) · n</text>
            </g>
            <!-- Panel 2: Cluster -->
            <g transform="translate(267, 20)">
              <rect width="225" height="180" rx="8" fill="#1e293b" stroke="#10b981" stroke-width="1.5"/>
              <text x="112" y="24" text-anchor="middle" fill="#34d399" font-size="13.5" font-weight="700">Cluster Sampling</text>
              <text x="112" y="42" text-anchor="middle" fill="#cbd5e1" font-size="11">Heterogeneous Clusters • Select Whole</text>
              <rect x="18" y="54" width="58" height="95" rx="5" fill="#064e3b" stroke="#10b981" stroke-width="2"/>
              <text x="47" y="70" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700">Cluster 1 ✓</text>
              <circle cx="34" cy="92" r="5" fill="#34d399"/><circle cx="56" cy="95" r="5" fill="#34d399"/>
              <circle cx="45" cy="122" r="5" fill="#34d399"/>
              <rect x="84" y="54" width="58" height="95" rx="5" fill="#0f172a" stroke="#475569" stroke-dasharray="3 3"/>
              <text x="113" y="70" text-anchor="middle" fill="#94a3b8" font-size="11">Cluster 2</text>
              <circle cx="102" cy="95" r="5" fill="#475569"/><circle cx="122" cy="118" r="5" fill="#475569"/>
              <rect x="150" y="54" width="58" height="95" rx="5" fill="#064e3b" stroke="#10b981" stroke-width="2"/>
              <text x="179" y="70" text-anchor="middle" fill="#6ee7b7" font-size="11" font-weight="700">Cluster 3 ✓</text>
              <circle cx="166" cy="92" r="5" fill="#34d399"/><circle cx="188" cy="118" r="5" fill="#34d399"/>
              <text x="112" y="168" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">Randomly pick clusters</text>
            </g>
            <!-- Panel 3: Systematic -->
            <g transform="translate(515, 20)">
              <rect width="225" height="180" rx="8" fill="#1e293b" stroke="#f59e0b" stroke-width="1.5"/>
              <text x="112" y="24" text-anchor="middle" fill="#fbbf24" font-size="13.5" font-weight="700">Systematic Sampling</text>
              <text x="112" y="42" text-anchor="middle" fill="#cbd5e1" font-size="11">Every k-th Element from Random Start r</text>
              <g transform="translate(18, 82)">
                <circle cx="12" cy="15" r="9" fill="#334155"/><text x="12" y="19" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">1</text>
                <circle cx="40" cy="15" r="10" fill="#f59e0b"/><text x="40" y="19" text-anchor="middle" fill="#0f172a" font-weight="800" font-size="10.5">2</text>
                <circle cx="68" cy="15" r="9" fill="#334155"/><text x="68" y="19" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">3</text>
                <circle cx="96" cy="15" r="9" fill="#334155"/><text x="96" y="19" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">4</text>
                <circle cx="124" cy="15" r="10" fill="#f59e0b"/><text x="124" y="19" text-anchor="middle" fill="#0f172a" font-weight="800" font-size="10.5">5</text>
                <circle cx="152" cy="15" r="9" fill="#334155"/><text x="152" y="19" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">6</text>
                <circle cx="180" cy="15" r="10" fill="#f59e0b"/><text x="180" y="19" text-anchor="middle" fill="#0f172a" font-weight="800" font-size="10.5">8</text>
                <path d="M40 2 C65 -14, 98 -14, 124 2" fill="none" stroke="#fbbf24" stroke-width="1.8"/>
                <text x="82" y="-10" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="700">+k = 3</text>
              </g>
              <text x="112" y="168" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">k = N / n  (Indices: r, r+k, r+2k…)</text>
            </g>
          </svg>`;

      case "ogive-histogram":
        return `
          <svg class="scalable-graph-svg" width="100%" viewBox="0 0 760 235" role="img" aria-label="Histogram, Frequency Polygon, and Less-Than Ogive for Unified Dataset (n = 40)">
            <rect width="760" height="235" rx="10" fill="#0f172a"/>
            <!-- Left: Histogram & Frequency Polygon (n = 40, f = [4, 8, 14, 10, 4], scale: 8px per unit of f) -->
            <g transform="translate(45, 25)">
              <text x="145" y="0" text-anchor="middle" fill="#60a5fa" font-size="13" font-weight="700">Histogram &amp; Frequency Polygon (f = 4, 8, 14, 10, 4)</text>
              <line x1="0" y1="165" x2="295" y2="165" stroke="#94a3b8" stroke-width="1.8"/>
              <line x1="0" y1="25" x2="0" y2="165" stroke="#94a3b8" stroke-width="1.8"/>
              <g font-size="11" font-weight="700" fill="#cbd5e1" text-anchor="end">
                <text x="-6" y="169">0</text>
                <text x="-6" y="129">5</text>
                <text x="-6" y="89">10</text>
                <text x="-6" y="49">15</text>
              </g>
              <rect x="35" y="133" width="42" height="32" fill="rgba(59,130,246,0.35)" stroke="#3b82f6"/>
              <rect x="77" y="101" width="42" height="64" fill="rgba(59,130,246,0.45)" stroke="#3b82f6"/>
              <rect x="119" y="53" width="42" height="112" fill="rgba(59,130,246,0.62)" stroke="#3b82f6"/>
              <rect x="161" y="85" width="42" height="80" fill="rgba(59,130,246,0.45)" stroke="#3b82f6"/>
              <rect x="203" y="133" width="42" height="32" fill="rgba(59,130,246,0.35)" stroke="#3b82f6"/>
              <polyline points="14,165 56,133 98,101 140,53 182,85 224,133 266,165" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
              <circle cx="56" cy="133" r="4" fill="#fbbf24"/><circle cx="98" cy="101" r="4" fill="#fbbf24"/>
              <circle cx="140" cy="53" r="4" fill="#fbbf24"/><circle cx="182" cy="85" r="4" fill="#fbbf24"/>
              <circle cx="224" cy="133" r="4" fill="#fbbf24"/>
              <g font-size="11" font-weight="700" fill="#f8fafc" text-anchor="middle">
                <text x="35" y="180">10</text><text x="77" y="180">20</text><text x="119" y="180">30</text>
                <text x="161" y="180">40</text><text x="203" y="180">50</text><text x="245" y="180">60</text>
              </g>
              <text x="145" y="198" text-anchor="middle" fill="#cbd5e1" font-size="11.5" font-weight="700">Class Boundaries &amp; Midpoints (m_i)</text>
            </g>
            <!-- Right: Exact Cumulative Less-Than Ogive (F = [0, 4, 12, 26, 36, 40], scale: 3.5px per unit of F) -->
            <g transform="translate(415, 25)">
              <text x="150" y="0" text-anchor="middle" fill="#34d399" font-size="13" font-weight="700">Less-Than Ogive (F = 0, 4, 12, 26, 36, 40)</text>
              <line x1="0" y1="165" x2="300" y2="165" stroke="#94a3b8" stroke-width="1.8"/>
              <line x1="0" y1="25" x2="0" y2="165" stroke="#94a3b8" stroke-width="1.8"/>
              <g font-size="11" font-weight="700" fill="#cbd5e1" text-anchor="end">
                <text x="-6" y="169">0</text>
                <text x="-6" y="134">10</text>
                <text x="-6" y="99">20</text>
                <text x="-6" y="64">30</text>
                <text x="-6" y="29">40</text>
              </g>
              <polyline points="25,165 70,151 115,123 160,74 205,39 250,25" fill="none" stroke="#10b981" stroke-width="3"/>
              <circle cx="25" cy="165" r="4" fill="#10b981"/><circle cx="70" cy="151" r="4" fill="#10b981"/>
              <circle cx="115" cy="123" r="4" fill="#10b981"/><circle cx="160" cy="74" r="4" fill="#10b981"/>
              <circle cx="205" cy="39" r="4" fill="#10b981"/><circle cx="250" cy="25" r="4" fill="#10b981"/>
              <line x1="0" y1="95" x2="140.7" y2="95" stroke="#f43f5e" stroke-dasharray="4 3" stroke-width="1.8"/>
              <line x1="140.7" y1="95" x2="140.7" y2="165" stroke="#f43f5e" stroke-dasharray="4 3" stroke-width="1.8"/>
              <g font-size="11" font-weight="700" fill="#f8fafc" text-anchor="middle">
                <text x="25" y="180">10</text><text x="70" y="180">20</text><text x="115" y="180">30</text>
                <text x="160" y="180">40</text><text x="205" y="180">50</text><text x="250" y="180">60</text>
              </g>
              <text x="140.7" y="198" text-anchor="middle" fill="#f43f5e" font-weight="800" font-size="11.5">M_e = 35.71 (at F = n/2 = 20)</text>
            </g>
          </svg>`;

      case "skewness-location":
        return `
          <svg class="scalable-graph-svg" width="100%" viewBox="0 0 760 205" role="img" aria-label="Skewness Relationships between Mean, Median, and Mode">
            <rect width="760" height="205" rx="10" fill="#0f172a"/>
            <!-- Negative Skew -->
            <g transform="translate(25, 25)">
              <text x="105" y="0" text-anchor="middle" fill="#f43f5e" font-size="13" font-weight="700">Negatively Skewed (Left Tail)</text>
              <path d="M10 140 C60 138, 120 110, 155 25 C175 25, 195 135, 210 140" fill="rgba(244,63,94,0.18)" stroke="#f43f5e" stroke-width="2.4"/>
              <line x1="155" y1="25" x2="155" y2="140" stroke="#10b981" stroke-width="1.8"/>
              <line x1="130" y1="62" x2="130" y2="140" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="3 2"/>
              <line x1="102" y1="98" x2="102" y2="140" stroke="#38bdf8" stroke-width="1.8"/>
              <text x="102" y="154" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="800">x̄</text>
              <text x="130" y="154" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="800">M_e</text>
              <text x="155" y="154" text-anchor="middle" fill="#10b981" font-size="11.5" font-weight="800">M_o</text>
              <text x="105" y="172" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">Mean &lt; Median &lt; Mode</text>
            </g>
            <!-- Symmetric -->
            <g transform="translate(275, 25)">
              <text x="105" y="0" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="700">Symmetric Distribution</text>
              <path d="M10 140 C55 138, 80 25, 105 25 C130 25, 155 138, 200 140" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2.4"/>
              <line x1="105" y1="25" x2="105" y2="140" stroke="#38bdf8" stroke-width="2.2"/>
              <text x="105" y="154" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="800">x̄ = M_e = M_o</text>
              <text x="105" y="172" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">Mean = Median = Mode</text>
            </g>
            <!-- Positive Skew -->
            <g transform="translate(525, 25)">
              <text x="105" y="0" text-anchor="middle" fill="#10b981" font-size="13" font-weight="700">Positively Skewed (Right Tail)</text>
              <path d="M10 140 C25 135, 45 25, 65 25 C100 110, 160 138, 210 140" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="2.4"/>
              <line x1="65" y1="25" x2="65" y2="140" stroke="#10b981" stroke-width="1.8"/>
              <line x1="90" y1="62" x2="90" y2="140" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="3 2"/>
              <line x1="118" y1="98" x2="118" y2="140" stroke="#38bdf8" stroke-width="1.8"/>
              <text x="65" y="154" text-anchor="middle" fill="#10b981" font-size="11.5" font-weight="800">M_o</text>
              <text x="90" y="154" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="800">M_e</text>
              <text x="118" y="154" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="800">x̄</text>
              <text x="105" y="172" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">Mode &lt; Median &lt; Mean</text>
            </g>
          </svg>`;

      case "boxplot-spread":
        return `
          <svg class="scalable-graph-svg" width="100%" viewBox="0 0 760 190" role="img" aria-label="Box-and-Whisker Plot Five-Number Summary and Outlier Fences">
            <rect width="760" height="190" rx="10" fill="#0f172a"/>
            <text x="380" y="26" text-anchor="middle" fill="#60a5fa" font-size="13.5" font-weight="700">Box-and-Whisker Plot • Five-Number Summary &amp; Tukey Inner Outlier Fences</text>
            <line x1="50" y1="150" x2="710" y2="150" stroke="#64748b" stroke-width="1.8"/>
            <line x1="70" y1="55" x2="70" y2="140" stroke="#f43f5e" stroke-dasharray="4 3" stroke-width="1.8"/>
            <text x="70" y="48" text-anchor="middle" fill="#f43f5e" font-size="11.5" font-weight="700">Q₁ − 1.5·IQR</text>
            <line x1="630" y1="55" x2="630" y2="140" stroke="#f43f5e" stroke-dasharray="4 3" stroke-width="1.8"/>
            <text x="630" y="48" text-anchor="middle" fill="#f43f5e" font-size="11.5" font-weight="700">Q₃ + 1.5·IQR</text>
            <line x1="150" y1="95" x2="280" y2="95" stroke="#38bdf8" stroke-width="2.8"/>
            <line x1="150" y1="75" x2="150" y2="115" stroke="#38bdf8" stroke-width="2.8"/>
            <rect x="280" y="65" width="140" height="60" rx="4" fill="rgba(59,130,246,0.28)" stroke="#3b82f6" stroke-width="2.6"/>
            <line x1="340" y1="65" x2="340" y2="125" stroke="#fbbf24" stroke-width="3.2"/>
            <line x1="420" y1="95" x2="565" y2="95" stroke="#38bdf8" stroke-width="2.8"/>
            <line x1="565" y1="75" x2="565" y2="115" stroke="#38bdf8" stroke-width="2.8"/>
            <circle cx="675" cy="95" r="5.5" fill="#f43f5e"/>
            <text x="675" y="122" text-anchor="middle" fill="#f43f5e" font-size="11.5" font-weight="700">Outlier *</text>
            <text x="150" y="170" text-anchor="middle" fill="#f8fafc" font-weight="700" font-size="12">Min</text>
            <text x="280" y="170" text-anchor="middle" fill="#60a5fa" font-weight="800" font-size="12">Q₁ (25%)</text>
            <text x="340" y="170" text-anchor="middle" fill="#fbbf24" font-weight="800" font-size="12">M_e = Q₂</text>
            <text x="420" y="170" text-anchor="middle" fill="#60a5fa" font-weight="800" font-size="12">Q₃ (75%)</text>
            <text x="565" y="170" text-anchor="middle" fill="#f8fafc" font-weight="700" font-size="12">Max (non-outlier)</text>
          </svg>`;

      case "regression-scatter":
        return `
          <svg class="scalable-graph-svg" width="100%" viewBox="0 0 760 210" role="img" aria-label="Least Squares Regression Line and Residuals">
            <rect width="760" height="210" rx="10" fill="#0f172a"/>
            <text x="380" y="24" text-anchor="middle" fill="#60a5fa" font-size="13.5" font-weight="700">Simple Linear Regression (ŷ = b₀ + b₁x), Centroid (x̄, ȳ) &amp; Zero-Sum Residuals (∑e_i = 0)</text>
            <line x1="70" y1="175" x2="680" y2="175" stroke="#94a3b8" stroke-width="1.8"/>
            <line x1="70" y1="35" x2="70" y2="175" stroke="#94a3b8" stroke-width="1.8"/>
            <line x1="100" y1="160" x2="650" y2="50" stroke="#3b82f6" stroke-width="3"/>
            <line x1="160" y1="148" x2="160" y2="128" stroke="#f43f5e" stroke-dasharray="3 2" stroke-width="1.8"/>
            <circle cx="160" cy="128" r="5.5" fill="#10b981"/>
            <line x1="270" y1="126" x2="270" y2="154" stroke="#f43f5e" stroke-dasharray="3 2" stroke-width="1.8"/>
            <circle cx="270" cy="154" r="5.5" fill="#10b981"/>
            <circle cx="380" cy="104" r="7" fill="#fbbf24" stroke="#0f172a" stroke-width="1.8"/>
            <text x="380" y="88" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="800">(x̄, ȳ) on OLS line</text>
            <line x1="490" y1="82" x2="490" y2="58" stroke="#f43f5e" stroke-dasharray="3 2" stroke-width="1.8"/>
            <circle cx="490" cy="58" r="5.5" fill="#10b981"/>
            <text x="548" y="69" fill="#f43f5e" font-size="12" font-weight="800">e_i = y_i − ŷ_i</text>
            <line x1="600" y1="60" x2="600" y2="76" stroke="#f43f5e" stroke-dasharray="3 2" stroke-width="1.8"/>
            <circle cx="600" cy="76" r="5.5" fill="#10b981"/>
          </svg>`;

      case "timeseries-decomposition":
        return `
          <svg class="scalable-graph-svg" width="100%" viewBox="0 0 760 205" role="img" aria-label="Time Series Trend and Seasonal Fluctuations">
            <rect width="760" height="205" rx="10" fill="#0f172a"/>
            <text x="380" y="24" text-anchor="middle" fill="#60a5fa" font-size="13.5" font-weight="700">Time-Series Decomposition: Observed Y_t, Least-Squares Trend T̂_t = a + bt, and Seasonal Cycle S_t</text>
            <line x1="60" y1="175" x2="700" y2="175" stroke="#94a3b8" stroke-width="1.8"/>
            <line x1="60" y1="35" x2="60" y2="175" stroke="#94a3b8" stroke-width="1.8"/>
            <line x1="80" y1="152" x2="665" y2="58.4" stroke="#fbbf24" stroke-width="2.8" stroke-dasharray="6 4"/>
            <polyline points="80,162 125,116 170,154 215,132 260,94 305,134 350,110 395,72 440,112 485,88 530,50 575,90 620,66 665,32" fill="none" stroke="#38bdf8" stroke-width="2.8"/>
            <text x="615" y="92" fill="#fbbf24" font-size="12" font-weight="800">Trend T̂_t = a + bt</text>
            <text x="260" y="82" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="800">Seasonal Peak (SI &gt; 100)</text>
          </svg>`;

      case "normal-clt":
        return `
          <svg class="scalable-graph-svg" width="100%" viewBox="0 0 760 215" role="img" aria-label="Central Limit Theorem Population vs Sampling Distribution of the Mean">
            <rect width="760" height="215" rx="10" fill="#0f172a"/>
            <text x="380" y="24" text-anchor="middle" fill="#60a5fa" font-size="13.5" font-weight="700">Central Limit Theorem: Population X ~ (μ, σ²) vs. Sampling Distribution X̄ ~ N(μ, σ²/n)</text>
            <line x1="60" y1="175" x2="700" y2="175" stroke="#94a3b8" stroke-width="1.8"/>
            <path d="M70 174 C150 172, 230 150, 300 108 C345 80, 415 80, 460 108 C530 150, 610 172, 690 174" fill="rgba(148,163,184,0.14)" stroke="#94a3b8" stroke-width="2.2" stroke-dasharray="5 3"/>
            <path d="M190 174 C260 173, 305 155, 345 78 C365 34, 395 34, 415 78 C455 155, 500 173, 570 174" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="3"/>
            <line x1="380" y1="35" x2="380" y2="175" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>
            <text x="380" y="195" text-anchor="middle" fill="#fbbf24" font-size="12.5" font-weight="800">μ_{x̄} = μ</text>
            <text x="535" y="64" fill="#38bdf8" font-size="12.5" font-weight="800">X̄ ~ N(μ, σ²/n) • SE = σ/√n</text>
            <text x="175" y="122" fill="#e2e8f0" font-size="12" font-weight="700">Population X (Spread = σ)</text>
          </svg>`;

      case "confidence-intervals":
        return `
          <svg class="scalable-graph-svg" width="100%" viewBox="0 0 760 215" role="img" aria-label="Confidence Intervals Repeated Sampling Interpretation">
            <rect width="760" height="215" rx="10" fill="#0f172a"/>
            <text x="380" y="24" text-anchor="middle" fill="#60a5fa" font-size="13.5" font-weight="700">(1 − α)100% Confidence Intervals: Repeated Random Samples Around True Parameter μ</text>
            <line x1="380" y1="38" x2="380" y2="185" stroke="#fbbf24" stroke-width="2.4" stroke-dasharray="5 3"/>
            <text x="380" y="203" text-anchor="middle" fill="#fbbf24" font-size="12.5" font-weight="800">True Population Mean μ</text>
            <g stroke-width="2.6">
              <line x1="290" y1="55" x2="430" y2="55" stroke="#10b981"/><circle cx="360" cy="55" r="4.5" fill="#10b981"/>
              <line x1="330" y1="78" x2="470" y2="78" stroke="#10b981"/><circle cx="400" cy="78" r="4.5" fill="#10b981"/>
              <line x1="270" y1="101" x2="410" y2="101" stroke="#10b981"/><circle cx="340" cy="101" r="4.5" fill="#10b981"/>
              <line x1="415" y1="124" x2="555" y2="124" stroke="#f43f5e"/><circle cx="485" cy="124" r="4.5" fill="#f43f5e"/>
              <line x1="310" y1="147" x2="450" y2="147" stroke="#10b981"/><circle cx="380" cy="147" r="4.5" fill="#10b981"/>
              <line x1="295" y1="170" x2="435" y2="170" stroke="#10b981"/><circle cx="365" cy="170" r="4.5" fill="#10b981"/>
            </g>
            <text x="615" y="82" text-anchor="middle" fill="#10b981" font-size="12" font-weight="800">Captures μ (1 − α)</text>
            <text x="635" y="128" text-anchor="middle" fill="#f43f5e" font-size="12" font-weight="800">Misses μ (Error rate α)</text>
            <text x="155" y="112" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">x̄ ± t_{α/2, n−1} · (s / √n)</text>
          </svg>`;

      case "one-sample-z-t":
        return `
          <svg class="scalable-graph-svg" width="100%" viewBox="0 0 760 205" role="img" aria-label="One-Tailed and Two-Tailed Hypothesis Test Rejection Regions">
            <rect width="760" height="205" rx="10" fill="#0f172a"/>
            <!-- Left-Tailed -->
            <g transform="translate(20, 25)">
              <text x="110" y="0" text-anchor="middle" fill="#f43f5e" font-size="12.5" font-weight="700">Left-Tailed (H₁: μ &lt; μ₀)</text>
              <line x1="10" y1="140" x2="210" y2="140" stroke="#94a3b8" stroke-width="1.8"/>
              <path d="M15 140 L15 135 C30 132, 45 120, 62 92 L62 140 Z" fill="rgba(244,63,94,0.48)"/>
              <path d="M15 139 C55 136, 85 25, 110 25 C135 25, 165 136, 205 139" fill="none" stroke="#38bdf8" stroke-width="2.4"/>
              <line x1="62" y1="92" x2="62" y2="140" stroke="#f43f5e" stroke-width="2"/>
              <text x="62" y="158" text-anchor="middle" fill="#f43f5e" font-size="11.5" font-weight="800">−z_α</text>
              <text x="110" y="158" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">0</text>
            </g>
            <!-- Two-Tailed -->
            <g transform="translate(270, 25)">
              <text x="110" y="0" text-anchor="middle" fill="#60a5fa" font-size="12.5" font-weight="700">Two-Tailed (H₁: μ ≠ μ₀)</text>
              <line x1="10" y1="140" x2="210" y2="140" stroke="#94a3b8" stroke-width="1.8"/>
              <path d="M15 140 L15 136 C28 133, 42 124, 54 102 L54 140 Z" fill="rgba(244,63,94,0.48)"/>
              <path d="M166 140 L166 102 C178 124, 192 133, 205 136 L205 140 Z" fill="rgba(244,63,94,0.48)"/>
              <path d="M15 139 C55 136, 85 25, 110 25 C135 25, 165 136, 205 139" fill="none" stroke="#38bdf8" stroke-width="2.4"/>
              <line x1="54" y1="102" x2="54" y2="140" stroke="#f43f5e" stroke-width="2"/>
              <line x1="166" y1="102" x2="166" y2="140" stroke="#f43f5e" stroke-width="2"/>
              <text x="54" y="158" text-anchor="middle" fill="#f43f5e" font-size="11.5" font-weight="800">−z_{α/2}</text>
              <text x="110" y="158" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">0</text>
              <text x="166" y="158" text-anchor="middle" fill="#f43f5e" font-size="11.5" font-weight="800">+z_{α/2}</text>
            </g>
            <!-- Right-Tailed -->
            <g transform="translate(520, 25)">
              <text x="110" y="0" text-anchor="middle" fill="#10b981" font-size="12.5" font-weight="700">Right-Tailed (H₁: μ &gt; μ₀)</text>
              <line x1="10" y1="140" x2="210" y2="140" stroke="#94a3b8" stroke-width="1.8"/>
              <path d="M158 140 L158 92 C175 120, 190 132, 205 135 L205 140 Z" fill="rgba(244,63,94,0.48)"/>
              <path d="M15 139 C55 136, 85 25, 110 25 C135 25, 165 136, 205 139" fill="none" stroke="#38bdf8" stroke-width="2.4"/>
              <line x1="158" y1="92" x2="158" y2="140" stroke="#f43f5e" stroke-width="2"/>
              <text x="110" y="158" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">0</text>
              <text x="158" y="158" text-anchor="middle" fill="#f43f5e" font-size="11.5" font-weight="800">+z_α</text>
            </g>
          </svg>`;

      case "two-sample-comparison":
        return `
          <svg class="scalable-graph-svg" width="100%" viewBox="0 0 760 205" role="img" aria-label="Two-Population Hypothesis Testing Comparison">
            <rect width="760" height="205" rx="10" fill="#0f172a"/>
            <text x="380" y="24" text-anchor="middle" fill="#60a5fa" font-size="13.5" font-weight="700">Two-Sample Inference: Comparing Population 1 (μ₁, π₁) vs. Population 2 (μ₂, π₂)</text>
            <line x1="60" y1="168" x2="700" y2="168" stroke="#94a3b8" stroke-width="1.8"/>
            <path d="M110 167 C175 165, 225 42, 275 42 C325 42, 375 165, 440 167" fill="rgba(59,130,246,0.2)" stroke="#3b82f6" stroke-width="2.8"/>
            <line x1="275" y1="42" x2="275" y2="168" stroke="#3b82f6" stroke-dasharray="4 3" stroke-width="1.8"/>
            <text x="275" y="186" text-anchor="middle" fill="#60a5fa" font-size="12" font-weight="800">x̄₁ (Pop 1)</text>
            <path d="M320 167 C385 165, 435 42, 485 42 C535 42, 585 165, 650 167" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="2.8"/>
            <line x1="485" y1="42" x2="485" y2="168" stroke="#10b981" stroke-dasharray="4 3" stroke-width="1.8"/>
            <text x="485" y="186" text-anchor="middle" fill="#34d399" font-size="12" font-weight="800">x̄₂ (Pop 2)</text>
            <line x1="275" y1="95" x2="485" y2="95" stroke="#fbbf24" stroke-width="2.4"/>
            <text x="380" y="86" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="800">Δ = x̄₁ − x̄₂ vs. SE(x̄₁ − x̄₂)</text>
          </svg>`;

      case "sample-size-curve":
        return `
          <svg class="scalable-graph-svg" width="100%" viewBox="0 0 760 210" role="img" aria-label="Sample Size Determination vs Margin of Error and Proportion">
            <rect width="760" height="210" rx="10" fill="#0f172a"/>
            <!-- Left: Inverse Square Curve n vs Margin of Error E -->
            <g transform="translate(55, 25)">
              <text x="145" y="0" text-anchor="middle" fill="#60a5fa" font-size="13" font-weight="700">Sample Size n = (z_{α/2}·σ / E)² vs. Margin E</text>
              <line x1="0" y1="150" x2="290" y2="150" stroke="#94a3b8" stroke-width="1.8"/>
              <line x1="0" y1="15" x2="0" y2="150" stroke="#94a3b8" stroke-width="1.8"/>
              <path d="M28 22 C45 95, 95 132, 270 144" fill="none" stroke="#38bdf8" stroke-width="3"/>
              <circle cx="45" cy="54" r="4.5" fill="#f43f5e"/><text x="102" y="54" fill="#f43f5e" font-size="11.5" font-weight="800">E/2 ⇒ 4n (Quadruples!)</text>
              <circle cx="90" cy="126" r="4.5" fill="#10b981"/><text x="135" y="122" fill="#10b981" font-size="11.5" font-weight="800">(E, n)</text>
              <text x="145" y="170" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">Maximum Sampling Error (E)</text>
            </g>
            <!-- Right: Parabola p(1-p) peaking at p = 0.5 -->
            <g transform="translate(425, 25)">
              <text x="145" y="0" text-anchor="middle" fill="#34d399" font-size="13" font-weight="700">Conservative Proportion Factor p(1 − p)</text>
              <line x1="0" y1="150" x2="280" y2="150" stroke="#94a3b8" stroke-width="1.8"/>
              <line x1="0" y1="15" x2="0" y2="150" stroke="#94a3b8" stroke-width="1.8"/>
              <path d="M20 150 Q140 -90 260 150" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="2.8"/>
              <line x1="140" y1="30" x2="140" y2="150" stroke="#fbbf24" stroke-dasharray="4 3" stroke-width="1.8"/>
              <circle cx="140" cy="30" r="5" fill="#fbbf24"/>
              <text x="140" y="21" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="800">Max at p = 0.5 ⇒ p(1−p) = 0.25</text>
              <text x="20" y="168" text-anchor="middle" fill="#f8fafc" font-weight="700" font-size="11.5">0</text>
              <text x="140" y="168" text-anchor="middle" fill="#fbbf24" font-weight="800" font-size="11.5">0.5</text>
              <text x="260" y="168" text-anchor="middle" fill="#f8fafc" font-weight="700" font-size="11.5">1.0</text>
            </g>
          </svg>`;

      default:
        return `
          <svg class="scalable-graph-svg" width="100%" viewBox="0 0 760 205" role="img" aria-label="Standard Normal Sampling Distribution and Rejection Regions">
            <rect width="760" height="205" rx="10" fill="#0f172a"/>
            <text x="380" y="24" text-anchor="middle" fill="#60a5fa" font-size="13.5" font-weight="700">Sampling Distribution of X̄ ~ N(μ, σ²/n) &amp; Two-Tailed Rejection Regions (α/2)</text>
            <line x1="60" y1="168" x2="700" y2="168" stroke="#94a3b8" stroke-width="1.8"/>
            <path d="M90 168 L90 156 C125 150, 155 135, 185 110 L185 168 Z" fill="rgba(244,63,94,0.45)"/>
            <path d="M575 168 L575 110 C605 135, 635 150, 670 156 L670 168 Z" fill="rgba(244,63,94,0.45)"/>
            <path d="M70 167 C160 165, 220 140, 290 70 C330 30, 430 30, 470 70 C540 140, 600 165, 690 167" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" stroke-width="3"/>
            <line x1="380" y1="38" x2="380" y2="168" stroke="#60a5fa" stroke-dasharray="4 3"/>
            <line x1="185" y1="110" x2="185" y2="168" stroke="#f43f5e" stroke-width="2.2"/>
            <line x1="575" y1="110" x2="575" y2="168" stroke="#f43f5e" stroke-width="2.2"/>
            <text x="185" y="186" text-anchor="middle" fill="#f43f5e" font-size="12" font-weight="800">−z_{α/2}</text>
            <text x="380" y="186" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="800">0 (μ₀)</text>
            <text x="575" y="186" text-anchor="middle" fill="#f43f5e" font-size="12" font-weight="800">+z_{α/2}</text>
            <text x="380" y="115" text-anchor="middle" fill="#10b981" font-size="12.5" font-weight="800">Non-Rejection Region (1 − α)</text>
            <text x="130" y="142" text-anchor="middle" fill="#f43f5e" font-size="11.5" font-weight="800">Reject H₀ (α/2)</text>
            <text x="630" y="142" text-anchor="middle" fill="#f43f5e" font-size="11.5" font-weight="800">Reject H₀ (α/2)</text>
          </svg>`;
    }
  }

  // --------------------------------------------------------------------------
  // 4. VIEW 4: QUESTION BANK RENDERING & FAST-KEY STATE MACHINE
  // --------------------------------------------------------------------------
  function getQuestionState(qId) {
    if (!state.progress[qId]) {
      state.progress[qId] = {
        selectedLetter: null,
        submitted: false,
        isCorrect: false,
        bookmarked: false
      };
    }
    return state.progress[qId];
  }

  function populateQuestionFilters() {
    const questions = window.STTN122_QUESTIONS || [];
    const paperSelect = document.getElementById("filter-source-paper");
    if (!paperSelect) return;

    const papers = Array.from(new Set(questions.map((q) => q.sourcePaper))).sort();
    paperSelect.innerHTML = `<option value="all">All Past Papers &amp; Tests (${questions.length})</option>`;
    papers.forEach((p) => {
      const count = questions.filter((q) => q.sourcePaper === p).length;
      const opt = document.createElement("option");
      opt.value = p;
      opt.textContent = `${p} (${count})`;
      paperSelect.appendChild(opt);
    });
  }

  function applyQuestionFilters() {
    const allQ = window.STTN122_QUESTIONS || [];
    const query = state.searchQuery.trim().toLowerCase();

    state.filteredQuestions = allQ.filter((q) => {
      if (state.selectedChapter !== "all" && String(q.chapter) !== String(state.selectedChapter)) {
        return false;
      }
      if (state.sourcePaperFilter !== "all" && q.sourcePaper !== state.sourcePaperFilter) {
        return false;
      }
      if (state.difficultyFilter !== "all" && q.difficulty !== state.difficultyFilter) {
        return false;
      }
      const qState = getQuestionState(q.id);
      if (state.statusFilter === "unanswered" && qState.submitted) return false;
      if (state.statusFilter === "correct" && (!qState.submitted || !qState.isCorrect)) return false;
      if (state.statusFilter === "incorrect" && (!qState.submitted || qState.isCorrect)) return false;
      if (state.statusFilter === "bookmarked" && !qState.bookmarked) return false;

      if (query) {
        const hay = `${q.id} ${q.sourcePaper} ${q.subtopic} ${q.stem} ${(q.options || []).map((o) => o.text).join(" ")}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (state.currentIndex >= state.filteredQuestions.length) {
      state.currentIndex = 0;
    }

    const badgeQ = document.getElementById("badge-count-questions");
    if (badgeQ) badgeQ.textContent = String(allQ.length);

    renderActiveQuestionView();
    updateTelemetryHUD();
  }

  function isFixedTailOption(text) {
    const t = String(text || "").trim();
    return (
      /^(?:\(\d+\)\s*)?(?:all|none)\s+of\s+the\s+above\b/i.test(t) ||
      /^(?:all|none)\s+of\s+these\b/i.test(t) ||
      /^none\.?$/i.test(t) ||
      /^all\s+options\s+are\s+appropriate\b/i.test(t)
    );
  }

  function remapLetterRefsInText(str, oldToNewLetter) {
    if (!str || !oldToNewLetter) return str;
    let out = String(str);
    // Remap singular and plural references: "Option A", "Options A and C", "Statement B", "Statements A & D"
    out = out.replace(
      /\b(Options?|Statements?|Choices?)\s+([A-F](?:\s*(?:,|and|&|or)\s*[A-F])*)\b/g,
      (_, prefix, listStr) => {
        const remappedList = listStr.replace(/\b([A-F])\b/g, (m) =>
          oldToNewLetter[m] ? `@@OPT_${m}@@` : m
        );
        return `${prefix} ${remappedList}`;
      }
    );
    Object.keys(oldToNewLetter).forEach((oldL) => {
      out = out.split(`@@OPT_${oldL}@@`).join(oldToNewLetter[oldL]);
    });
    return out;
  }

  function getEffectiveQuestionData(q) {
    const origOpts = q.options || [];
    if (!state.shuffleOptions || origOpts.length <= 1) {
      return {
        options: origOpts.map((o, i) => ({
          ...o,
          origIndex: i,
          letter: o.letter || String.fromCharCode(65 + i)
        })),
        correctLetter: q.correctLetter,
        solutionSteps: q.solutionSteps || []
      };
    }

    let order = state.shuffledOrders[q.id];
    if (!Array.isArray(order) || order.length !== origOpts.length) {
      const movable = [];
      const fixedTail = [];
      origOpts.forEach((o, i) => {
        if (isFixedTailOption(o.text)) fixedTail.push(i);
        else movable.push(i);
      });
      for (let i = movable.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = movable[i];
        movable[i] = movable[j];
        movable[j] = tmp;
      }
      order = movable.concat(fixedTail);
      state.shuffledOrders[q.id] = order;
    }

    const oldToNew = {};
    const mappedOpts = order.map((origIdx, newIdx) => {
      const orig = origOpts[origIdx];
      const oldLetter = (orig.letter || String.fromCharCode(65 + origIdx)).toUpperCase();
      const newLetter = String.fromCharCode(65 + newIdx);
      oldToNew[oldLetter] = newLetter;
      return {
        ...orig,
        origIndex: origIdx,
        letter: newLetter
      };
    });

    const mappedFinal = mappedOpts.map((o) => ({
      ...o,
      distractorReason: remapLetterRefsInText(o.distractorReason, oldToNew)
    }));

    const correctOpt = mappedFinal.find((o) => o.isCorrect) || mappedFinal.find((o) => o.letter === oldToNew[String(q.correctLetter).toUpperCase()]);
    const effectiveCorrectLetter = correctOpt ? correctOpt.letter : q.correctLetter;

    return {
      options: mappedFinal,
      correctLetter: effectiveCorrectLetter,
      solutionSteps: (q.solutionSteps || []).map((st) => remapLetterRefsInText(st, oldToNew))
    };
  }

  const EXAM_BLUEPRINT_COUNTS = { 2: 4, 3: 4, 4: 1, 5: 4, 6: 6, 7: 3, 8: 4, 9: 3, 10: 3, 11: 3 };

  function buildExamQuestions(preset) {
    const allQ = window.STTN122_QUESTIONS || [];
    if (preset === "paper2026") {
      return allQ
        .filter((q) => q.id.startsWith("2026-1ST-"))
        .sort((a, b) => a.id.localeCompare(b.id));
    }
    if (preset === "paper2024") {
      return allQ
        .filter((q) => q.id.startsWith("DEC2024-"))
        .sort((a, b) => a.id.localeCompare(b.id));
    }
    if (preset === "filtered" && state.filteredQuestions.length > 0) {
      return state.filteredQuestions.slice();
    }
    // Full 35-Q proportional sample matching exact 2026 1st Opp chapter split
    const picked = [];
    Object.keys(EXAM_BLUEPRINT_COUNTS)
      .map(Number)
      .sort((a, b) => a - b)
      .forEach((ch) => {
        const need = EXAM_BLUEPRINT_COUNTS[ch];
        const pool = allQ.filter((q) => q.chapter === ch).slice();
        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = pool[i];
          pool[i] = pool[j];
          pool[j] = tmp;
        }
        picked.push(...pool.slice(0, need));
      });
    return picked;
  }

  function formatDurationMMSS(totalSec) {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function stopExamTimer() {
    if (state.examTimerId) {
      clearInterval(state.examTimerId);
      state.examTimerId = null;
    }
  }

  function startExamTimer() {
    stopExamTimer();
    state.examTimerId = setInterval(() => {
      if (state.sessionMode === "exam" && !state.examSubmitted) {
        state.examElapsedSec += 1;
        const tChip = document.getElementById("exam-timer-chip");
        if (tChip) tChip.textContent = `⏱ ${formatDurationMMSS(state.examElapsedSec)}`;
      }
    }, 1000);
  }

  function startNewExam(presetOverride) {
    if (presetOverride) state.examPreset = presetOverride;
    state.examQuestions = buildExamQuestions(state.examPreset);
    state.examAnswers = {};
    state.examSubmitted = false;
    state.examElapsedSec = 0;
    state.examReviewFilter = "all";
    state.currentIndex = 0;
    startExamTimer();
    renderActiveQuestionView();
  }

  function getActiveQuestionList() {
    if (state.sessionMode === "exam") {
      if (!state.examQuestions.length) {
        state.examQuestions = buildExamQuestions(state.examPreset);
      }
      if (state.examSubmitted && state.examReviewFilter === "wrong") {
        return state.examQuestions.filter((q) => {
          const ans = state.examAnswers[q.id];
          const eff = getEffectiveQuestionData(q);
          return !ans || !ans.selectedLetter || ans.selectedLetter !== eff.correctLetter;
        });
      }
      return state.examQuestions;
    }
    return state.filteredQuestions;
  }

  function buildQuestionCardHTML(q, isFocusMode) {
    const isExam = state.sessionMode === "exam";
    const eff = getEffectiveQuestionData(q);
    const options = eff.options;
    const effectiveCorrectLetter = eff.correctLetter;

    const rawState = isExam
      ? (state.examAnswers[q.id] || { selectedLetter: null, selectedOrigIndex: null, flagged: false })
      : getQuestionState(q.id);
    const isSubmitted = isExam ? state.examSubmitted : Boolean(rawState.submitted);

    const displayedSelectedLetter =
      rawState.selectedOrigIndex !== undefined && rawState.selectedOrigIndex !== null
        ? (options.find((o) => o.origIndex === rawState.selectedOrigIndex)?.letter || rawState.selectedLetter)
        : rawState.selectedLetter;

    const isAnswerCorrect = Boolean(
      displayedSelectedLetter &&
      displayedSelectedLetter.toUpperCase() === String(effectiveCorrectLetter).toUpperCase()
    );

    const optionsHTML = options
      .map((opt, idx) => {
        const letter = opt.letter || String.fromCharCode(65 + idx);
        const numKey = idx + 1;
        const isSelected = displayedSelectedLetter === letter;
        let stateClass = "";
        let statusPill = "";

        if (!isSubmitted) {
          if (isSelected) {
            stateClass = "selected-pending";
            statusPill = `<span class="opt-status-pill">${isExam ? "Selected" : "Selected • Press Enter"}</span>`;
          }
        } else {
          stateClass = "submitted-lock ";
          if (opt.isCorrect || letter === effectiveCorrectLetter) {
            stateClass += "state-correct";
            statusPill = `<span class="opt-status-pill opt-status-correct">✓ Correct Answer</span>`;
          } else if (isSelected) {
            stateClass += "state-wrong-picked";
            statusPill = `<span class="opt-status-pill opt-status-your-wrong">✗ Your Pick</span>`;
          } else {
            stateClass += "state-distractor-post";
            statusPill = `<span class="opt-status-pill opt-status-hover-hint">Why Wrong?</span>`;
          }
        }

        const distractorExplanation =
          opt.distractorReason ||
          (opt.isCorrect || letter === effectiveCorrectLetter
            ? "This option matches the exact first-principles derivation."
            : "This distractor arises from a common algebraic or statistical formula substitution error.");

        return `
          <button
            type="button"
            class="q-option-btn ${stateClass}"
            data-qid="${q.id}"
            data-letter="${letter}"
            data-orig-index="${opt.origIndex}"
            data-is-correct="${Boolean(opt.isCorrect || letter === effectiveCorrectLetter)}"
            data-distractor-reason="${encodeURIComponent(distractorExplanation)}"
          >
            <div class="opt-key-badges">
              <span class="opt-letter-badge">${letter}</span>
              ${isFocusMode ? `<span class="opt-num-hint">[${numKey}]</span>` : ""}
            </div>
            <div class="opt-content-wrap">
              <div class="opt-text">${renderMathText(opt.text)}</div>
              ${
                isSubmitted && !(opt.isCorrect || letter === effectiveCorrectLetter)
                  ? `<div class="opt-distractor-drawer">
                       <strong>Why Option ${letter} is Wrong:</strong> ${renderMathText(distractorExplanation)}
                     </div>`
                  : ""
              }
            </div>
            ${statusPill}
          </button>
        `;
      })
      .join("");

    const solutionHTML = isSubmitted
      ? `
        <div class="solution-breakdown-panel" id="solution-breakdown-${q.id}">
          <div class="sol-header">
            <div class="sol-title">
              <span>${
                isAnswerCorrect
                  ? "✓ Correct! Step-by-Step First-Principles Breakdown"
                  : isExam && !displayedSelectedLetter
                  ? `○ Unanswered (Correct Answer: Option ${effectiveCorrectLetter}) — Step-by-Step Breakdown`
                  : `✗ Incorrect (Correct Answer: Option ${effectiveCorrectLetter}) — Step-by-Step Breakdown`
              }</span>
            </div>
            <span class="q-badge q-badge-chapter">Ch ${q.chapter} • ${q.subtopic}</span>
          </div>
          ${
            q.keyFormula
              ? `<div class="sol-formula-box">
                   <strong>Governing Formula:</strong> ${renderMathText("$$" + q.keyFormula + "$$")}
                 </div>`
              : ""
          }
          <ol class="sol-steps-list">
            ${eff.solutionSteps
              .map(
                (step, sIdx) => `
                  <li class="sol-step-item">
                    <span class="sol-step-num">${sIdx + 1}</span>
                    <div>${renderMathText(step)}</div>
                  </li>
                `
              )
              .join("")}
          </ol>
        </div>
      `
      : "";

    const metaBadgesHTML = isExam && !state.examSubmitted
      ? `
        <div class="q-badges">
          <span class="q-badge q-badge-source">Exam Question ${state.currentIndex + 1}</span>
          ${rawState.flagged ? `<span class="q-badge q-badge-diff-Medium">⚑ Flagged for Review</span>` : ""}
        </div>
        <span class="text-muted" style="font-size:0.78rem;font-family:var(--font-mono)">[2 marks]</span>
      `
      : `
        <div class="q-badges">
          <span class="q-badge q-badge-source">${q.sourcePaper} • ${q.questionNumber || q.id}</span>
          <span class="q-badge q-badge-chapter">Chapter ${q.chapter}</span>
          <span class="q-badge q-badge-topic">${q.subtopic}</span>
          <span class="q-badge q-badge-diff-${q.difficulty || "Medium"}">${q.difficulty || "Medium"}</span>
        </div>
        <span class="text-muted" style="font-size:0.78rem;font-family:var(--font-mono)">ID: ${q.id}</span>
      `;

    let actionBarHTML = "";
    if (isExam) {
      if (!state.examSubmitted) {
        actionBarHTML = `
          <div class="q-fastkey-prompt">
            Press <kbd>1</kbd>–<kbd>${options.length}</kbd> or <kbd>A</kbd>–<kbd>${String.fromCharCode(64 + options.length)}</kbd> to mark your answer, then <kbd>Enter</kbd> / <kbd>→</kbd> for next. Feedback is revealed when you finish.
          </div>
          <div style="display:flex;gap:10px;">
            <button type="button" class="btn-secondary btn-next-after-submit">Next Question →</button>
          </div>
        `;
      } else {
        actionBarHTML = `
          <div class="q-fastkey-prompt">
            Exam graded! Hover over any wrong option to inspect its calculation trap, or press <kbd>Enter</kbd> to review next.
          </div>
          <div style="display:flex;gap:10px;">
            <button type="button" class="btn-primary btn-next-after-submit">Next Review Question →</button>
          </div>
        `;
      }
    } else {
      actionBarHTML = `
        <div class="q-fastkey-prompt">
          ${
            !isSubmitted
              ? `Press <kbd>1</kbd>–<kbd>${options.length}</kbd> + <kbd>Enter</kbd>, or <kbd>A</kbd>–<kbd>${String.fromCharCode(64 + options.length)}</kbd> for instant feedback.`
              : `Hover over any wrong option to inspect its trap, or press <kbd>Enter</kbd> for Next Question.`
          }
        </div>
        <div style="display:flex;gap:10px;">
          ${
            !isSubmitted
              ? `<button type="button" class="btn-primary btn-submit-answer" data-qid="${q.id}" ${
                  !displayedSelectedLetter ? "disabled" : ""
                }>Submit Answer (Enter)</button>`
              : `<button type="button" class="btn-secondary btn-retry-question" data-qid="${q.id}">Retry</button>
                 ${
                   isFocusMode
                     ? `<button type="button" class="btn-primary btn-next-after-submit">Next →</button>`
                     : ""
                 }`
          }
        </div>
      `;
    }

    return `
      <div class="q-meta-bar">${metaBadgesHTML}</div>

      <div class="q-stem">${renderMathText(q.stem)}</div>

      ${q.svgDiagram ? renderScalableSVGPanel(q.svgDiagram) : ""}

      <div class="q-options-list" role="radiogroup" aria-label="Answer Options">
        ${optionsHTML}
      </div>

      <div class="q-action-bar">${actionBarHTML}</div>

      ${solutionHTML}
    `;
  }

  function renderExamResultsBanner() {
    const banner = document.getElementById("exam-results-banner");
    if (!banner) return;
    if (state.sessionMode !== "exam" || !state.examSubmitted) {
      banner.classList.add("hidden");
      banner.innerHTML = "";
      return;
    }

    const total = state.examQuestions.length;
    let correctCount = 0;
    const byChapter = {};
    state.examQuestions.forEach((q) => {
      if (!byChapter[q.chapter]) byChapter[q.chapter] = { right: 0, total: 0 };
      byChapter[q.chapter].total += 1;
      const ans = state.examAnswers[q.id];
      const eff = getEffectiveQuestionData(q);
      if (ans && ans.selectedLetter && ans.selectedLetter === eff.correctLetter) {
        correctCount += 1;
        byChapter[q.chapter].right += 1;
      }
    });

    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const wrongCount = total - correctCount;
    const chChips = Object.keys(byChapter)
      .map(Number)
      .sort((a, b) => a - b)
      .map((ch) => {
        const d = byChapter[ch];
        const ok = d.right === d.total;
        return `<span class="exam-ch-chip" style="border-color:${ok ? "var(--success)" : "var(--border-strong)"};color:${ok ? "var(--success)" : "var(--text-primary)"};">Ch ${ch}: ${d.right}/${d.total}</span>`;
      })
      .join("");

    banner.classList.remove("hidden");
    banner.innerHTML = `
      <div class="exam-results-top">
        <div>
          <div style="font-size:0.78rem;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-primary);">Exam Complete — Detailed Feedback Unlocked</div>
          <div class="exam-score-big">${correctCount} / ${total} Correct (${pct}%) • ${correctCount * 2} / ${total * 2} Marks</div>
          <div class="text-muted" style="font-size:0.84rem;">Time elapsed: ${formatDurationMMSS(state.examElapsedSec)} • Select any question below to inspect its step-by-step solution and distractor traps.</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn-secondary btn-sm ${state.examReviewFilter === "all" ? "active" : ""}" id="btn-exam-review-all">All Questions (${total})</button>
          <button type="button" class="btn-secondary btn-sm ${state.examReviewFilter === "wrong" ? "active" : ""}" id="btn-exam-review-wrong">Missed Only (${wrongCount})</button>
          <button type="button" class="btn-primary btn-sm" id="btn-exam-restart-banner">Start New Exam</button>
        </div>
      </div>
      <div class="exam-chapter-chips">${chChips}</div>
    `;

    document.getElementById("btn-exam-review-all")?.addEventListener("click", () => {
      state.examReviewFilter = "all";
      state.currentIndex = 0;
      renderActiveQuestionView();
    });
    document.getElementById("btn-exam-review-wrong")?.addEventListener("click", () => {
      state.examReviewFilter = "wrong";
      state.currentIndex = 0;
      renderActiveQuestionView();
    });
    document.getElementById("btn-exam-restart-banner")?.addEventListener("click", () => {
      startNewExam();
    });
  }

  function renderActiveQuestionView() {
    const focusContainer = document.getElementById("question-focus-container");
    const listContainer = document.getElementById("question-list-container");
    const activeCard = document.getElementById("active-question-card");
    const posIndicator = document.getElementById("q-position-indicator");
    const minimapCard = document.getElementById("q-minimap-card");
    const minimapGrid = document.getElementById("q-minimap-grid");
    const minimapLegend = document.getElementById("q-minimap-legend");
    const bookmarkBtn = document.getElementById("btn-bookmark-question");
    const toggleGridBtn = document.getElementById("btn-toggle-grid");
    const practiceBar = document.getElementById("practice-controls-bar");
    const examBar = document.getElementById("exam-hud-bar");
    const examAnsChip = document.getElementById("exam-answered-chip");
    const submitExamBtn = document.getElementById("btn-submit-exam");

    if (!focusContainer || !listContainer || !activeCard) return;

    const isExam = state.sessionMode === "exam";
    practiceBar?.classList.toggle("hidden", isExam);
    examBar?.classList.toggle("hidden", !isExam);
    document.getElementById("top-chapter-pills")?.classList.toggle("hidden", isExam && state.activeView === "questions");

    if (isExam) {
      const answeredCount = state.examQuestions.filter((q) => state.examAnswers[q.id]?.selectedLetter).length;
      if (examAnsChip) examAnsChip.textContent = `${answeredCount} / ${state.examQuestions.length} Answered`;
      if (submitExamBtn) {
        submitExamBtn.textContent = state.examSubmitted ? "Exam Graded ✓" : "Finish & Grade Exam";
        submitExamBtn.disabled = state.examSubmitted;
      }
      renderExamResultsBanner();
    } else {
      document.getElementById("exam-results-banner")?.classList.add("hidden");
    }

    const activeList = getActiveQuestionList();
    if (state.currentIndex >= activeList.length) state.currentIndex = 0;

    if (activeList.length === 0) {
      activeCard.innerHTML = `
        <div style="text-align:center;padding:40px 20px;">
          <h3>${isExam && state.examSubmitted && state.examReviewFilter === "wrong" ? "Perfect Score — No Missed Questions!" : "No questions match your current filter criteria"}</h3>
          <p class="text-muted" style="margin-top:8px;">${isExam ? "Switch back to All Questions or start a new exam." : "Try selecting All (Ch 2–11) or clearing the search box."}</p>
        </div>
      `;
      if (minimapGrid) minimapGrid.innerHTML = "";
      if (posIndicator) posIndicator.textContent = "0 Questions";
      listContainer.innerHTML = activeCard.innerHTML;
      return;
    }

    const effectiveDisplayMode = isExam ? "focus" : state.questionMode;

    if (effectiveDisplayMode === "focus") {
      focusContainer.classList.remove("hidden");
      listContainer.classList.add("hidden");

      const q = activeList[state.currentIndex];
      const rawSt = isExam ? (state.examAnswers[q.id] || {}) : getQuestionState(q.id);

      if (posIndicator) {
        posIndicator.textContent = `Question ${state.currentIndex + 1} of ${activeList.length}`;
      }
      if (bookmarkBtn) {
        if (isExam) {
          bookmarkBtn.textContent = rawSt.flagged ? "⚑ Flagged" : "⚐ Flag";
        } else {
          bookmarkBtn.textContent = rawSt.bookmarked ? "★ Saved" : "☆ Save";
        }
      }

      activeCard.innerHTML = buildQuestionCardHTML(q, true);

      const showGridNow = isExam || state.showGrid;
      minimapCard?.classList.toggle("hidden", !showGridNow);
      if (toggleGridBtn) {
        toggleGridBtn.classList.toggle("hidden", isExam);
        toggleGridBtn.textContent = state.showGrid ? "Hide Grid ▴" : "Grid ▾";
      }

      if (minimapLegend) {
        if (isExam && !state.examSubmitted) {
          minimapLegend.innerHTML = `
            <span class="legend-item"><i class="dot dot-current"></i> Current</span>
            <span class="legend-item"><i class="dot dot-saved"></i> Marked</span>
            <span class="legend-item"><i class="dot dot-unanswered"></i> Blank</span>
          `;
        } else {
          minimapLegend.innerHTML = `
            <span class="legend-item"><i class="dot dot-current"></i> Current</span>
            <span class="legend-item"><i class="dot dot-correct"></i> Correct</span>
            <span class="legend-item"><i class="dot dot-wrong"></i> Incorrect</span>
            <span class="legend-item"><i class="dot dot-unanswered"></i> Blank</span>
          `;
        }
      }

      if (minimapGrid && showGridNow) {
        minimapGrid.innerHTML = activeList
          .map((item, idx) => {
            let cls = "minimap-btn";
            if (idx === state.currentIndex) cls += " current";
            if (isExam) {
              const ans = state.examAnswers[item.id];
              const eff = getEffectiveQuestionData(item);
              if (state.examSubmitted) {
                if (idx !== state.currentIndex) {
                  cls += ans && ans.selectedLetter === eff.correctLetter ? " answered-correct" : " answered-wrong";
                }
              } else if (ans && ans.selectedLetter && idx !== state.currentIndex) {
                cls += " answered-saved";
              }
              if (ans && ans.flagged) cls += " flagged";
            } else {
              const st = getQuestionState(item.id);
              if (idx !== state.currentIndex) {
                if (st.submitted && st.isCorrect) cls += " answered-correct";
                else if (st.submitted && !st.isCorrect) cls += " answered-wrong";
              }
            }
            return `<button type="button" class="${cls}" data-qindex="${idx}">${idx + 1}</button>`;
          })
          .join("");
      }
    } else {
      focusContainer.classList.add("hidden");
      listContainer.classList.remove("hidden");
      listContainer.innerHTML = activeList
        .map((q) => `<article class="question-card">${buildQuestionCardHTML(q, false)}</article>`)
        .join("");
    }

    bindQuestionCardEvents();
  }

  function selectOptionOnly(qId, letter, origIndex) {
    if (state.sessionMode === "exam") {
      if (state.examSubmitted) return;
      if (!state.examAnswers[qId]) state.examAnswers[qId] = { flagged: false };
      state.examAnswers[qId].selectedLetter = letter;
      state.examAnswers[qId].selectedOrigIndex = origIndex !== undefined && origIndex !== null ? Number(origIndex) : null;
      renderActiveQuestionView();
      return;
    }
    const qState = getQuestionState(qId);
    if (qState.submitted) return;
    qState.selectedLetter = letter;
    if (origIndex !== undefined && origIndex !== null) {
      qState.selectedOrigIndex = Number(origIndex);
    }
    saveProgress();
    renderActiveQuestionView();
  }

  function submitFullExam() {
    if (state.sessionMode !== "exam" || state.examSubmitted) return;
    state.examSubmitted = true;
    stopExamTimer();
    hideDistractorTooltip();
    state.currentIndex = 0;
    renderActiveQuestionView();
    document.getElementById("exam-results-banner")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function submitSelectedOption(qId, explicitLetter) {
    const q = (window.STTN122_QUESTIONS || []).find((item) => item.id === qId);
    if (!q) return;
    const qState = getQuestionState(qId);
    if (qState.submitted) return;

    const eff = getEffectiveQuestionData(q);
    const chosen =
      explicitLetter ||
      (qState.selectedOrigIndex !== undefined && qState.selectedOrigIndex !== null
        ? (eff.options.find((o) => o.origIndex === qState.selectedOrigIndex)?.letter || qState.selectedLetter)
        : qState.selectedLetter);
    if (!chosen) return;

    const chosenOpt = eff.options.find((o) => o.letter.toUpperCase() === chosen.toUpperCase());
    qState.selectedLetter = chosen.toUpperCase();
    qState.selectedOrigIndex = chosenOpt ? chosenOpt.origIndex : null;
    qState.submitted = true;
    qState.isCorrect = Boolean(
      (chosenOpt && chosenOpt.isCorrect) ||
      chosen.toUpperCase() === String(eff.correctLetter).toUpperCase()
    );

    if (qState.isCorrect) {
      state.streak += 1;
    } else {
      state.streak = 0;
    }

    saveProgress();
    renderActiveQuestionView();
    updateTelemetryHUD();
  }

  function retryQuestion(qId) {
    const qState = getQuestionState(qId);
    qState.selectedLetter = null;
    qState.selectedOrigIndex = null;
    qState.submitted = false;
    qState.isCorrect = false;
    saveProgress();
    hideDistractorTooltip();
    renderActiveQuestionView();
    updateTelemetryHUD();
  }

  function advanceToNextQuestion() {
    const activeList = getActiveQuestionList();
    if (activeList.length === 0) return;
    hideDistractorTooltip();
    state.currentIndex = (state.currentIndex + 1) % activeList.length;
    renderActiveQuestionView();
  }

  function goToPrevQuestion() {
    const activeList = getActiveQuestionList();
    if (activeList.length === 0) return;
    hideDistractorTooltip();
    state.currentIndex =
      (state.currentIndex - 1 + activeList.length) %
      activeList.length;
    renderActiveQuestionView();
  }

  // Floating Distractor Tooltip Logic
  const tooltipEl = document.getElementById("distractor-hover-tooltip");

  function showDistractorTooltip(btn, evt) {
    if (!tooltipEl) return;
    const qId = btn.getAttribute("data-qid");
    const letter = btn.getAttribute("data-letter");
    const isCorrect = btn.getAttribute("data-is-correct") === "true";
    const isSubmitted = state.sessionMode === "exam"
      ? state.examSubmitted
      : Boolean(getQuestionState(qId).submitted);

    if (!isSubmitted || isCorrect) {
      hideDistractorTooltip();
      return;
    }

    const reason = decodeURIComponent(btn.getAttribute("data-distractor-reason") || "");
    tooltipEl.innerHTML = `
      <div class="tooltip-header">Distractor Analysis • Why Option ${letter} is Wrong</div>
      <div>${renderMathText(reason)}</div>
    `;
    tooltipEl.classList.remove("hidden");
    positionTooltip(evt);
  }

  function positionTooltip(evt) {
    if (!tooltipEl || tooltipEl.classList.contains("hidden")) return;
    const pad = 16;
    let x = evt.clientX + pad;
    let y = evt.clientY + pad;
    const rect = tooltipEl.getBoundingClientRect();
    if (x + rect.width > window.innerWidth - 12) {
      x = Math.max(12, evt.clientX - rect.width - pad);
    }
    if (y + rect.height > window.innerHeight - 12) {
      y = Math.max(12, evt.clientY - rect.height - pad);
    }
    tooltipEl.style.left = `${x}px`;
    tooltipEl.style.top = `${y}px`;
  }

  function hideDistractorTooltip() {
    if (tooltipEl) tooltipEl.classList.add("hidden");
  }

  function bindQuestionCardEvents() {
    document.querySelectorAll(".q-option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qId = btn.getAttribute("data-qid");
        const letter = btn.getAttribute("data-letter");
        const origIdx = btn.getAttribute("data-orig-index");
        const isLocked = state.sessionMode === "exam"
          ? state.examSubmitted
          : Boolean(getQuestionState(qId).submitted);
        if (!isLocked) {
          selectOptionOnly(qId, letter, origIdx);
        }
      });

      btn.addEventListener("mouseenter", (e) => showDistractorTooltip(btn, e));
      btn.addEventListener("mousemove", (e) => positionTooltip(e));
      btn.addEventListener("mouseleave", () => hideDistractorTooltip());
    });

    document.querySelectorAll(".btn-submit-answer").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qId = btn.getAttribute("data-qid");
        submitSelectedOption(qId);
      });
    });

    document.querySelectorAll(".btn-retry-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qId = btn.getAttribute("data-qid");
        retryQuestion(qId);
      });
    });

    document.querySelectorAll(".btn-next-after-submit").forEach((btn) => {
      btn.addEventListener("click", () => advanceToNextQuestion());
    });

    document.querySelectorAll(".minimap-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.currentIndex = Number(btn.getAttribute("data-qindex") || 0);
        hideDistractorTooltip();
        renderActiveQuestionView();
      });
    });
  }

  function updateTelemetryHUD() {
    const allQ = window.STTN122_QUESTIONS || [];
    let answered = 0;
    let correct = 0;
    allQ.forEach((q) => {
      const st = state.progress[q.id];
      if (st && st.submitted) {
        answered += 1;
        if (st.isCorrect) correct += 1;
      }
    });
    const acc = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    const pct = allQ.length > 0 ? Math.min(100, (answered / allQ.length) * 100) : 0;

    const elAns = document.getElementById("stat-answered");
    const elAcc = document.getElementById("stat-accuracy");
    const elStr = document.getElementById("stat-streak");
    const elBar = document.getElementById("stat-progress-bar");

    if (elAns) elAns.textContent = `${answered} / ${allQ.length}`;
    if (elAcc) elAcc.textContent = `${acc}%`;
    if (elStr) elStr.textContent = String(state.streak);
    if (elBar) elBar.style.width = `${pct}%`;
  }

  // --------------------------------------------------------------------------
  // 5. FAST-KEY KEYBOARD CONTROLLER (1-6 Select, A-F Submit, Enter Submit/Next)
  // --------------------------------------------------------------------------
  function handleGlobalKeyDown(evt) {
    const tag = (evt.target && evt.target.tagName ? evt.target.tagName : "").toLowerCase();
    const isInputFocused = tag === "input" || tag === "textarea" || tag === "select";

    if (evt.key === "/" && !isInputFocused) {
      evt.preventDefault();
      const sInput = document.getElementById("global-search-input");
      if (sInput) sInput.focus();
      return;
    }

    if (evt.key === "Escape" && isInputFocused) {
      evt.preventDefault();
      evt.target.blur();
      return;
    }

    if (isInputFocused) return;
    if (evt.ctrlKey || evt.altKey || evt.metaKey) return;

    // Shortcut F: Toggle Slide-Out Formulae & Z-Tables Side Panel anywhere
    if ((evt.key === "f" || evt.key === "F")) {
      evt.preventDefault();
      toggleRefDrawer(state.refDrawerTab || "formulae");
      return;
    }

    // Fast-Key Engine applies when in Question Bank Focus Mode
    if (state.activeView !== "questions") return;
    const isExam = state.sessionMode === "exam";
    if (!isExam && state.questionMode !== "focus") return;
    const activeList = getActiveQuestionList();
    if (activeList.length === 0) return;

    const activeQ = activeList[state.currentIndex];
    if (!activeQ) return;
    const eff = getEffectiveQuestionData(activeQ);
    const options = eff.options || [];

    if (isExam) {
      if (!state.examSubmitted && /^[1-6]$/.test(evt.key)) {
        const idx = Number(evt.key) - 1;
        if (idx < options.length) {
          evt.preventDefault();
          const letter = options[idx].letter || String.fromCharCode(65 + idx);
          selectOptionOnly(activeQ.id, letter, options[idx].origIndex);
        }
        return;
      }
      if (!state.examSubmitted && /^[a-fA-F]$/.test(evt.key)) {
        const targetLetter = evt.key.toUpperCase();
        const matchingOpt = options.find(
          (o, idx) => (o.letter || String.fromCharCode(65 + idx)).toUpperCase() === targetLetter
        );
        if (matchingOpt) {
          evt.preventDefault();
          selectOptionOnly(activeQ.id, targetLetter, matchingOpt.origIndex);
        }
        return;
      }
      if (evt.key === "Enter" || evt.key === "ArrowRight") {
        evt.preventDefault();
        advanceToNextQuestion();
        return;
      }
      if (evt.key === "ArrowLeft") {
        evt.preventDefault();
        goToPrevQuestion();
        return;
      }
      return;
    }

    const qState = getQuestionState(activeQ.id);

    // 1. Number keys 1..6: Select option A..F without submitting
    if (/^[1-6]$/.test(evt.key)) {
      const idx = Number(evt.key) - 1;
      if (idx < options.length && !qState.submitted) {
        evt.preventDefault();
        const letter = options[idx].letter || String.fromCharCode(65 + idx);
        selectOptionOnly(activeQ.id, letter, options[idx].origIndex);
      }
      return;
    }

    // 2. Letter keys A..F (case-insensitive): Select AND Immediately Submit
    if (/^[a-fA-F]$/.test(evt.key)) {
      const targetLetter = evt.key.toUpperCase();
      const matchingOpt = options.find(
        (o, idx) => (o.letter || String.fromCharCode(65 + idx)).toUpperCase() === targetLetter
      );
      if (matchingOpt && !qState.submitted) {
        evt.preventDefault();
        submitSelectedOption(activeQ.id, targetLetter);
      }
      return;
    }

    // 3. Enter key: Submit if option selected & not submitted; otherwise Advance to Next Question
    if (evt.key === "Enter") {
      evt.preventDefault();
      if (!qState.submitted && (qState.selectedLetter || qState.selectedOrigIndex !== null)) {
        submitSelectedOption(activeQ.id);
      } else if (qState.submitted) {
        advanceToNextQuestion();
      }
      return;
    }

    // 4. Arrow Left / Right Navigation
    if (evt.key === "ArrowRight") {
      evt.preventDefault();
      advanceToNextQuestion();
    } else if (evt.key === "ArrowLeft") {
      evt.preventDefault();
      goToPrevQuestion();
    }
  }

  // --------------------------------------------------------------------------
  // 6. VIEW 1: CANONICAL STUDY SUMMARIES (CHAPTERS 2–12)
  // --------------------------------------------------------------------------
  function renderChaptersView() {
    const container = document.getElementById("chapters-content-container");
    if (!container) return;

    const chapters = window.STTN122_CHAPTERS || [];
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = chapters.filter((ch) => {
      if (state.selectedChapter !== "all" && String(ch.chapter) !== String(state.selectedChapter)) {
        return false;
      }
      if (query) {
        const hay = JSON.stringify(ch).toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    const badgeCh = document.getElementById("badge-count-chapters");
    if (badgeCh) badgeCh.textContent = String(chapters.length);

    if (filtered.length === 0) {
      container.innerHTML = `<div class="question-card"><p>No chapters match your search query.</p></div>`;
      return;
    }

    container.innerHTML = filtered
      .map((ch) => {
        const sectionsHTML = (ch.sections || [])
          .map((sec) => {
            let tableHTML = "";
            if (sec.comparisonTable && sec.comparisonTable.headers) {
              tableHTML = `
                <table class="data-table">
                  <thead>
                    <tr>${sec.comparisonTable.headers.map((h) => `<th>${renderMathText(h)}</th>`).join("")}</tr>
                  </thead>
                  <tbody>
                    ${(sec.comparisonTable.rows || [])
                      .map((row) => `<tr>${row.map((cell) => `<td>${renderMathText(cell)}</td>`).join("")}</tr>`)
                      .join("")}
                  </tbody>
                </table>
              `;
            }
            return `
              <div class="ch-section-card">
                <h4 class="ch-section-title">${renderMathText(sec.title)}</h4>
                <div>${renderMathText(sec.content)}</div>
                ${
                  sec.keyPoints && sec.keyPoints.length
                    ? `<ul class="ch-keypoints-list">
                         ${sec.keyPoints.map((kp) => `<li>${renderMathText(kp)}</li>`).join("")}
                       </ul>`
                    : ""
                }
                ${tableHTML}
              </div>
            `;
          })
          .join("");

        const archetypesHTML = (ch.workedArchetypes || [])
          .map(
            (arch) => `
              <div class="archetype-card">
                <div class="archetype-title">${renderMathText(arch.title)}</div>
                <div class="archetype-problem"><strong>Problem:</strong> ${renderMathText(arch.problem)}</div>
                <ol class="archetype-steps">
                  ${(arch.steps || []).map((st) => `<li>${renderMathText(st)}</li>`).join("")}
                </ol>
                ${
                  arch.takeaway
                    ? `<div style="margin-top:8px;font-size:0.83rem;color:var(--accent-primary);">
                         <strong>Exam Takeaway:</strong> ${renderMathText(arch.takeaway)}
                       </div>`
                    : ""
                }
              </div>
            `
          )
          .join("");

        const trapsHTML = (ch.examTraps || [])
          .map(
            (tr) => `
              <div class="trap-card">
                <div class="trap-title">⚠ Exam Trap: ${renderMathText(tr.trap)}</div>
                <div class="trap-fix"><strong>Canonical Fix:</strong> ${renderMathText(tr.fix)}</div>
              </div>
            `
          )
          .join("");

        return `
          <article class="chapter-master-card" id="chapter-card-${ch.chapter}">
            <div class="ch-card-header">
              <div>
                <span class="ch-number-tag">${ch.weightBadge || `Chapter ${ch.chapter}`}</span>
                <h3 class="ch-card-title">Chapter ${ch.chapter}: ${renderMathText(ch.title)}</h3>
                <p class="ch-card-subtitle">${renderMathText(ch.subtitle || "")}</p>
              </div>
              <button type="button" class="btn-primary btn-practice-chapter" data-ch="${ch.chapter}">
                Practice Ch ${ch.chapter} Questions →
              </button>
            </div>

            <div class="ch-overview-box">
              <strong>Executive Summary:</strong> ${renderMathText(ch.overview)}
            </div>

            ${renderScalableSVGPanel(ch.svgVisual)}

            ${
              ch.learningObjectives && ch.learningObjectives.length
                ? `<div class="ch-section-card" style="margin-bottom:16px;">
                     <h4 class="ch-section-title">Canonical Learning Outcomes</h4>
                     <ul class="ch-keypoints-list">
                       ${ch.learningObjectives.map((lo) => `<li>${renderMathText(lo)}</li>`).join("")}
                     </ul>
                   </div>`
                : ""
            }

            <div class="ch-sections-grid">${sectionsHTML}</div>

            <h4 style="margin-top:22px;font-size:1.1rem;color:var(--success);">Step-by-Step Worked Exam Archetypes</h4>
            <div class="archetypes-grid">${archetypesHTML}</div>

            <h4 style="margin-top:22px;font-size:1.1rem;color:var(--danger);">Common Exam Traps &amp; Distinctions</h4>
            <div class="traps-grid">${trapsHTML}</div>
          </article>
        `;
      })
      .join("");

    container.querySelectorAll(".btn-practice-chapter").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ch = btn.getAttribute("data-ch");
        setChapterFilter(ch);
        switchMainView("questions");
      });
    });
  }

  // --------------------------------------------------------------------------
  // 7. VIEW 2: MASTER DEFINITIONS GLOSSARY
  // --------------------------------------------------------------------------
  function populateDefinitionCategories() {
    const defs = window.STTN122_DEFINITIONS || [];
    const sel = document.getElementById("filter-def-category");
    if (!sel) return;
    const cats = Array.from(new Set(defs.map((d) => d.category).filter(Boolean))).sort();
    sel.innerHTML = `<option value="all">All Categories (${defs.length})</option>`;
    cats.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      sel.appendChild(opt);
    });
  }

  function renderDefinitionsView() {
    const container = document.getElementById("definitions-grid-container");
    if (!container) return;

    const defs = window.STTN122_DEFINITIONS || [];
    const badgeDef = document.getElementById("badge-count-definitions");
    if (badgeDef) badgeDef.textContent = String(defs.length);

    const query = state.searchQuery.trim().toLowerCase();

    const filtered = defs.filter((d) => {
      if (state.selectedChapter !== "all" && String(d.chapter) !== String(state.selectedChapter)) {
        return false;
      }
      if (state.defCategoryFilter !== "all" && d.category !== state.defCategoryFilter) {
        return false;
      }
      if (query) {
        const hay = `${d.term} ${d.symbol} ${d.definition} ${d.distinctionNote} ${(d.relatedTerms || []).join(" ")}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      container.innerHTML = `<div class="question-card"><p>No glossary definitions match your current filters.</p></div>`;
      return;
    }

    container.innerHTML = filtered
      .map(
        (d) => `
          <article class="def-card">
            <div class="def-header">
              <div>
                <span class="q-badge q-badge-chapter" style="margin-bottom:6px;">Chapter ${d.chapter} • ${d.category || "Concept"}</span>
                <h3 class="def-term">${renderMathText(d.term)}</h3>
              </div>
              ${
                d.symbol && d.symbol !== "—"
                  ? `<span class="def-symbol-badge">${renderMathText(d.symbol)}</span>`
                  : ""
              }
            </div>
            <div class="def-body">${renderMathText(d.definition)}</div>
            ${
              d.distinctionNote
                ? `<div class="def-distinction">
                     <strong>Key Distinction:</strong> ${renderMathText(d.distinctionNote)}
                   </div>`
                : ""
            }
            <div class="def-tags">
              ${(d.relatedTerms || []).map((t) => `<span class="def-tag">${renderMathText(t)}</span>`).join("")}
            </div>
          </article>
        `
      )
      .join("");
  }

  // --------------------------------------------------------------------------
  // 8. VIEW 3: MASTER FORMULA SHEET, DECISION TREES & STATISTICAL TABLES
  // --------------------------------------------------------------------------
  function renderFormulasView() {
    const formulas = window.STTN122_FORMULAS || [];
    const trees = window.STTN122_DECISION_TREES || [];
    const badgeForm = document.getElementById("badge-count-formulas");
    if (badgeForm) badgeForm.textContent = String(formulas.length);

    const sheetPanel = document.getElementById("formulas-sheet-panel");
    const treesPanel = document.getElementById("formulas-trees-panel");

    const query = state.searchQuery.trim().toLowerCase();

    if (sheetPanel) {
      const filteredF = formulas.filter((f) => {
        if (state.selectedChapter !== "all" && String(f.chapter) !== String(state.selectedChapter)) {
          return false;
        }
        if (query) {
          const hay = `${f.title} ${f.category} ${f.latex} ${f.whenToUse} ${f.examTip}`.toLowerCase();
          if (!hay.includes(query)) return false;
        }
        return true;
      });

      sheetPanel.innerHTML = `
        <div class="formulas-grid">
          ${filteredF
            .map(
              (f) => `
                <article class="formula-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <span class="q-badge q-badge-chapter">Chapter ${f.chapter}</span>
                    <span class="q-badge q-badge-topic">${renderMathText(f.category || "")}</span>
                  </div>
                  <h3 style="font-size:1.05rem;font-weight:800;">${renderMathText(f.title)}</h3>
                  <div class="formula-math-display">
                    ${renderSingleTex(f.latex, true)}
                  </div>
                  ${
                    f.symbols && f.symbols.length
                      ? `<div class="formula-symbols-list">
                           ${f.symbols
                             .map(
                               (s) =>
                                 `<div><strong>${renderMathText(s.sym)}</strong>: ${renderMathText(s.desc)}</div>`
                             )
                             .join("")}
                         </div>`
                      : ""
                  }
                  <div class="formula-when">
                    <strong>When to Use:</strong> ${renderMathText(f.whenToUse || "")}
                  </div>
                  ${
                    f.examTip
                      ? `<div class="formula-tip">
                           <strong>Exam Tip:</strong> ${renderMathText(f.examTip)}
                         </div>`
                      : ""
                  }
                </article>
              `
            )
            .join("")}
        </div>
      `;
    }

    if (treesPanel) {
      treesPanel.innerHTML = `
        <div class="chapters-container">
          ${trees
            .map(
              (tr) => `
                <article class="chapter-master-card">
                  <div class="ch-card-header">
                    <div>
                      <span class="ch-number-tag">${renderMathText(tr.chapters || "Decision Tree")}</span>
                      <h3 class="ch-card-title">${renderMathText(tr.title)}</h3>
                      <p class="ch-card-subtitle">${renderMathText(tr.description || "")}</p>
                    </div>
                  </div>
                  <table class="data-table">
                    <thead>
                      <tr>
                        ${(tr.headers || ["Scenario / Condition", "Test Statistic / Formula", "Degrees of Freedom", "Critical Value"]).map((h) => `<th>${renderMathText(h)}</th>`).join("")}
                      </tr>
                    </thead>
                    <tbody>
                      ${(tr.branches || [])
                        .map(
                          (row) =>
                            `<tr>${row.map((cell) => `<td>${renderMathText(cell)}</td>`).join("")}</tr>`
                        )
                        .join("")}
                    </tbody>
                  </table>
                </article>
              `
            )
            .join("")}
        </div>
      `;
    }

    updateInteractiveCritCalculator();
    renderStatisticalLookupTable();
  }

  function updateInteractiveCritCalculator() {
    const distEl = document.getElementById("calc-dist-type");
    const tailEl = document.getElementById("calc-tail-type");
    const alphaEl = document.getElementById("calc-alpha");
    const df1Wrap = document.getElementById("calc-df1-wrap");
    const df1El = document.getElementById("calc-df1");
    const obsEl = document.getElementById("calc-obs-stat");
    const svgBox = document.getElementById("crit-svg-container");
    const readoutBox = document.getElementById("crit-readout-panel");

    if (!distEl || !tailEl || !alphaEl || !svgBox || !readoutBox) return;

    const dist = distEl.value;
    const tail = tailEl.value;
    const alpha = parseFloat(alphaEl.value) || 0.05;
    const df1 = Math.max(1, parseInt(df1El ? df1El.value : "15", 10) || 15);
    const obsVal = obsEl && obsEl.value !== "" ? parseFloat(obsEl.value) : null;

    if (df1Wrap) df1Wrap.classList.toggle("hidden", dist === "z");

    let critTextLatex = "";
    let ruleLatex = "";
    let decisionHTML = "";
    let leftCrit = null, rightCrit = null;

    if (dist === "z") {
      if (tail === "two") {
        const c = normInv(1 - alpha / 2);
        leftCrit = -c;
        rightCrit = c;
        critTextLatex = `\\pm z_{\\alpha/2} = \\pm z_{${(alpha / 2).toFixed(3)}} = \\pm ${c.toFixed(3)}`;
        ruleLatex = `\\text{Reject } H_0 \\text{ if } |z_{\\text{calc}}| > ${c.toFixed(3)}`;
      } else if (tail === "right") {
        const c = normInv(1 - alpha);
        rightCrit = c;
        critTextLatex = `z_{\\alpha} = z_{${alpha.toFixed(2)}} = +${c.toFixed(3)}`;
        ruleLatex = `\\text{Reject } H_0 \\text{ if } z_{\\text{calc}} > ${c.toFixed(3)}`;
      } else {
        const c = -normInv(1 - alpha);
        leftCrit = c;
        critTextLatex = `-z_{\\alpha} = -z_{${alpha.toFixed(2)}} = ${c.toFixed(3)}`;
        ruleLatex = `\\text{Reject } H_0 \\text{ if } z_{\\text{calc}} < ${c.toFixed(3)}`;
      }
    } else {
      if (tail === "two") {
        const c = tInvUpper(alpha / 2, df1);
        leftCrit = -c;
        rightCrit = c;
        critTextLatex = `\\pm t_{\\alpha/2, \\nu} = \\pm t_{${(alpha / 2).toFixed(3)}, ${df1}} = \\pm ${c.toFixed(3)}`;
        ruleLatex = `\\text{Reject } H_0 \\text{ if } |t_{\\text{calc}}| > ${c.toFixed(3)}`;
      } else if (tail === "right") {
        const c = tInvUpper(alpha, df1);
        rightCrit = c;
        critTextLatex = `t_{\\alpha, \\nu} = t_{${alpha.toFixed(2)}, ${df1}} = +${c.toFixed(3)}`;
        ruleLatex = `\\text{Reject } H_0 \\text{ if } t_{\\text{calc}} > ${c.toFixed(3)}`;
      } else {
        const c = -tInvUpper(alpha, df1);
        leftCrit = c;
        critTextLatex = `-t_{\\alpha, \\nu} = -t_{${alpha.toFixed(2)}, ${df1}} = ${c.toFixed(3)}`;
        ruleLatex = `\\text{Reject } H_0 \\text{ if } t_{\\text{calc}} < ${c.toFixed(3)}`;
      }
    }

    if (obsVal !== null && !Number.isNaN(obsVal)) {
      let reject = false;
      if (leftCrit !== null && obsVal < leftCrit) reject = true;
      if (rightCrit !== null && obsVal > rightCrit) reject = true;
      decisionHTML = `
        <div style="padding:10px 12px;border-radius:6px;background:${
          reject ? "var(--danger-soft)" : "var(--success-soft)"
        };border:1px solid ${reject ? "var(--danger)" : "var(--success)"};">
          <strong>Observed Statistic = ${obsVal.toFixed(3)}:</strong>
          <span style="color:${reject ? "var(--danger)" : "var(--success)"};font-weight:800;">
            ${reject ? "REJECT H₀ (Falls in Rejection Region)" : "FAIL TO REJECT H₀ (Inside Acceptance Region)"}
          </span>
        </div>
      `;
    }

    readoutBox.innerHTML = `
      <div style="font-size:0.8rem;font-weight:700;color:var(--accent-primary);text-transform:uppercase;">Computed Critical Value(s)</div>
      <div class="formula-math-display">${renderSingleTex(critTextLatex, true)}</div>
      <div style="font-size:0.88rem;"><strong>Decision Rule:</strong> ${renderSingleTex(ruleLatex, false)}</div>
      ${decisionHTML}
    `;

    // Render Dynamic Mathematically Exact Rejection Region SVG
    const showLeft = (tail === "two" || tail === "left") && leftCrit !== null;
    const showRight = (tail === "two" || tail === "right") && rightCrit !== null;
    const baseY = 152;
    const peakHeight = 118;

    let xMin = -3.8, xMax = 3.8;

    function toSvgX(val) {
      const clamped = Math.max(xMin, Math.min(xMax, val));
      return 35 + ((clamped - xMin) / (xMax - xMin)) * 450;
    }

    function rawDensity(x) {
      if (dist === "z") {
        return Math.exp(-0.5 * x * x);
      }
      return Math.pow(1 + (x * x) / df1, -0.5 * (df1 + 1));
    }

    const steps = 90;
    const samples = [];
    let maxD = 0.0001;
    for (let i = 0; i <= steps; i++) {
      const xv = xMin + (i / steps) * (xMax - xMin);
      const dv = rawDensity(xv);
      if (dv > maxD) maxD = dv;
      samples.push({ x: xv, d: dv });
    }

    function toSvgY(d) {
      return baseY - (d / maxD) * peakHeight;
    }

    const curvePoints = samples.map((s) => `${toSvgX(s.x).toFixed(1)},${toSvgY(s.d).toFixed(1)}`).join(" ");

    let leftPolygonHTML = "";
    if (showLeft && leftCrit !== null) {
      const lx = toSvgX(leftCrit);
      const ly = toSvgY(rawDensity(leftCrit));
      const pts = [`${toSvgX(xMin).toFixed(1)},${baseY}`];
      samples.forEach((s) => {
        if (s.x <= leftCrit) pts.push(`${toSvgX(s.x).toFixed(1)},${toSvgY(s.d).toFixed(1)}`);
      });
      pts.push(`${lx.toFixed(1)},${ly.toFixed(1)}`, `${lx.toFixed(1)},${baseY}`);
      leftPolygonHTML = `
        <polygon points="${pts.join(" ")}" fill="rgba(244,63,94,0.48)"/>
        <line x1="${lx.toFixed(1)}" y1="${ly.toFixed(1)}" x2="${lx.toFixed(1)}" y2="${baseY}" stroke="#f43f5e" stroke-width="2.2"/>
        <text x="${lx.toFixed(1)}" y="175" text-anchor="middle" fill="#f43f5e" font-size="12.5" font-weight="800">${leftCrit.toFixed(3)}</text>
      `;
    }

    let rightPolygonHTML = "";
    if (showRight && rightCrit !== null) {
      const rx = toSvgX(rightCrit);
      const ry = toSvgY(rawDensity(rightCrit));
      const pts = [`${rx.toFixed(1)},${baseY}`, `${rx.toFixed(1)},${ry.toFixed(1)}`];
      samples.forEach((s) => {
        if (s.x >= rightCrit) pts.push(`${toSvgX(s.x).toFixed(1)},${toSvgY(s.d).toFixed(1)}`);
      });
      pts.push(`${toSvgX(xMax).toFixed(1)},${baseY}`);
      rightPolygonHTML = `
        <polygon points="${pts.join(" ")}" fill="rgba(244,63,94,0.48)"/>
        <line x1="${rx.toFixed(1)}" y1="${ry.toFixed(1)}" x2="${rx.toFixed(1)}" y2="${baseY}" stroke="#f43f5e" stroke-width="2.2"/>
        <text x="${rx.toFixed(1)}" y="175" text-anchor="middle" fill="#f43f5e" font-size="12.5" font-weight="800">${rightCrit.toFixed(3)}</text>
      `;
    }

    let obsMarkerHTML = "";
    if (obsVal !== null && !Number.isNaN(obsVal)) {
      const ox = toSvgX(obsVal);
      obsMarkerHTML = `
        <line x1="${ox.toFixed(1)}" y1="24" x2="${ox.toFixed(1)}" y2="${baseY}" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="3 2"/>
        <circle cx="${ox.toFixed(1)}" cy="${baseY}" r="5" fill="#fbbf24"/>
        <text x="${ox.toFixed(1)}" y="18" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="800">Obs = ${obsVal.toFixed(2)}</text>
      `;
    }

    const centerVal = 0;
    const centerX = toSvgX(centerVal);

    svgBox.innerHTML = `
      <svg class="scalable-graph-svg" width="100%" viewBox="0 0 520 190" role="img" aria-label="Interactive Shaded Rejection Region" style="cursor:zoom-in;">
        <rect width="520" height="190" rx="8" fill="#0f172a"/>
        ${leftPolygonHTML}
        ${rightPolygonHTML}
        <polyline fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="2.8" points="35,${baseY} ${curvePoints} 485,${baseY}"/>
        <line x1="30" y1="${baseY}" x2="490" y2="${baseY}" stroke="#94a3b8" stroke-width="1.8"/>
        <line x1="${centerX.toFixed(1)}" y1="34" x2="${centerX.toFixed(1)}" y2="${baseY}" stroke="#64748b" stroke-dasharray="3 3"/>
        <text x="${centerX.toFixed(1)}" y="114" text-anchor="middle" fill="#10b981" font-size="13" font-weight="800">1 − α = ${((1 - alpha) * 100).toFixed(1)}%</text>
        ${obsMarkerHTML}
      </svg>
    `;
  }

  function renderStatisticalLookupTable() {
    const container = document.getElementById("lookup-table-container");
    if (!container) return;

    if (state.activeLookupTable !== "t") {
      const posRows = [];
      for (let r = 0; r <= 30; r++) {
        const base = r / 10;
        const cells = [];
        for (let c = 0; c <= 9; c++) {
          const z = base + c / 100;
          cells.push(`<td>${normCDF(z).toFixed(4)}</td>`);
        }
        posRows.push(`<tr><td>${base.toFixed(1)}</td>${cells.join("")}</tr>`);
      }

      const negRows = [];
      for (let r = 30; r >= 0; r--) {
        const baseLabel = r === 0 ? "-0.0" : `-${(r / 10).toFixed(1)}`;
        const base = -(r / 10);
        const cells = [];
        for (let c = 0; c <= 9; c++) {
          const z = base - c / 100;
          cells.push(`<td>${normCDF(z).toFixed(4)}</td>`);
        }
        negRows.push(`<tr><td>${baseLabel}</td>${cells.join("")}</tr>`);
      }

      container.innerHTML = `
        <p class="text-muted" style="margin-bottom:10px;font-size:0.84rem;">
          <strong>Table A — Standard Normal Cumulative Probabilities $P(Z \\le z)$ (Positive &amp; Negative $Z$ Tables, STTN122 2026 Format):</strong>
          Common critical values: $z_{0.10} = 1.282$, $z_{0.05} = 1.645$, $z_{0.025} = 1.960$, $z_{0.01} = 2.326$, $z_{0.005} = 2.576$.
        </p>
        <h4 style="margin:8px 0 6px;font-size:0.92rem;color:var(--accent-primary);">Cumulative Probabilities for Positive $z$ Values ($z \\ge 0$)</h4>
        <div class="lookup-table-scroll" style="margin-bottom:18px;">
          <table class="stat-lookup-table">
            <thead>
              <tr>
                <th>z</th>
                <th>0.00</th><th>0.01</th><th>0.02</th><th>0.03</th><th>0.04</th>
                <th>0.05</th><th>0.06</th><th>0.07</th><th>0.08</th><th>0.09</th>
              </tr>
            </thead>
            <tbody>${posRows.join("")}</tbody>
          </table>
        </div>
        <h4 style="margin:8px 0 6px;font-size:0.92rem;color:var(--accent-primary);">Cumulative Probabilities for Negative $z$ Values ($z \\le 0$)</h4>
        <div class="lookup-table-scroll">
          <table class="stat-lookup-table">
            <thead>
              <tr>
                <th>z</th>
                <th>0.00</th><th>0.01</th><th>0.02</th><th>0.03</th><th>0.04</th>
                <th>0.05</th><th>0.06</th><th>0.07</th><th>0.08</th><th>0.09</th>
              </tr>
            </thead>
            <tbody>${negRows.join("")}</tbody>
          </table>
        </div>
      `;
    } else {
      const dfs = [
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
        21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 35, 40, 50, 60, 80, 100, 120
      ];
      const alphas = [0.10, 0.05, 0.025, 0.01, 0.005];
      const exactSmallT = {
        1: [3.078, 6.314, 12.706, 31.821, 63.657],
        2: [1.886, 2.920, 4.303, 6.965, 9.925],
        3: [1.638, 2.353, 3.182, 4.541, 5.841],
        4: [1.533, 2.132, 2.776, 3.747, 4.604],
        5: [1.476, 2.015, 2.571, 3.365, 4.032]
      };
      const rows = dfs.map((df) => {
        const vals = exactSmallT[df] || alphas.map((a) => tInvUpper(a, df).toFixed(3));
        return `<tr><td>${df}</td>${vals.map((v) => `<td>${v}</td>`).join("")}</tr>`;
      });
      rows.push(
        `<tr><td>∞ (Z)</td>${alphas.map((a) => `<td>${normInv(1 - a).toFixed(3)}</td>`).join("")}</tr>`
      );
      container.innerHTML = `
        <p class="text-muted" style="margin-bottom:10px;font-size:0.84rem;">
          <strong>Table B — Student's $t$-Distribution Critical Values $t_{\\alpha, \\nu}$</strong> such that $P(t_\\nu > t_{\\alpha,\\nu}) = \\alpha$.
        </p>
        <div class="lookup-table-scroll">
          <table class="stat-lookup-table">
            <thead>
              <tr>
                <th>df (ν)</th>
                <th>t<sub>0.10</sub> (2-tail 0.20)</th>
                <th>t<sub>0.05</sub> (2-tail 0.10)</th>
                <th>t<sub>0.025</sub> (2-tail 0.05)</th>
                <th>t<sub>0.01</sub> (2-tail 0.02)</th>
                <th>t<sub>0.005</sub> (2-tail 0.01)</th>
              </tr>
            </thead>
            <tbody>${rows.join("")}</tbody>
          </table>
        </div>
      `;
    }
    container.querySelectorAll("p, h4").forEach((el) => {
      el.innerHTML = renderMathText(el.innerHTML);
    });
  }

  // --------------------------------------------------------------------------
  // 8B. ALWAYS-ACCESSIBLE SIDE REFERENCE PANEL (FORMULAE SHEET & Z/t TABLES)
  // --------------------------------------------------------------------------
  const OFFICIAL_EXAM_FORMULAE = [
    { group: "Descriptive Location (Ch 4)", tex: "\\bar{x} = \\frac{1}{n}\\sum_{i=1}^n x_i, \\quad \\bar{x} = \\frac{1}{n}\\sum_{i=1}^k f_i x_i, \\quad \\bar{x} = \\frac{1}{n}\\sum_{i=1}^k f_i m_i" },
    { group: "Sturges & Class Width (Ch 3)", tex: "k = 1 + 1.4\\ln(n), \\qquad w = \\frac{R}{k}, \\qquad R = x_{\\max} - x_{\\min}" },
    { group: "Ungrouped Quantiles (Ch 4)", tex: "\\tilde{x}: \\frac{n+1}{2}\\text{ or }\\frac{n}{2}; \\quad q_1: \\frac{n+1}{4}\\text{ or }\\frac{n}{4}; \\quad q_3: \\frac{3(n+1)}{4}\\text{ or }\\frac{3n}{4}" },
    { group: "Grouped / Ogive Interpolation", tex: "h^{\\text{th}} + b\\times\\big((h+1)^{\\text{th}} - h^{\\text{th}}\\big), \\qquad \\frac{P_2 - P_1}{T_2 - T_1} = \\frac{P - P_1}{T_g - T_1}" },
    { group: "Spread, QD, Outliers & CV (Ch 5)", tex: "q_R = q_3 - q_1, \\quad q_d = \\frac{q_3 - q_1}{2}, \\quad V = \\frac{s}{\\bar{x}}\\times 100, \\quad q_1 - 1.5q_R, \\; q_3 + 1.5q_R" },
    { group: "Sample Variance (Ungrouped & Grouped)", tex: "s^2 = \\frac{1}{n-1}\\left(\\sum_{i=1}^n x_i^2 - n\\bar{x}^2\\right), \\quad s^2 = \\frac{1}{n-1}\\left[\\sum_{i=1}^k f_i m_i^2 - n\\bar{x}^2\\right]" },
    { group: "Correlation & Covariance (Ch 6)", tex: "r = \\frac{s_{xy}}{s_x s_y}, \\quad s_{xy} = \\frac{\\sum xy - \\frac{1}{n}\\sum x\\sum y}{n-1}, \\quad R^2 = r^2" },
    { group: "Simple Regression (Ch 6)", tex: "b = \\frac{\\sum xy - \\frac{1}{n}\\sum x\\sum y}{\\sum x^2 - \\frac{1}{n}(\\sum x)^2}, \\quad a = \\bar{y} - b\\bar{x}, \\quad \\hat{y} = a + bx" },
    { group: "Multiple Regression Adj R² (Ch 6)", tex: "R_a^2 = 1 - \\frac{n-1}{n-k-1}(1 - R^2)" },
    { group: "Time-Series Zero-Sum (Ch 7)", tex: "a = \\bar{y}, \\qquad b = \\frac{\\sum xy}{\\sum x^2}, \\qquad \\hat{y} = a + bx" },
    { group: "Sampling & Standardisation (Ch 2, 8)", tex: "n_\\ell = \\frac{N_\\ell}{N}\\times n, \\quad Z = \\frac{X - \\mu}{\\sigma}, \\quad Z = \\frac{\\bar{X} - \\mu}{\\sigma/\\sqrt{n}}, \\quad t = \\frac{\\bar{X} - \\mu}{S/\\sqrt{n}}" },
    { group: "Confidence Intervals (Ch 9)", tex: "\\left[\\bar{X} \\pm Z(\\alpha/2)\\frac{S}{\\sqrt{n}}\\right], \\quad \\left[\\bar{X} \\pm t_{n-1}(\\alpha/2)\\frac{S}{\\sqrt{n}}\\right], \\quad \\left[\\hat{P} \\pm Z(\\alpha/2)\\sqrt{\\frac{\\hat{P}(1-\\hat{P})}{n}}\\right]" },
    { group: "1-Pop Hypothesis Tests (Ch 10)", tex: "Z = \\frac{\\bar{X} - \\mu_0}{S/\\sqrt{n}} \\sim N(0,1), \\quad T = \\frac{\\bar{X} - \\mu_0}{S/\\sqrt{n}} \\sim t_{n-1}, \\quad Z = \\frac{\\hat{P} - \\pi_0}{\\sqrt{\\frac{\\pi_0(1-\\pi_0)}{n}}}" },
    { group: "2-Pop Means & Pooled t (Ch 11)", tex: "Z = \\frac{\\bar{X}_1 - \\bar{X}_2}{\\sqrt{\\frac{S_1^2}{n_1} + \\frac{S_2^2}{n_2}}}, \\quad T = \\frac{\\bar{X}_1 - \\bar{X}_2}{S_p\\sqrt{\\frac{1}{n_1}+\\frac{1}{n_2}}} \\sim t_{n_1+n_2-2}, \\quad S_p = \\sqrt{\\frac{(n_1-1)S_1^2+(n_2-1)S_2^2}{n_1+n_2-2}}" },
    { group: "2-Pop Proportions Test (Ch 11)", tex: "Z = \\frac{\\hat{P}_1 - \\hat{P}_2}{\\sqrt{\\hat{P}(1-\\hat{P})\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}} \\sim N(0,1), \\quad \\text{where } \\hat{P} = \\frac{X_1 + X_2}{n_1 + n_2}" }
  ];

  function buildZTableHTML(isPositive) {
    const rows = [];
    if (isPositive) {
      for (let r = 0; r <= 30; r++) {
        const base = r / 10;
        const cells = [];
        for (let c = 0; c <= 9; c++) {
          const z = base + c / 100;
          cells.push(`<td data-col="${c}" data-z="${z.toFixed(2)}">${normCDF(z).toFixed(4)}</td>`);
        }
        rows.push(`<tr><th>${base.toFixed(1)}</th>${cells.join("")}</tr>`);
      }
    } else {
      for (let r = 30; r >= 0; r--) {
        const baseLabel = r === 0 ? "-0.0" : `-${(r / 10).toFixed(1)}`;
        const base = -(r / 10);
        const cells = [];
        for (let c = 0; c <= 9; c++) {
          const z = base - c / 100;
          const lbl = z === 0 ? "-0.00" : z.toFixed(2);
          cells.push(`<td data-col="${c}" data-z="${lbl}">${normCDF(z).toFixed(4)}</td>`);
        }
        rows.push(`<tr><th>${baseLabel}</th>${cells.join("")}</tr>`);
      }
    }
    return `
      <div class="ref-z-readout" id="ref-z-readout">
        Hover any table cell to read exact $P(Z \\le z)$ &amp; complement $P(Z > z)$.
      </div>
      <div class="lookup-table-scroll" style="max-height:none;">
        <table class="stat-lookup-table ref-interactive-ztable">
          <thead>
            <tr>
              <th>z</th>
              <th>0.00</th><th>0.01</th><th>0.02</th><th>0.03</th><th>0.04</th>
              <th>0.05</th><th>0.06</th><th>0.07</th><th>0.08</th><th>0.09</th>
            </tr>
          </thead>
          <tbody>${rows.join("")}</tbody>
        </table>
      </div>
    `;
  }

  function renderReferenceDrawerContent() {
    const body = document.getElementById("ref-drawer-body");
    if (!body) return;

    document.querySelectorAll(".ref-drawer-tab, .ref-dock-tab").forEach((el) => {
      el.classList.toggle("active", state.refDrawerOpen && el.getAttribute("data-ref-tab") === state.refDrawerTab);
    });

    if (state.refDrawerTab === "formulae") {
      body.innerHTML = `
        <div style="margin-bottom:10px;">
          <div style="font-size:0.95rem;font-weight:800;color:var(--text-primary);">Official STTN122 Exam Formulae Sheet (2026 Format)</div>
          <div class="text-muted" style="font-size:0.78rem;">Matches page 17/17 of Paper 1. Keep open alongside Practice or Exam questions.</div>
        </div>
        <div class="ref-formula-grid">
          ${OFFICIAL_EXAM_FORMULAE.map(
            (item) => `
              <div class="ref-formula-cell">
                <div class="ref-formula-label">${item.group}</div>
                <div>${renderSingleTex(item.tex, true)}</div>
              </div>
            `
          ).join("")}
        </div>
      `;
    } else if (state.refDrawerTab === "zpos") {
      body.innerHTML = `
        <div style="margin-bottom:8px;font-size:0.92rem;font-weight:800;">Standard Normal Table — Positive z (0.00 to 3.09)</div>
        ${buildZTableHTML(true)}
      `;
    } else if (state.refDrawerTab === "zneg") {
      body.innerHTML = `
        <div style="margin-bottom:8px;font-size:0.92rem;font-weight:800;">Standard Normal Table — Negative z (−3.09 to −0.00)</div>
        ${buildZTableHTML(false)}
      `;
    } else {
      const dfs = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,40,60,100,120];
      const alphas = [0.10, 0.05, 0.025, 0.01, 0.005];
      const rows = dfs.map((df) => {
        const vals = alphas.map((a) => `<td>${tInvUpper(a, df).toFixed(3)}</td>`).join("");
        return `<tr><th>${df}</th>${vals}</tr>`;
      });
      rows.push(`<tr><th>∞ (Z)</th>${alphas.map((a) => `<td>${normInv(1 - a).toFixed(3)}</td>`).join("")}</tr>`);
      body.innerHTML = `
        <div style="margin-bottom:8px;font-size:0.92rem;font-weight:800;">Student's t-Distribution Critical Values (Upper Tail α)</div>
        <div class="lookup-table-scroll" style="max-height:none;">
          <table class="stat-lookup-table">
            <thead><tr><th>df (ν)</th><th>t<sub>0.10</sub></th><th>t<sub>0.05</sub></th><th>t<sub>0.025</sub></th><th>t<sub>0.01</sub></th><th>t<sub>0.005</sub></th></tr></thead>
            <tbody>${rows.join("")}</tbody>
          </table>
        </div>
      `;
    }

    const readout = document.getElementById("ref-z-readout");
    if (readout) {
      readout.innerHTML = renderMathText(readout.innerHTML);
      const zTbl = body.querySelector(".ref-interactive-ztable");
      if (zTbl) {
        zTbl.addEventListener("mouseover", (e) => {
          const td = e.target.closest("td[data-z]");
          if (!td) return;
          zTbl.querySelectorAll(".ref-z-cell-cross").forEach((c) => c.classList.remove("ref-z-cell-cross"));
          const col = td.getAttribute("data-col");
          zTbl.querySelectorAll(`td[data-col="${col}"]`).forEach((c) => c.classList.add("ref-z-cell-cross"));
          const pLeft = parseFloat(td.textContent);
          const pRight = (1 - pLeft).toFixed(4);
          readout.innerHTML = `<strong>z = ${td.getAttribute("data-z")}</strong> &nbsp;•&nbsp; P(Z ≤ z) = <strong>${td.textContent}</strong> &nbsp;•&nbsp; P(Z > z) = <strong>${pRight}</strong>`;
        });
      }
    }
  }

  function toggleRefDrawer(tabName) {
    const drawer = document.getElementById("ref-drawer");
    if (!drawer) return;
    if (state.refDrawerOpen && tabName && state.refDrawerTab === tabName) {
      closeRefDrawer();
      return;
    }
    if (tabName) state.refDrawerTab = tabName;
    state.refDrawerOpen = true;
    drawer.classList.remove("hidden");
    drawer.classList.toggle("wide", state.refDrawerWide);
    renderReferenceDrawerContent();
  }

  function closeRefDrawer() {
    const drawer = document.getElementById("ref-drawer");
    state.refDrawerOpen = false;
    drawer?.classList.add("hidden");
    document.querySelectorAll(".ref-dock-tab").forEach((el) => el.classList.remove("active"));
  }

  // --------------------------------------------------------------------------
  // 9. NAVIGATION, CHAPTER FILTERING & INITIALIZATION
  // --------------------------------------------------------------------------
  function switchMainView(viewName) {
    state.activeView = viewName;
    hideDistractorTooltip();

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-view") === viewName);
    });

    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${viewName}`);
    });
    document.getElementById("top-chapter-pills")?.classList.toggle("hidden", viewName === "questions" && state.sessionMode === "exam");

    refreshAllViews();
  }

  function setChapterFilter(chVal) {
    state.selectedChapter = String(chVal);
    state.currentIndex = 0;
    hideDistractorTooltip();

    document.querySelectorAll(".ch-pill, .ch-side-item").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-chapter") === state.selectedChapter);
    });

    refreshAllViews();
  }

  function refreshAllViews() {
    applyQuestionFilters();
    renderChaptersView();
    renderDefinitionsView();
    renderFormulasView();
  }

  function initEventListeners() {
    // Primary Sidebar View Buttons
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchMainView(btn.getAttribute("data-view"));
      });
    });

    // Chapter Filter Pills & Sidebar Items
    document.querySelectorAll(".ch-pill, .ch-side-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        setChapterFilter(btn.getAttribute("data-chapter"));
      });
    });

    // Global Instant Search
    const searchInput = document.getElementById("global-search-input");
    if (searchInput) {
      const syncSearch = () => {
        if (state.searchQuery !== searchInput.value) {
          state.searchQuery = searchInput.value;
          state.currentIndex = 0;
          refreshAllViews();
        }
      };
      searchInput.addEventListener("input", syncSearch);
      searchInput.addEventListener("search", syncSearch);
    }

    // Question Bank Toolbar Controls
    const srcSel = document.getElementById("filter-source-paper");
    if (srcSel) {
      srcSel.addEventListener("change", () => {
        state.sourcePaperFilter = srcSel.value;
        state.currentIndex = 0;
        applyQuestionFilters();
      });
    }

    const diffSel = document.getElementById("filter-difficulty");
    if (diffSel) {
      diffSel.addEventListener("change", () => {
        state.difficultyFilter = diffSel.value;
        state.currentIndex = 0;
        applyQuestionFilters();
      });
    }

    const statSel = document.getElementById("filter-status");
    if (statSel) {
      statSel.addEventListener("change", () => {
        state.statusFilter = statSel.value;
        state.currentIndex = 0;
        applyQuestionFilters();
      });
    }

    // Focus vs List Mode
    document.querySelectorAll("[data-qmode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.questionMode = btn.getAttribute("data-qmode");
        document.querySelectorAll("[data-qmode]").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        renderActiveQuestionView();
      });
    });

    // Prev / Next / Bookmark / Random Question Buttons
    const prevBtn = document.getElementById("btn-prev-question");
    if (prevBtn) prevBtn.addEventListener("click", goToPrevQuestion);

    const nextBtn = document.getElementById("btn-next-question");
    if (nextBtn) nextBtn.addEventListener("click", advanceToNextQuestion);

    const bmBtn = document.getElementById("btn-bookmark-question");
    if (bmBtn) {
      bmBtn.addEventListener("click", () => {
        const activeList = getActiveQuestionList();
        if (activeList.length === 0) return;
        const q = activeList[state.currentIndex];
        if (state.sessionMode === "exam") {
          if (!state.examAnswers[q.id]) state.examAnswers[q.id] = { selectedLetter: null, selectedOrigIndex: null, flagged: false };
          state.examAnswers[q.id].flagged = !state.examAnswers[q.id].flagged;
          renderActiveQuestionView();
          return;
        }
        const st = getQuestionState(q.id);
        st.bookmarked = !st.bookmarked;
        saveProgress();
        renderActiveQuestionView();
      });
    }

    const toggleGridBtn = document.getElementById("btn-toggle-grid");
    if (toggleGridBtn) {
      toggleGridBtn.addEventListener("click", () => {
        state.showGrid = !state.showGrid;
        renderActiveQuestionView();
      });
    }

    // Practice (Live Feedback) vs Exam Simulation Mode Switch
    document.querySelectorAll("[data-session-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-session-mode");
        if (state.sessionMode === mode) return;
        state.sessionMode = mode;
        document.querySelectorAll("[data-session-mode]").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        state.currentIndex = 0;
        hideDistractorTooltip();
        if (mode === "exam") {
          if (!state.examQuestions.length) {
            startNewExam();
          } else {
            if (!state.examSubmitted) startExamTimer();
            renderActiveQuestionView();
          }
        } else {
          stopExamTimer();
          renderActiveQuestionView();
        }
      });
    });

    const examPresetSel = document.getElementById("select-exam-preset");
    if (examPresetSel) {
      examPresetSel.addEventListener("change", () => {
        startNewExam(examPresetSel.value);
      });
    }

    document.getElementById("btn-start-new-exam")?.addEventListener("click", () => {
      startNewExam(examPresetSel ? examPresetSel.value : state.examPreset);
    });

    document.getElementById("btn-submit-exam")?.addEventListener("click", () => {
      submitFullExam();
    });

    const shufChk = document.getElementById("chk-shuffle-options");
    if (shufChk) {
      shufChk.addEventListener("change", () => {
        state.shuffleOptions = shufChk.checked;
        if (state.shuffleOptions) {
          state.shuffledOrders = {};
        }
        renderActiveQuestionView();
      });
    }

    // Always-Accessible Side Reference Panel Bars & Drawer Events
    document.getElementById("btn-toggle-ref-drawer")?.addEventListener("click", () => {
      toggleRefDrawer(state.refDrawerTab || "formulae");
    });

    document.querySelectorAll(".ref-dock-tab, .ref-drawer-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.getAttribute("data-ref-tab");
        if (btn.classList.contains("ref-drawer-tab")) {
          state.refDrawerTab = tab;
          state.refDrawerOpen = true;
          renderReferenceDrawerContent();
        } else {
          toggleRefDrawer(tab);
        }
      });
    });

    document.getElementById("btn-close-ref-drawer")?.addEventListener("click", closeRefDrawer);
    document.getElementById("btn-ref-drawer-wide")?.addEventListener("click", () => {
      state.refDrawerWide = !state.refDrawerWide;
      document.getElementById("ref-drawer")?.classList.toggle("wide", state.refDrawerWide);
    });

    // Definitions Category Filter
    const defCatSel = document.getElementById("filter-def-category");
    if (defCatSel) {
      defCatSel.addEventListener("change", () => {
        state.defCategoryFilter = defCatSel.value;
        renderDefinitionsView();
      });
    }

    // Formulas Sub-tabs
    document.querySelectorAll("[data-ftab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.getAttribute("data-ftab");
        state.formulaSubTab = tab;
        document.querySelectorAll("[data-ftab]").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        document.getElementById("formulas-sheet-panel")?.classList.toggle("hidden", tab !== "sheet");
        document.getElementById("formulas-trees-panel")?.classList.toggle("hidden", tab !== "trees");
        document.getElementById("formulas-tables-panel")?.classList.toggle("hidden", tab !== "tables");
      });
    });

    // Interactive Critical Value Calculator Controls
    ["calc-dist-type", "calc-tail-type", "calc-alpha", "calc-df1", "calc-obs-stat"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", updateInteractiveCritCalculator);
        el.addEventListener("change", updateInteractiveCritCalculator);
      }
    });

    // Statistical Lookup Table Tabs
    document.querySelectorAll(".lookup-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeLookupTable = btn.getAttribute("data-table");
        document.querySelectorAll(".lookup-tab").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        renderStatisticalLookupTable();
      });
    });

    // Reset Stats Button
    const resetBtn = document.getElementById("btn-reset-progress");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.progress = {};
        state.streak = 0;
        saveProgress();
        renderActiveQuestionView();
        updateTelemetryHUD();
      });
    }

    // Theme Toggle Button
    const themeBtn = document.getElementById("btn-theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const html = document.documentElement;
        const next = html.getAttribute("data-theme") === "light" ? "dark" : "light";
        html.setAttribute("data-theme", next);
        const lbl = document.getElementById("theme-label");
        if (lbl) lbl.textContent = next === "light" ? "Dark Mode" : "Light Mode";
      });
    }

    // Mobile Sidebar Toggle
    const mobBtn = document.getElementById("btn-toggle-sidebar");
    if (mobBtn) {
      mobBtn.addEventListener("click", () => {
        document.getElementById("sidebar")?.classList.toggle("open");
      });
    }

    // Global Fast-Key Listener
    window.addEventListener("keydown", (evt) => {
      const modal = document.getElementById("svg-lightbox-modal");
      if (evt.key === "Escape" && modal && !modal.classList.contains("hidden")) {
        evt.preventDefault();
        modal.classList.add("hidden");
        return;
      }
      if (evt.key === "Escape" && state.refDrawerOpen) {
        evt.preventDefault();
        closeRefDrawer();
        return;
      }
      handleGlobalKeyDown(evt);
    });

    // Global Readability Scale Controller (A- / 100% / A+)
    let fontScalePct = parseInt(localStorage.getItem("sttn122_ui_font_scale_pct") || "100", 10);
    if (Number.isNaN(fontScalePct) || fontScalePct < 85 || fontScalePct > 145) fontScalePct = 100;

    function applyFontScale(pct) {
      fontScalePct = Math.max(85, Math.min(145, pct));
      const px = (16 * (fontScalePct / 100)).toFixed(2);
      document.documentElement.style.setProperty("--ui-font-scale", `${px}px`);
      const resetBtn = document.getElementById("btn-font-reset");
      if (resetBtn) resetBtn.textContent = `${fontScalePct}%`;
      try {
        localStorage.setItem("sttn122_ui_font_scale_pct", String(fontScalePct));
      } catch (_) {}
    }
    applyFontScale(fontScalePct);

    document.getElementById("btn-font-dec")?.addEventListener("click", () => applyFontScale(fontScalePct - 10));
    document.getElementById("btn-font-reset")?.addEventListener("click", () => applyFontScale(100));
    document.getElementById("btn-font-inc")?.addEventListener("click", () => applyFontScale(fontScalePct + 10));

    // Fullscreen Vector Graph Lightbox & In-Card SVG Zoom Delegation
    const lightboxModal = document.getElementById("svg-lightbox-modal");
    const lightboxStage = document.getElementById("svg-lightbox-stage");

    function openSvgLightbox(svgEl) {
      if (!lightboxModal || !lightboxStage || !svgEl) return;
      lightboxStage.innerHTML = svgEl.outerHTML;
      lightboxStage.style.maxWidth = "1060px";
      lightboxStage.style.width = "100%";
      lightboxModal.querySelectorAll("[data-modal-zoom]").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-modal-zoom") === "100");
      });
      lightboxModal.classList.remove("hidden");
    }

    document.addEventListener("click", (evt) => {
      const scaleBtn = evt.target.closest("[data-svg-scale]");
      if (scaleBtn) {
        const panel = scaleBtn.closest(".svg-showcase-panel");
        const stage = panel?.querySelector(".svg-stage");
        const scale = parseInt(scaleBtn.getAttribute("data-svg-scale") || "100", 10);
        if (panel && stage) {
          panel.querySelectorAll("[data-svg-scale]").forEach((b) => b.classList.toggle("active", b === scaleBtn));
          const pxWidth = Math.round(820 * (scale / 100));
          stage.style.maxWidth = `${pxWidth}px`;
          stage.style.width = scale > 100 ? `${pxWidth}px` : "100%";
        }
        return;
      }

      const expandBtn = evt.target.closest(".svg-expand-btn");
      if (expandBtn) {
        const panel = expandBtn.closest(".svg-showcase-panel");
        const svgEl = panel?.querySelector("svg");
        if (svgEl) openSvgLightbox(svgEl);
        return;
      }

      const modalZoomBtn = evt.target.closest("[data-modal-zoom]");
      if (modalZoomBtn && lightboxStage && lightboxModal) {
        const z = parseInt(modalZoomBtn.getAttribute("data-modal-zoom") || "100", 10);
        lightboxModal.querySelectorAll("[data-modal-zoom]").forEach((b) => b.classList.toggle("active", b === modalZoomBtn));
        const pxWidth = Math.round(1060 * (z / 100));
        lightboxStage.style.maxWidth = `${pxWidth}px`;
        lightboxStage.style.width = z > 100 ? `${pxWidth}px` : "100%";
        return;
      }

      if (evt.target.closest("#btn-close-svg-lightbox") || evt.target.closest("#svg-lightbox-backdrop")) {
        lightboxModal?.classList.add("hidden");
        return;
      }

      const clickedSvg = evt.target.closest(".svg-showcase-panel svg, #crit-svg-container svg");
      if (clickedSvg && !evt.target.closest(".svg-lightbox-modal")) {
        openSvgLightbox(clickedSvg);
      }
    });
  }

  // Bootstrap Application on DOMContentLoaded
  document.addEventListener("DOMContentLoaded", () => {
    loadProgress();
    populateQuestionFilters();
    populateDefinitionCategories();
    initEventListeners();
    refreshAllViews();
  });
})();
