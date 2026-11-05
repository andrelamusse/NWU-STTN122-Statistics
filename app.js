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
    selectedChapter: "all",  // "all" | "2".."12"
    searchQuery: "",

    // Question Bank Filters & Fast-Key State
    sourcePaperFilter: "all",
    difficultyFilter: "all",
    statusFilter: "all",
    questionMode: "focus",   // "focus" | "list"
    filteredQuestions: [],
    currentIndex: 0,

    // Per-question user interaction state:
    // { [questionId]: { selectedLetter: "A"|null, submitted: boolean, isCorrect: boolean, bookmarked: boolean } }
    progress: {},
    streak: 0,

    // Definitions & Formulas Filters
    defCategoryFilter: "all",
    formulaSubTab: "sheet",  // "sheet" | "trees" | "tables"
    activeLookupTable: "z",  // "z" | "t" | "chi2" | "f"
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

  // Cornfisher expansion for Student's t critical value t_{alpha, df} (upper tail area = alpha)
  function tInvUpper(alpha, df) {
    const z = normInv(1 - alpha);
    if (df > 500) return z;
    const z2 = z * z, z3 = z2 * z, z5 = z3 * z2, z7 = z5 * z2;
    const g1 = (z3 + z) / 4;
    const g2 = (5 * z5 + 16 * z3 + 3 * z) / 96;
    const g3 = (3 * z7 + 19 * z5 + 17 * z3 - 15 * z) / 384;
    return z + g1 / df + g2 / (df * df) + g3 / (df * df * df);
  }

  // Wilson-Hilferty approximation for Chi-Square quantile (upper tail area = alpha)
  function chi2InvUpper(alpha, df) {
    const z = normInv(1 - alpha);
    const term = 1 - 2 / (9 * df) + z * Math.sqrt(2 / (9 * df));
    return Math.max(0.001, df * Math.pow(term, 3));
  }

  // Paulson / normal approximation for F quantile (upper tail area = alpha)
  function fInvUpper(alpha, df1, df2) {
    const z = normInv(1 - alpha);
    const a = 2 / (9 * df1);
    const b = 2 / (9 * df2);
    const c = 1 - a;
    const d = 1 - b;
    const disc = Math.max(0.0001, d * d * a + c * c * b - a * b * z * z);
    const num = c * d + z * Math.sqrt(disc);
    const den = d * d - b * z * z;
    if (den <= 0.001) return 99.0;
    return Math.pow(num / den, 3);
  }

  function renderChapterSVG(svgType) {
    if (typeof svgType === "string" && svgType.trim().startsWith("<svg")) {
      return svgType;
    }
    switch (svgType) {
      case "sampling-methods":
        return `
          <svg viewBox="0 0 760 220" role="img" aria-label="Stratified vs Cluster vs Systematic Sampling Diagram">
            <rect width="760" height="220" rx="10" fill="#0f172a"/>
            <!-- Panel 1: Stratified -->
            <g transform="translate(20, 20)">
              <rect width="225" height="180" rx="8" fill="#1e293b" stroke="#3b82f6" stroke-width="1.5"/>
              <text x="112" y="24" text-anchor="middle" fill="#60a5fa" font-size="13" font-weight="700">Stratified Random Sampling</text>
              <text x="112" y="42" text-anchor="middle" fill="#94a3b8" font-size="10">Homogeneous Strata • Sample from ALL</text>
              <rect x="18" y="54" width="58" height="95" rx="5" fill="#0f172a" stroke="#38bdf8"/>
              <text x="47" y="70" text-anchor="middle" fill="#38bdf8" font-size="10">Stratum 1</text>
              <circle cx="34" cy="90" r="6" fill="#38bdf8"/><circle cx="58" cy="95" r="5" fill="#475569"/>
              <circle cx="42" cy="118" r="6" fill="#38bdf8"/><circle cx="58" cy="128" r="5" fill="#475569"/>
              <rect x="84" y="54" width="58" height="95" rx="5" fill="#0f172a" stroke="#a855f7"/>
              <text x="113" y="70" text-anchor="middle" fill="#a855f7" font-size="10">Stratum 2</text>
              <circle cx="102" cy="92" r="6" fill="#a855f7"/><circle cx="124" cy="90" r="5" fill="#475569"/>
              <circle cx="114" cy="122" r="6" fill="#a855f7"/>
              <rect x="150" y="54" width="58" height="95" rx="5" fill="#0f172a" stroke="#10b981"/>
              <text x="179" y="70" text-anchor="middle" fill="#10b981" font-size="10">Stratum 3</text>
              <circle cx="168" cy="95" r="6" fill="#10b981"/><circle cx="188" cy="120" r="5" fill="#475569"/>
              <text x="112" y="168" text-anchor="middle" fill="#e2e8f0" font-size="11">n_i = (N_i / N) · n</text>
            </g>
            <!-- Panel 2: Cluster -->
            <g transform="translate(267, 20)">
              <rect width="225" height="180" rx="8" fill="#1e293b" stroke="#10b981" stroke-width="1.5"/>
              <text x="112" y="24" text-anchor="middle" fill="#34d399" font-size="13" font-weight="700">Cluster Sampling</text>
              <text x="112" y="42" text-anchor="middle" fill="#94a3b8" font-size="10">Heterogeneous Clusters • Select Whole Clusters</text>
              <rect x="18" y="54" width="58" height="95" rx="5" fill="#064e3b" stroke="#10b981" stroke-width="2"/>
              <text x="47" y="70" text-anchor="middle" fill="#6ee7b7" font-size="10">Cluster 1 ✓</text>
              <circle cx="34" cy="92" r="5" fill="#34d399"/><circle cx="56" cy="95" r="5" fill="#34d399"/>
              <circle cx="45" cy="122" r="5" fill="#34d399"/>
              <rect x="84" y="54" width="58" height="95" rx="5" fill="#0f172a" stroke="#475569" stroke-dasharray="3 3"/>
              <text x="113" y="70" text-anchor="middle" fill="#64748b" font-size="10">Cluster 2</text>
              <circle cx="102" cy="95" r="5" fill="#475569"/><circle cx="122" cy="118" r="5" fill="#475569"/>
              <rect x="150" y="54" width="58" height="95" rx="5" fill="#064e3b" stroke="#10b981" stroke-width="2"/>
              <text x="179" y="70" text-anchor="middle" fill="#6ee7b7" font-size="10">Cluster 3 ✓</text>
              <circle cx="166" cy="92" r="5" fill="#34d399"/><circle cx="188" cy="118" r="5" fill="#34d399"/>
              <text x="112" y="168" text-anchor="middle" fill="#e2e8f0" font-size="11">Randomly pick clusters</text>
            </g>
            <!-- Panel 3: Systematic -->
            <g transform="translate(515, 20)">
              <rect width="225" height="180" rx="8" fill="#1e293b" stroke="#f59e0b" stroke-width="1.5"/>
              <text x="112" y="24" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="700">Systematic Sampling</text>
              <text x="112" y="42" text-anchor="middle" fill="#94a3b8" font-size="10">Every k-th Element from Random Start r</text>
              <g transform="translate(18, 82)">
                <circle cx="12" cy="15" r="8" fill="#334155"/><text x="12" y="19" text-anchor="middle" fill="#94a3b8" font-size="9">1</text>
                <circle cx="40" cy="15" r="9" fill="#f59e0b"/><text x="40" y="19" text-anchor="middle" fill="#0f172a" font-weight="800" font-size="9">2</text>
                <circle cx="68" cy="15" r="8" fill="#334155"/><text x="68" y="19" text-anchor="middle" fill="#94a3b8" font-size="9">3</text>
                <circle cx="96" cy="15" r="8" fill="#334155"/><text x="96" y="19" text-anchor="middle" fill="#94a3b8" font-size="9">4</text>
                <circle cx="124" cy="15" r="9" fill="#f59e0b"/><text x="124" y="19" text-anchor="middle" fill="#0f172a" font-weight="800" font-size="9">5</text>
                <circle cx="152" cy="15" r="8" fill="#334155"/><text x="152" y="19" text-anchor="middle" fill="#94a3b8" font-size="9">6</text>
                <circle cx="180" cy="15" r="9" fill="#f59e0b"/><text x="180" y="19" text-anchor="middle" fill="#0f172a" font-weight="800" font-size="9">8</text>
                <path d="M40 2 C65 -14, 98 -14, 124 2" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
                <text x="82" y="-10" text-anchor="middle" fill="#fbbf24" font-size="10">+k = 3</text>
              </g>
              <text x="112" y="168" text-anchor="middle" fill="#e2e8f0" font-size="11">k = N / n  (Indices: r, r+k, r+2k…)</text>
            </g>
          </svg>`;

      case "ogive-histogram":
        return `
          <svg viewBox="0 0 760 230" role="img" aria-label="Histogram, Frequency Polygon, and Less-Than Ogive">
            <rect width="760" height="230" rx="10" fill="#0f172a"/>
            <!-- Left: Histogram & Frequency Polygon -->
            <g transform="translate(45, 25)">
              <text x="145" y="0" text-anchor="middle" fill="#60a5fa" font-size="13" font-weight="700">Histogram &amp; Frequency Polygon (Midpoints x_i)</text>
              <line x1="0" y1="165" x2="295" y2="165" stroke="#94a3b8" stroke-width="1.5"/>
              <line x1="0" y1="15" x2="0" y2="165" stroke="#94a3b8" stroke-width="1.5"/>
              <rect x="25" y="125" width="45" height="40" fill="rgba(59,130,246,0.35)" stroke="#3b82f6"/>
              <rect x="70" y="80" width="45" height="85" fill="rgba(59,130,246,0.45)" stroke="#3b82f6"/>
              <rect x="115" y="35" width="45" height="130" fill="rgba(59,130,246,0.6)" stroke="#3b82f6"/>
              <rect x="160" y="65" width="45" height="100" fill="rgba(59,130,246,0.45)" stroke="#3b82f6"/>
              <rect x="205" y="115" width="45" height="50" fill="rgba(59,130,246,0.35)" stroke="#3b82f6"/>
              <polyline points="5,165 47.5,125 92.5,80 137.5,35 182.5,65 227.5,115 270,165" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
              <circle cx="47.5" cy="125" r="3.5" fill="#fbbf24"/><circle cx="92.5" cy="80" r="3.5" fill="#fbbf24"/>
              <circle cx="137.5" cy="35" r="3.5" fill="#fbbf24"/><circle cx="182.5" cy="65" r="3.5" fill="#fbbf24"/>
              <circle cx="227.5" cy="115" r="3.5" fill="#fbbf24"/>
              <text x="145" y="185" text-anchor="middle" fill="#cbd5e1" font-size="11">Class Boundaries &amp; Midpoints</text>
            </g>
            <!-- Right: Less-Than Ogive -->
            <g transform="translate(415, 25)">
              <text x="150" y="0" text-anchor="middle" fill="#34d399" font-size="13" font-weight="700">Less-Than Ogive (&lt;F Plotted at Upper Boundaries)</text>
              <line x1="0" y1="165" x2="300" y2="165" stroke="#94a3b8" stroke-width="1.5"/>
              <line x1="0" y1="15" x2="0" y2="165" stroke="#94a3b8" stroke-width="1.5"/>
              <polyline points="20,165 65,150 110,120 155,70 200,38 245,22" fill="none" stroke="#10b981" stroke-width="2.8"/>
              <circle cx="20" cy="165" r="3.5" fill="#10b981"/><circle cx="65" cy="150" r="3.5" fill="#10b981"/>
              <circle cx="110" cy="120" r="3.5" fill="#10b981"/><circle cx="155" cy="70" r="3.5" fill="#10b981"/>
              <circle cx="200" cy="38" r="3.5" fill="#10b981"/><circle cx="245" cy="22" r="3.5" fill="#10b981"/>
              <!-- Median interpolation line -->
              <line x1="0" y1="92" x2="135" y2="92" stroke="#f43f5e" stroke-dasharray="4 3" stroke-width="1.5"/>
              <line x1="135" y1="92" x2="135" y2="165" stroke="#f43f5e" stroke-dasharray="4 3" stroke-width="1.5"/>
              <text x="-6" y="95" text-anchor="end" fill="#f43f5e" font-size="10">n/2</text>
              <text x="135" y="180" text-anchor="middle" fill="#f43f5e" font-weight="700" font-size="11">M_e</text>
            </g>
          </svg>`;

      case "skewness-location":
        return `
          <svg viewBox="0 0 760 200" role="img" aria-label="Skewness Relationships between Mean, Median, and Mode">
            <rect width="760" height="200" rx="10" fill="#0f172a"/>
            <!-- Negative Skew -->
            <g transform="translate(25, 25)">
              <text x="105" y="0" text-anchor="middle" fill="#f43f5e" font-size="12" font-weight="700">Negatively Skewed (Left Tail)</text>
              <path d="M10 140 C60 138, 120 110, 155 25 C175 25, 195 135, 210 140" fill="rgba(244,63,94,0.18)" stroke="#f43f5e" stroke-width="2.2"/>
              <line x1="155" y1="25" x2="155" y2="140" stroke="#10b981" stroke-width="1.5"/>
              <line x1="130" y1="62" x2="130" y2="140" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="3 2"/>
              <line x1="102" y1="98" x2="102" y2="140" stroke="#38bdf8" stroke-width="1.5"/>
              <text x="105" y="162" text-anchor="middle" fill="#e2e8f0" font-size="11">Mean &lt; Median &lt; Mode</text>
            </g>
            <!-- Symmetric -->
            <g transform="translate(275, 25)">
              <text x="105" y="0" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">Symmetric Distribution</text>
              <path d="M10 140 C55 138, 80 25, 105 25 C130 25, 155 138, 200 140" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2.2"/>
              <line x1="105" y1="25" x2="105" y2="140" stroke="#38bdf8" stroke-width="2"/>
              <text x="105" y="162" text-anchor="middle" fill="#e2e8f0" font-size="11">Mean = Median = Mode</text>
            </g>
            <!-- Positive Skew -->
            <g transform="translate(525, 25)">
              <text x="105" y="0" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700">Positively Skewed (Right Tail)</text>
              <path d="M10 140 C25 135, 45 25, 65 25 C100 110, 160 138, 210 140" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="2.2"/>
              <line x1="65" y1="25" x2="65" y2="140" stroke="#10b981" stroke-width="1.5"/>
              <line x1="90" y1="62" x2="90" y2="140" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="3 2"/>
              <line x1="118" y1="98" x2="118" y2="140" stroke="#38bdf8" stroke-width="1.5"/>
              <text x="105" y="162" text-anchor="middle" fill="#e2e8f0" font-size="11">Mode &lt; Median &lt; Mean</text>
            </g>
          </svg>`;

      case "boxplot-spread":
        return `
          <svg viewBox="0 0 760 190" role="img" aria-label="Box-and-Whisker Plot Five-Number Summary and Outlier Fences">
            <rect width="760" height="190" rx="10" fill="#0f172a"/>
            <text x="380" y="26" text-anchor="middle" fill="#60a5fa" font-size="13" font-weight="700">Box-and-Whisker Plot • Five-Number Summary &amp; Inner Outlier Fences</text>
            <!-- Axis -->
            <line x1="60" y1="150" x2="700" y2="150" stroke="#64748b" stroke-width="1.5"/>
            <!-- Fences -->
            <line x1="95" y1="55" x2="95" y2="135" stroke="#f43f5e" stroke-dasharray="4 3" stroke-width="1.5"/>
            <text x="95" y="48" text-anchor="middle" fill="#f43f5e" font-size="10">Q1 - 1.5·IQR</text>
            <line x1="635" y1="55" x2="635" y2="135" stroke="#f43f5e" stroke-dasharray="4 3" stroke-width="1.5"/>
            <text x="635" y="48" text-anchor="middle" fill="#f43f5e" font-size="10">Q3 + 1.5·IQR</text>
            <!-- Whiskers & Box -->
            <line x1="150" y1="95" x2="260" y2="95" stroke="#38bdf8" stroke-width="2.5"/>
            <line x1="150" y1="75" x2="150" y2="115" stroke="#38bdf8" stroke-width="2.5"/>
            <rect x="260" y="65" width="210" height="60" rx="4" fill="rgba(59,130,246,0.28)" stroke="#3b82f6" stroke-width="2.5"/>
            <line x1="350" y1="65" x2="350" y2="125" stroke="#fbbf24" stroke-width="3"/>
            <line x1="470" y1="95" x2="575" y2="95" stroke="#38bdf8" stroke-width="2.5"/>
            <line x1="575" y1="75" x2="575" y2="115" stroke="#38bdf8" stroke-width="2.5"/>
            <!-- Outlier point -->
            <circle cx="670" cy="95" r="5" fill="#f43f5e"/>
            <text x="670" y="120" text-anchor="middle" fill="#f43f5e" font-size="10">Outlier *</text>
            <!-- Labels -->
            <text x="150" y="168" text-anchor="middle" fill="#e2e8f0" font-size="11">Min</text>
            <text x="260" y="168" text-anchor="middle" fill="#60a5fa" font-weight="700" font-size="11">Q1 (25%)</text>
            <text x="350" y="168" text-anchor="middle" fill="#fbbf24" font-weight="700" font-size="11">M_e = Q2 (50%)</text>
            <text x="470" y="168" text-anchor="middle" fill="#60a5fa" font-weight="700" font-size="11">Q3 (75%)</text>
            <text x="575" y="168" text-anchor="middle" fill="#e2e8f0" font-size="11">Max (non-outlier)</text>
          </svg>`;

      case "regression-scatter":
        return `
          <svg viewBox="0 0 760 210" role="img" aria-label="Least Squares Regression Line and Residuals">
            <rect width="760" height="210" rx="10" fill="#0f172a"/>
            <text x="380" y="24" text-anchor="middle" fill="#60a5fa" font-size="13" font-weight="700">Simple Linear Regression (ŷ = b₀ + b₁x) &amp; Residuals (e_i = y_i − ŷ_i)</text>
            <line x1="70" y1="175" x2="680" y2="175" stroke="#94a3b8" stroke-width="1.5"/>
            <line x1="70" y1="35" x2="70" y2="175" stroke="#94a3b8" stroke-width="1.5"/>
            <!-- Regression Line -->
            <line x1="95" y1="155" x2="640" y2="45" stroke="#3b82f6" stroke-width="2.8"/>
            <!-- Data points & residual segments -->
            <line x1="160" y1="142" x2="160" y2="115" stroke="#f43f5e" stroke-dasharray="3 2" stroke-width="1.5"/>
            <circle cx="160" cy="115" r="5" fill="#10b981"/>
            <line x1="260" y1="122" x2="260" y2="148" stroke="#f43f5e" stroke-dasharray="3 2" stroke-width="1.5"/>
            <circle cx="260" cy="148" r="5" fill="#10b981"/>
            <!-- Centroid (x_bar, y_bar) -->
            <circle cx="367.5" cy="100" r="6.5" fill="#fbbf24" stroke="#0f172a" stroke-width="1.5"/>
            <text x="367.5" y="85" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">(x̄, ȳ) on line</text>
            <line x1="480" y1="77" x2="480" y2="52" stroke="#f43f5e" stroke-dasharray="3 2" stroke-width="1.5"/>
            <circle cx="480" cy="52" r="5" fill="#10b981"/>
            <text x="530" y="66" fill="#f43f5e" font-size="11">e_i = y_i − ŷ_i</text>
            <circle cx="580" cy="57" r="5" fill="#10b981"/>
          </svg>`;

      case "timeseries-decomposition":
        return `
          <svg viewBox="0 0 760 205" role="img" aria-label="Time Series Trend and Seasonal Fluctuations">
            <rect width="760" height="205" rx="10" fill="#0f172a"/>
            <text x="380" y="24" text-anchor="middle" fill="#60a5fa" font-size="13" font-weight="700">Time-Series Decomposition: Observed Y_t, Secular Trend T̂_t, and Seasonal Peaks S_t</text>
            <line x1="60" y1="175" x2="700" y2="175" stroke="#94a3b8" stroke-width="1.5"/>
            <line x1="60" y1="35" x2="60" y2="175" stroke="#94a3b8" stroke-width="1.5"/>
            <!-- Trend Line -->
            <line x1="80" y1="150" x2="680" y2="55" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="6 4"/>
            <!-- Seasonal Wave -->
            <polyline points="80,158 125,115 170,152 215,130 260,92 305,135 350,112 395,70 440,115 485,90 530,48 575,92 620,72 665,36" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
            <text x="615" y="88" fill="#fbbf24" font-size="11" font-weight="700">Trend T̂_t = b₀ + b₁t</text>
            <text x="260" y="80" text-anchor="middle" fill="#38bdf8" font-size="11">Seasonal Peak (SI &gt; 100)</text>
          </svg>`;

      default:
        return `
          <svg viewBox="0 0 760 205" role="img" aria-label="Standard Normal Sampling Distribution and Rejection Regions">
            <rect width="760" height="205" rx="10" fill="#0f172a"/>
            <text x="380" y="24" text-anchor="middle" fill="#60a5fa" font-size="13" font-weight="700">Sampling Distribution of X̄ ~ N(μ, σ²/n) &amp; Two-Tailed Rejection Regions (α/2)</text>
            <line x1="60" y1="168" x2="700" y2="168" stroke="#94a3b8" stroke-width="1.5"/>
            <!-- Shaded Left Tail -->
            <path d="M90 168 L90 156 C125 150, 155 135, 185 110 L185 168 Z" fill="rgba(244,63,94,0.45)"/>
            <!-- Shaded Right Tail -->
            <path d="M575 168 L575 110 C605 135, 635 150, 670 156 L670 168 Z" fill="rgba(244,63,94,0.45)"/>
            <!-- Normal Bell Curve -->
            <path d="M70 167 C160 165, 220 140, 290 70 C330 30, 430 30, 470 70 C540 140, 600 165, 690 167" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" stroke-width="2.8"/>
            <line x1="380" y1="38" x2="380" y2="168" stroke="#60a5fa" stroke-dasharray="4 3"/>
            <line x1="185" y1="110" x2="185" y2="168" stroke="#f43f5e" stroke-width="2"/>
            <line x1="575" y1="110" x2="575" y2="168" stroke="#f43f5e" stroke-width="2"/>
            <text x="185" y="186" text-anchor="middle" fill="#f43f5e" font-size="11" font-weight="700">−z_{α/2}</text>
            <text x="380" y="186" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="700">0 (μ₀)</text>
            <text x="575" y="186" text-anchor="middle" fill="#f43f5e" font-size="11" font-weight="700">+z_{α/2}</text>
            <text x="380" y="115" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700">Non-Rejection Region (1 − α)</text>
            <text x="130" y="142" text-anchor="middle" fill="#f43f5e" font-size="11" font-weight="700">Reject H₀ (α/2)</text>
            <text x="630" y="142" text-anchor="middle" fill="#f43f5e" font-size="11" font-weight="700">Reject H₀ (α/2)</text>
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

  function buildQuestionCardHTML(q, isFocusMode) {
    const qState = getQuestionState(q.id);
    const options = q.options || [];

    const optionsHTML = options
      .map((opt, idx) => {
        const letter = opt.letter || String.fromCharCode(65 + idx);
        const numKey = idx + 1;
        const isSelected = qState.selectedLetter === letter;
        let stateClass = "";
        let statusPill = "";

        if (!qState.submitted) {
          if (isSelected) {
            stateClass = "selected-pending";
            statusPill = `<span class="opt-status-pill">Selected • Press Enter</span>`;
          }
        } else {
          stateClass = "submitted-lock ";
          if (opt.isCorrect || letter === q.correctLetter) {
            stateClass += "state-correct";
            statusPill = `<span class="opt-status-pill opt-status-correct">✓ Correct Answer</span>`;
          } else if (isSelected) {
            stateClass += "state-wrong-picked";
            statusPill = `<span class="opt-status-pill opt-status-your-wrong">✗ Your Pick (Hover/See Trap)</span>`;
          } else {
            stateClass += "state-distractor-post";
            statusPill = `<span class="opt-status-pill opt-status-hover-hint">Why Wrong? (Hover)</span>`;
          }
        }

        const distractorExplanation =
          opt.distractorReason ||
          (opt.isCorrect || letter === q.correctLetter
            ? "This option matches the exact first-principles derivation."
            : "This distractor arises from a common algebraic or statistical formula substitution error.");

        return `
          <button
            type="button"
            class="q-option-btn ${stateClass}"
            data-qid="${q.id}"
            data-letter="${letter}"
            data-is-correct="${Boolean(opt.isCorrect || letter === q.correctLetter)}"
            data-distractor-reason="${encodeURIComponent(distractorExplanation)}"
          >
            <div class="opt-key-badges">
              <span class="opt-letter-badge">${letter}</span>
              ${isFocusMode ? `<span class="opt-num-hint">[${numKey}]</span>` : ""}
            </div>
            <div class="opt-content-wrap">
              <div class="opt-text">${renderMathText(opt.text)}</div>
              ${
                qState.submitted && !(opt.isCorrect || letter === q.correctLetter)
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

    const solutionHTML = qState.submitted
      ? `
        <div class="solution-breakdown-panel" id="solution-breakdown-${q.id}">
          <div class="sol-header">
            <div class="sol-title">
              <span>${
                qState.isCorrect
                  ? "✓ Correct! Step-by-Step First-Principles Breakdown"
                  : `✗ Incorrect (Correct Answer: Option ${q.correctLetter}) — Full Step-by-Step Breakdown`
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
            ${(q.solutionSteps || [])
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

    return `
      <div class="q-meta-bar">
        <div class="q-badges">
          <span class="q-badge q-badge-source">${q.sourcePaper} • ${q.questionNumber || q.id}</span>
          <span class="q-badge q-badge-chapter">Chapter ${q.chapter}</span>
          <span class="q-badge q-badge-topic">${q.subtopic}</span>
          <span class="q-badge q-badge-diff-${q.difficulty || "Medium"}">${q.difficulty || "Medium"}</span>
        </div>
        <span class="text-muted" style="font-size:0.78rem;font-family:var(--font-mono)">ID: ${q.id}</span>
      </div>

      <div class="q-stem">${renderMathText(q.stem)}</div>

      ${q.svgDiagram ? `<div class="svg-showcase-panel">${renderChapterSVG(q.svgDiagram)}</div>` : ""}

      <div class="q-options-list" role="radiogroup" aria-label="Answer Options">
        ${optionsHTML}
      </div>

      <div class="q-action-bar">
        <div class="q-fastkey-prompt">
          ${
            !qState.submitted
              ? `Press <kbd>1</kbd>–<kbd>${options.length}</kbd> to select then <kbd>Enter</kbd> to submit, or press <kbd>A</kbd>–<kbd>${String.fromCharCode(64 + options.length)}</kbd> for instant submit.`
              : `Submitted! Hover over any wrong option to inspect its calculation trap, or press <kbd>Enter</kbd> for Next Question.`
          }
        </div>
        <div style="display:flex;gap:10px;">
          ${
            !qState.submitted
              ? `<button type="button" class="btn-primary btn-submit-answer" data-qid="${q.id}" ${
                  !qState.selectedLetter ? "disabled" : ""
                }>Submit Answer (Enter)</button>`
              : `<button type="button" class="btn-secondary btn-retry-question" data-qid="${q.id}">Retry Question</button>
                 ${
                   isFocusMode
                     ? `<button type="button" class="btn-primary btn-next-after-submit">Next Question (Enter) →</button>`
                     : ""
                 }`
          }
        </div>
      </div>

      ${solutionHTML}
    `;
  }

  function renderActiveQuestionView() {
    const focusContainer = document.getElementById("question-focus-container");
    const listContainer = document.getElementById("question-list-container");
    const activeCard = document.getElementById("active-question-card");
    const posIndicator = document.getElementById("q-position-indicator");
    const minimapGrid = document.getElementById("q-minimap-grid");
    const bookmarkBtn = document.getElementById("btn-bookmark-question");

    if (!focusContainer || !listContainer || !activeCard) return;

    if (state.filteredQuestions.length === 0) {
      activeCard.innerHTML = `
        <div style="text-align:center;padding:40px 20px;">
          <h3>No questions match your current filter criteria</h3>
          <p class="text-muted" style="margin-top:8px;">Try selecting "All (Ch 2–12)" or clearing the search box.</p>
        </div>
      `;
      if (minimapGrid) minimapGrid.innerHTML = "";
      if (posIndicator) posIndicator.textContent = "0 Questions";
      listContainer.innerHTML = activeCard.innerHTML;
      return;
    }

    if (state.questionMode === "focus") {
      focusContainer.classList.remove("hidden");
      listContainer.classList.add("hidden");

      const q = state.filteredQuestions[state.currentIndex];
      const qState = getQuestionState(q.id);

      if (posIndicator) {
        posIndicator.textContent = `Question ${state.currentIndex + 1} of ${state.filteredQuestions.length}`;
      }
      if (bookmarkBtn) {
        bookmarkBtn.textContent = qState.bookmarked ? "★ Bookmarked" : "☆ Bookmark";
      }

      activeCard.innerHTML = buildQuestionCardHTML(q, true);

      // Render Minimap Grid
      if (minimapGrid) {
        minimapGrid.innerHTML = state.filteredQuestions
          .map((item, idx) => {
            const st = getQuestionState(item.id);
            let cls = "minimap-btn";
            if (idx === state.currentIndex) cls += " current";
            else if (st.submitted && st.isCorrect) cls += " answered-correct";
            else if (st.submitted && !st.isCorrect) cls += " answered-wrong";
            return `<button type="button" class="${cls}" data-qindex="${idx}" title="${item.sourcePaper} ${item.questionNumber}">${idx + 1}</button>`;
          })
          .join("");
      }
    } else {
      focusContainer.classList.add("hidden");
      listContainer.classList.remove("hidden");
      listContainer.innerHTML = state.filteredQuestions
        .map(
          (q) => `<article class="question-card">${buildQuestionCardHTML(q, false)}</article>`
        )
        .join("");
    }

    bindQuestionCardEvents();
  }

  function selectOptionOnly(qId, letter) {
    const qState = getQuestionState(qId);
    if (qState.submitted) return;
    qState.selectedLetter = letter;
    saveProgress();
    renderActiveQuestionView();
  }

  function submitSelectedOption(qId, explicitLetter) {
    const q = (window.STTN122_QUESTIONS || []).find((item) => item.id === qId);
    if (!q) return;
    const qState = getQuestionState(qId);
    if (qState.submitted) return;

    const chosen = explicitLetter || qState.selectedLetter;
    if (!chosen) return;

    qState.selectedLetter = chosen;
    qState.submitted = true;
    qState.isCorrect = chosen.toUpperCase() === String(q.correctLetter).toUpperCase();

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
    qState.submitted = false;
    qState.isCorrect = false;
    saveProgress();
    hideDistractorTooltip();
    renderActiveQuestionView();
    updateTelemetryHUD();
  }

  function advanceToNextQuestion() {
    if (state.filteredQuestions.length === 0) return;
    hideDistractorTooltip();
    state.currentIndex = (state.currentIndex + 1) % state.filteredQuestions.length;
    renderActiveQuestionView();
  }

  function goToPrevQuestion() {
    if (state.filteredQuestions.length === 0) return;
    hideDistractorTooltip();
    state.currentIndex =
      (state.currentIndex - 1 + state.filteredQuestions.length) %
      state.filteredQuestions.length;
    renderActiveQuestionView();
  }

  // Floating Distractor Tooltip Logic
  const tooltipEl = document.getElementById("distractor-hover-tooltip");

  function showDistractorTooltip(btn, evt) {
    if (!tooltipEl) return;
    const qId = btn.getAttribute("data-qid");
    const letter = btn.getAttribute("data-letter");
    const isCorrect = btn.getAttribute("data-is-correct") === "true";
    const qState = getQuestionState(qId);

    if (!qState.submitted || isCorrect) {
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
        const qState = getQuestionState(qId);
        if (!qState.submitted) {
          selectOptionOnly(qId, letter);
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
      evt.target.blur();
      return;
    }

    if (isInputFocused) return;
    if (evt.ctrlKey || evt.altKey || evt.metaKey) return;

    // Fast-Key Engine applies when in Question Bank Focus Mode
    if (state.activeView !== "questions" || state.questionMode !== "focus") return;
    if (state.filteredQuestions.length === 0) return;

    const activeQ = state.filteredQuestions[state.currentIndex];
    if (!activeQ) return;
    const qState = getQuestionState(activeQ.id);
    const options = activeQ.options || [];

    // 1. Number keys 1..6: Select option A..F without submitting
    if (/^[1-6]$/.test(evt.key)) {
      const idx = Number(evt.key) - 1;
      if (idx < options.length && !qState.submitted) {
        evt.preventDefault();
        const letter = options[idx].letter || String.fromCharCode(65 + idx);
        selectOptionOnly(activeQ.id, letter);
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
      if (!qState.submitted && qState.selectedLetter) {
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

            <div class="svg-showcase-panel">
              ${renderChapterSVG(ch.svgVisual)}
            </div>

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
    const df2Wrap = document.getElementById("calc-df2-wrap");
    const df1El = document.getElementById("calc-df1");
    const df2El = document.getElementById("calc-df2");
    const obsEl = document.getElementById("calc-obs-stat");
    const svgBox = document.getElementById("crit-svg-container");
    const readoutBox = document.getElementById("crit-readout-panel");

    if (!distEl || !tailEl || !alphaEl || !svgBox || !readoutBox) return;

    const dist = distEl.value;
    const tail = tailEl.value;
    const alpha = parseFloat(alphaEl.value) || 0.05;
    const df1 = Math.max(1, parseInt(df1El ? df1El.value : "15", 10) || 15);
    const df2 = Math.max(1, parseInt(df2El ? df2El.value : "20", 10) || 20);
    const obsVal = obsEl && obsEl.value !== "" ? parseFloat(obsEl.value) : null;

    if (df1Wrap) df1Wrap.classList.toggle("hidden", dist === "z");
    if (df2Wrap) df2Wrap.classList.toggle("hidden", dist !== "f");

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
    } else if (dist === "t") {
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
    } else if (dist === "chi2") {
      if (tail === "two") {
        const cLow = chi2InvUpper(1 - alpha / 2, df1);
        const cHigh = chi2InvUpper(alpha / 2, df1);
        leftCrit = cLow;
        rightCrit = cHigh;
        critTextLatex = `\\chi^2_{1-\\alpha/2, ${df1}} = ${cLow.toFixed(3)}, \\quad \\chi^2_{\\alpha/2, ${df1}} = ${cHigh.toFixed(3)}`;
        ruleLatex = `\\text{Reject } H_0 \\text{ if } \\chi^2 < ${cLow.toFixed(3)} \\text{ or } \\chi^2 > ${cHigh.toFixed(3)}`;
      } else if (tail === "right") {
        const cHigh = chi2InvUpper(alpha, df1);
        rightCrit = cHigh;
        critTextLatex = `\\chi^2_{${alpha.toFixed(2)}, ${df1}} = ${cHigh.toFixed(3)}`;
        ruleLatex = `\\text{Reject } H_0 \\text{ if } \\chi^2_{\\text{calc}} > ${cHigh.toFixed(3)}`;
      } else {
        const cLow = chi2InvUpper(1 - alpha, df1);
        leftCrit = cLow;
        critTextLatex = `\\chi^2_{${(1 - alpha).toFixed(2)}, ${df1}} = ${cLow.toFixed(3)}`;
        ruleLatex = `\\text{Reject } H_0 \\text{ if } \\chi^2_{\\text{calc}} < ${cLow.toFixed(3)}`;
      }
    } else if (dist === "f") {
      const cHigh = fInvUpper(tail === "two" ? alpha / 2 : alpha, df1, df2);
      rightCrit = cHigh;
      critTextLatex = `F_{${(tail === "two" ? alpha / 2 : alpha).toFixed(3)}, ${df1}, ${df2}} = ${cHigh.toFixed(3)}`;
      ruleLatex = `\\text{Reject } H_0 \\text{ if } F_{\\text{calc}} > ${cHigh.toFixed(3)}`;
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

    // Render Dynamic Rejection Region SVG
    const showLeft = tail === "two" || tail === "left";
    const showRight = tail === "two" || tail === "right";
    svgBox.innerHTML = `
      <svg viewBox="0 0 520 190" role="img" aria-label="Interactive Shaded Rejection Region">
        <rect width="520" height="190" rx="8" fill="#0f172a"/>
        <line x1="30" y1="152" x2="490" y2="152" stroke="#94a3b8" stroke-width="1.5"/>
        ${
          showLeft
            ? `<path d="M45 152 L45 142 C75 136, 100 120, 130 92 L130 152 Z" fill="rgba(244,63,94,0.48)"/>
               <line x1="130" y1="92" x2="130" y2="152" stroke="#f43f5e" stroke-width="2"/>
               <text x="130" y="172" text-anchor="middle" fill="#f43f5e" font-size="11" font-weight="700">${
                 leftCrit !== null ? leftCrit.toFixed(3) : ""
               }</text>`
            : ""
        }
        ${
          showRight
            ? `<path d="M390 152 L390 92 C420 120, 445 136, 475 142 L475 152 Z" fill="rgba(244,63,94,0.48)"/>
               <line x1="390" y1="92" x2="390" y2="152" stroke="#f43f5e" stroke-width="2"/>
               <text x="390" y="172" text-anchor="middle" fill="#f43f5e" font-size="11" font-weight="700">${
                 rightCrit !== null ? rightCrit.toFixed(3) : ""
               }</text>`
            : ""
        }
        <path d="M35 151 C105 148, 155 122, 205 55 C235 18, 285 18, 315 55 C365 122, 415 148, 485 151" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="2.5"/>
        <line x1="260" y1="26" x2="260" y2="152" stroke="#64748b" stroke-dasharray="3 3"/>
        <text x="260" y="110" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">1 − α = ${((1 - alpha) * 100).toFixed(0)}%</text>
      </svg>
    `;
  }

  function renderStatisticalLookupTable() {
    const container = document.getElementById("lookup-table-container");
    if (!container) return;

    if (state.activeLookupTable === "z") {
      const rows = [];
      for (let r = 0; r <= 34; r++) {
        const base = r / 10;
        const cells = [];
        for (let c = 0; c <= 9; c++) {
          const z = base + c / 100;
          // Standard NWU/Elementary Statistical Methods Z table gives P(0 < Z < z) or P(Z <= z); let's display P(Z <= z) and note P(0 < Z < z) = P(Z <= z) - 0.5000
          cells.push(`<td>${normCDF(z).toFixed(4)}</td>`);
        }
        rows.push(`<tr><td>${base.toFixed(1)}</td>${cells.join("")}</tr>`);
      }
      container.innerHTML = `
        <p class="text-muted" style="margin-bottom:10px;font-size:0.84rem;">
          <strong>Table A — Standard Normal Cumulative Probability $\\Phi(z) = P(Z \\le z)$:</strong>
          Note: For half-table area $P(0 < Z < z)$, subtract $0.5000$ from the table entry. Common critical values: $z_{0.10} = 1.282$, $z_{0.05} = 1.645$, $z_{0.025} = 1.960$, $z_{0.01} = 2.326$, $z_{0.005} = 2.576$.
        </p>
        <div class="lookup-table-scroll">
          <table class="stat-lookup-table">
            <thead>
              <tr>
                <th>z</th>
                <th>.00</th><th>.01</th><th>.02</th><th>.03</th><th>.04</th>
                <th>.05</th><th>.06</th><th>.07</th><th>.08</th><th>.09</th>
              </tr>
            </thead>
            <tbody>${rows.join("")}</tbody>
          </table>
        </div>
      `;
    } else if (state.activeLookupTable === "t") {
      const dfs = [
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
        21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 35, 40, 50, 60, 80, 100, 120
      ];
      const alphas = [0.10, 0.05, 0.025, 0.01, 0.005];
      // Exact benchmark overrides for very small df (1..5)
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
                <th>t_{0.10} (2-tail 0.20)</th>
                <th>t_{0.05} (2-tail 0.10)</th>
                <th>t_{0.025} (2-tail 0.05)</th>
                <th>t_{0.01} (2-tail 0.02)</th>
                <th>t_{0.005} (2-tail 0.01)</th>
              </tr>
            </thead>
            <tbody>${rows.join("")}</tbody>
          </table>
        </div>
      `;
    } else if (state.activeLookupTable === "chi2") {
      const dfs = [
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
        22, 24, 25, 26, 28, 30, 40, 50, 60, 80, 100
      ];
      const alphas = [0.995, 0.99, 0.975, 0.95, 0.90, 0.10, 0.05, 0.025, 0.01, 0.005];
      const rows = dfs.map((df) => {
        return `<tr><td>${df}</td>${alphas
          .map((a) => `<td>${chi2InvUpper(a, df).toFixed(3)}</td>`)
          .join("")}</tr>`;
      });
      container.innerHTML = `
        <p class="text-muted" style="margin-bottom:10px;font-size:0.84rem;">
          <strong>Table C — Chi-Square ($\\chi^2_{\\alpha, \\nu}$) Critical Values</strong> such that upper-tail area $P(\\chi^2_\\nu > \\chi^2_{\\alpha,\\nu}) = \\alpha$.
        </p>
        <div class="lookup-table-scroll">
          <table class="stat-lookup-table">
            <thead>
              <tr>
                <th>df (ν)</th>
                <th>0.995</th><th>0.990</th><th>0.975</th><th>0.950</th><th>0.900</th>
                <th>0.100</th><th>0.050</th><th>0.025</th><th>0.010</th><th>0.005</th>
              </tr>
            </thead>
            <tbody>${rows.join("")}</tbody>
          </table>
        </div>
      `;
    } else if (state.activeLookupTable === "f") {
      const df1List = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30];
      const df2List = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 18, 20, 24, 30, 40, 60, 120];
      const rows = df2List.map((d2) => {
        return `<tr><td>${d2}</td>${df1List
          .map((d1) => `<td>${fInvUpper(0.05, d1, d2).toFixed(2)}</td>`)
          .join("")}</tr>`;
      });
      container.innerHTML = `
        <p class="text-muted" style="margin-bottom:10px;font-size:0.84rem;">
          <strong>Table D — $F$-Distribution Upper $5\\%$ Critical Values ($F_{0.05, \\nu_1, \\nu_2}$):</strong> Columns = Numerator $\\nu_1$, Rows = Denominator $\\nu_2$. (Use the interactive calculator above for $\\alpha = 0.01$ or any custom $\\nu_1, \\nu_2$.)
        </p>
        <div class="lookup-table-scroll">
          <table class="stat-lookup-table">
            <thead>
              <tr>
                <th>ν₂ \\ ν₁</th>
                ${df1List.map((d1) => `<th>${d1}</th>`).join("")}
              </tr>
            </thead>
            <tbody>${rows.join("")}</tbody>
          </table>
        </div>
      `;
    }
    container.querySelectorAll("p").forEach((p) => {
      p.innerHTML = renderMathText(p.innerHTML);
    });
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
      searchInput.addEventListener("input", () => {
        state.searchQuery = searchInput.value;
        state.currentIndex = 0;
        refreshAllViews();
      });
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
        if (state.filteredQuestions.length === 0) return;
        const q = state.filteredQuestions[state.currentIndex];
        const st = getQuestionState(q.id);
        st.bookmarked = !st.bookmarked;
        saveProgress();
        renderActiveQuestionView();
      });
    }

    const randBtn = document.getElementById("btn-random-question");
    if (randBtn) {
      randBtn.addEventListener("click", () => {
        if (state.filteredQuestions.length <= 1) return;
        state.currentIndex = Math.floor(Math.random() * state.filteredQuestions.length);
        renderActiveQuestionView();
      });
    }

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
    ["calc-dist-type", "calc-tail-type", "calc-alpha", "calc-df1", "calc-df2", "calc-obs-stat"].forEach((id) => {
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
    window.addEventListener("keydown", handleGlobalKeyDown);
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
