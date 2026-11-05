---
name: introductory-statistics-auditor
description: >-
  Use this skill whenever auditing statistical calculations, verifying past paper
  memoranda, answering introductory statistics questions, or generating new
  exam-grade statistics questions and diagnostic distractors across Chapters 2–12
  (Sampling, Descriptive Statistics, Regression, Time Series, Probability,
  Confidence Intervals, Hypothesis Testing, and Sample Size Determination).
---

# Introductory Statistics Auditor & Question Engineering Skill (STTN122)

Follow this structured runbook whenever solving, auditing, or authoring introductory statistics problems based on *Elementary Statistical Methods* (7th Edition, Chapters 2–12).

## 1. Canonical Curriculum & Formula Conventions (Chapters 2–12)

Always adhere to the exact textbook notation and conventions used in NWU STTN122:

1. **Chapter 2 (Sampling Methods)**:
   - **Simple Random Sampling (Random Number Tables)**:
     - Determine digit-grouping width $d$ strictly from Population Size $N$ (for $N = 10^k$, use $k-1$ digits with `00..0` representing $N$, or $k$ digits `0001`–$N$).
     - The valid pool is `1` to $N$ (with leading zeros, e.g., `001` to $N$ or `0001` to $N$), **NEVER** `100` to $N$ or `1000` to $N$.
     - Concatenate digits continuously across row breaks without dropping leftover digits at the end of a row.
     - In sampling **without replacement**, skip duplicate valid numbers; in sampling **with replacement**, retain duplicate valid numbers.
   - Proportional stratified allocation: $n_i = \frac{N_i}{N} \cdot n$ where $\sum n_i = n$.
   - Systematic sampling interval: $k = \frac{N}{n}$ (with random start $r \in \{1, \dots, k\}$, selecting units $r + (j-1)k$).
2. **Chapter 3 (Frequency Distributions & Graphical Representation)**:
   - Sturges' rule for number of classes: $k \approx 1 + 3.3\log_{10}(n) \approx 1 + 1.44\ln(n)$.
   - Class width: $c = \frac{\text{Range}}{k} = \frac{x_{\max} - x_{\min}}{k}$ (round up appropriately to cover all observations).
   - Less-than ogive (`<F`): Always plot cumulative frequencies against **upper class boundaries** (not midpoints).
3. **Chapter 4 (Descriptive Measures of Location)**:
   - Ungrouped quantile position ($Q_k, D_k, P_k$): Position $= \frac{k(n+1)}{4}$, $\frac{k(n+1)}{10}$, or $\frac{k(n+1)}{100}$ on **ordered** data.
   - Grouped Median & Quantiles:
     $$M_e = l_{me} + \frac{c}{f_{me}}\left(\frac{n}{2} - F_{me-1}\right)$$
   - Grouped Mode:
     $$M_o = l_{mo} + c \cdot \frac{f_{mo} - f_{mo-1}}{2f_{mo} - f_{mo-1} - f_{mo+1}}$$
   - Skewness relationship:
     - Positively skewed (right-tailed): $\bar{x} > M_e > M_o$
     - Symmetric: $\bar{x} = M_e = M_o$
     - Negatively skewed (left-tailed): $\bar{x} < M_e < M_o$
4. **Chapter 5 (Descriptive Measures of Spread)**:
   - Sample variance (ungrouped & grouped): Always divide by $n - 1$:
     $$s^2 = \frac{1}{n-1}\left[\sum f_i x_i^2 - \frac{(\sum f_i x_i)^2}{n}\right]$$
   - Quartile Deviation (Semi-IQR): $QD = \frac{Q_3 - Q_1}{2}$.
   - Coefficient of Variation: $CV = \frac{s}{\bar{x}} \times 100\%$.
   - Boxplot outlier inner fences: $Q_1 - 1.5 \times IQR$ and $Q_3 + 1.5 \times IQR$.
5. **Chapter 6 (Simple Linear Regression & Correlation)**:
   - Sums of squares:
     $$S_{xx} = \sum x_i^2 - \frac{(\sum x_i)^2}{n}, \quad S_{yy} = \sum y_i^2 - \frac{(\sum y_i)^2}{n}, \quad S_{xy} = \sum x_i y_i - \frac{(\sum x_i)(\sum y_i)}{n}$$
   - Least-squares line $\hat{y} = b_0 + b_1 x$:
     $$b_1 = \frac{S_{xy}}{S_{xx}}, \quad b_0 = \bar{y} - b_1\bar{x}$$
   - Pearson correlation & determination: $r = \frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$, $R^2 = r^2$, and $t = r\sqrt{\frac{n-2}{1-r^2}}$ with $\nu = n - 2$.
   - Spearman rank correlation: $r_s = 1 - \frac{6\sum d_i^2}{n(n^2-1)}$.
6. **Chapter 7 (Time-Series Analysis)**:
   - Multiplicative model: $Y_t = T_t \times S_t \times C_t \times I_t$; Additive model: $Y_t = T_t + S_t + C_t + I_t$.
   - Even-period moving averages (e.g., $k=4$ quarters or $k=12$ months) require **2-period centering** so the centered moving average aligns with actual time periods $t$.
   - Seasonal indices ($SI_j$) must normalize to sum to $k \times 100$ (e.g., $400$ for quarterly data).
   - De-seasonalized value: $Y_t^{\text{deseas}} = \frac{Y_t}{SI_t} \times 100$; Forecast: $\hat{Y}_t = \hat{T}_t \times \frac{SI_t}{100}$.
7. **Chapter 8 (Probability & Sampling Distributions)**:
   - Binomial: $P(X = x) = \binom{n}{x}p^x(1-p)^{n-x}$, $\mu = np$, $\sigma^2 = np(1-p)$.
   - Standard Normal & CLT: $Z = \frac{X - \mu}{\sigma}$ and $Z = \frac{\bar{X} - \mu}{\sigma/\sqrt{n}}$.
   - Sampling variance statistic: $\chi^2 = \frac{(n-1)S^2}{\sigma^2} \sim \chi^2_{n-1}$.
8. **Chapters 9, 10 & 11 (Estimation & Hypothesis Testing — 1 and 2 Populations)**:
   - **Decision rule for $\sigma$**: Use $Z$ when population $\sigma$ is **known**; use Student's $t_{n-1}$ when $\sigma$ is **unknown** and estimated by sample standard deviation $s$.
   - **One-sample proportion CI vs. Hypothesis Test standard error**:
     - Confidence Interval uses $\hat{p}$: $SE = \sqrt{\frac{\hat{p}(1-\hat{p})}{n}}$
     - Hypothesis Test uses null $\pi_0$: $SE = \sqrt{\frac{\pi_0(1-\pi_0)}{n}}$
   - **Two-sample independent means ($\sigma_1, \sigma_2$ unknown, assumed equal)**:
     $$s_p^2 = \frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2}, \quad t = \frac{(\bar{x}_1 - \bar{x}_2) - (\mu_1 - \mu_2)_0}{\sqrt{s_p^2\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}}, \quad \nu = n_1 + n_2 - 2$$
   - **Two-sample proportions hypothesis test ($H_0: \pi_1 = \pi_2$)**:
     $$\hat{p}_c = \frac{x_1 + x_2}{n_1 + n_2}, \quad z = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}_c(1-\hat{p}_c)\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}}$$
9. **Chapter 12 (Sample Size Determination)**:
   - For mean $\mu$: $n = \left(\frac{z_{\alpha/2}\sigma}{E}\right)^2$ (always round **UP** to the next integer: $\lceil n \rceil$).
   - For proportion $\pi$: $n = \frac{z_{\alpha/2}^2 p(1-p)}{E^2}$ (use conservative $p = 0.5$ if no prior estimate is given; always round **UP**).

---

## 2. First-Principles Audit Protocol (Python Verification)

Never guess or mentally approximate numerical answers. Always run a Python verification script before finalizing any answer or memo audit:

1. **Compute Both Exact and Table-Rounded Paths**:
   - In STTN122 exams, intermediate $z$-scores are rounded to **2 decimal places** before looking up probabilities in the Standard Normal table, and $t / \chi^2 / F$ critical values are read to **3 decimal places** (or 2 for $F$).
   - Always check both full floating-point precision and 2/4-decimal rounded intermediate values to confirm which option matches the official memo.
2. **Audit Memo Discrepancies Explicitly (`[OFFICIAL EXAMINER MEMO NOTE]`)**:
   - Independently solve every question from first principles BEFORE checking the memo.
   - If the official past-paper memo contains an examiner typo or skipped digits (such as Dec 2024 Q2 skipping `975, 953` / shifting digits after `2349`), explicitly flag `[OFFICIAL EXAMINER MEMO NOTE]` in **both** the question `stem` and **Step 1 of `solutionSteps`** so the student sees both the strict mathematical derivation and why the official exam key selected that option.

---

## 3. Mathematically Exact, Scalable SVGs

- Render all exam graphs as inline vector `<svg>` diagrams (`viewBox="0 0 720 420"`, `width="100%"`) audited directly against the source PDF pages.
- Enforce linear coordinate mappings, visible major/minor gridlines, and bold `12.5px–16px` axis/vertex labels with interactive zoom (`100%–200%`) and fullscreen inspection.

---

## 4. Diagnostic Distractor Engineering Protocol

When creating new multiple-choice questions or writing distractor explanations (`distractorReason`), each wrong option must correspond to a **realistic student calculation trap**:
- **Trap Type A (Divisor Error)**: Dividing by $n$ instead of $n - 1$ for sample variance $s^2$, or forgetting $\sqrt{n}$ in the standard error $\frac{s}{\sqrt{n}}$.
- **Trap Type B (Distribution / DF Error)**: Using $z_{\alpha/2}$ instead of $t_{\alpha/2, n-1}$, or using $\nu = n_1 + n_2$ instead of $n_1 + n_2 - 2$.
- **Trap Type C (Tail / Area Error)**: Using one-tailed $\alpha$ instead of two-tailed $\alpha/2$, or reporting $P(0 < Z < z)$ instead of $P(Z > z) = 0.5 - P(0 < Z < z)$.
- **Trap Type D (Formula Transpose / Sign Error)**: Swapping $S_{xx}$ and $S_{yy}$ in regression slope $b_1 = \frac{S_{xy}}{S_{xx}}$, or adding instead of subtracting in $b_0 = \bar{y} - b_1\bar{x}$.

---

## 4. Strict Mathematical Typography Invariant

- **Zero Raw ASCII Math**: Never output raw `**2`, `^2` outside LaTeX, `sqrt()`, `x_bar`, or `!=`.
- Always wrap mathematical expressions in `$ ... $` (inline) or `$$ ... $$` (display) using proper LaTeX commands (`\bar{x}`, `s^2`, `\sigma^2`, `\hat{p}`, `\chi^2_{\alpha,\nu}`, `t_{\alpha/2, n-1}`, `\neq`, `\leq`, `\geq`).
