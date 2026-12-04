import json
import math
import random
import re
import collections
from statistics import NormalDist

nd = NormalDist()

def z_tbl(z):
    """Exact 2-decimal rounded Z-table CDF matching NWU STTN122 printed tables."""
    return round(nd.cdf(round(z, 2)), 4)

def make_svg_ogive(title, subtitle, x_label, y_label, x_min, x_max, y_max, x_ticks, y_ticks, pts, minor_x=None, minor_y=None):
    # Plot box: x from 95 to 665 (w=570), y from 75 to 350 (h=275)
    x0, x1 = 95.0, 665.0
    y0, y1 = 350.0, 75.0
    def sx(x):
        return x0 + (x - x_min) / (x_max - x_min) * (x1 - x0)
    def sy(y):
        return y0 - (y / y_max) * (y0 - y1)

    lines = [
        f'<svg class="scalable-graph-svg" width="100%" viewBox="0 0 720 420" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;">',
        f'  <text x="380" y="30" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">{title}</text>',
        f'  <text x="380" y="50" text-anchor="middle" font-size="12.5" font-weight="600" fill="#475569">{subtitle}</text>',
    ]
    # Minor gridlines
    lines.append('  <g stroke="#e2e8f0" stroke-width="0.85">')
    if minor_y:
        y_cur = minor_y
        while y_cur <= y_max + 1e-9:
            yy = sy(y_cur)
            lines.append(f'    <line x1="{x0}" y1="{yy:.1f}" x2="{x1}" y2="{yy:.1f}"/>')
            y_cur += minor_y
    if minor_x:
        x_cur = x_min + minor_x
        while x_cur <= x_max + 1e-9:
            xx = sx(x_cur)
            lines.append(f'    <line x1="{xx:.1f}" y1="{y1}" x2="{xx:.1f}" y2="{y0}"/>')
            x_cur += minor_x
    lines.append('  </g>')

    # Major gridlines
    lines.append('  <g stroke="#cbd5e1" stroke-width="1.2">')
    for yt in y_ticks:
        yy = sy(yt)
        lines.append(f'    <line x1="{x0}" y1="{yy:.1f}" x2="{x1}" y2="{yy:.1f}"/>')
    for xt in x_ticks:
        xx = sx(xt)
        lines.append(f'    <line x1="{xx:.1f}" y1="{y1}" x2="{xx:.1f}" y2="{y0}"/>')
    lines.append('  </g>')

    # Axes
    lines.append(f'  <line x1="{x0}" y1="{y0}" x2="{x1}" y2="{y0}" stroke="#0f172a" stroke-width="2"/>')
    lines.append(f'  <line x1="{x0}" y1="{y1}" x2="{x0}" y2="{y0}" stroke="#0f172a" stroke-width="2"/>')

    # Tick labels
    for xt in x_ticks:
        xx = sx(xt)
        lines.append(f'  <text x="{xx:.1f}" y="{y0+22:.1f}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">{xt}</text>')
    for yt in y_ticks:
        yy = sy(yt)
        lines.append(f'  <text x="{x0-10:.1f}" y="{yy+4:.1f}" text-anchor="end" font-size="12.5" font-weight="700" fill="#0f172a">{yt}</text>')

    lines.append(f'  <text x="{(x0+x1)/2:.1f}" y="396" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">{x_label}</text>')
    lines.append(f'  <text x="28" y="{(y0+y1)/2:.1f}" text-anchor="middle" transform="rotate(-90 28 {(y0+y1)/2:.1f})" font-size="14" font-weight="800" fill="#0f172a">{y_label}</text>')

    # Polyline + points
    pt_str = " ".join(f"{sx(px):.1f},{sy(py):.1f}" for px, py in pts)
    lines.append(f'  <polyline fill="none" stroke="#2563eb" stroke-width="3" points="{pt_str}"/>')
    for px, py in pts:
        cx, cy = sx(px), sy(py)
        lines.append(f'  <circle cx="{cx:.1f}" cy="{cy:.1f}" r="5" fill="#1d4ed8" stroke="#ffffff" stroke-width="1.5"/>')
        lines.append(f'  <text x="{cx:.1f}" y="{cy-11:.1f}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e3a8a">({px}, {py})</text>')
    lines.append('</svg>')
    return "\n".join(lines)

def make_svg_rel_hist(title, subtitle, x_label, bins, y_max=0.45):
    # bins: list of (lo, hi, rel_freq)
    x0, x1 = 95.0, 665.0
    y0, y1 = 350.0, 75.0
    x_min, x_max = bins[0][0], bins[-1][1]
    def sx(x):
        return x0 + (x - x_min) / (x_max - x_min) * (x1 - x0)
    def sy(y):
        return y0 - (y / y_max) * (y0 - y1)

    lines = [
        f'<svg class="scalable-graph-svg" width="100%" viewBox="0 0 720 420" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;">',
        f'  <text x="380" y="30" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">{title}</text>',
        f'  <text x="380" y="50" text-anchor="middle" font-size="12.5" font-weight="600" fill="#475569">{subtitle}</text>',
        '  <g stroke="#e2e8f0" stroke-width="0.85">'
    ]
    y_cur = 0.01
    while y_cur <= y_max + 1e-9:
        yy = sy(y_cur)
        lines.append(f'    <line x1="{x0}" y1="{yy:.1f}" x2="{x1}" y2="{yy:.1f}"/>')
        y_cur += 0.01
    lines.append('  </g>')
    lines.append('  <g stroke="#cbd5e1" stroke-width="1.2">')
    y_cur = 0.05
    while y_cur <= y_max + 1e-9:
        yy = sy(y_cur)
        lines.append(f'    <line x1="{x0}" y1="{yy:.1f}" x2="{x1}" y2="{yy:.1f}"/>')
        y_cur += 0.05
    lines.append('  </g>')

    # Bars
    for lo, hi, rf in bins:
        bx = sx(lo)
        bw = sx(hi) - sx(lo)
        by = sy(rf)
        bh = y0 - by
        lines.append(f'  <rect x="{bx:.1f}" y="{by:.1f}" width="{bw:.1f}" height="{bh:.1f}" fill="rgba(59,130,246,0.22)" stroke="#0f172a" stroke-width="2"/>')

    # Axes & ticks
    lines.append(f'  <line x1="{x0}" y1="{y0}" x2="{x1}" y2="{y0}" stroke="#0f172a" stroke-width="2"/>')
    lines.append(f'  <line x1="{x0}" y1="{y1}" x2="{x0}" y2="{y0}" stroke="#0f172a" stroke-width="2"/>')
    boundaries = [bins[0][0]] + [b[1] for b in bins]
    for b in boundaries:
        xx = sx(b)
        lines.append(f'  <text x="{xx:.1f}" y="{y0+22:.1f}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">{b}</text>')
    y_cur = 0.0
    while y_cur <= y_max + 1e-9:
        yy = sy(y_cur)
        lines.append(f'  <text x="{x0-10:.1f}" y="{yy+4:.1f}" text-anchor="end" font-size="12.5" font-weight="700" fill="#0f172a">{y_cur:.2f}</text>')
        y_cur += 0.05

    lines.append(f'  <text x="{(x0+x1)/2:.1f}" y="396" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">{x_label}</text>')
    lines.append(f'  <text x="28" y="{(y0+y1)/2:.1f}" text-anchor="middle" transform="rotate(-90 28 {(y0+y1)/2:.1f})" font-size="14" font-weight="800" fill="#0f172a">Relative frequency</text>')
    lines.append('</svg>')
    return "\n".join(lines)

def make_svg_boxplot(title, subtitle, x_label, x_min, x_max, x_ticks, fns, outliers=None):
    # fns: (min_val, q1, med, q3, max_val)
    x0, x1 = 95.0, 665.0
    def sx(x):
        return x0 + (x - x_min) / (x_max - x_min) * (x1 - x0)
    mn, q1, md, q3, mx = fns
    yc = 205.0
    lines = [
        f'<svg class="scalable-graph-svg" width="100%" viewBox="0 0 720 420" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;">',
        f'  <text x="380" y="32" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">{title}</text>',
        f'  <text x="380" y="54" text-anchor="middle" font-size="12.5" font-weight="600" fill="#475569">{subtitle}</text>',
        '  <g stroke="#e2e8f0" stroke-width="1">'
    ]
    for xt in x_ticks:
        xx = sx(xt)
        lines.append(f'    <line x1="{xx:.1f}" y1="90" x2="{xx:.1f}" y2="330"/>')
    lines.append('  </g>')
    # Axis
    lines.append(f'  <line x1="{x0}" y1="330" x2="{x1}" y2="330" stroke="#0f172a" stroke-width="2"/>')
    for xt in x_ticks:
        xx = sx(xt)
        lines.append(f'  <line x1="{xx:.1f}" y1="330" x2="{xx:.1f}" y2="337" stroke="#0f172a" stroke-width="2"/>')
        lines.append(f'  <text x="{xx:.1f}" y="356" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">{xt}</text>')
    lines.append(f'  <text x="{(x0+x1)/2:.1f}" y="395" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">{x_label}</text>')

    # Whiskers
    lines.append(f'  <line x1="{sx(mn):.1f}" y1="{yc}" x2="{sx(q1):.1f}" y2="{yc}" stroke="#0f172a" stroke-width="2.5"/>')
    lines.append(f'  <line x1="{sx(q3):.1f}" y1="{yc}" x2="{sx(mx):.1f}" y2="{yc}" stroke="#0f172a" stroke-width="2.5"/>')
    lines.append(f'  <line x1="{sx(mn):.1f}" y1="{yc-22}" x2="{sx(mn):.1f}" y2="{yc+22}" stroke="#0f172a" stroke-width="2.5"/>')
    lines.append(f'  <line x1="{sx(mx):.1f}" y1="{yc-22}" x2="{sx(mx):.1f}" y2="{yc+22}" stroke="#0f172a" stroke-width="2.5"/>')
    # Box
    bx, bw = sx(q1), sx(q3) - sx(q1)
    lines.append(f'  <rect x="{bx:.1f}" y="{yc-45}" width="{bw:.1f}" height="90" fill="rgba(59,130,246,0.22)" stroke="#1d4ed8" stroke-width="2.5"/>')
    lines.append(f'  <line x1="{sx(md):.1f}" y1="{yc-45}" x2="{sx(md):.1f}" y2="{yc+45}" stroke="#dc2626" stroke-width="3"/>')
    # Labels above
    for lbl, val, col, dy in [("Min", mn, "#0f172a", -34), ("Q1", q1, "#1d4ed8", -58), ("Me", md, "#dc2626", -58), ("Q3", q3, "#1d4ed8", -58), ("Max", mx, "#0f172a", -34)]:
        lines.append(f'  <text x="{sx(val):.1f}" y="{yc+dy}" text-anchor="middle" font-size="13" font-weight="800" fill="{col}">{lbl}={val}</text>')
    if outliers:
        for ov in outliers:
            lines.append(f'  <circle cx="{sx(ov):.1f}" cy="{yc}" r="5.5" fill="#dc2626"/>')
            lines.append(f'  <text x="{sx(ov):.1f}" y="{yc+26}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#dc2626">*{ov}</text>')
    lines.append('</svg>')
    return "\n".join(lines)

def make_svg_normal(title, subtitle, mean, sd, z_lo, z_hi, x_lo, x_hi, x_label):
    # Curve mapped over [mean - 3.5*sd, mean + 3.5*sd]
    x0, x1 = 75.0, 665.0
    y0, y1 = 330.0, 85.0
    x_min, x_max = mean - 3.5 * sd, mean + 3.5 * sd
    def sx(x):
        return x0 + (x - x_min) / (x_max - x_min) * (x1 - x0)
    def pdf(z):
        return math.exp(-0.5 * z * z) / math.sqrt(2 * math.pi)
    max_p = pdf(0.0)
    def sy(z):
        return y0 - (pdf(z) / max_p) * (y0 - y1)

    lines = [
        f'<svg class="scalable-graph-svg" width="100%" viewBox="0 0 720 420" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;">',
        f'  <text x="370" y="32" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">{title}</text>',
        f'  <text x="370" y="54" text-anchor="middle" font-size="12.5" font-weight="600" fill="#475569">{subtitle}</text>',
    ]
    # Shaded interval
    shade_pts = [f"{sx(mean + z_lo*sd):.1f},{y0:.1f}"]
    steps = 40
    for i in range(steps + 1):
        z = z_lo + (z_hi - z_lo) * i / steps
        shade_pts.append(f"{sx(mean + z*sd):.1f},{sy(z):.1f}")
    shade_pts.append(f"{sx(mean + z_hi*sd):.1f},{y0:.1f}")
    lines.append(f'  <polygon points="{" ".join(shade_pts)}" fill="rgba(37,99,235,0.28)"/>')

    # Curve
    c_pts = []
    for i in range(141):
        z = -3.5 + 7.0 * i / 140
        c_pts.append(f"{sx(mean + z*sd):.1f},{sy(z):.1f}")
    lines.append(f'  <polyline fill="none" stroke="#1d4ed8" stroke-width="3" points="{" ".join(c_pts)}"/>')

    # Axis & vertical lines
    lines.append(f'  <line x1="{x0}" y1="{y0}" x2="{x1}" y2="{y0}" stroke="#0f172a" stroke-width="2"/>')
    lines.append(f'  <line x1="{sx(mean):.1f}" y1="{sy(0):.1f}" x2="{sx(mean):.1f}" y2="{y0}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,4"/>')
    lines.append(f'  <line x1="{sx(x_lo):.1f}" y1="{sy(z_lo):.1f}" x2="{sx(x_lo):.1f}" y2="{y0}" stroke="#1d4ed8" stroke-width="2"/>')
    lines.append(f'  <line x1="{sx(x_hi):.1f}" y1="{sy(z_hi):.1f}" x2="{sx(x_hi):.1f}" y2="{y0}" stroke="#1d4ed8" stroke-width="2"/>')

    for val, lbl, col in [(x_lo, f"{x_lo}", "#1d4ed8"), (mean, f"μ={mean}", "#0f172a"), (x_hi, f"{x_hi}", "#1d4ed8")]:
        lines.append(f'  <text x="{sx(val):.1f}" y="{y0+22}" text-anchor="middle" font-size="13" font-weight="800" fill="{col}">{lbl}</text>')
    lines.append(f'  <text x="{(x0+x1)/2:.1f}" y="396" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">{x_label}</text>')
    lines.append('</svg>')
    return "\n".join(lines)

def build_opts(entries):
    """entries: list of (text, is_correct, reason). Assigns temporary A-E before shuffle."""
    letters = ["A", "B", "C", "D", "E"]
    opts = []
    correct_l = None
    for idx, (txt, ok, reason) in enumerate(entries):
        L = letters[idx]
        if ok:
            correct_l = L
        opts.append({
            "letter": L,
            "text": txt,
            "isCorrect": bool(ok),
            "distractorReason": reason
        })
    return opts, correct_l

def make_syn(qid, ch, subtopic, diff, stem, svg, entries, steps, formula):
    opts, cl = build_opts(entries)
    return {
        "id": qid,
        "sourcePaper": f"STTN122 Exam Synthesis (Ch {ch})",
        "year": 2026,
        "questionNumber": qid.split("-")[-1],
        "chapter": ch,
        "subtopic": subtopic,
        "difficulty": diff,
        "stem": stem,
        "svgDiagram": svg,
        "options": opts,
        "correctLetter": cl,
        "solutionSteps": steps,
        "keyFormula": formula
    }

# ============================================================================
# COMPUTE ALL NEW/UPDATED SYN QUESTIONS FROM FIRST PRINCIPLES
# ============================================================================
syn_bank = []

# --- CH 2 (Keep Q01-Q04, add Q05-Q07) ---
# Q05: Inferential vs Descriptive & Statistic vs Parameter (2026 Q1 + Q13 logic)
syn_bank.append(make_syn(
    "SYN-CH2-Q05", 2, "Inferential Statistics, Parameters & Estimators", "Easy",
    "Consider the following statements:<br>i. Inferential statistics uses sample statistics to draw conclusions about population parameters.<br>ii. In a study of all registered NWU students, the average age calculated from a single randomly selected lecture group of $45$ students is a parameter.<br>iii. When the sample mean $\\bar{X}$ is used as a rule to estimate the population mean $\\mu$, $\\bar{X}$ is an estimator (and a statistic), while $\\mu$ is a parameter.<br>iv. Descriptive statistics alone is sufficient to quantify the margin of error when generalizing from a sample to a population.<br><br>Which of the statement(s) above is/are <strong>correct</strong>?",
    None,
    [
        ("i and iii", True, "Correct! Inferential statistics generalizes from sample statistics to population parameters (i is true), and $\\bar{X}$ computed from a sample is a statistic/estimator used to estimate the unknown population parameter $\\mu$ (iii is true)."),
        ("i and ii", False, "Trap: Statement ii is false because an average computed from a sample of $45$ students is a statistic, not a population parameter."),
        ("ii and iii", False, "Trap: Statement ii is false (the group of $45$ students is a sample, so its mean is a statistic), and statement i is omitted."),
        ("i, iii and iv", False, "Trap: Statement iv is false because quantifying sampling error and generalizing to a population requires inferential statistics, not descriptive methods alone."),
        ("iii only", False, "Trap: Statement i is also correct, as inferential statistics specifically deals with drawing conclusions about population parameters from sample data.")
    ],
    [
        "Evaluate statement i: Making conclusions or predictions about an entire population from sample data is the core definition of inferential statistics. True.",
        "Evaluate statement ii: A single lecture group of $45$ students is only a subset (sample) of all NWU students, so its average age is a sample statistic ($\\bar{x}$), not a parameter ($\\mu$). False.",
        "Evaluate statement iii: $\\bar{X}$ is a function of sample observations (hence both a statistic and an estimator), whereas $\\mu$ is a fixed numerical characteristic of the population (a parameter). True.",
        "Evaluate statement iv: Descriptive statistics summarizes and displays observed data; it cannot measure uncertainty when inferring beyond the sample. False.",
        "Therefore, only statements i and iii are correct."
    ],
    "\\text{Sample Statistic } (\\bar{X},\\; S^2,\\; \\hat{P}) \\longrightarrow \\text{Population Parameter } (\\mu,\\; \\sigma^2,\\; \\pi)"
))

# Q06: Measurement Scales (2026 Q2 logic)
syn_bank.append(make_syn(
    "SYN-CH2-Q06", 2, "Measurement Scales (Nominal, Ordinal, Interval, Ratio)", "Medium",
    "Consider the following variables recorded in a student health survey:<br>i. Student university number (e.g., $34819205$)<br>ii. Final letter grade in STTN122 (Fail, Pass, Distinction)<br>iii. Body temperature measured in degrees Celsius ($^\\circ\\text{C}$)<br>iv. Weekly time spent exercising (in minutes)<br><br>Which of the following statements is <strong>incorrect</strong>?",
    None,
    [
        ("iii is measured on the ratio scale.", True, "Correct! Temperature in degrees Celsius ($^\\circ\\text{C}$) has an arbitrary zero point ($0^\\circ\\text{C}$ does not mean a complete absence of heat), so it is measured on the interval scale, not the ratio scale."),
        ("i is measured on the nominal scale.", False, "This statement is true: a student number serves purely as an identification label with no meaningful numeric ordering or arithmetic magnitude."),
        ("ii is measured on the ordinal scale.", False, "This statement is true: Fail < Pass < Distinction represents a clear ranking order without fixed numerical intervals between categories."),
        ("iv is measured on the ratio scale.", False, "This statement is true: weekly exercise duration in minutes has a true zero ($0$ minutes means no exercise) and meaningful ratios ($60$ min is twice $30$ min)."),
        ("i is qualitative data whereas iv is quantitative continuous data.", False, "This statement is true: identification codes are qualitative (nominal), whereas time in minutes is quantitative continuous.")
    ],
    [
        "Classify each variable on Stevens' four measurement scales:",
        "Variable i (Student number): purely an identifier/label with no mathematical meaning -> Nominal scale (qualitative).",
        "Variable ii (Fail, Pass, Distinction): ordered performance categories without equal numerical spacing -> Ordinal scale.",
        "Variable iii (Temperature in $^\\circ\\text{C}$): equal intervals ($1^\\circ\\text{C}$ step is constant), but $0^\\circ\\text{C}$ is arbitrary (not absolute zero) -> Interval scale, NOT ratio scale.",
        "Variable iv (Exercise time in minutes): true zero ($0$ minutes = absence of exercise) and meaningful ratios -> Ratio scale (continuous quantitative).",
        "Hence the incorrect statement is that iii is measured on the ratio scale."
    ],
    "\\text{Nominal (labels)} \\subset \\text{Ordinal (rank)} \\subset \\text{Interval (no true } 0\\text{)} \\subset \\text{Ratio (true } 0\\text{)}"
))

# Q07: Proportional Stratified Sampling Information Requirements (2026 Q4 logic)
syn_bank.append(make_syn(
    "SYN-CH2-Q07", 2, "Proportional Stratified Sampling Requirements", "Medium",
    "Suppose a researcher wants to draw a proportionally stratified random sample and needs to calculate the exact sample size $n_\\ell$ to be selected from a <strong>specific stratum $\\ell$</strong>. Which combination of the information listed below is <strong>sufficient</strong> on its own to compute $n_\\ell$?<br><br>i. Number of elements in each stratum in the population ($N_1, N_2, \\dots, N_k$)<br>ii. Number of elements in the specific stratum in the population ($N_\\ell$)<br>iii. Number of elements in each stratum in the sample<br>iv. The proportion of the population belonging to the specific stratum ($N_\\ell / N$)<br>v. Total sample size ($n$)<br>vi. Total population size ($N$)<br><br>Consider only the combinations given below.",
    None,
    [
        ("iv and v", True, "Correct! Proportional allocation requires $n_\\ell = \\left(\\frac{N_\\ell}{N}\\right) n$. Knowing the specific stratum's population proportion $N_\\ell/N$ (iv) and the total sample size $n$ (v) immediately determines $n_\\ell$ (note that i and v also work, as do ii, v, and vi, which are not listed)."),
        ("ii and v", False, "Trap: Knowing only $N_\\ell$ and $n$ is insufficient because the total population size $N$ (or all other stratum sizes $N_1, \\dots, N_k$) is missing."),
        ("ii and vi", False, "Trap: Knowing $N_\\ell$ and $N$ gives the stratum weight $N_\\ell / N$, but without the total sample size $n$ (v) you cannot determine $n_\\ell$."),
        ("i and vi", False, "Trap: Knowing all stratum population sizes ($N_1, \\dots, N_k$) already determines $N = \\sum N_j$, so vi is redundant, and total sample size $n$ (v) is still missing."),
        ("iii and vi", False, "Trap: Knowing the sample allocations of other strata without knowing total $n$ or stratum proportions in the population does not determine $n_\\ell$ via proportional allocation (and if iii already includes $n_\\ell$, vi is irrelevant).")
    ],
    [
        "Recall the proportional stratified allocation formula on the formula sheet: $$n_\\ell = \\frac{N_\\ell}{N} \\times n$$",
        "Notice two equivalent ways to evaluate $\\frac{N_\\ell}{N} \\times n$: either know $N_\\ell$, $N$, and $n$ individually (ii, v, vi — or i and v since $N = \\sum N_j$), OR directly know the stratum proportion $\\frac{N_\\ell}{N}$ (iv) together with total sample size $n$ (v).",
        "Checking the listed combinations, only 'iv and v' provides everything required to calculate $n_\\ell$."
    ],
    "n_\\ell = \\frac{N_\\ell}{N} \\times n"
))

# --- CH 3 (Keep Q01, add Q02-Q04) ---
# Q02: Masked Cumulative Frequency Table *** (2026 Q5-Q6 logic)
# Table: <40 (f=0, F=0, R=0.00), <50 (f=6, F=6, R=0.08), <60 (f=14, F=20, R=0.25),
# <70 (f=*** [18], F=*** [38], R=*** [0.475->use N=80 or N=50! Wait: N=80 -> 6/80=0.075. Let's use N=50 so R is exact 2dp!])
# Let N=50:
# <40: f=0, F=0, R=0.00
# <50: f=4, F=4, R=0.08
# <60: f=9, F=13, R=0.26
# <70: f=***(12), F=***(25), R=***(0.50)
# <80: f=11, F=36, R=0.72
# <90: f=8, F=***(44), R=0.88
# <100: f=6, F=***(50), R=1.00
# Let's ask: midpoint & frequency of the 4th class (<70, i.e. [60,70) -> mid=65, f=12) AND proportion >= 80 -> (50-36)/50 = 14/50 = 0.28!
syn_bank.append(make_syn(
    "SYN-CH3-Q02", 3, "Cumulative Frequency Table & Proportions", "Medium",
    "The test scores of a group of STTN122 students are summarised in the partially completed cumulative frequency table below (where `***` denotes missing entries):<br><table class='data-table'><thead><tr><th>Class</th><th>Class Boundaries</th><th>Frequency ($f$)</th><th>Cumulative Frequency ($F$)</th><th>Relative Cumulative Frequency ($R$)</th></tr></thead><tbody><tr><td>$1$</td><td>$< 40$</td><td>$0$</td><td>$0$</td><td>$0.00$</td></tr><tr><td>$2$</td><td>$< 50$</td><td>$4$</td><td>$4$</td><td>$0.08$</td></tr><tr><td>$3$</td><td>$< 60$</td><td>$9$</td><td>$13$</td><td>$0.26$</td></tr><tr><td>$4$</td><td>$< 70$</td><td><code>***</code></td><td><code>***</code></td><td><code>***</code></td></tr><tr><td>$5$</td><td>$< 80$</td><td>$11$</td><td>$36$</td><td>$0.72$</td></tr><tr><td>$6$</td><td>$< 90$</td><td>$8$</td><td><code>***</code></td><td>$0.88$</td></tr><tr><td>$7$</td><td>$< 100$</td><td>$6$</td><td><code>***</code></td><td>$1.00$</td></tr></tbody></table>What are the <strong>class midpoint and frequency of Class $4$</strong>, and what <strong>proportion of students scored at least $80$</strong>?",
    None,
    [
        ("Midpoint $= 65$, $f_4 = 12$, proportion $\\geq 80 = 0.28$", True, "Correct! From Class $5$, $F_5 = 36$ and $f_5 = 11$, so $F_4 = 36 - 11 = 25$ and $f_4 = 25 - 13 = 12$. Class $4$ spans $[60; 70)$, giving midpoint $65$, and $P(\\ge 80) = 1 - R_5 = 1 - 0.72 = 0.28$."),
        ("Midpoint $= 65$, $f_4 = 25$, proportion $\\geq 80 = 0.28$", False, "Trap: Confuses the cumulative frequency $F_4 = 25$ with the class frequency $f_4 = 12$."),
        ("Midpoint $= 65$, $f_4 = 12$, proportion $\\geq 80 = 0.72$", False, "Trap: Reports the cumulative proportion scoring *less than* $80$ ($0.72$) instead of the complement ($1 - 0.72 = 0.28$)."),
        ("Midpoint $= 70$, $f_4 = 12$, proportion $\\geq 80 = 0.28$", False, "Trap: Uses the upper class boundary ($70$) as the midpoint instead of $\\frac{60 + 70}{2} = 65$."),
        ("Midpoint $= 65$, $f_4 = 14$, proportion $\\geq 80 = 0.12$", False, "Trap: Uses $1 - 0.88 = 0.12$ (proportion $\\ge 90$) and miscomputes $f_4$ as $50 - 36$.")
    ],
    [
        "Find total sample size $n$: from Class $2$, $F_2 / n = 4 / n = 0.08 \\implies n = 50$ (confirmed by $F_5 = 36 \\implies 36 + 8 + 6 = 50$).",
        "Work backwards from Class $5$: $F_4 = F_5 - f_5 = 36 - 11 = 25$.",
        "Subtract $F_3 = 13$ to get Class $4$'s frequency: $f_4 = F_4 - F_3 = 25 - 13 = 12$.",
        "Class $4$ lies between boundary $< 60$ and $< 70$, so its midpoint is $m_4 = \\frac{60 + 70}{2} = 65$.",
        "The proportion scoring at least $80$ is $1 - P(X < 80) = 1 - 0.72 = \\frac{8 + 6}{50} = 0.28$."
    ],
    "F_k = F_{k-1} + f_k, \\quad m_k = \\frac{L_k + U_k}{2}, \\quad P(X \\ge U_5) = 1 - R_5"
))

# Q03: Sturges' Rule & Class Width (photo_17 exact formula: k = 1 + 1.4 ln(n), w = R/k)
n_stur = 120
k_raw = 1 + 1.4 * math.log(n_stur) # 1 + 1.4*4.78749 = 7.702 -> 8 classes
# Wait: check 1 + 3.3 log10(120) = 7.86 -> also 8!
r_stur = 63 # min=19, max=82 -> R=63 -> w = 63/8 = 7.875 -> round up to 8 (or 10)
syn_bank.append(make_syn(
    "SYN-CH3-Q03", 3, "Sturges' Rule & Class Width Determination", "Medium",
    "A researcher collects $n = 120$ continuous observations ranging from a minimum of $19$ to a maximum of $82$. Using the canonical STTN122 Sturges' rule formula $k = 1 + 1.4\\ln(n)$ (rounded to the nearest integer) and class width formula $w = R / k$, what are the number of classes $k$ and the unrounded class width $w$?",
    None,
    [
        ("$k = 8$ classes and $w = 7.875$", True, "Correct! $k = 1 + 1.4\\ln(120) = 7.702 \\approx 8$ classes, Range $R = 82 - 19 = 63$, so $w = \\frac{63}{8} = 7.875$."),
        ("$k = 7$ classes and $w = 9.000$", False, "Trap: Truncated $k = 7.702$ down to $7$ instead of rounding to $8$, giving $63 / 7 = 9.000$."),
        ("$k = 8$ classes and $w = 10.250$", False, "Trap: Computed $R = 82$ (forgot to subtract $x_{\\min} = 19$) and divided by $8$."),
        ("$k = 8$ classes and $w = 8.180$", False, "Trap: Divided $R = 63$ by the unrounded $k = 7.702$ instead of the integer number of classes $8$."),
        ("$k = 6$ classes and $w = 10.500$", False, "Trap: Used $\\log_{10}(120)$ with the $1.4$ coefficient ($1 + 1.4\\log_{10}(120) \\approx 3.9$) or misapplied the logarithm base.")
    ],
    [
        "Apply Sturges' rule from the formula sheet: $$k = 1 + 1.4\\ln(120) = 1 + 1.4(4.7875) = 7.7025 \\approx 8$$",
        "Compute the range: $$R = x_{\\max} - x_{\\min} = 82 - 19 = 63$$",
        "Compute the class width: $$w = \\frac{R}{k} = \\frac{63}{8} = 7.875$$ (which would typically be rounded up to $8$ or $10$ when constructing neat boundaries)."
    ],
    "k = 1 + 1.4\\ln(n), \\quad w = \\frac{R}{k} = \\frac{x_{\\max} - x_{\\min}}{k}"
))

# Q04: Ogive Reading & Interval Proportion (720x420 SVG!)
ogive_pts = [(10, 0), (20, 8), (30, 22), (40, 44), (50, 56), (60, 60)]
svg_ch3_ogive = make_svg_ogive(
    "Less-Than Cumulative Frequency Polygon (Delivery Times)",
    "Gridlines: every 5 units of F (vertical) and every 5 minutes (horizontal)",
    "Delivery time (minutes)", "Cumulative frequency (F)",
    10, 60, 60, [10, 20, 30, 40, 50, 60], [0, 10, 20, 30, 40, 50, 60],
    ogive_pts, minor_x=5, minor_y=5
)
# Ask: percentage of deliveries taking at least 30 min and less than 50 min -> (56 - 22)/60 = 34/60 = 56.67%
syn_bank.append(make_syn(
    "SYN-CH3-Q04", 3, "Reading & Interpreting a Cumulative Frequency Polygon (Ogive)", "Medium",
    "The cumulative frequency polygon (less-than ogive) below summarizes the delivery times (in minutes) of $n = 60$ online grocery orders. What percentage of orders took <strong>at least $30$ minutes but less than $50$ minutes</strong>?",
    svg_ch3_ogive,
    [
        ("$56.67\\%$", True, "Correct! From the ogive, $F(50) = 56$ and $F(30) = 22$, so $56 - 22 = 34$ orders fall in $[30; 50)$, giving $\\frac{34}{60} \\times 100\\% = 56.67\\%$."),
        ("$36.67\\%$", False, "Trap: Read only $F(30) = 22$ ($\\frac{22}{60} = 36.67\\%$), which is the percentage taking *less* than $30$ minutes."),
        ("$93.33\\%$", False, "Trap: Used $F(50) = 56$ ($\\frac{56}{60} = 93.33\\%$) without subtracting $F(30) = 22$."),
        ("$34.00\\%$", False, "Trap: Reported the raw frequency difference $56 - 22 = 34$ as a percentage instead of dividing by $n = 60$."),
        ("$63.33\\%$", False, "Trap: Computed $1 - \\frac{22}{60} = 63.33\\%$, which includes orders $\\geq 50$ minutes.")
    ],
    [
        "Read the cumulative frequencies at the interval boundaries from the ogive: $F(30) = 22$ and $F(50) = 56$ (with total $n = F(60) = 60$).",
        "Find the number of orders in $[30; 50)$: $$f_{[30, 50)} = F(50) - F(30) = 56 - 22 = 34$$",
        "Convert to a percentage of $n = 60$: $$\\frac{34}{60} \\times 100\\% = 56.67\\%$$"
    ],
    "\\%(a \\le X < b) = \\frac{F(b) - F(a)}{n} \\times 100\\%"
))

# --- CH 4 (Replace Q01, add Q02-Q04) ---
# Q01 (REPLACEMENT): Grouped Arithmetic Mean & Modal Class Midpoint (2026 Q8 exact logic!)
# Classes: [10; 20): 12, [20; 30): 38, [30; 40): 72, [40; 50): 28 -> n = 150
mids_4 = [15, 25, 35, 45]
fs_4 = [12, 38, 72, 28]
n_4 = sum(fs_4)
mean_4 = sum(m*f for m,f in zip(mids_4, fs_4)) / n_4 # (180+950+2520+1260)/150 = 4910/150 = 32.7333
# Let's make n=200 or exact terminating decimal!
# [10;20): 16, [20;30): 44, [30;40): 96, [40;50): 44 -> n=200, sum = 16*15+44*25+96*35+44*45 = 240+1100+3360+1980 = 6680 -> mean = 33.4!
# Make asymmetric so mean != 35: [10;20): 18, [20;30): 46, [30;40): 94, [40;50): 42 -> 18*15+46*25+94*35+42*45 = 270+1150+3290+1890 = 6600 -> mean = 33.00? Wait: 6600/200 = 33.0! Let's use 18, 48, 92, 42 -> 270+1200+3220+1890 = 6580 / 200 = 32.9!
fs_4 = [18, 48, 92, 42]
n_4 = sum(fs_4)
mean_4 = sum(m*f for m,f in zip(mids_4, fs_4)) / n_4 # 32.90
syn_bank.append(make_syn(
    "SYN-CH4-Q01", 4, "Grouped Arithmetic Mean & Modal Class Midpoint", "Easy",
    "A survey records the monthly mobile data usage (in GB) of $200$ university students in the frequency table below:<br><table class='data-table'><thead><tr><th>Data Usage (GB)</th><th>Number of Students ($f$)</th></tr></thead><tbody><tr><td>$[10;\\; 20)$</td><td>$18$</td></tr><tr><td>$[20;\\; 30)$</td><td>$48$</td></tr><tr><td>$[30;\\; 40)$</td><td>$92$</td></tr><tr><td>$[40;\\; 50)$</td><td>$42$</td></tr></tbody></table>According to STTN122 grouped-data conventions, the arithmetic mean and the mode of the data are respectively:",
    None,
    [
        ("$32.9$ and $35$", True, "Correct! Using class midpoints $m_i = 15, 25, 35, 45$, $\\bar{x} = \\frac{18(15)+48(25)+92(35)+42(45)}{200} = \\frac{6580}{200} = 32.9$, and the modal class $[30; 40)$ (highest frequency $92$) has midpoint $35$."),
        ("$32.9$ and $92$", False, "Trap: Confuses the modal class frequency ($f_{mo} = 92$) with the mode itself (the midpoint $35$ of the modal class)."),
        ("$32.9$ and $30$", False, "Trap: Uses the lower boundary ($30$) of the modal class $[30; 40)$ instead of its midpoint ($35$)."),
        ("$30.0$ and $35$", False, "Trap: Uses the unweighted mean of the four class midpoints ($\\frac{15+25+35+45}{4} = 30.0$) instead of weighting by frequencies $f_i$."),
        ("$30.0$ and $92$", False, "Trap: Combines the unweighted midpoint average ($30.0$) with the modal frequency ($92$).")
    ],
    [
        "Determine the class midpoints $m_i$: $15,\\; 25,\\; 35,\\; 45$, with total $n = 18 + 48 + 92 + 42 = 200$.",
        "Calculate the grouped arithmetic mean: $$\\bar{x} = \\frac{1}{n}\\sum_{i=1}^k f_i m_i = \\frac{18(15) + 48(25) + 92(35) + 42(45)}{200} = \\frac{6\\,580}{200} = 32.9$$",
        "Identify the modal class (highest frequency $f = 92$), which is $[30; 40)$. In STTN122 grouped tables, the mode is represented by the modal class midpoint: $m_{mo} = \\frac{30 + 40}{2} = 35$."
    ],
    "\\bar{x} = \\frac{1}{n}\\sum_{i=1}^k f_i m_i, \\quad \\text{Mode (grouped)} = m_{\\text{modal class}}"
))

# Q02: Ungrouped Quartiles Q1 and Q3 from unsorted data using (n+1)/4 linear interpolation
xs_42 = [41, 19, 34, 52, 26, 48, 22] # n=7 -> sorted: 19, 22, 26, 34, 41, 48, 52 (Wait: (7+1)/4=2 exact! Let's use n=6 or n=8 so fractional!)
xs_42 = [44, 18, 37, 56, 25, 49, 29, 61] # n=8 -> sorted: [18, 25, 29, 37, 44, 49, 56, 61]
# Q1 pos = (8+1)/4 = 2.25 -> 2nd + 0.25*(3rd-2nd) = 25 + 0.25*(29-25) = 26.0
# Q3 pos = 3*(8+1)/4 = 6.75 -> 6th + 0.75*(7th-6th) = 49 + 0.75*(56-49) = 49 + 5.25 = 54.25
syn_bank.append(make_syn(
    "SYN-CH4-Q02", 4, "Ungrouped Quartiles via Position Interpolation", "Medium",
    "The number of customer queries handled per hour over $8$ shifts is recorded below:<br>$$44,\\quad 18,\\quad 37,\\quad 56,\\quad 25,\\quad 49,\\quad 29,\\quad 61$$Using the linear interpolation formula $h^{\\text{th}} + b\\bigl((h+1)^{\\text{th}} - h^{\\text{th}}\\bigr)$, calculate the first quartile ($q_1$) and third quartile ($q_3$).",
    None,
    [
        ("$q_1 = 26.00$ and $q_3 = 54.25$", True, "Correct! Ordering the data gives $18, 25, 29, 37, 44, 49, 56, 61$. Position $q_1 = \\frac{8+1}{4} = 2.25 \\implies 25 + 0.25(29-25) = 26.00$; position $q_3 = \\frac{3(8+1)}{4} = 6.75 \\implies 49 + 0.75(56-49) = 54.25$."),
        ("$q_1 = 27.00$ and $q_3 = 52.50$", False, "Trap: Simply averaged the $2$nd & $3$rd values and the $6$th & $7$th values ($b = 0.5$) instead of using $b = 0.25$ and $b = 0.75$."),
        ("$q_1 = 21.50$ and $q_3 = 52.50$", False, "Trap: Used $n/4 = 2$ and $3n/4 = 6$ (yielding $25$ and $49$), or forgot to sort the observations before interpolating."),
        ("$q_1 = 25.00$ and $q_3 = 49.00$", False, "Trap: Truncated the positions $2.25 \\to 2$ and $6.75 \\to 6$ instead of interpolating the fractional parts $0.25$ and $0.75$."),
        ("$q_1 = 29.50$ and $q_3 = 44.00$", False, "Trap: Applied the interpolation formula directly to the *unsorted* list ($18 + 0.25(37-18)$ and $49 + 0.75(29-49)$).")
    ],
    [
        "First sort the $n = 8$ observations in ascending order: $$18,\\; 25,\\; 29,\\; 37,\\; 44,\\; 49,\\; 56,\\; 61$$",
        "Locate $q_1$: position $= \\frac{n+1}{4} = \\frac{9}{4} = 2.25$. Thus $h = 2$, $b = 0.25$: $$q_1 = 25 + 0.25(29 - 25) = 26.00$$",
        "Locate $q_3$: position $= \\frac{3(n+1)}{4} = \\frac{27}{4} = 6.75$. Thus $h = 6$, $b = 0.75$: $$q_3 = 49 + 0.75(56 - 49) = 49 + 5.25 = 54.25$$"
    ],
    "\\text{Pos}(q_1) = \\frac{n+1}{4}, \\quad \\text{Pos}(q_3) = \\frac{3(n+1)}{4}, \\quad h^{\\text{th}} + b\\bigl((h+1)^{\\text{th}} - h^{\\text{th}}\\bigr)"
))

# Q03: Ogive Linear Interpolation for Median / 60th Percentile (photo_17 exact formula: (P2-P1)/(T2-T1) = (P-P1)/(Tg-T1)) + 720x420 SVG
# Use same clean ogive points: (10,0), (20,8), (30,22), (40,44), (50,56), (60,60), n=60.
# Median target Tg = n/2 = 30. Lies between P1=30 (T1=22) and P2=40 (T2=44).
# (40-30)/(44-22) = (P-30)/(30-22) -> 10/22 = (P-30)/8 -> P = 30 + 80/22 = 33.636 -> 33.64!
syn_bank.append(make_syn(
    "SYN-CH4-Q03", 4, "Median Interpolation from a Cumulative Frequency Polygon (Ogive)", "Medium",
    "Using the cumulative frequency polygon (less-than ogive) of $n = 60$ delivery times below and the linear interpolation formula $\\frac{P_2 - P_1}{T_2 - T_1} = \\frac{P - P_1}{T_g - T_1}$, estimate the <strong>median ($M_e$)</strong> delivery time.",
    svg_ch3_ogive,
    [
        ("$33.64\\text{ min}$", True, "Correct! Target $T_g = \\frac{n}{2} = 30$ lies between $(P_1, T_1) = (30, 22)$ and $(P_2, T_2) = (40, 44)$, so $M_e = 30 + \\frac{30 - 22}{44 - 22}(40 - 30) = 33.64\\text{ min}$."),
        ("$35.00\\text{ min}$", False, "Trap: Simply took the midpoint of the median class $[30; 40)$ instead of linearly interpolating to $T_g = 30$."),
        ("$36.36\\text{ min}$", False, "Trap: Interpolated from the upper boundary backwards ($40 - \\frac{30-22}{44-22}(10)$) or swapped $T_g - T_1$ with $T_2 - T_g$."),
        ("$33.86\\text{ min}$", False, "Trap: Used $(n+1)/2 = 30.5$ instead of $n/2 = 30$ for grouped/ogive median interpolation."),
        ("$41.67\\text{ min}$", False, "Trap: Read the wrong segment $[40; 50)$ or used $T_g = 46$ instead of $30$.")
    ],
    [
        "For an ogive with $n = 60$ observations, the median target cumulative frequency is $T_g = \\frac{n}{2} = 30$.",
        "Locate $T_g = 30$ on the ogive: it falls on the segment joining $(P_1, T_1) = (30, 22)$ and $(P_2, T_2) = (40, 44)$.",
        "Apply the ogive interpolation formula: $$\\frac{40 - 30}{44 - 22} = \\frac{P - 30}{30 - 22} \\implies P = 30 + \\frac{8}{22}\\times 10 = 33.636\\dots \\approx 33.64\\text{ min}$$"
    ],
    "\\frac{P_2 - P_1}{T_2 - T_1} = \\frac{P - P_1}{T_g - T_1}, \\quad T_g = \\frac{n}{2}"
))

# Q04: Skewness & Resistance of Location Measures (i..iv setup)
syn_bank.append(make_syn(
    "SYN-CH4-Q04", 4, "Skewness Relationships & Properties of Location Measures", "Medium",
    "Consider the following statements about measures of central tendency and skewness:<br>i. In a positively skewed (right-tailed) distribution, the arithmetic mean is typically greater than the median ($\\bar{x} > M_e$).<br>ii. The median is strongly affected by extreme outliers in a dataset.<br>iii. Every numerical dataset must have a unique mode.<br>iv. In a symmetric unimodal distribution, the mean, median, and mode coincide ($\\bar{x} = M_e = M_o$).<br><br>Which of the statement(s) above is/are <strong>correct</strong>?",
    None,
    [
        ("i and iv", True, "Correct! A long right tail pulls the mean above the median ($\\bar{x} > M_e > M_o$, so i is true), and in a symmetric unimodal distribution $\\bar{x} = M_e = M_o$ (iv is true)."),
        ("i, ii and iv", False, "Trap: Statement ii is false because the median depends only on middle positions and is resistant to extreme outliers (it is the *mean* that is sensitive to outliers)."),
        ("i and iii", False, "Trap: Statement iii is false because a dataset may have no mode (if all values occur equally often) or multiple modes (bimodal/multimodal)."),
        ("ii and iii", False, "Trap: Both ii and iii are false — the median is outlier-resistant, and modes are not guaranteed to exist or be unique."),
        ("Only iv", False, "Trap: Statement i is also true for positively skewed distributions.")
    ],
    [
        "Statement i: Extreme large values in a right tail pull $\\bar{x}$ upward more than $M_e$, giving $\\bar{x} > M_e > M_o$. True.",
        "Statement ii: The median is a positional average and is robust against extreme outliers. False.",
        "Statement iii: A dataset can have zero modes (all frequencies equal) or two or more modes. False.",
        "Statement iv: By symmetry around the centre of a unimodal distribution, mean $=$ median $=$ mode. True.",
        "Therefore, statements i and iv are correct."
    ],
    "\\text{Right-skewed: } \\bar{x} > M_e > M_o; \\quad \\text{Left-skewed: } \\bar{x} < M_e < M_o"
))

# --- CH 5 (Add Q01-Q04) ---
# Q01: Grouped Sample Variance, SD & Range (2026 Q9-Q10 logic)
# Use same table as SYN-CH4-Q01: mids [15,25,35,45], fs [18,48,92,42], n=200, mean=32.9
mids_5 = [15, 25, 35, 45]
fs_5 = [18, 48, 92, 42]
n_5 = 200
mean_5 = 32.9
sum_fm2 = sum(f*m**2 for f,m in zip(fs_5, mids_5))
s2_5 = (sum_fm2 - n_5*mean_5**2) / (n_5 - 1) # 233100 - 216482 = 16618 / 199 = 83.5075
s_5 = math.sqrt(s2_5) # 9.1382 -> 9.14
s_pop_5 = math.sqrt((sum_fm2 - n_5*mean_5**2) / n_5) # 9.1154 -> 9.12
# Range (midpoint): 45 - 15 = 30
syn_bank.append(make_syn(
    "SYN-CH5-Q01", 5, "Grouped Sample Standard Deviation & Range", "Medium",
    "For the grouped data of $n = 200$ students' monthly data usage (GB) below (with sample mean $\\bar{x} = 32.9\\text{ GB}$):<br><table class='data-table'><thead><tr><th>Data Usage (GB)</th><th>Number of Students ($f$)</th></tr></thead><tbody><tr><td>$[10;\\; 20)$</td><td>$18$</td></tr><tr><td>$[20;\\; 30)$</td><td>$48$</td></tr><tr><td>$[30;\\; 40)$</td><td>$92$</td></tr><tr><td>$[40;\\; 50)$</td><td>$42$</td></tr></tbody></table>Calculate the <strong>sample standard deviation ($s$)</strong> and the <strong>range ($R$)</strong> of the grouped data.",
    None,
    [
        ("$s = 9.14$ and $R = 30$", True, "Correct! $s^2 = \\frac{233\\,100 - 200(32.9)^2}{199} = 83.5075$, so $s = \\sqrt{83.5075} = 9.14$, and the grouped range using extreme midpoints is $R = 45 - 15 = 30$."),
        ("$s = 9.12$ and $R = 30$", False, "Trap: Divided by $n = 200$ instead of $n - 1 = 199$ when computing sample variance."),
        ("$s = 83.51$ and $R = 30$", False, "Trap: Reported the sample variance $s^2 = 83.51$ instead of taking the square root for standard deviation $s$."),
        ("$s = 9.14$ and $R = 40$", False, "Trap: Computed the range from outer class boundaries ($50 - 10 = 40$) instead of the difference between extreme class midpoints ($45 - 15 = 30$)."),
        ("$s = 9.14$ and $R = 74$", False, "Trap: Subtracted the smallest frequency from the largest frequency ($92 - 18 = 74$) instead of using data values/midpoints.")
    ],
    [
        "List the midpoints $m_i = 15, 25, 35, 45$ and compute $\\sum f_i m_i^2 = 18(225) + 48(625) + 92(1225) + 42(2025) = 233\\,100$.",
        "Apply the grouped sample variance formula (dividing by $n - 1 = 199$): $$s^2 = \\frac{1}{n-1}\\left[\\sum f_i m_i^2 - n\\bar{x}^2\\right] = \\frac{233\\,100 - 200(32.9)^2}{199} = \\frac{16\\,618}{199} = 83.5075$$",
        "Take the square root: $s = \\sqrt{83.5075} \\approx 9.14$.",
        "Using the STTN122 grouped-midpoint convention, the range is $R = m_{\\max} - m_{\\min} = 45 - 15 = 30$."
    ],
    "s = \\sqrt{\\frac{1}{n-1}\\left[\\sum f_i m_i^2 - n\\bar{x}^2\\right]}, \\quad R = m_{\\max} - m_{\\min}"
))

# Q02: Ungrouped Quartile Deviation & Sample Variance (2026 Q11-Q12 logic)
xs_52 = [82, 64, 96, 58, 88, 70] # n=6 -> sorted: [58, 64, 70, 82, 88, 96]
# sum = 458 -> wait, let's make mean integer! 58+64+70+82+88+94 = 456 -> mean=76!
xs_52 = [82, 64, 94, 58, 88, 70] # sorted: [58, 64, 70, 82, 88, 94]
# n=6: Q1 pos = 7/4 = 1.75 -> 58 + 0.75*(64-58) = 62.5
# Q3 pos = 21/4 = 5.25 -> 88 + 0.25*(94-88) = 89.5
# q_R = 89.5 - 62.5 = 27.0 -> q_d = 13.5
# mean = 76; sum((x-76)^2) = 18^2 + 12^2 + 6^2 + 6^2 + 12^2 + 18^2 = 324+144+36+36+144+324 = 1008
# s^2 = 1008 / 5 = 201.60; s = 14.20; pop_var = 1008 / 6 = 168.00
syn_bank.append(make_syn(
    "SYN-CH5-Q02", 5, "Ungrouped Quartile Deviation & Sample Variance", "Medium",
    "A quality engineer records the tensile strength (in MPa) of $n = 6$ metal rods:<br>$$82,\\quad 64,\\quad 94,\\quad 58,\\quad 88,\\quad 70$$Calculate the <strong>quartile deviation ($q_d$)</strong> and the <strong>sample variance ($s^2$)</strong> of these measurements.",
    None,
    [
        ("$q_d = 13.50$ and $s^2 = 201.60$", True, "Correct! Ordered data: $58, 64, 70, 82, 88, 94$. $q_1 = 58 + 0.75(6) = 62.5$, $q_3 = 88 + 0.25(6) = 89.5$, so $q_d = \\frac{89.5 - 62.5}{2} = 13.50$; with $\\bar{x} = 76$, $s^2 = \\frac{1008}{5} = 201.60$."),
        ("$q_d = 27.00$ and $s^2 = 201.60$", False, "Trap: Computed the interquartile range $q_R = q_3 - q_1 = 27.00$ instead of dividing by $2$ for $q_d$."),
        ("$q_d = 13.50$ and $s^2 = 168.00$", False, "Trap: Divided the sum of squares by $n = 6$ ($1008 / 6 = 168.00$) instead of $n - 1 = 5$."),
        ("$q_d = 13.50$ and $s^2 = 14.20$", False, "Trap: Reported the sample standard deviation $s = \\sqrt{201.60} = 14.20$ instead of the variance $s^2$."),
        ("$q_d = 5.25$ and $s^2 = 201.60$", False, "Trap: Reported the position index $\\frac{3(6+1)}{4} = 5.25$ for $q_3$ instead of computing $q_d$.")
    ],
    [
        "Order the data: $58,\\; 64,\\; 70,\\; 82,\\; 88,\\; 94$ ($n = 6$).",
        "Find $q_1$ at position $\\frac{6+1}{4} = 1.75$: $q_1 = 58 + 0.75(64 - 58) = 62.5$.",
        "Find $q_3$ at position $\\frac{3(6+1)}{4} = 5.25$: $q_3 = 88 + 0.25(94 - 88) = 89.5$.",
        "Compute the quartile deviation: $$q_d = \\frac{q_3 - q_1}{2} = \\frac{89.5 - 62.5}{2} = 13.50$$",
        "Compute $\\bar{x} = \\frac{456}{6} = 76$, then sample variance: $$s^2 = \\frac{(58-76)^2 + (64-76)^2 + (70-76)^2 + (82-76)^2 + (88-76)^2 + (94-76)^2}{6 - 1} = \\frac{1\\,008}{5} = 201.60$$"
    ],
    "q_d = \\frac{q_3 - q_1}{2}, \\quad s^2 = \\frac{1}{n-1}\\sum_{i=1}^n (x_i - \\bar{x})^2"
))

# Q03: Coefficient of Variation Comparing Two Portfolios (with variance vs SD trap!)
# Portfolio A: mean = R1200, var = 14400 -> s = 120 -> CV = 120/1200*100 = 10.00%
# Portfolio B: mean = R400, var = 3600 -> s = 60 -> CV = 60/400*100 = 15.00%
syn_bank.append(make_syn(
    "SYN-CH5-Q03", 5, "Comparing Relative Dispersion via Coefficient of Variation", "Medium",
    "An investment analyst compares the daily returns of two funds over $30$ trading days:<br>• Fund X: mean $\\bar{x}_X = \\text{R}1\\,200$, sample variance $s_X^2 = 14\\,400\\text{ R}^2$<br>• Fund Y: mean $\\bar{x}_Y = \\text{R}400$, sample variance $s_Y^2 = 3\\,600\\text{ R}^2$<br><br>Which fund shows <strong>greater relative dispersion</strong>, and what are the coefficients of variation ($V_X$ and $V_Y$)?",
    None,
    [
        ("Fund Y has greater relative dispersion ($V_X = 10\\%,\\; V_Y = 15\\%$)", True, "Correct! Taking square roots gives $s_X = 120$ and $s_Y = 60$, so $V_X = \\frac{120}{1200}\\times 100\\% = 10\\%$ and $V_Y = \\frac{60}{400}\\times 100\\% = 15\\%$. Fund Y has greater relative variability despite a smaller absolute standard deviation."),
        ("Fund X has greater relative dispersion ($V_X = 1200\\%,\\; V_Y = 900\\%$)", False, "Trap: Divided the *variance* $s^2$ by the mean $\\bar{x}$ instead of first taking the square root to obtain $s$."),
        ("Fund X has greater relative dispersion ($V_X = 10\\%,\\; V_Y = 6.67\\%$)", False, "Trap: Swapped the denominators or compared absolute standard deviations ($s_X = 120 > s_Y = 60$) instead of relative ratios."),
        ("Fund Y has greater relative dispersion ($V_X = 1000\\%,\\; V_Y = 667\\%$)", False, "Trap: Inverted the formula to $\\frac{\\bar{x}}{s} \\times 100\\%$ instead of $\\frac{s}{\\bar{x}} \\times 100\\%$."),
        ("Both funds have identical relative dispersion ($V_X = 15\\%,\\; V_Y = 15\\%$)", False, "Trap: Incorrectly assumed $120 / 1200$ equals $60 / 400$.")
    ],
    [
        "Convert each sample variance to sample standard deviation: $s_X = \\sqrt{14\\,400} = \\text{R}120$ and $s_Y = \\sqrt{3\\,600} = \\text{R}60$.",
        "Calculate each Coefficient of Variation ($V = \\frac{s}{\\bar{x}} \\times 100\\%$): $$V_X = \\frac{120}{1\\,200} \\times 100\\% = 10\\%, \\qquad V_Y = \\frac{60}{400} \\times 100\\% = 15\\%$$",
        "Since $V_Y = 15\\% > V_X = 10\\%$, Fund Y exhibits greater relative dispersion."
    ],
    "V = \\frac{s}{\\bar{x}} \\times 100\\%"
))

# Q04: Box Plot & Tukey Outlier Fences (720x420 SVG!)
# FNS: min=12, q1=24, med=32, q3=46, max=84 -> q_R = 22 -> lower = 24 - 1.5*22 = -9, upper = 46 + 1.5*22 = 79!
# Note: 84 > 79 so 84 is an upper outlier! Let's show whisker up to 74 and outlier dot at 84, or draw FNS box 24..46, whisker 12..74, outlier 84!
svg_ch5_box = make_svg_boxplot(
    "Box Plot of Waiting Times (Minutes)",
    "Five-number summary & extreme observation",
    "Waiting time (minutes)", 0, 90, [0, 10, 20, 30, 40, 50, 60, 70, 80, 90],
    (12, 24, 32, 46, 74), outliers=[84]
)
syn_bank.append(make_syn(
    "SYN-CH5-Q04", 5, "Box Plots, Skewness & Tukey Outlier Boundaries", "Medium",
    "The box plot below summarizes patient waiting times (in minutes), where $q_1 = 24$, $M_e = 32$, $q_3 = 46$, the upper whisker ends at $74$, and one extreme value is marked at $84$. Calculate the <strong>lower and upper Tukey outlier fences</strong> and identify the skewness of the distribution.",
    svg_ch5_box,
    [
        ("Fences $[-9.0;\\; 79.0]$; positively skewed", True, "Correct! $q_R = 46 - 24 = 22$, so lower fence $= 24 - 1.5(22) = -9.0$ and upper fence $= 46 + 1.5(22) = 79.0$ (confirming $84$ is an upper outlier). Since $(q_3 - M_e) = 14 > (M_e - q_1) = 8$ and the upper tail is longer, it is positively skewed."),
        ("Fences $[-9.0;\\; 79.0]$; negatively skewed", False, "Trap: Correct fences, but misread the longer right box/tail ($46 - 32 = 14 > 32 - 24 = 8$) as negative skewness."),
        ("Fences $[7.5;\\; 62.5]$; positively skewed", False, "Trap: Used $1.5 \\times q_d = 1.5(11) = 16.5$ instead of $1.5 \\times q_R = 1.5(22) = 33.0$."),
        ("Fences $[2.0;\\; 68.0]$; positively skewed", False, "Trap: Subtracted and added $1.0 \\times q_R = 22$ instead of $1.5 \\times q_R = 33$."),
        ("Fences $[12.0;\\; 74.0]$; symmetric", False, "Trap: Confused the whisker endpoints ($12$ and $74$) with the theoretical Tukey outlier fences.")
    ],
    [
        "Compute the interquartile range: $q_R = q_3 - q_1 = 46 - 24 = 22$.",
        "Calculate Tukey's outlier fences: $$\\text{Lower fence} = q_1 - 1.5\\,q_R = 24 - 1.5(22) = -9.0$$ $$\\text{Upper fence} = q_3 + 1.5\\,q_R = 46 + 1.5(22) = 79.0$$",
        "Since $84 > 79.0$, $84$ is flagged as an outlier. Because the upper half of the box ($q_3 - M_e = 14$) and upper whisker are longer than the lower half ($M_e - q_1 = 8$), the distribution is positively skewed (right-tailed)."
    ],
    "\\text{Lower} = q_1 - 1.5\\,q_R, \\quad \\text{Upper} = q_3 + 1.5\\,q_R"
))

# --- CH 6 (Replace Q01-Q02, add Q03-Q06) ---
# Q01 (REPLACEMENT): Multiple Regression Output (2026 Q34 exact setup!)
# Model: y = b0 + b1*x1 + b2*x2 + b3*x3, n=30, k=3 -> df_den = 30 - 3 - 1 = 26
# Let R^2 = 0.7400 -> Adj R^2 = 1 - (29/26)*(1 - 0.74) = 1 - 29/26 * 0.26 = 1 - 0.29 = 0.7100!
# Predictors: x1 (Study hours), x2 (Absences), x3 (Previous GPA)
# R_1^2 = 0.6150 -> R^2 - R_1^2 = 0.1250 -> f^2 = 0.1250 / 0.2600 = 0.4808
# R_2^2 = 0.7270 -> R^2 - R_2^2 = 0.0130 -> f^2 = 0.0130 / 0.2600 = 0.0500
# R_3^2 = 0.4800 -> R^2 - R_3^2 = 0.2600 -> f^2 = 0.2600 / 0.2600 = 1.0000
ra2_61 = 1 - (29 / 26) * (1 - 0.7400) # 0.7100
syn_bank.append(make_syn(
    "SYN-CH6-Q01", 6, "Multiple Regression Output: Adjusted R² & Variable Contributions", "Hard",
    "A university advisor models final exam score ($y$) using three predictors: weekly study hours ($x_1$), lecture absences ($x_2$), and prior GPA ($x_3$), based on $n = 30$ students:<br><pre style='background:#f8fafc; padding:10px; border-radius:6px; font-family:monospace; color:#0f172a; border:1px solid #cbd5e1; overflow-x:auto;'>Multiple Regression Output:  y = β₀ + β₁x₁ + β₂x₂ + β₃x₃ + ε\nNumber of Observations:  30\nR² = 0.7400        Adj R² = ????\n\nContribution of the variables to R² (R² = 0.7400):\nPredictor     R²ᵢ        R² - R²ᵢ      f²\nx₁           0.6150       0.1250     0.4808\nx₂           0.7270       0.0130     0.0500\nx₃           0.4800       0.2600     1.0000</pre>Consider the following statements:<br>i. The adjusted coefficient of determination is $R_a^2 = 0.7100$.<br>ii. If lecture absences ($x_2$) is removed from the model, $R^2$ drops to $0.7270$.<br>iii. Weekly study hours ($x_1$) makes the smallest contribution to $R^2$.<br>iv. Together, the three predictors explain $74.00\\%$ of the variation in final exam scores.<br><br>Which of the statement(s) above is/are <strong>correct</strong>?",
    None,
    [
        ("i, ii and iv", True, "Correct! $R_a^2 = 1 - \\frac{30-1}{30-3-1}(1 - 0.7400) = 0.7100$ (i true); $R_2^2 = 0.7270$ is the model $R^2$ without $x_2$ (ii true); $R^2 = 0.7400$ means $74.00\\%$ of variation is explained (iv true). Statement iii is false because $x_2$ ($0.0130$) has a smaller contribution than $x_1$ ($0.1250$)."),
        ("i and ii", False, "Trap: Omits statement iv, which correctly interprets $R^2 = 0.7400$ as $74.00\\%$ of variation in $y$ explained."),
        ("ii, iii and iv", False, "Trap: Statement iii is false — $x_2$ makes the smallest unique contribution ($R^2 - R_2^2 = 0.0130$), not $x_1$ ($0.1250$)."),
        ("i and iii", False, "Trap: Includes false statement iii and omits valid statements ii and iv."),
        ("iii and iv", False, "Trap: Misinterprets $R_i^2$ vs $R^2 - R_i^2$ (confusing $x_1$ with the smallest contribution) and misses i and ii.")
    ],
    [
        "Statement i: With $n = 30$, $k = 3$, and $R^2 = 0.7400$: $$R_a^2 = 1 - \\frac{n - 1}{n - k - 1}(1 - R^2) = 1 - \\frac{29}{26}(0.2600) = 1 - 0.2900 = 0.7100$$ True.",
        "Statement ii: In the contribution table, $R_i^2$ denotes the $R^2$ of the reduced model when predictor $x_i$ is omitted; thus removing $x_2$ yields $R_2^2 = 0.7270$. True.",
        "Statement iii: The contribution of each variable to $R^2$ is $R^2 - R_i^2$. Here $x_2$ contributes only $0.0130$, which is smaller than $x_1$'s $0.1250$ and $x_3$'s $0.2600$. False.",
        "Statement iv: $R^2 = 0.7400$ means $74.00\\%$ of the total variation in $y$ is explained by the model. True.",
        "Hence statements i, ii and iv are correct."
    ],
    "R_a^2 = 1 - \\frac{n-1}{n-k-1}(1 - R^2)"
))

# Q02 (REPLACEMENT): Multiple Regression Slope Interpretation (2026 Q35 exact setup!)
syn_bank.append(make_syn(
    "SYN-CH6-Q02", 6, "Multiple Regression Coefficient Interpretation (Ceteris Paribus)", "Medium",
    "Using a multiple regression model $y = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + \\beta_3 x_3 + \\varepsilon$ predicting exam score ($y$) from weekly study hours ($x_1$), lecture absences ($x_2$), and prior GPA ($x_3$), the regression coefficients table gives for $x_2$ (Absences):<br><table class='data-table'><thead><tr><th>Variable</th><th>$\\beta$ Estimate</th><th>SE of $\\beta$</th><th>$b$ Estimate</th><th>SE of $b$</th><th>$t$</th><th>$\\text{Prob} > |t|$</th></tr></thead><tbody><tr><td>$x_2$ (Absences)</td><td>$-0.312$</td><td>$0.145$</td><td>$-2.840$</td><td>$1.318$</td><td>$-2.155$</td><td>$0.041^*$</td></tr></tbody></table>What is the appropriate interpretation of the estimated regression coefficient of lecture absences ($x_2$)?",
    None,
    [
        ("For each additional absence, exam score decreases on average by $2.840$ points, holding study hours and prior GPA constant.", True, "Correct! The unstandardised partial slope $b_2 = -2.840$ measures the average change in $y$ per one-unit increase in $x_2$, ceteris paribus (keeping $x_1$ and $x_3$ fixed)."),
        ("For each additional absence, exam score increases on average by $2.840$ points, holding study hours and prior GPA constant.", False, "Trap: Reversed the negative sign of $b_2 = -2.840$ (claimed an increase instead of a decrease)."),
        ("For each additional absence, exam score decreases on average by $0.312$ points, holding study hours and prior GPA constant.", False, "Trap: Used the standardised $\\beta$ coefficient ($-0.312$) instead of the unstandardised $b$ parameter estimate ($-2.840$)."),
        ("For each additional absence, exam score decreases on average by $1.318$ points, holding study hours and prior GPA constant.", False, "Trap: Used the standard error of $b_2$ ($1.318$) instead of the slope estimate $b_2 = -2.840$."),
        ("For each additional absence, exam score decreases on average by $2.840$ points, even if study hours and prior GPA also change.", False, "Trap: Omitted the essential ceteris paribus condition (partial slopes hold all other predictors constant).")
    ],
    [
        "Read the unstandardised parameter estimate ($b$ column, NOT the standardised $\\beta$ column and NOT the Standard Error): $b_2 = -2.840$.",
        "Because $b_2 < 0$, each $1$-unit increase in $x_2$ (one additional lecture absence) is associated with an average *decrease* of $2.840$ points in $y$.",
        "In multiple regression, every partial slope $b_j$ must be interpreted *ceteris paribus*—holding all other predictors ($x_1$ and $x_3$) constant."
    ],
    "\\hat{y} = b_0 + b_1 x_1 + b_2 x_2 + b_3 x_3 \\;\\;\\text{(interpret } b_j \\text{ holding other } x_k \\text{ constant)}"
))

# Q03: Bivariate Frequency Table (Joint, Marginal & Conditional Percentages)
# Total n=80: Study >=10h (Yes/No) vs Passed (Yes/No)
#          Passed  Failed  Total
# >=10h      42      6      48
# <10h       14     18      32
# Total      56     24      80
# Ask: Percentage of students who passed GIVEN that they studied >=10h (42/48 = 87.5%) AND marginal relative freq of <10h (32/80 = 0.40)
syn_bank.append(make_syn(
    "SYN-CH6-Q03", 6, "Bivariate Contingency Tables: Marginal & Conditional Relative Frequencies", "Medium",
    "A lecturer cross-tabulates weekly study time and exam outcome for $n = 80$ students:<br><table class='data-table'><thead><tr><th>Weekly Study Time</th><th>Passed</th><th>Failed</th><th>Total</th></tr></thead><tbody><tr><td>$\\geq 10$ hours</td><td>$42$</td><td>$6$</td><td>$48$</td></tr><tr><td>$< 10$ hours</td><td>$14$</td><td>$18$</td><td>$32$</td></tr><tr><td>Total</td><td>$56$</td><td>$24$</td><td>$80$</td></tr></tbody></table>What percentage of students who studied <strong>$\\geq 10$ hours</strong> passed the exam, and what is the <strong>joint relative frequency</strong> of studying $< 10$ hours and failing?",
    None,
    [
        ("$87.50\\%$ and $0.225$", True, "Correct! Given $\\geq 10$ hours (row total $48$), $\\frac{42}{48}\\times 100\\% = 87.50\\%$ passed; the joint relative frequency of ($<10$ hours and Failed) is $\\frac{18}{80} = 0.225$."),
        ("$75.00\\%$ and $0.225$", False, "Trap: Divided $42$ by the column total $56$ ($P(\\ge 10\\text{h} \\mid \\text{Passed}) = 75.00\\%$) instead of the row total $48$."),
        ("$52.50\\%$ and $0.225$", False, "Trap: Divided $42$ by the grand total $80$ (giving the joint percentage $52.50\\%$ instead of the conditional percentage)."),
        ("$87.50\\%$ and $0.5625$", False, "Trap: Computed the conditional relative frequency $\\frac{18}{32} = 0.5625$ instead of the joint relative frequency $\\frac{18}{80} = 0.225$."),
        ("$87.50\\%$ and $0.750$", False, "Trap: Divided $18$ by the column total $24$ instead of the grand total $80$.")
    ],
    [
        "Conditional percentage of passing given $\\geq 10$ study hours restricts the denominator to the $\\geq 10$ hours row total ($48$): $$\\frac{42}{48} \\times 100\\% = 87.50\\%$$",
        "Joint relative frequency of ($< 10$ hours AND Failed) divides that single cell count ($18$) by the grand total ($n = 80$): $$\\frac{18}{80} = 0.225$$"
    ],
    "P(A \\mid B) = \\frac{n_{A \\cap B}}{n_B}, \\quad f_{\\text{joint}} = \\frac{n_{A \\cap B}}{n}"
))

# Q04: Simple Linear Regression: Pearson r, Line, R^2 (2026 Q14-Q15-Q17 logic)
# Let's craft clean integers!
x_64 = [2, 4, 6, 8, 10, 12]
y_64 = [15, 22, 26, 35, 39, 49]
n_64 = len(x_64)
mx_64, my_64 = sum(x_64)/n_64, sum(y_64)/n_64
sxx_64 = sum((x-mx_64)**2 for x in x_64)
syy_64 = sum((y-my_64)**2 for y in y_64)
sxy_64 = sum((x-mx_64)*(y-my_64) for x,y in zip(x_64, y_64))
b_64 = sxy_64 / sxx_64
a_64 = my_64 - b_64 * mx_64
r_64 = sxy_64 / math.sqrt(sxx_64 * syy_64)
r2_64 = r_64 ** 2
# Let's verify exact values: mx=7, my=31, sxx=70, sxy=232 -> b=232/70=3.3143, a=31-3.3143*7=7.8000, r=0.9906, R^2=0.9813
syn_bank.append(make_syn(
    "SYN-CH6-Q04", 6, "Least-Squares Regression Line, Pearson r & Coefficient of Determination", "Medium",
    "An operations analyst records machine age ($x$, in years) and annual maintenance cost ($y$, in thousand rand) for $n = 6$ machines:<br><table class='data-table'><thead><tr><th>Age ($x$)</th><td>$2$</td><td>$4$</td><td>$6$</td><td>$8$</td><td>$10$</td><td>$12$</td></tr></thead><tbody><tr><th>Cost ($y$)</th><td>$15$</td><td>$22$</td><td>$26$</td><td>$35$</td><td>$39$</td><td>$49$</td></tr></tbody></table>Calculate the least-squares regression line $\\hat{y} = a + bx$ and the coefficient of determination $R^2$.",
    None,
    [
        ("$\\hat{y} = 7.800 + 3.314x$ and $R^2 = 0.9813$", True, f"Correct! $S_{{xx}} = 70$, $S_{{xy}} = 232$, $S_{{yy}} = {syy_64:.0f}$, giving $b = \\frac{{232}}{{70}} = 3.314$, $a = 31 - 3.314(7) = 7.800$, $r = {r_64:.4f}$, and $R^2 = r^2 = {r2_64:.4f}$."),
        ("$\\hat{y} = 3.314 + 7.800x$ and $R^2 = 0.9813$", False, "Trap: Swapped the intercept $a = 7.800$ and the slope $b = 3.314$ in $\\hat{y} = a + bx$."),
        ("$\\hat{y} = 7.800 + 3.314x$ and $R^2 = 0.9906$", False, "Trap: Reported Pearson's correlation coefficient $r = 0.9906$ instead of squaring it for $R^2 = r^2 = 0.9813$."),
        ("$\\hat{y} = 7.800 + 0.296x$ and $R^2 = 0.9813$", False, "Trap: Transposed $S_{xx}$ and $S_{yy}$ in the slope formula ($\\frac{S_{xy}}{S_{yy}} = \\frac{232}{784} = 0.296$ instead of $\\frac{S_{xy}}{S_{xx}}$)."),
        ("$\\hat{y} = 54.200 + 3.314x$ and $R^2 = 0.9813$", False, "Trap: Added $b\\bar{x}$ instead of subtracting it in $a = \\bar{y} - b\\bar{x}$.")
    ],
    [
        "Compute the summary sums ($n = 6$): $\\sum x = 42$ ($\\bar{x} = 7$), $\\sum y = 186$ ($\\bar{y} = 31$), $\\sum x^2 = 364$, $\\sum y^2 = 6\\,550$, $\\sum xy = 1\\,534$.",
        "Compute $S_{xx} = 364 - \\frac{42^2}{6} = 70$, $S_{yy} = 6\\,550 - \\frac{186^2}{6} = 784$, and $S_{xy} = 1\\,534 - \\frac{42\\times 186}{6} = 232$.",
        "Slope and intercept: $b = \\frac{232}{70} = 3.3143$, $a = 31 - (3.3143)(7) = 7.8000 \\implies \\hat{y} = 7.800 + 3.314x$.",
        "Correlation and determination: $r = \\frac{232}{\\sqrt{70\\times 784}} = 0.9906$, so $R^2 = r^2 = (0.9906)^2 = 0.9813$."
    ],
    "b = \\frac{S_{xy}}{S_{xx}}, \\quad a = \\bar{y} - b\\bar{x}, \\quad R^2 = r^2"
))

# Q05: Residuals (e_i = y_i - y_hat_i) & Interpolation vs Extrapolation
# Given regression line y_hat = 12.4 + 2.15x fitted on x in [10, 40].
# Obs at x=20 has y=58 -> y_hat = 12.4 + 43 = 55.4 -> e = 58 - 55.4 = +2.6
# Ask residual at x=20 AND which prediction is extrapolation (x=48 -> yes; x=15 -> no)
syn_bank.append(make_syn(
    "SYN-CH6-Q05", 6, "Residuals, Zero-Sum Property & Extrapolation", "Medium",
    "A least-squares regression line $\\hat{y} = 12.40 + 2.15x$ was fitted using observed data for $x \\in [10;\\; 40]$. One observation in the dataset is $(x = 20,\\; y = 58.0)$. Calculate the <strong>residual</strong> for this observation, and determine whether predicting $y$ at $x = 48$ is an interpolation or extrapolation.",
    None,
    [
        ("$e = +2.60$; predicting at $x = 48$ is an extrapolation", True, "Correct! $\\hat{y} = 12.40 + 2.15(20) = 55.40$, so $e = y - \\hat{y} = 58.0 - 55.40 = +2.60$. Because $x = 48$ lies outside $[10; 40]$, it is an extrapolation."),
        ("$e = -2.60$; predicting at $x = 48$ is an extrapolation", False, "Trap: Computed $\\hat{y} - y$ instead of $y - \\hat{y}$, reversing the sign of the residual."),
        ("$e = +2.60$; predicting at $x = 48$ is an interpolation", False, "Trap: Correctly found the residual, but misclassified $x = 48 > 40$ as interpolation."),
        ("$e = +55.40$; predicting at $x = 48$ is an extrapolation", False, "Trap: Reported the predicted value $\\hat{y} = 55.40$ instead of the residual $y - \\hat{y} = +2.60$."),
        ("$e = +2.60$; predicting at $x = 48$ is invalid because residuals must sum to $2.60$", False, "Trap: Confuses a single residual with the least-squares property $\\sum e_i = 0$.")
    ],
    [
        "Compute the predicted value at $x = 20$: $$\\hat{y} = 12.40 + 2.15(20) = 55.40$$",
        "Compute the residual: $$e = y - \\hat{y} = 58.0 - 55.40 = +2.60$$ (a positive residual means the observed point lies above the line).",
        "Since $x = 48$ falls outside the observed range $[10;\\; 40]$ of the explanatory variable $x$, predicting $\\hat{y}$ at $x = 48$ is an extrapolation."
    ],
    "e_i = y_i - \\hat{y}_i, \\quad \\sum_{i=1}^n e_i = 0"
))

# Q06: Multiple Regression Output: Model Equation, Significance (Prob > |t|) & R^2 - R_i^2
# n=25, k=2 -> df_den = 22. R^2 = 0.8200 -> Adj R^2 = 1 - (24/22)*(0.18) = 1 - 0.1964 = 0.8036
# Intcpt: b=14.20 (p=0.012), x1 (Price): beta=-0.62, b=-1.85 (p=0.002), x2 (Ads): beta=0.41, b=3.40 (p=0.084)
# Ask: fitted regression equation AND which predictor(s) are statistically significant at alpha=0.05!
ra2_66 = 1 - (24 / 22) * (1 - 0.82)
syn_bank.append(make_syn(
    "SYN-CH6-Q06", 6, "Multiple Regression Equation & Predictor Significance", "Hard",
    "A retail chain fits the multiple regression model $y = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + \\varepsilon$ (monthly unit sales $y$, unit price $x_1$, and ad spend $x_2$) on $n = 25$ stores:<br><pre style='background:#f8fafc; padding:10px; border-radius:6px; font-family:monospace; color:#0f172a; border:1px solid #cbd5e1; overflow-x:auto;'>Model Fitting:  R² = 0.8200     n = 25\n\nVariable    β Estimate   SE of β   b Estimate   SE of b     t      Prob &gt; |t|\nIntcpt          —          —         14.200      5.210    2.726     0.012*\nx₁ (Price)   -0.620      0.174       -1.850      0.520   -3.558     0.002*\nx₂ (Ads)      0.410      0.228        3.400      1.880    1.809     0.084</pre>State the estimated multiple regression equation $\\hat{y}$ and identify which predictor(s) are statistically significant at the $5\\%$ significance level.",
    None,
    [
        ("$\\hat{y} = 14.200 - 1.850x_1 + 3.400x_2$; only $x_1$ is significant", True, "Correct! The estimated equation uses the unstandardised $b$ estimates ($14.200, -1.850, +3.400$). At $\\alpha = 0.05$, $x_1$ has $p = 0.002 < 0.05$ (significant), whereas $x_2$ has $p = 0.084 > 0.05$ (not significant)."),
        ("$\\hat{y} = 14.200 - 0.620x_1 + 0.410x_2$; only $x_1$ is significant", False, "Trap: Used the standardised $\\beta$ estimates ($-0.620, +0.410$) instead of the unstandardised $b$ parameter estimates."),
        ("$\\hat{y} = 14.200 - 1.850x_1 + 3.400x_2$; both $x_1$ and $x_2$ are significant", False, "Trap: Missed that $p = 0.084 > 0.05$, so $x_2$ is NOT statistically significant at the $5\\%$ level (only at $10\\%$)."),
        ("$\\hat{y} = 14.200 - 1.850x_1 + 3.400x_2$; only $x_2$ is significant", False, "Trap: Reversed the $p$-value decision rule (selected the larger $p = 0.084$ instead of $p = 0.002 \\le 0.05$)."),
        ("$\\hat{y} = 5.210 + 0.520x_1 + 1.880x_2$; only $x_1$ is significant", False, "Trap: Used the standard errors of $b$ instead of the $b$ parameter estimates themselves.")
    ],
    [
        "Read the $b$ Parameter Estimates column for the fitted model: $$\\hat{y} = 14.200 - 1.850x_1 + 3.400x_2$$",
        "Check significance of each predictor using $\\text{Prob} > |t|$ against $\\alpha = 0.05$: $x_1$ has $p = 0.002 < 0.05$ (statistically significant), whereas $x_2$ has $p = 0.084 > 0.05$ (not significant at $5\\%$).",
        "Therefore, $\\hat{y} = 14.200 - 1.850x_1 + 3.400x_2$ and only $x_1$ is significant at $\\alpha = 0.05$."
    ],
    "\\hat{y} = b_0 + b_1 x_1 + b_2 x_2, \\quad \\text{Significant if } p\\text{-value} \\le \\alpha"
))

# --- CH 7 (Replace Q01, add Q02-Q03) ---
# Q01 (REPLACEMENT): Even-Year Zero-Sum Coded Trend Line & Forecast (exact STTN122 Ch7 convention!)
# Years: 2019, 2020, 2021, 2022 -> origin midway (2020.5) using half-year steps OR 2-unit steps x = [-3, -1, +1, +3]!
# Wait: In STTN122 Ch7 PPTX (and CT4-2025 / TEST2), how do they code even years?
# Let's use odd years first or check! Wait: in 2026 1st Opp Q19, 5 years (2018-2022), origin 2020 -> x = [-2,-1,0,1,2].
# Let's check what CT4-2025/TEST2 does for even years or do 5 years with backcast/forecast!
# Actually, let's check both: 5 years 2018-2022 with 2020 as origin, OR even 6 years [-5,-3,-1,1,3,5]. Wait: 5 years matches 2026 Q19 directly!
# Let's make 5 years 2019..2023 (origin 2021): y = [420, 465, 510, 540, 595]
# sum y = 2530 -> a = 2530/5 = 506.0
# sum xy = (-2)(420) + (-1)(465) + 0 + 1(540) + 2(595) = -840 - 465 + 540 + 1190 = 425
# sum x^2 = 4+1+0+1+4 = 10 -> b = 425/10 = 42.5
# Forecast for 2027: x = 2027 - 2021 = 6 -> y_hat = 506 + 42.5*6 = 761!
yrs_71 = [2019, 2020, 2021, 2022, 2023]
ys_71 = [420, 465, 510, 540, 595]
xc_71 = [y - 2021 for y in yrs_71]
a_71 = sum(ys_71)/len(ys_71) # 506
b_71 = sum(x*y for x,y in zip(xc_71, ys_71)) / sum(x**2 for x in xc_71) # 42.5
f2027 = a_71 + b_71 * (2027 - 2021) # 761
syn_bank.append(make_syn(
    "SYN-CH7-Q01", 7, "Zero-Sum Coded Least-Squares Trend Line & Forecasting", "Medium",
    "An energy company records annual electricity demand (in GWh) over five consecutive years:<br><table class='data-table'><thead><tr><th>Year</th><td>$2019$</td><td>$2020$</td><td>$2021$</td><td>$2022$</td><td>$2023$</td></tr></thead><tbody><tr><th>Demand ($y$)</th><td>$420$</td><td>$465$</td><td>$510$</td><td>$540$</td><td>$595$</td></tr></tbody></table>Estimate the demand for <strong>$2027$</strong> using the least-squares long-term trend line with <strong>$2021$ as the year of origin</strong>.",
    None,
    [
        ("$761.0\\text{ GWh}$", True, "Correct! With $2021$ as origin ($x = -2, -1, 0, 1, 2$), $a = \\bar{y} = 506.0$ and $b = \\frac{425}{10} = 42.5$. At $2027$ ($x = 6$), $\\hat{y} = 506.0 + 42.5(6) = 761.0\\text{ GWh}$."),
        ("$676.0\\text{ GWh}$", False, "Trap: Substituted $x = 4$ (years after $2023$) instead of $x = 2027 - 2021 = 6$."),
        ("$718.5\\text{ GWh}$", False, "Trap: Used $x = 5$ (counted $5$ periods from $2022$) instead of $x = 6$."),
        ("$591.0\\text{ GWh}$", False, "Trap: Divided $\\sum xy = 425$ by $n = 5$ ($b = 85$) or miscomputed $\\sum x^2$ and evaluated at $x = 1$."),
        ("$846.0\\text{ GWh}$", False, "Trap: Used $b = \\frac{425}{5} = 85$? No, $506 + 85(4) = 846$ (divided $\\sum xy$ by $n=5$ instead of $\\sum x^2 = 10$ and used $x=4$).")
    ],
    [
        "Code time with $2021$ as origin ($x = \\text{Year} - 2021$), giving $x = -2, -1, 0, 1, 2$ so that $\\sum x = 0$.",
        "Since $\\sum x = 0$, $a = \\bar{y} = \\frac{420 + 465 + 510 + 540 + 595}{5} = \\frac{2\\,530}{5} = 506.0$.",
        "Compute $\\sum xy = (-2)(420) + (-1)(465) + 0(510) + 1(540) + 2(595) = 425$ and $\\sum x^2 = 4 + 1 + 0 + 1 + 4 = 10$.",
        "Slope: $b = \\frac{\\sum xy}{\\sum x^2} = \\frac{425}{10} = 42.5$, giving trend line $\\hat{y} = 506.0 + 42.5x$.",
        "For $2027$, $x = 2027 - 2021 = 6$: $$\\hat{y}_{2027} = 506.0 + 42.5(6) = 761.0\\text{ GWh}$$"
    ],
    "\\sum x = 0 \\implies a = \\bar{y}, \\quad b = \\frac{\\sum xy}{\\sum x^2}, \\quad \\hat{y} = a + bx"
))

# Q02: Time-Series Components & Models (2026 Q18 exact setup!)
syn_bank.append(make_syn(
    "SYN-CH7-Q02", 7, "Time-Series Movement Components & Moving Average Properties", "Easy",
    "Consider the following statements regarding time-series analysis and indicate which statement(s) is/are <strong>correct</strong>:<br>i. Seasonal movement ($S$) refers to regular, repeating monthly or quarterly patterns within each year.<br>ii. Cyclic movement ($C$) represents long-term wave-like swings around the long-term trend, often tied to business cycles.<br>iii. Increasing the window length of a moving average (e.g., from $3$-year to $5$-year) retains more observations at the ends of the series.<br>iv. Irregular variation ($I$) captures unpredictable, random shocks such as strikes, droughts, or floods.<br><br>Which of the statement(s) above is/are <strong>correct</strong>?",
    None,
    [
        ("i, ii and iv", True, "Correct! Seasonal movement repeats intra-year (i true), cyclic movement reflects multi-year swings around the trend (ii true), and irregular variation captures random shocks (iv true). Moving averages of larger width *lose more* end observations (2 vs 1 on each end), so iii is false."),
        ("i and ii", False, "Trap: Omits statement iv, which correctly defines irregular (random) variation."),
        ("i, ii and iii", False, "Trap: Statement iii is false — a $5$-year moving average loses $2$ values at each end ($4$ total), whereas a $3$-year moving average loses $1$ at each end ($2$ total)."),
        ("ii and iv", False, "Trap: Omits statement i, which accurately describes seasonal variation."),
        ("i and iv", False, "Trap: Omits statement ii, which accurately describes cyclic movement.")
    ],
    [
        "Statement i: Seasonal variation consists of predictable intra-year fluctuations occurring monthly or quarterly. True.",
        "Statement ii: Cyclic movement consists of multi-year expansions and contractions around the long-term trend. True.",
        "Statement iii: A $k$-period moving average loses $(k-1)/2$ observations at both the start and end; a larger $k$ loses *more* observations (though it smooths irregular noise better). False.",
        "Statement iv: Irregular variation represents unpredictable, non-systematic events. True.",
        "Therefore, statements i, ii and iv are correct."
    ],
    "Y_t = L + C + S + I \\quad \\text{or} \\quad Y_t = L \\times C \\times S \\times I"
))

# Q03: 3-Year Moving Average & Back-Solving Missing Value (2026 Q20 + CT4 logic)
# Values: 2020: 140, 2021: 175, 2022: ?, 2023: 205, 2024: 230
# 3-yr MA for 2021 is 165 -> (140 + 175 + y2022)/3 = 165 -> 315 + y2022 = 495 -> y2022 = 180!
# Then 3-yr MA for 2023 = (180 + 205 + 230)/3 = 615/3 = 205.00!
syn_bank.append(make_syn(
    "SYN-CH7-Q03", 7, "Three-Year Moving Averages & Back-Solving Missing Observations", "Medium",
    "A bakery records annual revenue (in thousand rand) from $2020$ to $2024$, with one missing observation for $2022$:<br><table class='data-table'><thead><tr><th>Year</th><td>$2020$</td><td>$2021$</td><td>$2022$</td><td>$2023$</td><td>$2024$</td></tr></thead><tbody><tr><th>Revenue ($y$)</th><td>$140$</td><td>$175$</td><td><code>?</code></td><td>$205$</td><td>$230$</td></tr></tbody></table>If the <strong>$3$-year moving average</strong> corresponding to $2021$ is $165.00$, what are the missing revenue for $2022$ and the $3$-year moving average corresponding to $2023$?",
    None,
    [
        ("$y_{2022} = 180$ and $\\text{MA}_{2023} = 205.00$", True, "Correct! $\\frac{140 + 175 + y_{2022}}{3} = 165 \\implies y_{2022} = 495 - 315 = 180$. Then $\\text{MA}_{2023} = \\frac{180 + 205 + 230}{3} = 205.00$."),
        ("$y_{2022} = 190$ and $\\text{MA}_{2023} = 208.33$", False, "Trap: Used $\\text{MA}_{2021}$ as the average of $(175, y_{2022}, 205)$? Wait: $\\frac{175+y+205}{3}=165$ gives $115$; $190$ comes from taking $\\frac{175+205}{2}=190$ instead of using $\\text{MA}_{2021}=165$."),
        ("$y_{2022} = 180$ and $\\text{MA}_{2023} = 195.00$", False, "Trap: Correctly solved $y_{2022} = 180$, then computed the average of $2021\\text{--}2023$ ($186.67$) or $(175+205+215)/3$."),
        ("$y_{2022} = 165$ and $\\text{MA}_{2023} = 200.00$", False, "Trap: Assumed the missing value equals the moving average $165$, giving $\\frac{165+205+230}{3} = 200.00$."),
        ("$y_{2022} = 157.5$ and $\\text{MA}_{2023} = 197.50$", False, "Trap: Averaged $2020$ and $2021$ ($\\frac{140+175}{2} = 157.5$) instead of solving the $3$-year moving average equation.")
    ],
    [
        "Set up the centered $3$-year moving average for $2021$: $$\\text{MA}_{2021} = \\frac{y_{2020} + y_{2021} + y_{2022}}{3} = \\frac{140 + 175 + y_{2022}}{3} = 165$$",
        "Solve for $y_{2022}$: $$315 + y_{2022} = 3(165) = 495 \\implies y_{2022} = 180$$",
        "Compute the $3$-year moving average centered at $2023$: $$\\text{MA}_{2023} = \\frac{y_{2022} + y_{2023} + y_{2024}}{3} = \\frac{180 + 205 + 230}{3} = \\frac{615}{3} = 205.00$$"
    ],
    "\\text{MA}_t^{(3)} = \\frac{y_{t-1} + y_t + y_{t+1}}{3}"
))

# --- CH 8 (Replace Q01-Q02, add Q03-Q06) ---
# Q01 (REPLACEMENT): Continuous RV PDF Properties (2026 Q21 exact logic!)
syn_bank.append(make_syn(
    "SYN-CH8-Q01", 8, "Continuous Random Variables & Probability Density Functions", "Medium",
    "Let $X$ be a continuous random variable with probability density function $f(x)$. Consider the following statements:<br>i. $P(X = c) = 0$ for every specific real number $c$.<br>ii. $P(a \\le X \\le b) = P(a < X < b)$ for any $a < b$.<br>iii. $P(a \\le X \\le b) = f(b) - f(a)$ for any $a < b$.<br>iv. The height $f(x)$ at a specific point $x$ equals $P(X = x)$.<br><br>Which of the statement(s) above is/are <strong>incorrect</strong>?",
    None,
    [
        ("iii and iv", True, "Correct! For a continuous PDF $f(x)$, $P(a \\le X \\le b)$ is the *area* $\\int_a^b f(x)\\,dx = F(b) - F(a)$, NOT $f(b) - f(a)$ (iii is false), and $f(x)$ is density height, NOT $P(X=x)=0$ (iv is false)."),
        ("i and ii", False, "Trap: Both i and ii are true properties of continuous random variables; you were asked for the *incorrect* statements."),
        ("Only iii", False, "Trap: Statement iv is also incorrect because $f(x)$ is a probability *density*, whereas $P(X = x) = 0$."),
        ("Only iv", False, "Trap: Statement iii is also incorrect because $f(b) - f(a)$ confuses the density $f(x)$ with the cumulative distribution function $F(x)$."),
        ("ii and iii", False, "Trap: Statement ii is true ($P(X=a)=P(X=b)=0$), while iv is incorrect.")
    ],
    [
        "Statement i: For any continuous random variable, the probability at a single exact point (zero width) is $0$. Correct.",
        "Statement ii: Because $P(X = a) = P(X = b) = 0$, including or excluding the endpoints does not change the interval probability. Correct.",
        "Statement iii: Probability over $[a, b]$ is the area under the curve $f(x)$, which equals $F(b) - F(a)$ (using the CDF $F$), NOT $f(b) - f(a)$. Incorrect.",
        "Statement iv: $f(x)$ is the density height (which can even exceed $1$), not the point probability $P(X = x) = 0$. Incorrect.",
        "Therefore, statements iii and iv are incorrect."
    ],
    "P(X = x) = 0, \\quad P(a \\le X \\le b) = P(a < X < b) = \\text{Area under } f(x)"
))

# Q02 (REPLACEMENT): Relative Frequency Histogram Probability (2026 Q22 exact logic + 720x420 SVG!)
bins_82 = [(0, 10, 0.14), (10, 20, 0.31), (20, 30, 0.37), (30, 40, 0.18)] # sum = 1.00
svg_ch8_hist = make_svg_rel_hist(
    "Relative Frequency Histogram of Commute Times",
    "Sample of n = 200 commuters (minor gridlines: 0.01)",
    "Daily commute time (minutes)", bins_82, y_max=0.40
)
# P(10 <= X < 30) = 0.31 + 0.37 = 0.68! Or P(X >= 20) = 0.37 + 0.18 = 0.55! Let's ask P(X >= 20) = 0.55 or P(10 <= X < 30) = 0.68. Let's ask P(10 <= X < 30) = 0.68
syn_bank.append(make_syn(
    "SYN-CH8-Q02", 8, "Reading Probabilities from a Relative Frequency Histogram", "Easy",
    "A continuous random variable $X$ represents the daily commute time (in minutes) of $200$ employees, summarised in the relative frequency histogram below. What is the probability that a randomly selected employee has a commute time of <strong>at least $10$ minutes but less than $30$ minutes</strong>?",
    svg_ch8_hist,
    [
        ("$0.68$", True, "Correct! From the histogram, $P(10 \\le X < 20) = 0.31$ and $P(20 \\le X < 30) = 0.37$, so $P(10 \\le X < 30) = 0.31 + 0.37 = 0.68$."),
        ("$0.55$", False, "Trap: Added the last two bars $[20; 30)$ and $[30; 40)$ ($0.37 + 0.18 = 0.55$, which is $P(X \\ge 20)$)."),
        ("$0.45$", False, "Trap: Added the first two bars $[0; 10)$ and $[10; 20)$ ($0.14 + 0.31 = 0.45$, which is $P(X < 20)$)."),
        ("$0.82$", False, "Trap: Computed $1 - 0.18 = 0.82$ ($P(X < 30)$), forgetting to exclude $[0; 10)$."),
        ("$0.32$", False, "Trap: Reported the complement $1 - 0.68 = 0.32$ instead of $P(10 \\le X < 30)$.")
    ],
    [
        "Read the relative frequencies (bar heights) for each interval: $[0; 10) = 0.14$, $[10; 20) = 0.31$, $[20; 30) = 0.37$, $[30; 40) = 0.18$ (check: $0.14 + 0.31 + 0.37 + 0.18 = 1.00$).",
        "Sum the bars covering $[10; 30)$: $$P(10 \\le X < 30) = 0.31 + 0.37 = 0.68$$"
    ],
    "P(a \\le X < b) = \\sum_{\\text{bins in } [a, b)} \\text{Relative Frequency}"
))

# Q03: Basic Probability Rules (Mutually Exclusive vs Independent, Union & Conditional)
# Let P(A)=0.40, P(B)=0.30. If A and B are independent: P(A and B)=0.12, P(A or B)=0.40+0.30-0.12=0.58.
# If mutually exclusive: P(A and B)=0, P(A or B)=0.70.
syn_bank.append(make_syn(
    "SYN-CH8-Q03", 8, "Addition Rule, Independence & Mutually Exclusive Events", "Medium",
    "Suppose two events $A$ and $B$ have probabilities $P(A) = 0.40$ and $P(B) = 0.30$. Consider the following statements:<br>i. If $A$ and $B$ are mutually exclusive, then $P(A \\cup B) = 0.70$.<br>ii. If $A$ and $B$ are independent, then $P(A \\cap B) = 0.12$ and $P(A \\cup B) = 0.58$.<br>iii. If $A$ and $B$ are mutually exclusive, they must also be independent.<br>iv. If $A$ and $B$ are independent, then $P(A \\mid B) = 0.40$.<br><br>Which of the statement(s) above is/are <strong>correct</strong>?",
    None,
    [
        ("i, ii and iv", True, "Correct! Mutually exclusive means $P(A \\cap B)=0 \\implies P(A \\cup B)=0.70$ (i true). Independence means $P(A \\cap B)=0.40(0.30)=0.12$, $P(A \\cup B)=0.58$ (ii true), and $P(A \\mid B)=P(A)=0.40$ (iv true). Mutually exclusive positive-probability events are dependent (iii false)."),
        ("i and ii", False, "Trap: Omits statement iv, which is the defining property $P(A \\mid B) = P(A)$ of independent events."),
        ("i, ii and iii", False, "Trap: Statement iii is false — if $A$ and $B$ are mutually exclusive with $P(A), P(B) > 0$, then $P(A \\cap B) = 0 \\neq P(A)P(B) = 0.12$."),
        ("ii and iv", False, "Trap: Omits statement i, which correctly applies the addition rule for mutually exclusive events."),
        ("i and iii", False, "Trap: Misidentifies mutually exclusive events as independent and omits ii and iv.")
    ],
    [
        "Statement i: For mutually exclusive events, $P(A \\cap B) = 0$, so $P(A \\cup B) = 0.40 + 0.30 = 0.70$. True.",
        "Statement ii: For independent events, $P(A \\cap B) = P(A)P(B) = 0.40 \\times 0.30 = 0.12$, and $P(A \\cup B) = 0.40 + 0.30 - 0.12 = 0.58$. True.",
        "Statement iii: Since $P(A \\cap B) = 0 \\neq 0.12$, mutually exclusive events with non-zero probabilities are *not* independent (knowing $B$ occurred guarantees $A$ did not). False.",
        "Statement iv: Independence implies $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = P(A) = 0.40$. True.",
        "Thus i, ii and iv are correct."
    ],
    "P(A \\cup B) = P(A) + P(B) - P(A \\cap B)"
))

# Q04: Normal Distribution Interval Probability with Variance Trap (2026 Q23 style)
# X ~ N(mu=180, sigma^2=144) -> sigma=12. Find P(165 < X < 198).
# z1 = (165-180)/12 = -1.25 -> 0.1056
# z2 = (198-180)/12 = +1.50 -> 0.9332
# P = 0.9332 - 0.1056 = 0.8276
# Traps:
# - using var=144: z1=-0.10, z2=+0.13 -> 0.5517 - 0.4602 = 0.0915
# - 1 - 0.8276 = 0.1724
# - P(Z < 1.50) = 0.9332
# - P(Z > -1.25) = 0.8944
p84 = z_tbl(1.50) - z_tbl(-1.25) # 0.9332 - 0.1056 = 0.8276
p84_var_trap = z_tbl(18/144) - z_tbl(-15/144) # 0.5517 - 0.4602 = 0.0915
syn_bank.append(make_syn(
    "SYN-CH8-Q04", 8, "Normal Distribution Probability & Variance Standardisation Trap", "Easy",
    "The systolic blood pressure $X$ (in mmHg) of adult athletes is normally distributed with a mean of $180$? Wait—let's use a realistic context: The completion time $X$ (in minutes) of a standardized logistics task is normally distributed with a mean of $180$ minutes and a <strong>variance of $144\\text{ min}^2$</strong>. What is the probability that a randomly selected task takes between $165$ and $198$ minutes?",
    None,
    [
        (f"{p84:.4f}", True, f"Correct! Taking $\\sigma = \\sqrt{{144}} = 12$, $z_1 = -1.25$ ($0.1056$) and $z_2 = +1.50$ ($0.9332$), so $P = 0.9332 - 0.1056 = {p84:.4f}$."),
        (f"{p84_var_trap:.4f}", False, "Trap: Divided by the variance $\\sigma^2 = 144$ instead of taking $\\sigma = \\sqrt{144} = 12$."),
        (f"{1 - p84:.4f}", False, "Trap: Computed the two-tail probability outside $(165; 198)$ instead of the interior interval."),
        (f"{z_tbl(1.50):.4f}", False, "Trap: Reported $P(X < 198) = 0.9332$ without subtracting $P(X < 165) = 0.1056$."),
        (f"{1 - z_tbl(-1.25):.4f}", False, "Trap: Reported $P(X > 165) = 0.8944$ without subtracting the upper tail above $198$.")
    ],
    [
        "Extract $\\mu = 180$ and convert variance $\\sigma^2 = 144$ to standard deviation $\\sigma = \\sqrt{144} = 12$.",
        "Standardise both endpoints: $$z_1 = \\frac{165 - 180}{12} = -1.25, \\qquad z_2 = \\frac{198 - 180}{12} = +1.50$$",
        "Look up cumulative probabilities in the Standard Normal table: $P(Z \\le 1.50) = 0.9332$ and $P(Z \\le -1.25) = 0.1056$.",
        "Subtract: $$P(165 < X < 198) = 0.9332 - 0.1056 = 0.8276$$"
    ],
    "Z = \\frac{X - \\mu}{\\sigma}, \\quad \\sigma = \\sqrt{\\sigma^2}"
))

# Fix Q04 stem typo ("180? Wait—let's use a realistic context:") right here!
syn_bank[-1]["stem"] = "The completion time $X$ (in minutes) of a standardized logistics audit is normally distributed with a mean of $180$ minutes and a <strong>variance of $144\\text{ min}^2$</strong>. What is the probability that a randomly selected audit takes between $165$ and $198$ minutes?"

# Q05: Inverse Normal Quantile: Adjusting Mean mu (2026 Q24 exact logic!)
# Bottle fill X ~ N(mu, sigma^2=36) -> sigma=6.
# At most 2.5% of individual bottles contain less than 488.24 ml -> z = -1.96
# Wait: (488.24 - mu)/6 = -1.96 -> mu = 488.24 + 1.96*6 = 488.24 + 11.76 = 500.00!
# Or at most 5% (0.0495 or 0.0505) or 1% (-2.33): let's use 1% so exact Z=-2.33 (0.0099 closest to 0.01 in photo_16)!
# Let cutoff = 486 ml, variance = 36 -> sigma = 6 -> mu = 486 + 2.33*6 = 486 + 13.98 = 499.98 ml (or cutoff=480, sigma=5 -> 480 + 2.33*5 = 491.65 ml)
mu_85 = 480 + 2.33 * 5 # 491.65
syn_bank.append(make_syn(
    "SYN-CH8-Q05", 8, "Inverse Normal Distribution: Adjusting Mean for Target Tail Probability", "Medium",
    "A bottling machine dispenses juice with a normally distributed volume having a fixed <strong>variance of $25\\text{ ml}^2$</strong>. What is the lowest mean volume $\\mu$ to which the machine can be set so that <strong>at most $1\\%$</strong> of individual bottles contain less than $480\\text{ ml}$?",
    None,
    [
        ("$491.65\\text{ ml}$", True, "Correct! From the negative Standard Normal table, $P(Z \\le -2.33) = 0.0099 \\approx 0.01$. With $\\sigma = \\sqrt{25} = 5$, $\\frac{480 - \\mu}{5} = -2.33 \\implies \\mu = 480 + 2.33(5) = 491.65\\text{ ml}$."),
        ("$468.35\\text{ ml}$", False, "Trap: Used $+2.33$ instead of $-2.33$ ($480 - 2.33(5) = 468.35$), placing $99\\%$ rather than $1\\%$ below $480\\text{ ml}$."),
        ("$538.25\\text{ ml}$", False, "Trap: Multiplied $z = 2.33$ by the variance $\\sigma^2 = 25$ instead of the standard deviation $\\sigma = 5$."),
        ("$488.20\\text{ ml}$", False, "Trap: Used the $5\\%$ quantile $z = -1.64$ ($480 + 1.64(5) = 488.20$) instead of the $1\\%$ quantile $z = -2.33$."),
        ("$492.90\\text{ ml}$", False, "Trap: Used $z = -2.58$ (two-tailed $1\\%$ critical value) instead of the one-tailed $1\\%$ quantile $z = -2.33$.")
    ],
    [
        "Extract $\\sigma = \\sqrt{25} = 5\\text{ ml}$. We require $P(X < 480) \\le 0.01$.",
        "From the Standard Normal table, the closest entry to $0.0100$ is $0.0099$ at $z = -2.33$.",
        "Solve the standardisation equation for $\\mu$: $$\\frac{480 - \\mu}{5} = -2.33 \\implies \\mu = 480 + 2.33(5) = 491.65\\text{ ml}$$"
    ],
    "z = \\frac{x - \\mu}{\\sigma} \\implies \\mu = x - z\\sigma"
))

# Q06: CLT Sampling Distribution of X_bar (2026 Q23 exact logic + 720x420 Normal SVG!)
# X ~ N(mu=500, var=100 -> sigma=10), sample n=25 -> SE = 10/5 = 2.
# Find P(497 <= X_bar <= 503.5): z1 = -1.50 (0.0668), z2 = +1.75 (0.9599) -> P = 0.9599 - 0.0668 = 0.8931!
svg_ch8_clt = make_svg_normal(
    "Sampling Distribution of X̄ ~ N(500, 2²)",
    "Shaded region: P(497 ≤ X̄ ≤ 503.5) with SE = σ/√n = 2",
    500, 2, -1.50, 1.75, 497, 503.5, "Sample mean X̄ (grams)"
)
p86 = z_tbl(1.75) - z_tbl(-1.50) # 0.9599 - 0.0668 = 0.8931
p86_nose = z_tbl(3.5/10) - z_tbl(-3.0/10) # z=-0.30 (0.3821), z=+0.35 (0.6368) -> 0.2547
syn_bank.append(make_syn(
    "SYN-CH8-Q06", 8, "Central Limit Theorem: Sampling Distribution of the Mean", "Medium",
    "The net weight of coffee bags filled by a packaging line is normally distributed with mean $\\mu = 500\\text{ g}$ and variance $\\sigma^2 = 100\\text{ g}^2$. A random sample of $n = 25$ bags is weighed (illustrated below). What is the probability that the <strong>sample mean weight $\\bar{X}$</strong> lies between $497\\text{ g}$ and $503.5\\text{ g}$?",
    svg_ch8_clt,
    [
        (f"{p86:.4f}", True, f"Correct! $\\sigma_{{\\bar{{X}}}} = \\frac{{\\sqrt{{100}}}}{{\\sqrt{{25}}}} = 2$, giving $z_1 = -1.50$ ($0.0668$) and $z_2 = +1.75$ ($0.9599$), so $P = 0.9599 - 0.0668 = {p86:.4f}$."),
        (f"{p86_nose:.4f}", False, "Trap: Forgot to divide $\\sigma = 10$ by $\\sqrt{n} = 5$ (computed probabilities for a single bag $X$ rather than $\\bar{X}$)."),
        ("0.1069", False, "Trap: Computed $1 - 0.8931 = 0.1069$ (the unshaded outer tails instead of the shaded interior)."),
        ("0.8931", False, "placeholder"), # wait, avoid duplicate! Let's compute distinct distractor: e.g. using SE = 100/25 = 4 -> z1=-0.75 (0.2266), z2=+0.88 (0.8106) -> 0.5840!
        ("0.0267", False, "Trap: Divided by $n = 25$ instead of $\\sqrt{n} = 5$ (or used $\\sigma^2/n = 4$ as $\\sigma_{\\bar{X}}$).")
    ],
    [
        "Compute the population standard deviation $\\sigma = \\sqrt{100} = 10\\text{ g}$ and standard error of $\\bar{X}$: $$\\sigma_{\\bar{X}} = \\frac{\\sigma}{\\sqrt{n}} = \\frac{10}{\\sqrt{25}} = 2\\text{ g}$$",
        "Standardise the bounds: $$z_1 = \\frac{497 - 500}{2} = -1.50, \\qquad z_2 = \\frac{503.5 - 500}{2} = +1.75$$",
        "Look up cumulative probabilities: $P(Z \\le 1.75) = 0.9599$ and $P(Z \\le -1.50) = 0.0668$.",
        "Subtract: $$P(497 \\le \\bar{X} \\le 503.5) = 0.9599 - 0.0668 = 0.8931$$"
    ],
    "\\bar{X} \\sim N\\left(\\mu,\\; \\frac{\\sigma^2}{n}\\right), \\quad Z = \\frac{\\bar{X} - \\mu}{\\sigma / \\sqrt{n}}"
))
# Replace the placeholder distractor in SYN-CH8-Q06 with exact SE=4 trap (0.5840) and SE=10/25=0.4 trap -> z=-7.5,+8.75 -> 1.0000:
p86_se4 = z_tbl(3.5/4) - z_tbl(-3.0/4) # z1=-0.75(0.2266), z2=0.88(0.8106) -> 0.5840
p86_right = z_tbl(1.75) # 0.9599
syn_bank[-1]["options"][3]["text"] = f"{p86_se4:.4f}"
syn_bank[-1]["options"][3]["distractorReason"] = "Trap: Used $\\sigma^2/n = 100/25 = 4$ directly as the standard error instead of taking its square root $\\sqrt{4} = 2$."
syn_bank[-1]["options"][4]["text"] = f"{p86_right:.4f}"
syn_bank[-1]["options"][4]["distractorReason"] = "Trap: Reported $P(\\bar{X} \\le 503.5) = 0.9599$ without subtracting $P(\\bar{X} \\le 497) = 0.0668$."
# Add $ around numbers for consistency:
for o in syn_bank[-1]["options"]:
    if not o["text"].startswith("$"):
        o["text"] = f"${o['text']}$"

# --- CH 9 (Replace Q01, add Q02-Q04) ---
# Q01 (REPLACEMENT): Reverse-solve s from 95% CI (2026 Q27 exact logic!)
# 95% CI (z = 1.96 exact in Z-table!) based on n=100 is [61.08; 68.92]
# ME = (68.92 - 61.08)/2 = 3.92 -> 1.96 * s / 10 = 3.92 -> s = 3.92 * 10 / 1.96 = 20.00!
syn_bank.append(make_syn(
    "SYN-CH9-Q01", 9, "Reverse-Solving Sample Standard Deviation from a Confidence Interval", "Medium",
    "A $95\\%$ confidence interval for the population mean $\\mu$, based on a random sample of $n = 100$ observations, is $[61.08;\\; 68.92]$. Calculate the sample standard deviation $s$.",
    None,
    [
        ("$20.00$", True, "Correct! The margin of error is $E = \\frac{68.92 - 61.08}{2} = 3.92$. With $Z(0.025) = 1.96$ and $\\sqrt{n} = 10$, $s = \\frac{3.92 \\times 10}{1.96} = 20.00$."),
        ("$2.00$", False, "Trap: Forgot to multiply by $\\sqrt{n} = 10$ (reported the standard error $s/\\sqrt{n} = 2.00$ instead of $s$)."),
        ("$3.92$", False, "Trap: Reported the margin of error $E = 3.92$ instead of solving $E = Z(\\alpha/2)\\frac{s}{\\sqrt{n}}$ for $s$."),
        ("$40.00$", False, "Trap: Used the full interval width ($68.92 - 61.08 = 7.84$) instead of the half-width ($E = 3.92$)."),
        ("$23.90$", False, "Trap: Used the $90\\%$ critical value $Z = 1.64$ instead of $Z = 1.96$ for a $95\\%$ interval.")
    ],
    [
        "Find the margin of error (half-width of the confidence interval): $$E = \\frac{68.92 - 61.08}{2} = 3.92$$",
        "For a $95\\%$ confidence level, $\\alpha = 0.05 \\implies \\alpha/2 = 0.025$, giving $Z(0.025) = 1.96$ from the Standard Normal table.",
        "Solve $E = Z(\\alpha/2)\\frac{s}{\\sqrt{n}}$ for $s$ with $n = 100$ ($\\sqrt{n} = 10$): $$3.92 = 1.96 \\times \\frac{s}{10} \\implies s = \\frac{3.92 \\times 10}{1.96} = 20.00$$"
    ],
    "\\left[\\bar{X} - Z\\left(\\frac{\\alpha}{2}\\right)\\frac{S}{\\sqrt{n}};\\; \\bar{X} + Z\\left(\\frac{\\alpha}{2}\\right)\\frac{S}{\\sqrt{n}}\\right]"
))

# Q02: Properties of Estimators (2026 Q25 exact setup!)
syn_bank.append(make_syn(
    "SYN-CH9-Q02", 9, "Properties of Point Estimators (Unbiasedness, Efficiency, Consistency & SE)", "Medium",
    "Consider the following statements about point estimators:<br>i. An estimator $\\hat{\\theta}$ is unbiased if $E(\\hat{\\theta}) = \\theta$ for any sample size.<br>ii. An estimator is consistent if its bias equals zero for every fixed sample size $n$.<br>iii. Among all unbiased estimators of a parameter, the one with the smallest variance (standard error) is called the most efficient estimator.<br>iv. The estimated standard error of the sample proportion $\\hat{P}$ is $\\sqrt{\\pi(1 - \\pi)/n}$.<br><br>Which of the statement(s) above is/are <strong>incorrect</strong>?",
    None,
    [
        ("ii and iv", True, "Correct! Consistency is a *large-sample* ($n \\to \\infty$) property where the estimator converges to $\\theta$ (bias $=0$ at fixed $n$ defines *unbiasedness*, so ii is false); and the *estimated* standard error of $\\hat{P}$ substitutes $\\hat{P}$ for unknown $\\pi$: $\\sqrt{\\hat{P}(1-\\hat{P})/n}$ (so iv is false)."),
        ("i and iii", False, "Trap: Both i and iii are correct definitions of unbiasedness and efficiency; the question asks for the *incorrect* statements."),
        ("ii and iii", False, "Trap: Statement iii correctly defines efficiency, while iv is incorrect."),
        ("i and iv", False, "Trap: Statement i correctly defines unbiasedness, while ii is incorrect."),
        ("Only iv", False, "Trap: Statement ii is also incorrect because it confuses consistency with unbiasedness.")
    ],
    [
        "Statement i: Unbiasedness means the expected value of the estimator equals the true parameter: $E(\\hat{\\theta}) = \\theta$. Correct.",
        "Statement ii: Having zero bias for any sample size is *unbiasedness*, whereas *consistency* requires the estimator's variance/error to shrink to $0$ as $n \\to \\infty$. Incorrect.",
        "Statement iii: Efficiency compares unbiased estimators and selects the one with minimum variance/standard error. Correct.",
        "Statement iv: $\\sqrt{\\pi(1-\\pi)/n}$ is the *true* standard error (which depends on unknown $\\pi$); the *estimated* standard error replaces $\\pi$ with $\\hat{P}$, giving $\\sqrt{\\hat{P}(1-\\hat{P})/n}$. Incorrect.",
        "Therefore, statements ii and iv are incorrect."
    ],
    "SE(\\bar{X}) = \\frac{\\sigma}{\\sqrt{n}}, \\quad \\widehat{SE}(\\hat{P}) = \\sqrt{\\frac{\\hat{P}(1 - \\hat{P})}{n}}"
))

# Q03: 95% CI for Population Proportion with Complement Wording ("did NOT..." Trap, 2026 Q26 logic!)
# n=500, "did NOT renew" = 320 -> renewed = 180 -> p_hat = 180/500 = 0.36
# SE = sqrt(0.36*0.64/500) = sqrt(0.0004608) = 0.021466 -> 1.96 * SE = 0.04207 -> 0.0421
# CI: [0.3179; 0.4021]
ph_93 = 180/500
se_93 = math.sqrt(ph_93*(1-ph_93)/500)
me95_93 = 1.96 * se_93
me90_93 = 1.64 * se_93
me99_93 = 2.58 * se_93
syn_bank.append(make_syn(
    "SYN-CH9-Q03", 9, "Confidence Interval for Population Proportion (Complement Trap)", "Medium",
    "In a random sample of $500$ gym members, $320$ members <strong>did not</strong> renew their annual membership. Calculate a $95\\%$ confidence interval for the population proportion of members who <strong>renewed</strong> their membership.",
    None,
    [
        (f"$[{ph_93 - me95_93:.4f};\\; {ph_93 + me95_93:.4f}]$", True, f"Correct! The number who renewed is $500 - 320 = 180$, so $\\hat{{p}} = \\frac{{180}}{{500}} = 0.36$. With $Z = 1.96$, $0.36 \\pm 1.96\\sqrt{{\\frac{{0.36(0.64)}}{{500}}}} = [{ph_93 - me95_93:.4f};\\; {ph_93 + me95_93:.4f}]$."),
        (f"$[{0.64 - me95_93:.4f};\\; {0.64 + me95_93:.4f}]$", False, "Trap: Used $\\hat{p} = \\frac{320}{500} = 0.64$ (did NOT renew) instead of the complement $\\hat{p} = 0.36$ (renewed)."),
        (f"$[{ph_93 - me90_93:.4f};\\; {ph_93 + me90_93:.4f}]$", False, "Trap: Used the $90\\%$ critical value $Z = 1.64$ instead of $Z = 1.96$ for a $95\\%$ confidence interval."),
        (f"$[{ph_93 - me99_93:.4f};\\; {ph_93 + me99_93:.4f}]$", False, "Trap: Used the $99\\%$ critical value $Z = 2.58$ instead of $Z = 1.96$."),
        (f"$[{ph_93 - 1.96*(ph_93*(1-ph_93)/500):.4f};\\; {ph_93 + 1.96*(ph_93*(1-ph_93)/500):.4f}]$", False, "Trap: Forgot to take the square root of $\\frac{\\hat{p}(1-\\hat{p})}{n}$ when computing the standard error.")
    ],
    [
        "Identify the event of interest (renewed): $x = 500 - 320 = 180$, so $\\hat{p} = \\frac{180}{500} = 0.36$.",
        "Compute the estimated standard error: $$\\widehat{SE}(\\hat{P}) = \\sqrt{\\frac{0.36(1 - 0.36)}{500}} = 0.021466$$",
        "For $95\\%$ confidence, $Z(0.025) = 1.96$: $$0.36 \\pm 1.96(0.021466) = 0.36 \\pm 0.0421 = [0.3179;\\; 0.4021]$$"
    ],
    "\\left[\\hat{P} - Z\\left(\\frac{\\alpha}{2}\\right)\\sqrt{\\frac{\\hat{P}(1-\\hat{P})}{n}};\\; \\hat{P} + Z\\left(\\frac{\\alpha}{2}\\right)\\sqrt{\\frac{\\hat{P}(1-\\hat{P})}{n}}\\right]"
))

# Q04: Confidence Interval Width & Interpretation (i..iv setup)
syn_bank.append(make_syn(
    "SYN-CH9-Q04", 9, "Confidence Interval Width Factors & Interpretation", "Easy",
    "A $95\\%$ confidence interval for a population mean $\\mu$ is calculated from a random sample of size $n = 64$ as $[42.5;\\; 49.5]$. Consider the following statements:<br>i. Keeping $n = 64$ fixed, a $99\\%$ confidence interval from the same data will be wider than $[42.5;\\; 49.5]$.<br>ii. Increasing the sample size to $n = 256$ (with the same $s$ and $95\\%$ confidence level) will halve the width of the confidence interval.<br>iii. There is a $95\\%$ probability that the sample mean $\\bar{x} = 46.0$ lies between $42.5$ and $49.5$.<br>iv. If $100$ independent random samples of size $64$ are drawn, approximately $95$ of the resulting $95\\%$ confidence intervals will contain $\\mu$.<br><br>Which of the statement(s) above is/are <strong>correct</strong>?",
    None,
    [
        ("i, ii and iv", True, "Correct! Higher confidence requires a larger $Z(\\alpha/2)$ (widening the CI: i true); quadrupling $n$ doubles $\\sqrt{n}$ and halves the margin of error (ii true); and $95\\%$ refers to the long-run capture rate of the procedure across repeated samples (iv true). Statement iii is false because $\\bar{x} = 46.0$ is the midpoint of the interval and is always inside it with certainty."),
        ("i and iv", False, "Trap: Omits statement ii, which is true because margin of error is proportional to $1/\\sqrt{n}$ ($\\sqrt{256} = 2\\sqrt{64}$)."),
        ("i, ii and iii", False, "Trap: Statement iii misstates the meaning of confidence — $\\bar{x}$ is guaranteed to sit at the centre of the interval ($100\\%$), while $\\mu$ is fixed."),
        ("ii and iv", False, "Trap: Omits statement i, which correctly notes that $Z(0.005) = 2.58 > Z(0.025) = 1.96$ widens the interval."),
        ("iii and iv", False, "Trap: Includes false statement iii and omits i and ii.")
    ],
    [
        "Statement i: Raising confidence from $95\\%$ to $99\\%$ increases $Z(\\alpha/2)$ from $1.96$ to $2.58$, making the interval wider. True.",
        "Statement ii: Since $E \\propto \\frac{1}{\\sqrt{n}}$, increasing $n$ from $64$ to $256$ ($4\\times$) multiplies $\\sqrt{n}$ by $2$ and divides the width by $2$. True.",
        "Statement iii: $\\bar{x} = 46.0$ is by construction the exact midpoint of $[42.5;\\; 49.5]$; the $95\\%$ confidence level applies to the *method*, not to whether $\\bar{x}$ lies in its own interval. False.",
        "Statement iv: Standard frequentist interpretation of a $95\\%$ confidence interval across repeated sampling. True.",
        "Therefore, i, ii and iv are correct."
    ],
    "\\text{Width} = 2\\,Z\\left(\\frac{\\alpha}{2}\\right)\\frac{S}{\\sqrt{n}}"
))

# --- CH 10 (Replace Q01, add Q02-Q04) ---
# Q01 (REPLACEMENT): One-Sample Mean Z-Test with Wrong-Direction Sample Mean Trap (2026 Q30 exact logic!)
# Claim: mu = 500 g. Consumer watchdog suspects packages weigh LESS than 500 g (Ha: mu < 500).
# Sample n=64, xbar=504, s=20, alpha=0.05.
# Z = (504 - 500) / (20 / 8) = 4 / 2.5 = +1.60!
# Since Ha: mu < 500 (left-tailed), p-value = P(Z <= +1.60) = 0.9452! Do not reject H0!
# Traps: 1 - 0.9452 = 0.0548 (right tail), 2*0.0548 = 0.1096 (two-tailed), 0.9452 + Reject, 0.4452 (0.5 - 0.0548)
p101 = z_tbl(1.60) # 0.9452
p101_r = round(1 - p101, 4) # 0.0548
p101_2 = round(2 * p101_r, 4) # 0.1096
p101_half = round(p101 - 0.5, 4) # 0.4452
syn_bank.append(make_syn(
    "SYN-CH10-Q01", 10, "One-Sample Mean Z-Test: Direction-Trap p-Value & Decision", "Hard",
    "A cereal manufacturer claims that its boxes have a mean fill weight of $500\\text{ g}$. A consumer watchdog suspects that the boxes actually weigh <strong>less than</strong> $500\\text{ g}$ on average. A random sample of $64$ boxes yields a mean of $504\\text{ g}$ with a standard deviation of $20\\text{ g}$. Calculate the $p$-value and make a decision at the $5\\%$ significance level.",
    None,
    [
        (f"$p = {p101:.4f}$. Do not reject $H_0$.", True, f"Correct! $Z = \\frac{{504 - 500}}{{20/\\sqrt{{64}}}} = +1.60$. Because $H_a: \\mu < 500$ is left-tailed, $p = P(Z \\le +1.60) = {p101:.4f} > 0.05$, so do not reject $H_0$."),
        (f"$p = {p101_r:.4f}$. Do not reject $H_0$.", False, "Trap: Reported the right-tail area $P(Z \\ge 1.60) = 0.0548$ instead of the left-tail area $P(Z \\le 1.60) = 0.9452$ dictated by $H_a: \\mu < 500$."),
        (f"$p = {p101_2:.4f}$. Do not reject $H_0$.", False, "Trap: Treated a one-sided hypothesis ($H_a: \\mu < 500$) as two-tailed ($2 \\times 0.0548 = 0.1096$)."),
        (f"$p = {p101_r:.4f}$. Reject $H_0$.", False, "Trap: Both miscomputed the tail area ($0.0548$) and rejected $H_0$ even though $0.0548 > 0.05$."),
        (f"$p = {p101_half:.4f}$. Do not reject $H_0$.", False, "Trap: Computed $P(0 \\le Z \\le 1.60) = 0.4452$ instead of the full left-tail probability $P(Z \\le 1.60) = 0.9452$.")
    ],
    [
        "Formulate the hypotheses from the watchdog's suspicion ('less than $500\\text{ g}$'): $H_0: \\mu = 500$ vs. $H_a: \\mu < 500$ (left-tailed).",
        "Calculate the test statistic: $$Z = \\frac{\\bar{X} - \\mu_0}{S / \\sqrt{n}} = \\frac{504 - 500}{20 / \\sqrt{64}} = \\frac{4}{2.5} = +1.60$$",
        "Because $H_a$ is left-tailed ($<$), the $p$-value is the area to the *left* of $Z = +1.60$: $$p\\text{-value} = P(Z \\le +1.60) = 0.9452$$",
        "Compare with $\\alpha = 0.05$: since $0.9452 > 0.05$, we do not reject $H_0$ (the sample mean actually exceeded $500\\text{ g}$)."
    ],
    "Z = \\frac{\\bar{X} - \\mu_0}{S / \\sqrt{n}}, \\quad p\\text{-value} = P(Z \\le z) \\text{ for } H_a: \\mu < \\mu_0"
))

# Q02: One-Sample Proportion Hypothesis Test (Formulating H0/Ha + pi0 vs p_hat SE trap, 2026 Q28-Q29 logic)
# Claim: pi = 0.25. Researcher wants to check if differs (!= 0.25). Sample n=400, x=120 -> p_hat=0.30
# Z = (0.30 - 0.25)/sqrt(0.25*0.75/400) = 0.05 / 0.0216506 = 2.3094!
# Trap p_hat SE: 0.05 / sqrt(0.30*0.70/400) = 0.05 / 0.0229129 = 2.1822!
z102 = (0.30 - 0.25) / math.sqrt(0.25 * 0.75 / 400) # 2.3094
z102_trap = (0.30 - 0.25) / math.sqrt(0.30 * 0.70 / 400) # 2.1822
syn_bank.append(make_syn(
    "SYN-CH10-Q02", 10, "One-Sample Proportion Z-Test: Hypothesis Formulation & Null SE", "Medium",
    "An airline claims that $25\\%$ of its domestic flights experience a delay. A consumer group takes a random sample of $400$ flights and finds that $120$ were delayed, wishing to test whether the true delay proportion <strong>differs from</strong> $25\\%$. State the appropriate hypotheses and compute the test statistic $Z$.",
    None,
    [
        (f"$H_0: \\pi = 0.25,\\; H_a: \\pi \\neq 0.25$; $Z = {z102:.4f}$", True, f"Correct! Hypotheses use parameter $\\pi$ (not $\\hat{{P}}$) with two-sided $H_a: \\pi \\neq 0.25$. Using $\\pi_0 = 0.25$ in the denominator, $Z = \\frac{{0.30 - 0.25}}{{\\sqrt{{0.25(0.75)/400}}}} = {z102:.4f}$."),
        (f"$H_0: \\pi = 0.25,\\; H_a: \\pi \\neq 0.25$; $Z = {z102_trap:.4f}$", False, "Trap: Used the sample proportion $\\hat{p} = 0.30$ instead of the null proportion $\\pi_0 = 0.25$ in the standard error denominator."),
        (f"$H_0: \\hat{{P}} = 0.25,\\; H_a: \\hat{{P}} \\neq 0.25$; $Z = {z102:.4f}$", False, "Trap: Formulated the hypotheses in terms of the sample statistic $\\hat{P}$ instead of the population parameter $\\pi$."),
        (f"$H_0: \\pi = 0.25,\\; H_a: \\pi > 0.25$; $Z = {z102:.4f}$", False, "Trap: Wrote a one-sided alternative ($>$) based on $\\hat{p} = 0.30 > 0.25$, ignoring the question's 'differs from' phrasing."),
        (f"$H_0: \\pi = 0.25,\\; H_a: \\pi \\neq 0.25$; $Z = -{z102:.4f}$", False, "Trap: Reversed $\\hat{p} - \\pi_0$ to $\\pi_0 - \\hat{p}$, producing a negative test statistic.")
    ],
    [
        "Formulate the hypotheses about the population proportion $\\pi$ (never $\\hat{P}$); 'differs from $25\\%$' indicates a two-tailed test: $$H_0: \\pi = 0.25 \\quad \\text{vs.} \\quad H_a: \\pi \\neq 0.25$$",
        "Calculate $\\hat{p} = \\frac{120}{400} = 0.30$ and evaluate the test statistic using $\\pi_0 = 0.25$ under $H_0$: $$Z = \\frac{0.30 - 0.25}{\\sqrt{\\frac{0.25(0.75)}{400}}} = \\frac{0.05}{0.021651} = 2.3094$$"
    ],
    "Z = \\frac{\\hat{P} - \\pi_0}{\\sqrt{\\frac{\\pi_0(1 - \\pi_0)}{n}}}"
))

# Q03: Type I & Type II Errors + Decision Logic (i..iv setup)
syn_bank.append(make_syn(
    "SYN-CH10-Q03", 10, "Type I Error, Type II Error & Hypothesis Decision Rules", "Medium",
    "Consider the following statements regarding statistical hypothesis testing:<br>i. A Type I error occurs when a true null hypothesis $H_0$ is rejected, and its probability is $\\alpha$.<br>ii. A Type II error occurs when a false null hypothesis $H_0$ is not rejected, and its probability is $\\beta$.<br>iii. Decreasing the significance level $\\alpha$ (e.g., from $0.05$ to $0.01$) while keeping $n$ fixed also decreases $\\beta$.<br>iv. If the $p$-value is $0.028$, we reject $H_0$ at $\\alpha = 0.05$ but fail to reject $H_0$ at $\\alpha = 0.01$.<br><br>Which of the statement(s) above is/are <strong>correct</strong>?",
    None,
    [
        ("i, ii and iv", True, "Correct! Statements i and ii accurately define Type I ($\\alpha$) and Type II ($\\beta$) errors, and $0.01 < 0.028 \\le 0.05$ gives opposite decisions at $\\alpha = 0.05$ vs $0.01$ (iv true). For fixed $n$, reducing $\\alpha$ *increases* $\\beta$ (iii false)."),
        ("i and ii", False, "Trap: Omits statement iv, which correctly applies the rule 'reject $H_0$ iff $p\\text{-value} \\le \\alpha$'."),
        ("i, ii and iii", False, "Trap: Statement iii is false because $\\alpha$ and $\\beta$ trade off inversely when sample size $n$ is held constant."),
        ("ii and iv", False, "Trap: Omits statement i, which correctly defines Type I error."),
        ("i and iv", False, "Trap: Omits statement ii, which correctly defines Type II error.")
    ],
    [
        "Statement i: Type I error = rejecting $H_0$ when $H_0$ is actually true; $P(\\text{Type I error}) = \\alpha$. True.",
        "Statement ii: Type II error = failing to reject $H_0$ when $H_0$ is actually false; $P(\\text{Type II error}) = \\beta$. True.",
        "Statement iii: For a fixed sample size $n$, lowering $\\alpha$ makes it harder to reject $H_0$, which *increases* the risk $\\beta$ of failing to reject a false $H_0$. False.",
        "Statement iv: Since $0.028 \\le 0.05$ (reject at $5\\%$) and $0.028 > 0.01$ (do not reject at $1\\%$), iv is True.",
        "Hence statements i, ii and iv are correct."
    ],
    "\\alpha = P(\\text{Reject } H_0 \\mid H_0 \\text{ true}), \\quad \\beta = P(\\text{Fail to reject } H_0 \\mid H_0 \\text{ false})"
))

# Q04: Two-Tailed One-Sample Mean Z-Test p-value & Decision at alpha=0.01
# n=49, mu0=80, xbar=76.5, s=10.5 -> Z = -3.5 / (10.5/7) = -3.5 / 1.5 = -2.3333 -> -2.33!
# Two-tailed p-value = 2 * P(Z <= -2.33) = 2 * 0.0099 = 0.0198!
# At alpha = 0.01: 0.0198 > 0.01 -> Do not reject H0! (Whereas one-tailed 0.0099 < 0.01 would reject!)
p104_one = z_tbl(-2.33) # 0.0099
p104_two = round(2 * p104_one, 4) # 0.0198
syn_bank.append(make_syn(
    "SYN-CH10-Q04", 10, "Two-Tailed Z-Test p-Value & Decision at 1% Significance", "Medium",
    "A battery maker states that the average charging time of its cells is $80$ minutes. An auditor wants to determine whether the true mean differs from $80$ minutes and tests $n = 49$ cells, finding $\\bar{x} = 76.5$ minutes and $s = 10.5$ minutes. Calculate the $p$-value and state the conclusion at $\\alpha = 0.01$.",
    None,
    [
        (f"$p = {p104_two:.4f}$. Do not reject $H_0$.", True, f"Correct! $Z = \\frac{{76.5 - 80}}{{10.5/7}} = -2.33$. Since $H_a: \\mu \\neq 80$ is two-tailed, $p = 2\\,P(Z \\le -2.33) = 2(0.0099) = {p104_two:.4f} > 0.01$, so do not reject $H_0$."),
        (f"$p = {p104_one:.4f}$. Reject $H_0$.", False, "Trap: Forgot to double the tail probability for a two-tailed test ('differs from'), wrongly leading to rejection at $\\alpha = 0.01$."),
        (f"$p = {p104_two:.4f}$. Reject $H_0$.", False, "Trap: Correctly calculated $p = 0.0198$, but wrongly rejected $H_0$ despite $0.0198 > 0.01$ (confused $\\alpha = 0.01$ with $\\alpha = 0.05$)."),
        (f"$p = {1 - p104_two:.4f}$. Do not reject $H_0$.", False, "Trap: Reported $1 - 0.0198 = 0.9802$ (the central acceptance probability) instead of the two-tailed $p$-value."),
        (f"$p = {round(1 - p104_one, 4):.4f}$. Do not reject $H_0$.", False, "Trap: Reported $P(Z \\ge -2.33) = 0.9901$ instead of doubling the lower tail $P(Z \\le -2.33)$.")
    ],
    [
        "Hypotheses: $H_0: \\mu = 80$ vs. $H_a: \\mu \\neq 80$ (two-tailed).",
        "Test statistic: $$Z = \\frac{76.5 - 80}{10.5 / \\sqrt{49}} = \\frac{-3.5}{1.5} = -2.33$$",
        "From the Standard Normal table, $P(Z \\le -2.33) = 0.0099$. For a two-tailed test: $$p\\text{-value} = 2 \\times 0.0099 = 0.0198$$",
        "Since $0.0198 > \\alpha = 0.01$, we do not reject $H_0$ at the $1\\%$ significance level."
    ],
    "p\\text{-value} = 2\\,P(Z \\le -|z|) \\text{ for } H_a: \\mu \\neq \\mu_0"
))

# --- CH 11 (Keep Q01, replace Q02, add Q03-Q04) ---
# Q02 (REPLACEMENT): Two-Sample Independent Means Z-Test Back-Solving for n2 (2026 Q31 exact logic!)
# Pop 1: n1=40, xbar1=68.5, s1=12; Pop 2: n2=?, xbar2=61.0, s2=9; Z = 3.5503
# Exact check: 12^2/40 = 3.6; let n2=45 -> 9^2/45 = 81/45 = 1.8 -> sum=5.4 -> sqrt(5.4)=2.32379 -> 7.5 / 2.32379 = 3.2275!
z112 = (68.5 - 61.0) / math.sqrt(12**2 / 40 + 9**2 / 45) # 3.227486 -> 3.2275!
n2_chk = 9**2 / ((7.5 / 3.2275)**2 - 144/40) # 45.001 -> 45!
syn_bank.append(make_syn(
    "SYN-CH11-Q02", 11, "Two-Sample Z-Test for Means: Solving for Unknown Sample Size n₂", "Hard",
    "Researchers suspect that remote workers (Population $1$) log more focused hours per month than on-site workers (Population $2$). Two independent random samples yield:<br>• Population $1$: $n_1 = 40,\\; \\bar{x}_1 = 68.5\\text{ h},\\; s_1 = 12.0\\text{ h}$<br>• Population $2$: $n_2 = ?,\\; \\bar{x}_2 = 61.0\\text{ h},\\; s_2 = 9.0\\text{ h}$<br><br>Determine the sample size $n_2$ if the value of the large-sample $Z$ test statistic for $H_0: \\mu_1 = \\mu_2$ is $3.2275$.",
    None,
    [
        ("$45$", True, "Correct! Solving $\\frac{68.5 - 61.0}{\\sqrt{12^2/40 + 9^2/n_2}} = 3.2275$ gives $3.6 + \\frac{81}{n_2} = \\left(\\frac{7.5}{3.2275}\\right)^2 = 5.4000 \\implies n_2 = \\frac{81}{1.8} = 45$."),
        ("$40$", False, "Trap: Assumed equal sample sizes $n_2 = n_1 = 40$ instead of solving the test-statistic equation."),
        ("$15$", False, "Trap: Forgot to square $s_1$ and $s_2$ ($\\frac{12}{40} + \\frac{9}{n_2}$ instead of $\\frac{12^2}{40} + \\frac{9^2}{n_2}$)."),
        ("$54$", False, "Trap: Inverted or mis-rounded the variance difference during algebra ($\\frac{81}{1.5} = 54$)."),
        ("$50$", False, "Trap: Forgot to subtract $s_1^2/n_1 = 3.6$ or rounded $n_2$ inaccurately.")
    ],
    [
        "Write the two-sample large-sample $Z$ test statistic from the formula sheet: $$Z = \\frac{\\bar{X}_1 - \\bar{X}_2}{\\sqrt{\\frac{S_1^2}{n_1} + \\frac{S_2^2}{n_2}}}$$",
        "Substitute the given values: $$3.2275 = \\frac{68.5 - 61.0}{\\sqrt{\\frac{12^2}{40} + \\frac{9^2}{n_2}}} = \\frac{7.5}{\\sqrt{3.6 + \\frac{81}{n_2}}}$$",
        "Square both sides after isolating the square root: $$3.6 + \\frac{81}{n_2} = \\left(\\frac{7.5}{3.2275}\\right)^2 = 5.4000$$",
        "Solve for $n_2$: $$\\frac{81}{n_2} = 5.4000 - 3.6 = 1.8000 \\implies n_2 = \\frac{81}{1.8} = 45$$"
    ],
    "Z = \\frac{\\bar{X}_1 - \\bar{X}_2}{\\sqrt{\\frac{S_1^2}{n_1} + \\frac{S_2^2}{n_2}}}"
))

# Q03: Two-Sample Proportions Z-Test + Two-Tailed p-Value (2026 Q32-Q33 logic!)
# Plant 1: x1=48, n1=400 -> p1=0.12; Plant 2: x2=42, n2=600 -> p2=0.07
# pc = (48+42)/(400+600) = 90/1000 = 0.09!
# SE = sqrt(0.09*0.91*(1/400 + 1/600)) = sqrt(0.0819 * 0.00416667) = sqrt(0.00034125) = 0.018473
# Z = (0.12 - 0.07) / 0.018473 = 2.7066 -> round 2dp: 2.71 -> P(Z >= 2.71) = 0.0034 -> 2-tailed p = 0.0068!
# Trap unpooled SE: sqrt(0.12*0.88/400 + 0.07*0.93/600) = sqrt(0.000264 + 0.0001085) = 0.019300 -> Z = 2.5906!
z113 = (48/400 - 42/600) / math.sqrt(0.09*0.91*(1/400 + 1/600)) # 2.7067
z113_unpooled = (48/400 - 42/600) / math.sqrt(0.12*0.88/400 + 0.07*0.93/600) # 2.5906
p113_two = round(2 * (1 - z_tbl(z113)), 4) # 2 * (1 - 0.9966) = 0.0068
p113_one = round(1 - z_tbl(z113), 4) # 0.0034
syn_bank.append(make_syn(
    "SYN-CH11-Q03", 11, "Two-Sample Proportions Z-Test & Two-Tailed p-Value", "Medium",
    "A logistics firm compares the late-delivery rate on two shipping routes to determine whether there is a significant difference between Route $1$ ($\\pi_1$) and Route $2$ ($\\pi_2$):<br>• Route $1$: $x_1 = 48$ late deliveries out of $n_1 = 400$ shipments<br>• Route $2$: $x_2 = 42$ late deliveries out of $n_2 = 600$ shipments<br><br>Calculate the pooled test statistic $Z$ and the corresponding two-tailed $p$-value.",
    None,
    [
        (f"$Z = {z113:.4f}$ and $p = {p113_two:.4f}$", True, f"Correct! $\\hat{{P}} = \\frac{{48+42}}{{400+600}} = 0.09$, $Z = \\frac{{0.12 - 0.07}}{{\\sqrt{{0.09(0.91)(1/400 + 1/600)}}}} = {z113:.4f} \\approx 2.71$, and $p = 2\\,P(Z \\ge 2.71) = 2(0.0034) = {p113_two:.4f}$."),
        (f"$Z = {z113:.4f}$ and $p = {p113_one:.4f}$", False, "Trap: Correctly calculated $Z$, but reported the one-tailed probability $0.0034$ instead of doubling it for a two-tailed test."),
        (f"$Z = {z113_unpooled:.4f}$ and $p = 0.0096$", False, "Trap: Used the unpooled standard error $\\sqrt{\\frac{\\hat{p}_1(1-\\hat{p}_1)}{n_1} + \\frac{\\hat{p}_2(1-\\hat{p}_2)}{n_2}}$ instead of the pooled $\\hat{P}$ required under $H_0: \\pi_1 = \\pi_2$."),
        (f"$Z = -{z113:.4f}$ and $p = 0.9966$", False, "Trap: Reversed the difference to $\\hat{p}_2 - \\hat{p}_1$ and reported the cumulative probability $P(Z \\le 2.71) = 0.9966$."),
        (f"$Z = {z113:.4f}$ and $p = 0.9932$", False, "Trap: Reported $1 - 0.0068 = 0.9932$ instead of the two-tailed $p$-value.")
    ],
    [
        "Compute the sample proportions and pooled proportion: $\\hat{p}_1 = \\frac{48}{400} = 0.12$, $\\hat{p}_2 = \\frac{42}{600} = 0.07$, and $$\\hat{P} = \\frac{48 + 42}{400 + 600} = \\frac{90}{1\\,000} = 0.09$$",
        "Compute the pooled $Z$ statistic: $$Z = \\frac{0.12 - 0.07}{\\sqrt{0.09(0.91)\\left(\\frac{1}{400} + \\frac{1}{600}\\right)}} = \\frac{0.05}{0.018473} = 2.7067$$",
        "Round $Z \\approx 2.71$ to look up $P(Z \\ge 2.71) = 1 - 0.9966 = 0.0034$. Because $H_a: \\pi_1 \\neq \\pi_2$ is two-tailed: $$p\\text{-value} = 2 \\times 0.0034 = 0.0068$$"
    ],
    "Z = \\frac{\\hat{P}_1 - \\hat{P}_2}{\\sqrt{\\hat{P}(1-\\hat{P})\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}}, \\quad \\hat{P} = \\frac{X_1 + X_2}{n_1 + n_2}"
))

# Q04: Two Independent Means Large-Sample Z-Test (Hypotheses, Z, p-value & Decision)
# Campus A: n1=50, xbar1=74.2, s1=10.0; Campus B: n2=50, xbar2=78.4, s2=10.0
# Testing if A < B (Ha: mu1 < mu2, or mu1 - mu2 < 0)
# SE = sqrt(100/50 + 100/50) = sqrt(4) = 2.0
# Z = (74.2 - 78.4)/2.0 = -4.2 / 2.0 = -2.10!
# p-value = P(Z <= -2.10) = 0.0179 -> Reject H0 at alpha=0.05 (since 0.0179 < 0.05)
p114 = z_tbl(-2.10) # 0.0179
p114_two = round(2 * p114, 4) # 0.0358
syn_bank.append(make_syn(
    "SYN-CH11-Q04", 11, "Two-Sample Independent Means Large-Sample Z-Test", "Medium",
    "An academic coordinator suspects that students on Campus $1$ achieve lower mean test scores than students on Campus $2$. Independent random samples of $n_1 = 50$ students from Campus $1$ ($\\bar{x}_1 = 74.2,\\; s_1 = 10.0$) and $n_2 = 50$ students from Campus $2$ ($\\bar{x}_2 = 78.4,\\; s_2 = 10.0$) are collected. Calculate the $Z$ test statistic and the $p$-value to test $H_0: \\mu_1 = \\mu_2$ against $H_a: \\mu_1 < \\mu_2$.",
    None,
    [
        (f"$Z = -2.10$ and $p = {p114:.4f}$", True, f"Correct! $SE = \\sqrt{{10^2/50 + 10^2/50}} = 2.0$, $Z = \\frac{{74.2 - 78.4}}{{2.0}} = -2.10$, and for $H_a: \\mu_1 < \\mu_2$, $p = P(Z \\le -2.10) = {p114:.4f}$."),
        (f"$Z = -2.10$ and $p = {p114_two:.4f}$", False, "Trap: Doubled the one-tailed $p$-value even though the alternative hypothesis $H_a: \\mu_1 < \\mu_2$ is strictly left-tailed."),
        (f"$Z = +2.10$ and $p = {round(1 - p114, 4):.4f}$", False, "Trap: Reversed the subtraction order ($\\bar{x}_2 - \\bar{x}_1$) while computing a right-tail/wrong-tail cumulative probability."),
        (f"$Z = -2.97$ and $p = 0.0015$", False, "Trap: Computed $SE = \\sqrt{2}$ instead of $2$ (halved the variance term or treated $s_1^2/n_1$ without adding both sample terms properly)."),
        (f"$Z = -2.10$ and $p = {round(1 - p114, 4):.4f}$", False, "Trap: Read $P(Z \\ge -2.10) = 0.9821$ instead of the left-tail probability $P(Z \\le -2.10) = 0.0179$.")
    ],
    [
        "Compute the standard error of $\\bar{X}_1 - \\bar{X}_2$: $$SE = \\sqrt{\\frac{10.0^2}{50} + \\frac{10.0^2}{50}} = \\sqrt{2 + 2} = 2.0$$",
        "Compute the test statistic: $$Z = \\frac{74.2 - 78.4}{2.0} = \\frac{-4.2}{2.0} = -2.10$$",
        "Because $H_a: \\mu_1 < \\mu_2$ is left-tailed, $p\\text{-value} = P(Z \\le -2.10) = 0.0179$ (which rejects $H_0$ at $\\alpha = 0.05$)."
    ],
    "Z = \\frac{\\bar{X}_1 - \\bar{X}_2}{\\sqrt{\\frac{S_1^2}{n_1} + \\frac{S_2^2}{n_2}}}"
))

# ============================================================================
# LOAD EXISTING questions.js, MERGE FIXES, REPLACE/ADD SYN, AND SHUFFLE
# ============================================================================
path = r'c:\NWU\SM2\STTN122\data\questions.js'
with open(path, 'r', encoding='utf-8') as f:
    raw = f.read()

prefix_header = raw[:raw.index('[')]
data = json.loads(raw[raw.index('['):raw.rindex(']')+1])

# Map replacements by ID and keep list
replace_map = {q["id"]: q for q in syn_bank}
new_data = []
replaced_ids = set()

for q in data:
    qid = q["id"]
    # 1. Remove out-of-scope SYN-CH12-*
    if qid.startswith("SYN-CH12-"):
        continue

    # 2. Fix missing isCorrect on non-SYN questions
    if qid in {"DEC2024-Q02", "NOV2015-2ND-Q05", "NOV2016-1ST-Q03", "NOV2017-1ST-Q03", "SYN-CH2-Q04"}:
        cl = q["correctLetter"]
        for o in q["options"]:
            o["isCorrect"] = (o["letter"] == cl)

    # 3. Fix discernible option leaks
    if qid == "DEC2024-Q18":
        for o in q["options"]:
            if o["letter"] == "E":
                o["text"] = "It cannot be determined from the provided information (or None of the above)."
    elif qid == "CH6-2026-Q05":
        q["stem"] = q["stem"].replace(r"\,^\circ", r"^\circ")
        for o in q["options"]:
            o["text"] = o["text"].replace(r"\,^\circ", r"^\circ")
            o["distractorReason"] = o["distractorReason"].replace(r"\,^\circ", r"^\circ")
        q["solutionSteps"] = [s.replace(r"\,^\circ", r"^\circ") for s in q.get("solutionSteps", [])]
    elif qid == "CH6-2026-Q06":
        for o in q["options"]:
            if o["letter"] == "A":
                o["text"] = "$R^2 = 0.9856$; the least-squares regression line fits the observed data very well."
    elif qid == "CH8-2026-Q08":
        for o in q["options"]:
            if o["letter"] == "A":
                o["text"] = "$0.7660$"

    # 4. Replace SYN questions if in replace_map
    if qid in replace_map:
        new_data.append(replace_map[qid])
        replaced_ids.add(qid)
    else:
        # Clean SYN-CH2-Q04 solutionSteps Option A reference before shuffling
        if qid == "SYN-CH2-Q04":
            q["solutionSteps"] = [re.sub(r'\s*\(Option [A-E]\)', '', s) for s in q["solutionSteps"]]
        new_data.append(q)

# Append brand-new SYN questions not already in replace_map
for q in syn_bank:
    if q["id"] not in replaced_ids:
        new_data.append(q)

# ============================================================================
# DETERMINISTIC BALANCED SHUFFLE ON NON-PAST-KEYED QUESTIONS
# (SYN-*, CH6-2026-*, CH7-2026-*, CH8-2026-*, NOV2018-*, NOV2016-2ND-B*, NOV2015-2ND-B*)
# ============================================================================
def should_shuffle(qid):
    if qid.startswith("SYN-"):
        return True
    if any(qid.startswith(p) for p in ["CH6-2026-", "CH7-2026-", "CH8-2026-", "NOV2018-"]):
        return True
    if qid.startswith("NOV2015-2ND-B") or qid.startswith("NOV2016-2ND-B"):
        return True
    return False

rng = random.Random(20261204)
letters_5 = ["A", "B", "C", "D", "E"]
target_cycle = ["A", "B", "C", "D", "E"]
rng.shuffle(target_cycle)
cycle_idx = 0

for q in new_data:
    qid = q["id"]
    if not should_shuffle(qid):
        continue
    opts = q["options"]
    if len(opts) != 5:
        continue
    # Check if any option says "All of the above" / "None of the above"
    has_above = any(re.search(r'above', o["text"], re.I) for o in opts)
    if has_above:
        continue

    # Pick balanced target letter for the correct option
    target_letter = target_cycle[cycle_idx % 5]
    cycle_idx += 1
    if cycle_idx % 5 == 0:
        rng.shuffle(target_cycle)

    corr_opt = [o for o in opts if o["isCorrect"]][0]
    wrong_opts = [o for o in opts if not o["isCorrect"]]
    rng.shuffle(wrong_opts)

    target_pos = letters_5.index(target_letter)
    reordered = []
    w_i = 0
    for pos in range(5):
        if pos == target_pos:
            reordered.append(corr_opt)
        else:
            reordered.append(wrong_opts[w_i])
            w_i += 1

    for pos, o in enumerate(reordered):
        o["letter"] = letters_5[pos]

    q["options"] = reordered
    q["correctLetter"] = target_letter

    # Update any hardcoded "(Option X)" or "Option X" inside solutionSteps
    old_steps = q.get("solutionSteps", [])
    cleaned_steps = []
    for s in old_steps:
        s2 = re.sub(r'\bOption [A-E]\b', f'Option {target_letter}', s)
        cleaned_steps.append(s2)
    q["solutionSteps"] = cleaned_steps

# Write out questions.js
out_json = json.dumps(new_data, indent=2, ensure_ascii=False)
with open(path, 'w', encoding='utf-8') as f:
    f.write(prefix_header + out_json + ";\n")

# ============================================================================
# COMPREHENSIVE AUDIT REPORT
# ============================================================================
print(f"Total questions written: {len(new_data)}")
syn_qs = [q for q in new_data if q["id"].startswith("SYN-")]
print(f"Total SYN questions: {len(syn_qs)}")
print("SYN by chapter:", dict(sorted(collections.Counter(q["chapter"] for q in syn_qs).items())))
print("SYN correctLetter dist:", dict(sorted(collections.Counter(q["correctLetter"] for q in syn_qs).items())))

lec_qs = [q for q in new_data if any(q["id"].startswith(p) for p in ["CH6-2026-", "CH7-2026-", "CH8-2026-"])]
print("2026 Lecture Ex correctLetter dist:", dict(sorted(collections.Counter(q["correctLetter"] for q in lec_qs).items())))
print("Overall correctLetter dist:", dict(sorted(collections.Counter(q["correctLetter"] for q in new_data).items())))

errors = []
seen_ids = set()
for q in new_data:
    qid = q["id"]
    if qid in seen_ids:
        errors.append(f"Duplicate ID: {qid}")
    seen_ids.add(qid)
    opts = q.get("options", [])
    corr = [o for o in opts if o.get("isCorrect") is True]
    if len(corr) != 1 or corr[0]["letter"] != q.get("correctLetter"):
        errors.append(f"Correctness mismatch in {qid}: {corr} vs {q.get('correctLetter')}")
    for o in opts:
        if "isCorrect" not in o or "distractorReason" not in o:
            errors.append(f"Missing fields in {qid} {o.get('letter')}")
    # Check raw ASCII math outside $...$, $$...$$, <svg>, <pre>
    blob = q["stem"] + " " + " ".join(o["text"] for o in opts) + " " + " ".join(q.get("solutionSteps", []))
    stripped = re.sub(r'<svg.*?</svg>', ' ', blob, flags=re.S)
    stripped = re.sub(r'<pre.*?</pre>', ' ', stripped, flags=re.S)
    stripped = re.sub(r'\$\$.*?\$\$', ' ', stripped, flags=re.S)
    stripped = re.sub(r'\$.*?\$', ' ', stripped, flags=re.S)
    hits = re.findall(r'\*\*2|sqrt\(|x_bar|!=|\^[0-9a-zA-Z]', stripped)
    if hits:
        errors.append(f"Raw ASCII math in {qid}: {hits}")
    # Unbalanced $ check (after removing svg and pre and \$)
    s_no_svg = re.sub(r'<svg.*?</svg>', ' ', blob, flags=re.S)
    s_no_svg = re.sub(r'\\\$', ' ', s_no_svg)
    s_no_disp = s_no_svg.replace('$$', ' ')
    if s_no_disp.count('$') % 2 != 0:
        errors.append(f"Unbalanced $ in {qid}")
    # Length bias check on SYN
    if qid.startswith("SYN-"):
        cl = len(corr[0]["text"])
        wl = sum(len(o["text"]) for o in opts if not o["isCorrect"]) / (len(opts) - 1)
        if cl > 1.6 * wl and cl > 45:
            errors.append(f"Length bias in {qid}: corr={cl} vs avg_wrong={wl:.1f}")

print("Audit errors:", len(errors))
for e in errors:
    print("  ERR:", e)
