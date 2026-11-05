// STTN122 Canonical Formula Sheet & Decision Trees (Chapters 2-12)
window.STTN122_FORMULAS = [
  {
    "id": "form-ch2-01",
    "chapter": 2,
    "title": "Population vs. Sample Size & Sampling Fraction",
    "category": "Sampling Methods",
    "latex": "f = \\frac{n}{N}",
    "symbols": [
      {
        "sym": "$f$",
        "desc": "Sampling fraction (proportion of the population selected)"
      },
      {
        "sym": "$n$",
        "desc": "Sample size (number of elements drawn)"
      },
      {
        "sym": "$N$",
        "desc": "Population size (total number of elements in the sampling frame)"
      }
    ],
    "whenToUse": "Use to determine the fraction of a finite population included in a sample or whether the Finite Population Correction (FPC) is needed ($f > 0.05$).",
    "examTip": "A descriptive measure calculated from all $N$ elements is a **parameter** ($\\mu, \\sigma^2, \\pi$); from $n$ elements it is a **statistic** ($\\bar{x}, s^2, \\hat{p}$)."
  },
  {
    "id": "form-ch2-02",
    "chapter": 2,
    "title": "Number of Possible Simple Random Samples (Without Replacement)",
    "category": "Simple Random Sampling",
    "latex": "\\text{Number of samples} = \\binom{N}{n} = \\frac{N!}{n!(N-n)!}",
    "symbols": [
      {
        "sym": "$N$",
        "desc": "Total population size"
      },
      {
        "sym": "$n$",
        "desc": "Sample size drawn without replacement"
      },
      {
        "sym": "$\\binom{N}{n}$",
        "desc": "Binomial coefficient (combinations of $N$ items taken $n$ at a time)"
      }
    ],
    "whenToUse": "Use in Simple Random Sampling Without Replacement (SRSWOR) where each possible subset of size $n$ has an equal probability $1/\\binom{N}{n}$ of being selected.",
    "examTip": "Each individual element has selection probability $n/N$ in SRSWOR."
  },
  {
    "id": "form-ch2-03",
    "chapter": 2,
    "title": "Number of Possible Simple Random Samples (With Replacement)",
    "category": "Simple Random Sampling",
    "latex": "\\text{Number of ordered samples} = N^n",
    "symbols": [
      {
        "sym": "$N$",
        "desc": "Total population size"
      },
      {
        "sym": "$n$",
        "desc": "Sample size drawn with replacement"
      }
    ],
    "whenToUse": "Use in Simple Random Sampling With Replacement (SRSWR) where each selected unit is returned to the population before the next draw.",
    "examTip": "In SRSWR, successive draws are statistically independent, and the same element can appear more than once."
  },
  {
    "id": "form-ch2-04",
    "chapter": 2,
    "title": "Proportional Stratified Random Sampling Allocation",
    "category": "Stratified Sampling",
    "latex": "n_i = \\frac{N_i}{N} \\cdot n \\quad \\text{where } \\sum_{i=1}^{k} N_i = N \\text{ and } \\sum_{i=1}^{k} n_i = n",
    "symbols": [
      {
        "sym": "$n_i$",
        "desc": "Sample size allocated to stratum $i$"
      },
      {
        "sym": "$N_i$",
        "desc": "Population size of stratum $i$"
      },
      {
        "sym": "$N$",
        "desc": "Total population size across all $k$ strata"
      },
      {
        "sym": "$n$",
        "desc": "Total required sample size"
      }
    ],
    "whenToUse": "Use when a heterogeneous population is partitioned into $k$ internally homogeneous, mutually exclusive strata of known sizes $N_1, \\dots, N_k$.",
    "examTip": "Always check that the rounded $n_i$ values sum to the exact total sample size $n$."
  },
  {
    "id": "form-ch2-05",
    "chapter": 2,
    "title": "Systematic Sampling Interval (Step Size)",
    "category": "Systematic Sampling",
    "latex": "k = \\left\\lfloor \\frac{N}{n} \\right\\rfloor, \\quad \\text{Selected units: } r,\\; r+k,\\; r+2k,\\; \\dots,\\; r+(n-1)k",
    "symbols": [
      {
        "sym": "$k$",
        "desc": "Sampling interval (step size between chosen elements)"
      },
      {
        "sym": "$r$",
        "desc": "Random starting position chosen uniformly from $\\{1, 2, \\dots, k\\}$"
      },
      {
        "sym": "$N, n$",
        "desc": "Population size and desired sample size"
      }
    ],
    "whenToUse": "Use when elements are arranged in a sequential list or production line and every $k$-th item is selected after a random start $r$.",
    "examTip": "Beware of hidden periodicity in the list: if $k$ matches a natural cycle in the data, systematic sampling introduces severe bias."
  },
  {
    "id": "form-ch3-01",
    "chapter": 3,
    "title": "Sturges' Rule for Number of Classes",
    "category": "Frequency Distributions",
    "latex": "k \\approx 1 + 3.3\\log_{10}(n) \\approx 1 + 1.44\\ln(n)",
    "symbols": [
      {
        "sym": "$k$",
        "desc": "Approximate number of class intervals"
      },
      {
        "sym": "$n$",
        "desc": "Total number of observations in the sample"
      },
      {
        "sym": "$\\log_{10}(n), \\ln(n)$",
        "desc": "Base-10 and natural logarithms of $n$"
      }
    ],
    "whenToUse": "Use to determine the recommended number of classes $k$ when grouping raw continuous or large-range discrete data into a frequency distribution.",
    "examTip": "Both $1 + 3.3\\log_{10}(n)$ and $1 + 1.44\\ln(n)$ give identical values because $1.44 \\approx 3.3 / \\ln(10)$. Usually round $k$ to the nearest integer (or up)."
  },
  {
    "id": "form-ch3-02",
    "chapter": 3,
    "title": "Data Range and Class Interval Width",
    "category": "Frequency Distributions",
    "latex": "R = x_{\\max} - x_{\\min}, \\qquad c \\approx \\frac{R}{k} = \\frac{x_{\\max} - x_{\\min}}{k}",
    "symbols": [
      {
        "sym": "$R$",
        "desc": "Sample range"
      },
      {
        "sym": "$x_{\\max}, x_{\\min}$",
        "desc": "Largest and smallest observations in the dataset"
      },
      {
        "sym": "$c$",
        "desc": "Class width (length of each class interval)"
      },
      {
        "sym": "$k$",
        "desc": "Number of classes from Sturges' rule"
      }
    ],
    "whenToUse": "Use to compute the width $c$ of equal-sized class intervals after finding the range $R$ and number of classes $k$.",
    "examTip": "Always round $c$ **up** to a convenient number so that $k \\times c > R$, ensuring every observation falls inside a class."
  },
  {
    "id": "form-ch3-03",
    "chapter": 3,
    "title": "Class Midpoint & Class Width from Boundaries",
    "category": "Frequency Distributions",
    "latex": "x_i = \\frac{l_i + u_i}{2}, \\qquad c = u_i - l_i",
    "symbols": [
      {
        "sym": "$x_i$",
        "desc": "Midpoint (class mark) of the $i$-th class interval"
      },
      {
        "sym": "$l_i$",
        "desc": "Lower class boundary of class $i$"
      },
      {
        "sym": "$u_i$",
        "desc": "Upper class boundary of class $i$"
      },
      {
        "sym": "$c$",
        "desc": "Class width"
      }
    ],
    "whenToUse": "Use $x_i$ as the representative value of class $i$ when plotting frequency polygons or computing grouped mean $\\bar{x}$ and grouped variance $s^2$.",
    "examTip": "For discrete integer limits like $10\\text{--}19$ and $20\\text{--}29$, the true boundaries are $9.5\\text{--}19.5$ and $19.5\\text{--}29.5$, so $c = 19.5 - 9.5 = 10$ (not $9$!)."
  },
  {
    "id": "form-ch3-04",
    "chapter": 3,
    "title": "Relative, Percentage & Cumulative Frequencies",
    "category": "Frequency Distributions",
    "latex": "rf_i = \\frac{f_i}{n}, \\qquad \\%f_i = \\frac{f_i}{n}\\times 100\\%, \\qquad F_m = \\sum_{i=1}^{m} f_i",
    "symbols": [
      {
        "sym": "$f_i$",
        "desc": "Absolute frequency (count) in class $i$"
      },
      {
        "sym": "$rf_i$",
        "desc": "Relative frequency of class $i$ ($\\sum rf_i = 1$)"
      },
      {
        "sym": "$F_m$",
        "desc": "Less-than cumulative frequency up to the upper boundary of class $m$"
      }
    ],
    "whenToUse": "Use to construct relative frequency tables, percentage distributions, and less-than ogives (`<F` plotted against upper class boundaries $u_m$).",
    "examTip": "In a pie chart, the central sector angle for category $i$ is $\\theta_i = rf_i \\times 360^\\circ = \\frac{f_i}{n} \\times 360^\\circ$."
  },
  {
    "id": "form-ch4-01",
    "chapter": 4,
    "title": "Arithmetic Mean (Ungrouped Sample & Population)",
    "category": "Measures of Location",
    "latex": "\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i, \\qquad \\mu = \\frac{1}{N}\\sum_{i=1}^{N} x_i",
    "symbols": [
      {
        "sym": "$\\bar{x}$",
        "desc": "Sample arithmetic mean"
      },
      {
        "sym": "$\\mu$",
        "desc": "Population arithmetic mean"
      },
      {
        "sym": "$x_i$",
        "desc": "Individual observation $i$"
      },
      {
        "sym": "$n, N$",
        "desc": "Sample size and population size"
      }
    ],
    "whenToUse": "Use for raw (ungrouped) quantitative data to measure the centre of gravity of the observations.",
    "examTip": "Key mathematical property: $\\sum_{i=1}^{n}(x_i - \\bar{x}) = 0$, and $\\bar{x}$ is sensitive to extreme outliers."
  },
  {
    "id": "form-ch4-02",
    "chapter": 4,
    "title": "Arithmetic Mean for Grouped Data & Weighted Mean",
    "category": "Measures of Location",
    "latex": "\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{k} f_i x_i \\quad \\left(n = \\sum_{i=1}^{k} f_i\\right), \\qquad \\bar{x}_w = \\frac{\\sum w_i x_i}{\\sum w_i}",
    "symbols": [
      {
        "sym": "$f_i$",
        "desc": "Frequency of class interval $i$"
      },
      {
        "sym": "$x_i$",
        "desc": "Midpoint of class interval $i$"
      },
      {
        "sym": "$k$",
        "desc": "Number of class intervals"
      },
      {
        "sym": "$w_i$",
        "desc": "Weight assigned to value $x_i$"
      }
    ],
    "whenToUse": "Use $\\frac{1}{n}\\sum f_i x_i$ when only a grouped frequency table is available, or $\\bar{x}_w$ when combining subgroup means of sizes $n_1, n_2$: $\\bar{x}_{\\text{comb}} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}$.",
    "examTip": "Grouped $\\bar{x}$ is an approximation because it assumes observations in class $i$ are concentrated at the midpoint $x_i$."
  },
  {
    "id": "form-ch4-03",
    "chapter": 4,
    "title": "Median & Quantile Positions for Ungrouped Ordered Data",
    "category": "Measures of Location",
    "latex": "\\text{Pos}(M_e) = \\frac{n+1}{2}, \\qquad \\text{Pos}(Q_j) = \\frac{j(n+1)}{4}, \\qquad \\text{Pos}(P_m) = \\frac{m(n+1)}{100}",
    "symbols": [
      {
        "sym": "$M_e = Q_2 = P_{50}$",
        "desc": "Median (middle value of ascending ordered data)"
      },
      {
        "sym": "$Q_j$",
        "desc": "$j$-th quartile ($j = 1, 2, 3$)"
      },
      {
        "sym": "$P_m$",
        "desc": "$m$-th percentile ($m = 1, \\dots, 99$)"
      },
      {
        "sym": "$n$",
        "desc": "Sample size"
      }
    ],
    "whenToUse": "Use ONLY after sorting raw observations in ascending order $x_{(1)} \\le x_{(2)} \\le \\dots \\le x_{(n)}$.",
    "examTip": "If position $= k.d$ (integer part $k$, decimal fraction $d$), interpolate linearly: $x_{(k)} + d\\cdot\\left(x_{(k+1)} - x_{(k)}\\right)$."
  },
  {
    "id": "form-ch4-04",
    "chapter": 4,
    "title": "Median for Grouped Continuous Frequency Distributions",
    "category": "Measures of Location",
    "latex": "M_e = l_{me} + \\frac{c}{f_{me}}\\left(\\frac{n}{2} - F_{me-1}\\right)",
    "symbols": [
      {
        "sym": "$l_{me}$",
        "desc": "Lower boundary of the median class (first class where $F_i \\ge n/2$)"
      },
      {
        "sym": "$c$",
        "desc": "Class width of the median class"
      },
      {
        "sym": "$f_{me}$",
        "desc": "Frequency of the median class"
      },
      {
        "sym": "$F_{me-1}$",
        "desc": "Cumulative frequency of the class immediately preceding the median class"
      }
    ],
    "whenToUse": "Use to interpolate the median from a grouped continuous frequency table.",
    "examTip": "Always locate the median class first by finding the first cumulative frequency $F_i \\ge \\frac{n}{2}$ (NOT $\\frac{n+1}{2}$ for grouped continuous data)."
  },
  {
    "id": "form-ch4-05",
    "chapter": 4,
    "title": "Quartiles, Deciles & Percentiles for Grouped Continuous Data",
    "category": "Measures of Location",
    "latex": "Q_j = l_{Q_j} + \\frac{c}{f_{Q_j}}\\left(\\frac{j\\cdot n}{4} - F_{Q_j - 1}\\right), \\qquad P_m = l_{P_m} + \\frac{c}{f_{P_m}}\\left(\\frac{m\\cdot n}{100} - F_{P_m - 1}\\right)",
    "symbols": [
      {
        "sym": "$l_{Q_j}, l_{P_m}$",
        "desc": "Lower class boundary of the class containing $Q_j$ or $P_m$"
      },
      {
        "sym": "$f_{Q_j}, f_{P_m}$",
        "desc": "Frequency of the quantile class"
      },
      {
        "sym": "$F_{Q_j-1}, F_{P_m-1}$",
        "desc": "Cumulative frequency of the class preceding the quantile class"
      },
      {
        "sym": "$c$",
        "desc": "Class width"
      }
    ],
    "whenToUse": "Use to compute $Q_1$ ($j=1$), $Q_3$ ($j=3$), deciles $D_1\\dots D_9$ ($\\frac{j\\cdot n}{10}$), or any percentile $P_m$ from grouped data.",
    "examTip": "Notice that for $j=2$ ($Q_2$) or $m=50$ ($P_{50}$), the formula reduces to the exact grouped median formula $M_e$."
  },
  {
    "id": "form-ch4-06",
    "chapter": 4,
    "title": "Mode for Grouped Continuous Frequency Distributions",
    "category": "Measures of Location",
    "latex": "M_o = l_{mo} + c\\left(\\frac{f_{mo} - f_{mo-1}}{2f_{mo} - f_{mo-1} - f_{mo+1}}\\right) = l_{mo} + c\\left(\\frac{\\Delta_1}{\\Delta_1 + \\Delta_2}\\right)",
    "symbols": [
      {
        "sym": "$l_{mo}$",
        "desc": "Lower boundary of the modal class (class with highest frequency $f_{mo}$)"
      },
      {
        "sym": "$f_{mo}$",
        "desc": "Frequency of the modal class"
      },
      {
        "sym": "$f_{mo-1}, f_{mo+1}$",
        "desc": "Frequencies of the classes immediately before and after the modal class"
      },
      {
        "sym": "$\\Delta_1 = f_{mo}-f_{mo-1},\\; \\Delta_2 = f_{mo}-f_{mo+1}$",
        "desc": "Excess frequency over preceding and succeeding classes"
      }
    ],
    "whenToUse": "Use to estimate the mode when data are grouped into equal-width continuous class intervals.",
    "examTip": "If the first class is the modal class, take $f_{mo-1} = 0$; if the last class is the modal class, take $f_{mo+1} = 0$."
  },
  {
    "id": "form-ch5-01",
    "chapter": 5,
    "title": "Range, Interquartile Range (IQR) & Quartile Deviation (QD)",
    "category": "Measures of Spread",
    "latex": "R = x_{\\max} - x_{\\min}, \\qquad IQR = Q_3 - Q_1, \\qquad QD = \\frac{Q_3 - Q_1}{2}",
    "symbols": [
      {
        "sym": "$R$",
        "desc": "Range (total spread between extremes)"
      },
      {
        "sym": "$IQR$",
        "desc": "Interquartile Range (spread of the middle $50\\%$ of observations)"
      },
      {
        "sym": "$QD$",
        "desc": "Quartile Deviation (semi-interquartile range)"
      }
    ],
    "whenToUse": "Use $IQR$ and $QD$ as robust measures of dispersion when the data are skewed or contain outliers.",
    "examTip": "In STTN122 exams, read carefully whether they ask for the **Interquartile Range** ($Q_3 - Q_1$) or the **Quartile Deviation** ($\\frac{Q_3 - Q_1}{2}$)."
  },
  {
    "id": "form-ch5-02",
    "chapter": 5,
    "title": "Sample Variance & Standard Deviation (Ungrouped Data)",
    "category": "Measures of Spread",
    "latex": "s^2 = \\frac{1}{n-1}\\sum_{i=1}^{n}(x_i - \\bar{x})^2 = \\frac{1}{n-1}\\left[\\sum_{i=1}^{n} x_i^2 - \\frac{\\left(\\sum_{i=1}^{n} x_i\\right)^2}{n}\\right], \\qquad s = \\sqrt{s^2}",
    "symbols": [
      {
        "sym": "$s^2$",
        "desc": "Sample variance (unbiased estimator of $\\sigma^2$)"
      },
      {
        "sym": "$s$",
        "desc": "Sample standard deviation"
      },
      {
        "sym": "$\\sum x_i^2$",
        "desc": "Sum of squared observations"
      },
      {
        "sym": "$(\\sum x_i)^2$",
        "desc": "Square of the sum of observations"
      }
    ],
    "whenToUse": "Always use the shortcut computational formula on the right in exams to avoid intermediate rounding errors in $\\bar{x}$.",
    "examTip": "Never confuse $\\sum x_i^2$ (sum of squares) with $(\\sum x_i)^2$ (square of the sum), and always divide by $n - 1$ for a sample!"
  },
  {
    "id": "form-ch5-03",
    "chapter": 5,
    "title": "Population Variance & Standard Deviation",
    "category": "Measures of Spread",
    "latex": "\\sigma^2 = \\frac{1}{N}\\sum_{i=1}^{N}(x_i - \\mu)^2 = \\frac{1}{N}\\sum_{i=1}^{N} x_i^2 - \\mu^2, \\qquad \\sigma = \\sqrt{\\sigma^2}",
    "symbols": [
      {
        "sym": "$\\sigma^2, \\sigma$",
        "desc": "Population variance and population standard deviation"
      },
      {
        "sym": "$N$",
        "desc": "Total number of elements in the population"
      },
      {
        "sym": "$\\mu$",
        "desc": "Population mean"
      }
    ],
    "whenToUse": "Use ONLY when the dataset explicitly represents an entire finite population of size $N$.",
    "examTip": "Relationship between sample and population variance on the same $N$ values: $\\sigma^2 = \\frac{N-1}{N}s^2$."
  },
  {
    "id": "form-ch5-04",
    "chapter": 5,
    "title": "Sample Variance & Standard Deviation for Grouped Data",
    "category": "Measures of Spread",
    "latex": "s^2 = \\frac{1}{n-1}\\left[\\sum_{i=1}^{k} f_i x_i^2 - \\frac{\\left(\\sum_{i=1}^{k} f_i x_i\\right)^2}{n}\\right], \\qquad s = \\sqrt{s^2}",
    "symbols": [
      {
        "sym": "$f_i$",
        "desc": "Frequency of class $i$"
      },
      {
        "sym": "$x_i$",
        "desc": "Midpoint of class $i$"
      },
      {
        "sym": "$n = \\sum f_i$",
        "desc": "Total sample size"
      }
    ],
    "whenToUse": "Use when computing variance or standard deviation from a frequency distribution table.",
    "examTip": "In the first term, square the midpoint $x_i$ FIRST and then multiply by $f_i$ ($f_i x_i^2$, NOT $(f_i x_i)^2$)."
  },
  {
    "id": "form-ch5-05",
    "chapter": 5,
    "title": "Coefficient of Variation (Relative Dispersion)",
    "category": "Measures of Spread",
    "latex": "CV = \\frac{s}{\\bar{x}} \\times 100\\% \\qquad \\left(\\text{or } \\frac{s}{\\bar{x}} \\text{ as a ratio}\\right)",
    "symbols": [
      {
        "sym": "$CV$",
        "desc": "Coefficient of Variation (unitless percentage measure of relative spread)"
      },
      {
        "sym": "$s$",
        "desc": "Sample standard deviation"
      },
      {
        "sym": "$\\bar{x}$",
        "desc": "Sample arithmetic mean"
      }
    ],
    "whenToUse": "Use to compare the variability of two datasets that have different units of measurement (e.g., Rand vs. kg) or vastly different means.",
    "examTip": "A smaller $CV$ indicates greater relative consistency/stability."
  },
  {
    "id": "form-ch5-06",
    "chapter": 5,
    "title": "Box-and-Whisker Outlier Fences & Pearson's Skewness Coefficient",
    "category": "Box Plots & Skewness",
    "latex": "\\text{Inner Fences} = Q_1 - 1.5\\cdot IQR \\;\\text{ and }\\; Q_3 + 1.5\\cdot IQR, \\qquad SK_P = \\frac{3(\\bar{x} - M_e)}{s}",
    "symbols": [
      {
        "sym": "$Q_1, M_e, Q_3$",
        "desc": "First quartile, median, and third quartile"
      },
      {
        "sym": "$IQR = Q_3 - Q_1$",
        "desc": "Interquartile range"
      },
      {
        "sym": "$SK_P$",
        "desc": "Pearson's coefficient of skewness"
      }
    ],
    "whenToUse": "Use the inner fences to detect mild/extreme outliers in a box-and-whisker plot, and $SK_P$ to quantify skewness.",
    "examTip": "The Five-Number Summary is $(\\text{Min},\\; Q_1,\\; M_e,\\; Q_3,\\; \\text{Max})$."
  },
  {
    "id": "form-ch6-01",
    "chapter": 6,
    "title": "Corrected Sums of Squares & Cross-Products ($S_{xx}, S_{yy}, S_{xy}$)",
    "category": "Regression & Correlation",
    "latex": "S_{xx} = \\sum x_i^2 - \\frac{(\\sum x_i)^2}{n}, \\quad S_{yy} = \\sum y_i^2 - \\frac{(\\sum y_i)^2}{n}, \\quad S_{xy} = \\sum x_i y_i - \\frac{(\\sum x_i)(\\sum y_i)}{n}",
    "symbols": [
      {
        "sym": "$S_{xx}$",
        "desc": "Sum of squared deviations of $x$: $\\sum (x_i - \\bar{x})^2 = (n-1)s_x^2$"
      },
      {
        "sym": "$S_{yy}$",
        "desc": "Sum of squared deviations of $y$: $\\sum (y_i - \\bar{y})^2 = (n-1)s_y^2$"
      },
      {
        "sym": "$S_{xy}$",
        "desc": "Sum of cross-products of deviations: $\\sum (x_i - \\bar{x})(y_i - \\bar{y}) = (n-1)s_{xy}$"
      }
    ],
    "whenToUse": "Compute $S_{xx}, S_{yy}, S_{xy}$ first in every regression or correlation problem—all other quantities ($b_1, b_0, r, R^2$) follow immediately.",
    "examTip": "$S_{xx}$ and $S_{yy}$ MUST always be positive ($> 0$), whereas $S_{xy}$ can be positive, negative, or zero (determining the sign of $b_1$ and $r$)."
  },
  {
    "id": "form-ch6-02",
    "chapter": 6,
    "title": "Least-Squares Regression Line ($\\hat{y} = b_0 + b_1 x$)",
    "category": "Simple Linear Regression",
    "latex": "\\hat{y} = b_0 + b_1 x \\quad (\\text{or } \\hat{y} = a + bx), \\qquad b_1 = \\frac{S_{xy}}{S_{xx}} = r\\frac{s_y}{s_x}, \\qquad b_0 = \\bar{y} - b_1\\bar{x}",
    "symbols": [
      {
        "sym": "$\\hat{y}$",
        "desc": "Predicted (fitted) value of the dependent variable $y$"
      },
      {
        "sym": "$b_1$ (or $b$)",
        "desc": "Estimated slope (change in $\\hat{y}$ per 1-unit increase in $x$)"
      },
      {
        "sym": "$b_0$ (or $a$)",
        "desc": "Estimated $y$-intercept (value of $\\hat{y}$ when $x = 0$)"
      },
      {
        "sym": "$\\bar{x}, \\bar{y}$",
        "desc": "Sample means of $x$ and $y$"
      }
    ],
    "whenToUse": "Use to fit the best linear relationship minimizing the Sum of Squared Residuals $SSE = \\sum (y_i - \\hat{y}_i)^2$.",
    "examTip": "The regression line ALWAYS passes through the centroid $(\\bar{x}, \\bar{y})$, and the sum of residuals is $\\sum e_i = \\sum (y_i - \\hat{y}_i) = 0$."
  },
  {
    "id": "form-ch6-03",
    "chapter": 6,
    "title": "Pearson's Product-Moment Correlation Coefficient ($r$)",
    "category": "Correlation Analysis",
    "latex": "r = \\frac{S_{xy}}{\\sqrt{S_{xx} S_{yy}}} = \\frac{n\\sum x_i y_i - (\\sum x_i)(\\sum y_i)}{\\sqrt{\\left[n\\sum x_i^2 - (\\sum x_i)^2\\right]\\left[n\\sum y_i^2 - (\\sum y_i)^2\\right]}}",
    "symbols": [
      {
        "sym": "$r$",
        "desc": "Sample linear correlation coefficient ($-1 \\le r \\le +1$)"
      },
      {
        "sym": "$S_{xy}, S_{xx}, S_{yy}$",
        "desc": "Corrected cross-product and sums of squares"
      }
    ],
    "whenToUse": "Use to measure the strength and direction of the **linear** association between two continuous quantitative variables $X$ and $Y$.",
    "examTip": "$r$ and $b_1$ always have the exact same sign! Also $r = \\pm\\sqrt{R^2}$ taking the sign of $b_1$."
  },
  {
    "id": "form-ch6-04",
    "chapter": 6,
    "title": "Coefficient of Determination ($R^2$) & ANOVA Decomposition",
    "category": "Regression Goodness-of-Fit",
    "latex": "SST = SSR + SSE, \\qquad R^2 = r^2 = \\frac{SSR}{SST} = 1 - \\frac{SSE}{SST} = \\frac{b_1 S_{xy}}{S_{yy}}",
    "symbols": [
      {
        "sym": "$R^2$",
        "desc": "Coefficient of determination ($0 \\le R^2 \\le 1$, often expressed as a percentage)"
      },
      {
        "sym": "$SST = S_{yy}$",
        "desc": "Total Sum of Squares $\\sum (y_i - \\bar{y})^2$"
      },
      {
        "sym": "$SSR = b_1 S_{xy}$",
        "desc": "Regression (Explained) Sum of Squares $\\sum (\\hat{y}_i - \\bar{y})^2$"
      },
      {
        "sym": "$SSE = SST - SSR$",
        "desc": "Error (Residual / Unexplained) Sum of Squares $\\sum (y_i - \\hat{y}_i)^2$"
      }
    ],
    "whenToUse": "Use $R^2$ to state the proportion (or percentage) of total variation in the dependent variable $Y$ explained by the linear regression on $X$.",
    "examTip": "If $r = -0.80$, then $R^2 = (-0.80)^2 = 0.64$, meaning $64\\%$ of the variation in $Y$ is explained by $X$ (and $36\\%$ is unexplained)."
  },
  {
    "id": "form-ch6-05",
    "chapter": 6,
    "title": "Hypothesis Test for Zero Population Correlation ($H_0: \\rho = 0$)",
    "category": "Correlation Inference",
    "latex": "t = r\\sqrt{\\frac{n - 2}{1 - r^2}} \\sim t_{n-2}",
    "symbols": [
      {
        "sym": "$t$",
        "desc": "Test statistic following Student's $t$-distribution under $H_0: \\rho = 0$"
      },
      {
        "sym": "$r$",
        "desc": "Sample Pearson correlation coefficient"
      },
      {
        "sym": "$\\nu = n - 2$",
        "desc": "Degrees of freedom (number of pairs minus $2$)"
      }
    ],
    "whenToUse": "Use to test whether a statistically significant linear correlation exists in the population ($H_0: \\rho = 0$ vs. $H_1: \\rho \\neq 0, >0, \\text{ or } <0$).",
    "examTip": "Remember the degrees of freedom are $\\nu = n - 2$ (NOT $n - 1$), because two parameters ($b_0, b_1$) are estimated."
  },
  {
    "id": "form-ch6-06",
    "chapter": 6,
    "title": "Spearman's Rank Correlation Coefficient ($r_s$)",
    "category": "Non-Parametric Correlation",
    "latex": "r_s = 1 - \\frac{6\\sum_{i=1}^{n} d_i^2}{n(n^2 - 1)} \\quad \\text{where } d_i = \\text{Rank}(x_i) - \\text{Rank}(y_i)",
    "symbols": [
      {
        "sym": "$r_s$",
        "desc": "Spearman's rank correlation coefficient ($-1 \\le r_s \\le +1$)"
      },
      {
        "sym": "$d_i$",
        "desc": "Difference between the rank of $x_i$ and the rank of $y_i$ for pair $i$"
      },
      {
        "sym": "$n$",
        "desc": "Number of paired observations"
      }
    ],
    "whenToUse": "Use when data are ordinal (ranks), when normality is violated, or when the relationship is monotonic but non-linear.",
    "examTip": "Check: $\\sum d_i$ must always equal $0$. If two values are tied, assign each the average of the ranks they would have occupied."
  },
  {
    "id": "form-ch6-07",
    "chapter": 6,
    "title": "Linearization of Exponential, Power & Hyperbolic Curves",
    "category": "Non-Linear Transformable Regression",
    "latex": "\\begin{aligned} \\text{Exponential } y = a b^x &\\implies \\ln y = \\ln a + (\\ln b)x \\\\ \\text{Power } y = a x^b &\\implies \\ln y = \\ln a + b\\ln x \\\\ \\text{Hyperbolic } y = a + \\frac{b}{x} &\\implies y = a + b\\left(\\frac{1}{x}\\right) \\end{aligned}",
    "symbols": [
      {
        "sym": "$Y' = \\ln y$",
        "desc": "Transformed dependent variable for exponential and power models"
      },
      {
        "sym": "$X' = \\ln x \\text{ or } 1/x$",
        "desc": "Transformed independent variable"
      },
      {
        "sym": "$a = e^{b_0}$",
        "desc": "Back-transformed multiplicative constant"
      }
    ],
    "whenToUse": "Use when a scatter plot shows exponential growth/decay, constant-elasticity power curvature, or reciprocal asymptotes.",
    "examTip": "After fitting $Y' = b_0 + b_1 x$ for $y = ab^x$, recover $a = e^{b_0}$ (or $10^{b_0}$) and $b = e^{b_1}$ (or $10^{b_1}$)."
  },
  {
    "id": "form-ch7-01",
    "chapter": 7,
    "title": "Multiplicative vs. Additive Time-Series Decomposition Models",
    "category": "Time-Series Decomposition",
    "latex": "\\text{Multiplicative: } Y_t = T_t \\times S_t \\times C_t \\times I_t, \\qquad \\text{Additive: } Y_t = T_t + S_t + C_t + I_t",
    "symbols": [
      {
        "sym": "$Y_t$",
        "desc": "Observed time-series value at period $t$"
      },
      {
        "sym": "$T_t$",
        "desc": "Long-term secular Trend component"
      },
      {
        "sym": "$S_t$",
        "desc": "Seasonal component (repeating within 1 year)"
      },
      {
        "sym": "$C_t, I_t$",
        "desc": "Multi-year Cyclical component and Irregular (random) component"
      }
    ],
    "whenToUse": "Use the Multiplicative model when seasonal fluctuations grow proportionally with the trend level; use the Additive model when seasonal amplitude stays constant.",
    "examTip": "In the multiplicative model, $S_t$ is expressed as a percentage Seasonal Index ($SI_t$ averaging $100$); in the additive model, $\\sum S_j = 0$."
  },
  {
    "id": "form-ch7-02",
    "chapter": 7,
    "title": "Least-Squares Linear Trend Line ($\\hat{T}_t = b_0 + b_1 t$)",
    "category": "Trend Estimation",
    "latex": "\\hat{T}_t = b_0 + b_1 t, \\qquad b_1 = \\frac{n\\sum t Y_t - (\\sum t)(\\sum Y_t)}{n\\sum t^2 - (\\sum t)^2}, \\qquad b_0 = \\bar{Y} - b_1\\bar{t}",
    "symbols": [
      {
        "sym": "$\\hat{T}_t$",
        "desc": "Estimated trend value at time code $t$"
      },
      {
        "sym": "$t$",
        "desc": "Time index ($t = 1, 2, \\dots, n$ or zero-sum coded $t$ with $\\sum t = 0$)"
      },
      {
        "sym": "$b_0, b_1$",
        "desc": "Trend intercept and trend slope per time period"
      }
    ],
    "whenToUse": "Use to estimate the long-term linear trend and forecast future baseline trend values.",
    "examTip": "If time is coded symmetrically so that $\\sum t = 0$, the formulas simplify to $b_0 = \\frac{\\sum Y_t}{n}$ and $b_1 = \\frac{\\sum t Y_t}{\\sum t^2}$!"
  },
  {
    "id": "form-ch7-03",
    "chapter": 7,
    "title": "Moving Averages & Centered Moving Averages ($CMA_t$)",
    "category": "Smoothing & Seasonal Extraction",
    "latex": "MA_t^{(k)} = \\frac{1}{k}\\sum_{j} Y_{t+j}, \\qquad CMA_t^{(4)} = \\frac{MA_{t-0.5}^{(4)} + MA_{t+0.5}^{(4)}}{2} = \\frac{Y_{t-2} + 2Y_{t-1} + 2Y_t + 2Y_{t+1} + Y_{t+2}}{8}",
    "symbols": [
      {
        "sym": "$k$",
        "desc": "Number of periods in the seasonal cycle ($k=4$ quarters, $k=12$ months)"
      },
      {
        "sym": "$MA_t^{(k)}$",
        "desc": "Un-centered $k$-period moving average"
      },
      {
        "sym": "$CMA_t^{(4)}$",
        "desc": "Centered 4-quarter moving average aligned with quarter $t$"
      }
    ],
    "whenToUse": "Whenever $k$ is **even** (such as $k=4$ quarters or $k=12$ months), you MUST take a 2-period average of adjacent moving averages to center $CMA_t$ on actual time periods.",
    "examTip": "$CMA_t$ smooths out both Seasonal ($S_t$) and Irregular ($I_t$) variations, leaving an estimate of $T_t \\times C_t$."
  },
  {
    "id": "form-ch7-04",
    "chapter": 7,
    "title": "Ratio-to-Moving-Average, Seasonal Index Normalization & Deseasonalizing",
    "category": "Seasonal Indices & Forecasting",
    "latex": "R_t = \\frac{Y_t}{CMA_t}\\times 100, \\quad SI_j = \\overline{R}_j \\times \\frac{k \\times 100}{\\sum_{m=1}^{k} \\overline{R}_m}, \\quad Y_t^{\\text{deseas}} = \\frac{Y_t}{SI_t}\\times 100, \\quad \\hat{Y}_t = \\hat{T}_t \\times \\frac{SI_t}{100}",
    "symbols": [
      {
        "sym": "$R_t$",
        "desc": "Percentage ratio-to-moving-average at period $t$"
      },
      {
        "sym": "$SI_j$",
        "desc": "Normalized Seasonal Index for season $j$ ($\\sum_{j=1}^k SI_j = k \\times 100$)"
      },
      {
        "sym": "$Y_t^{\\text{deseas}}$",
        "desc": "Deseasonalized (seasonally adjusted) observation"
      },
      {
        "sym": "$\\hat{Y}_t$",
        "desc": "Seasonally adjusted forecast combining trend $\\hat{T}_t$ and seasonal index $SI_t$"
      }
    ],
    "whenToUse": "Use $Y_t^{\\text{deseas}}$ to remove seasonal effects and reveal true underlying growth; use $\\hat{Y}_t = \\hat{T}_t \\times \\frac{SI_t}{100}$ to forecast actual seasonal values.",
    "examTip": "For quarterly data ($k=4$), the 4 seasonal indices MUST sum to $400$; for monthly data ($k=12$), they MUST sum to $1\\,200$."
  },
  {
    "id": "form-ch8-01",
    "chapter": 8,
    "title": "Permutations & Combinations (Counting Rules)",
    "category": "Counting Rules",
    "latex": "n! = n(n-1)\\cdots 1, \\qquad {}^n P_r = \\frac{n!}{(n-r)!}, \\qquad \\binom{n}{r} = {}^n C_r = \\frac{n!}{r!(n-r)!}",
    "symbols": [
      {
        "sym": "${}^n P_r$",
        "desc": "Number of ordered arrangements (permutations) of $r$ items from $n$"
      },
      {
        "sym": "$\\binom{n}{r}$",
        "desc": "Number of unordered subsets (combinations) of $r$ items from $n$"
      },
      {
        "sym": "$0! = 1$",
        "desc": "Zero factorial identity"
      }
    ],
    "whenToUse": "Use Permutations (${}^n P_r$) when **order matters** (e.g., ranks, passwords, seats); use Combinations ($\\binom{n}{r}$) when **order does not matter** (e.g., committees, lottery tickets).",
    "examTip": "Notice that ${}^n P_r = r! \\times \\binom{n}{r}$."
  },
  {
    "id": "form-ch8-02",
    "chapter": 8,
    "title": "Complement, Addition & Mutually Exclusive Probability Rules",
    "category": "Basic Probability",
    "latex": "P(\\bar{A}) = 1 - P(A), \\qquad P(A \\cup B) = P(A) + P(B) - P(A \\cap B)",
    "symbols": [
      {
        "sym": "$P(\\bar{A})$ (or $P(A')$)",
        "desc": "Probability that event $A$ does NOT occur"
      },
      {
        "sym": "$P(A \\cup B)$",
        "desc": "Probability that $A$ OR $B$ (or both) occurs"
      },
      {
        "sym": "$P(A \\cap B)$",
        "desc": "Joint probability that BOTH $A$ and $B$ occur"
      }
    ],
    "whenToUse": "Use for union and complement probabilities. If $A$ and $B$ are **mutually exclusive** (disjoint), $P(A \\cap B) = 0$ so $P(A \\cup B) = P(A) + P(B)$.",
    "examTip": "De Morgan's Laws: $P(\\overline{A \\cup B}) = P(\\bar{A} \\cap \\bar{B}) = 1 - P(A \\cup B)$ and $P(\\overline{A \\cap B}) = P(\\bar{A} \\cup \\bar{B}) = 1 - P(A \\cap B)$."
  },
  {
    "id": "form-ch8-03",
    "chapter": 8,
    "title": "Conditional Probability, Multiplication Rule & Independence",
    "category": "Conditional Probability",
    "latex": "P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}, \\qquad P(A \\cap B) = P(B)P(A \\mid B) = P(A)P(B \\mid A)",
    "symbols": [
      {
        "sym": "$P(A \\mid B)$",
        "desc": "Conditional probability of $A$ given that event $B$ has occurred ($P(B) > 0$)"
      },
      {
        "sym": "$P(A \\cap B)$",
        "desc": "Joint probability of $A$ and $B$"
      }
    ],
    "whenToUse": "Events $A$ and $B$ are **statistically independent** if and only if $P(A \\cap B) = P(A)P(B)$, or equivalently $P(A \\mid B) = P(A)$.",
    "examTip": "Do NOT confuse **mutually exclusive** ($P(A \\cap B) = 0$) with **independent** ($P(A \\cap B) = P(A)P(B)$). Two events with positive probabilities cannot be both!"
  },
  {
    "id": "form-ch8-04",
    "chapter": 8,
    "title": "Theorem of Total Probability & Bayes' Theorem",
    "category": "Bayes' Theorem",
    "latex": "P(A) = \\sum_{j=1}^{k} P(B_j)P(A \\mid B_j), \\qquad P(B_r \\mid A) = \\frac{P(B_r)P(A \\mid B_r)}{\\sum_{j=1}^{k} P(B_j)P(A \\mid B_j)}",
    "symbols": [
      {
        "sym": "$B_1, \\dots, B_k$",
        "desc": "Mutually exclusive and exhaustive partition of the sample space ($\\sum P(B_j) = 1$)"
      },
      {
        "sym": "$P(B_r)$",
        "desc": "Prior probability of state $B_r$"
      },
      {
        "sym": "$P(B_r \\mid A)$",
        "desc": "Posterior probability of $B_r$ given observed event $A$"
      }
    ],
    "whenToUse": "Use Bayes' Theorem when given $P(A \\mid B_j)$ and asked for the reverse conditional probability $P(B_r \\mid A)$.",
    "examTip": "The numerator of Bayes' Theorem is simply the $r$-th branch product from the denominator's Total Probability sum."
  },
  {
    "id": "form-ch8-05",
    "chapter": 8,
    "title": "Discrete Random Variable: Expected Value & Variance",
    "category": "Discrete Distributions",
    "latex": "\\mu = E(X) = \\sum_{\\text{all } x} x\\,p(x), \\qquad \\sigma^2 = \\text{Var}(X) = \\sum_{\\text{all } x} (x - \\mu)^2 p(x) = E(X^2) - [E(X)]^2",
    "symbols": [
      {
        "sym": "$p(x) = P(X=x)$",
        "desc": "Probability mass function ($0 \\le p(x) \\le 1$ and $\\sum p(x) = 1$)"
      },
      {
        "sym": "$E(X^2) = \\sum x^2 p(x)$",
        "desc": "Second raw moment about the origin"
      },
      {
        "sym": "$\\sigma = \\sqrt{\\text{Var}(X)}$",
        "desc": "Standard deviation of $X$"
      }
    ],
    "whenToUse": "Use for any discrete probability distribution table.",
    "examTip": "Linear transformation laws: $E(aX + b) = aE(X) + b$, and $\\text{Var}(aX + b) = a^2\\text{Var}(X)$."
  },
  {
    "id": "form-ch8-06",
    "chapter": 8,
    "title": "Binomial Probability Distribution $X \\sim B(n, p)$",
    "category": "Discrete Distributions",
    "latex": "P(X = x) = \\binom{n}{x} p^x (1-p)^{n-x} \\quad (x = 0, 1, \\dots, n), \\qquad \\mu = np, \\qquad \\sigma^2 = np(1-p)",
    "symbols": [
      {
        "sym": "$n$",
        "desc": "Number of independent Bernoulli trials"
      },
      {
        "sym": "$p$",
        "desc": "Constant probability of success on each trial"
      },
      {
        "sym": "$1 - p = q$",
        "desc": "Probability of failure on each trial"
      },
      {
        "sym": "$x$",
        "desc": "Number of successes in $n$ trials"
      }
    ],
    "whenToUse": "Use when counting successes in $n$ fixed, independent trials with constant success probability $p$.",
    "examTip": "Watch out for wording: 'at least 1' means $P(X \\ge 1) = 1 - P(X = 0)$; 'at most 2' means $P(X \\le 2) = P(0) + P(1) + P(2)$."
  },
  {
    "id": "form-ch8-07",
    "chapter": 8,
    "title": "Standard Normal Transformation & Central Limit Theorem ($Z$)",
    "category": "Normal & Sampling Distributions",
    "latex": "Z = \\frac{X - \\mu}{\\sigma} \\sim N(0, 1), \\qquad Z = \\frac{\\bar{X} - \\mu}{\\sigma / \\sqrt{n}} \\sim N(0, 1), \\qquad Z = \\frac{\\hat{p} - \\pi}{\\sqrt{\\pi(1-\\pi)/n}} \\sim N(0, 1)",
    "symbols": [
      {
        "sym": "$\\sigma_{\\bar{X}} = \\sigma / \\sqrt{n}$",
        "desc": "Standard error of the sample mean $\\bar{X}$"
      },
      {
        "sym": "$\\sigma_{\\hat{p}} = \\sqrt{\\pi(1-\\pi)/n}$",
        "desc": "Standard error of the sample proportion $\\hat{p}$"
      }
    ],
    "whenToUse": "Use $Z = \\frac{X-\\mu}{\\sigma}$ for a single observation $X$, and $Z = \\frac{\\bar{X}-\\mu}{\\sigma/\\sqrt{n}}$ when finding probabilities for a **sample mean** $\\bar{X}$ of size $n$.",
    "examTip": "The #1 exam trap in Chapter 8 is forgetting to divide $\\sigma$ by $\\sqrt{n}$ when the question asks for the probability of the sample mean $\\bar{X}$!"
  },
  {
    "id": "form-ch8-08",
    "chapter": 8,
    "title": "Student's $t$, Chi-Square ($\\chi^2$) & $F$ Sampling Distributions",
    "category": "Sampling Distributions",
    "latex": "t = \\frac{\\bar{X} - \\mu}{S / \\sqrt{n}} \\sim t_{n-1}, \\qquad \\chi^2 = \\frac{(n-1)S^2}{\\sigma^2} \\sim \\chi^2_{n-1}, \\qquad F = \\frac{S_1^2 / \\sigma_1^2}{S_2^2 / \\sigma_2^2} \\sim F_{n_1-1, n_2-1}",
    "symbols": [
      {
        "sym": "$t_{n-1}$",
        "desc": "Student's $t$-variable with $\\nu = n - 1$ degrees of freedom"
      },
      {
        "sym": "$\\chi^2_{n-1}$",
        "desc": "Chi-Square variable with $\\nu = n - 1$ degrees of freedom"
      },
      {
        "sym": "$F_{\\nu_1, \\nu_2}$",
        "desc": "$F$-variable with numerator df $\\nu_1 = n_1 - 1$ and denominator df $\\nu_2 = n_2 - 1$"
      }
    ],
    "whenToUse": "Use $t_{n-1}$ when sampling from a normal population with unknown $\\sigma$; use $\\chi^2_{n-1}$ for inferences on a single variance $\\sigma^2$; use $F$ to compare two variances.",
    "examTip": "Unlike $Z$ and $t$ (which are symmetric around $0$), $\\chi^2$ and $F$ are strictly non-negative ($\\ge 0$) and positively skewed."
  },
  {
    "id": "form-ch9-01",
    "chapter": 9,
    "title": "Confidence Interval for Population Mean $\\mu$ ($\\sigma$ Known)",
    "category": "Confidence Intervals",
    "latex": "\\bar{x} - z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}} \\;\\le\\; \\mu \\;\\le\\; \\bar{x} + z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}",
    "symbols": [
      {
        "sym": "$\\bar{x}$",
        "desc": "Sample mean (unbiased point estimate of $\\mu$)"
      },
      {
        "sym": "$z_{\\alpha/2}$",
        "desc": "Standard Normal critical value ($1.645$ for $90\\%$, $1.960$ for $95\\%$, $2.576$ for $99\\%$)"
      },
      {
        "sym": "$E = z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$",
        "desc": "Margin of error (half-width of the confidence interval)"
      }
    ],
    "whenToUse": "Use when the population standard deviation $\\sigma$ is **known** (and either the population is normal or $n \\ge 30$ by CLT).",
    "examTip": "The total width of the confidence interval is $W = \\text{Upper} - \\text{Lower} = 2E = 2z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$, and the midpoint is $\\bar{x} = \\frac{\\text{Upper} + \\text{Lower}}{2}$."
  },
  {
    "id": "form-ch9-02",
    "chapter": 9,
    "title": "Confidence Interval for Population Mean $\\mu$ ($\\sigma$ Unknown — $t$-Interval)",
    "category": "Confidence Intervals",
    "latex": "\\bar{x} - t_{\\alpha/2,\\, n-1}\\frac{s}{\\sqrt{n}} \\;\\le\\; \\mu \\;\\le\\; \\bar{x} + t_{\\alpha/2,\\, n-1}\\frac{s}{\\sqrt{n}}",
    "symbols": [
      {
        "sym": "$s$",
        "desc": "Sample standard deviation computed from the sample"
      },
      {
        "sym": "$t_{\\alpha/2,\\, n-1}$",
        "desc": "Student's $t$ critical value with $\\nu = n - 1$ degrees of freedom and upper-tail area $\\alpha/2$"
      }
    ],
    "whenToUse": "Use whenever the population standard deviation $\\sigma$ is **unknown** and estimated by the sample standard deviation $s$.",
    "examTip": "Always divide $\\alpha = 1 - \\text{Confidence Level}$ by $2$ before looking up $t_{\\alpha/2, n-1}$!"
  },
  {
    "id": "form-ch9-03",
    "chapter": 9,
    "title": "Confidence Interval for Population Proportion $\\pi$",
    "category": "Confidence Intervals",
    "latex": "\\hat{p} - z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1 - \\hat{p})}{n}} \\;\\le\\; \\pi \\;\\le\\; \\hat{p} + z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1 - \\hat{p})}{n}} \\quad \\left(\\hat{p} = \\frac{x}{n}\\right)",
    "symbols": [
      {
        "sym": "$\\hat{p} = x/n$",
        "desc": "Sample proportion of successes"
      },
      {
        "sym": "$\\pi$ (or $p$)",
        "desc": "True population proportion"
      },
      {
        "sym": "$\\sqrt{\\hat{p}(1-\\hat{p})/n}$",
        "desc": "Estimated standard error of $\\hat{p}$"
      }
    ],
    "whenToUse": "Use for large-sample binomial proportion estimation ($n\\hat{p} \\ge 5$ and $n(1-\\hat{p}) \\ge 5$).",
    "examTip": " proportions ALWAYS use the $Z$-distribution ($z_{\\alpha/2}$), never the $t$-distribution!"
  },
  {
    "id": "form-ch9-04",
    "chapter": 9,
    "title": "Confidence Interval for Population Variance $\\sigma^2$",
    "category": "Confidence Intervals",
    "latex": "\\frac{(n-1)s^2}{\\chi^2_{\\alpha/2,\\, n-1}} \\;\\le\\; \\sigma^2 \\;\\le\\; \\frac{(n-1)s^2}{\\chi^2_{1 - \\alpha/2,\\, n-1}}",
    "symbols": [
      {
        "sym": "$s^2$",
        "desc": "Sample variance"
      },
      {
        "sym": "$\\chi^2_{\\alpha/2,\\, n-1}$",
        "desc": "Upper-tail Chi-Square critical value (larger number goes in the **lower** bound denominator)"
      },
      {
        "sym": "$\\chi^2_{1-\\alpha/2,\\, n-1}$",
        "desc": "Lower-tail Chi-Square critical value (smaller number goes in the **upper** bound denominator)"
      }
    ],
    "whenToUse": "Use to construct a $100(1-\\alpha)\\%$ confidence interval for a normal population variance $\\sigma^2$ (take square roots of both endpoints for $\\sigma$).",
    "examTip": "Because $\\chi^2$ is in the denominator, the larger critical value $\\chi^2_{\\alpha/2}$ gives the lower limit!"
  },
  {
    "id": "form-ch10-01",
    "chapter": 10,
    "title": "One-Sample $z$-Test for Population Mean $\\mu$ ($\\sigma$ Known)",
    "category": "One-Sample Hypothesis Tests",
    "latex": "z = \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}} \\sim N(0, 1) \\quad \\text{under } H_0: \\mu = \\mu_0",
    "symbols": [
      {
        "sym": "$\\bar{x}$",
        "desc": "Observed sample mean"
      },
      {
        "sym": "$\\mu_0$",
        "desc": "Hypothesized population mean under $H_0$"
      },
      {
        "sym": "$\\sigma / \\sqrt{n}$",
        "desc": "Known standard error of the mean"
      }
    ],
    "whenToUse": "Use to test $H_0: \\mu = \\mu_0$ when the population standard deviation $\\sigma$ is known.",
    "examTip": "Reject $H_0$ if $z > z_\\alpha$ (right-tailed $H_1: \\mu > \\mu_0$), $z < -z_\\alpha$ (left-tailed $H_1: \\mu < \\mu_0$), or $|z| > z_{\\alpha/2}$ (two-tailed $H_1: \\mu \\neq \\mu_0$)."
  },
  {
    "id": "form-ch10-02",
    "chapter": 10,
    "title": "One-Sample $t$-Test for Population Mean $\\mu$ ($\\sigma$ Unknown)",
    "category": "One-Sample Hypothesis Tests",
    "latex": "t = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}} \\sim t_{n-1} \\quad \\text{under } H_0: \\mu = \\mu_0",
    "symbols": [
      {
        "sym": "$s$",
        "desc": "Sample standard deviation"
      },
      {
        "sym": "$\\nu = n - 1$",
        "desc": "Degrees of freedom"
      }
    ],
    "whenToUse": "Use to test $H_0: \\mu = \\mu_0$ when $\\sigma$ is unknown and estimated from the sample by $s$.",
    "examTip": "Using the $p$-value rule: Reject $H_0$ whenever $p\\text{-value} \\le \\alpha$; Fail to reject $H_0$ when $p\\text{-value} > \\alpha$."
  },
  {
    "id": "form-ch10-03",
    "chapter": 10,
    "title": "One-Sample $z$-Test for Population Proportion $\\pi$",
    "category": "One-Sample Hypothesis Tests",
    "latex": "z = \\frac{\\hat{p} - \\pi_0}{\\sqrt{\\frac{\\pi_0(1 - \\pi_0)}{n}}} \\sim N(0, 1) \\quad \\text{under } H_0: \\pi = \\pi_0",
    "symbols": [
      {
        "sym": "$\\hat{p} = x/n$",
        "desc": "Observed sample proportion"
      },
      {
        "sym": "$\\pi_0$",
        "desc": "Hypothesized population proportion under $H_0$"
      }
    ],
    "whenToUse": "Use to test $H_0: \\pi = \\pi_0$ for a single population proportion.",
    "examTip": "Crucial distinction: In a hypothesis test, the denominator uses the hypothesized $\\pi_0$, whereas in a confidence interval (Ch 9) it uses $\\hat{p}$!"
  },
  {
    "id": "form-ch10-04",
    "chapter": 10,
    "title": "One-Sample Chi-Square Test for Population Variance $\\sigma^2$",
    "category": "One-Sample Hypothesis Tests",
    "latex": "\\chi^2 = \\frac{(n - 1)s^2}{\\sigma_0^2} \\sim \\chi^2_{n-1} \\quad \\text{under } H_0: \\sigma^2 = \\sigma_0^2",
    "symbols": [
      {
        "sym": "$s^2$",
        "desc": "Observed sample variance"
      },
      {
        "sym": "$\\sigma_0^2$",
        "desc": "Hypothesized population variance under $H_0$"
      },
      {
        "sym": "$\\nu = n - 1$",
        "desc": "Degrees of freedom"
      }
    ],
    "whenToUse": "Use to test whether a normal population variance $\\sigma^2$ (or standard deviation $\\sigma$) equals a specified target value $\\sigma_0^2$.",
    "examTip": "If the question gives $\\sigma_0$ and $s$ as standard deviations, remember to **square** both of them in $\\chi^2 = \\frac{(n-1)s^2}{\\sigma_0^2}$!"
  },
  {
    "id": "form-ch11-01",
    "chapter": 11,
    "title": "Two Independent Means $z$-Test ($\\sigma_1^2, \\sigma_2^2$ Known)",
    "category": "Two-Sample Hypothesis Tests",
    "latex": "z = \\frac{(\\bar{x}_1 - \\bar{x}_2) - (\\mu_1 - \\mu_2)_0}{\\sqrt{\\frac{\\sigma_1^2}{n_1} + \\frac{\\sigma_2^2}{n_2}}} \\sim N(0, 1)",
    "symbols": [
      {
        "sym": "$\\bar{x}_1, \\bar{x}_2$",
        "desc": "Sample means from independent populations 1 and 2"
      },
      {
        "sym": "$\\sigma_1^2, \\sigma_2^2$",
        "desc": "Known population variances"
      },
      {
        "sym": "$n_1, n_2$",
        "desc": "Independent sample sizes"
      }
    ],
    "whenToUse": "Use when comparing two independent population means and both population variances $\\sigma_1^2, \\sigma_2^2$ are known.",
    "examTip": "Variances ALWAYS **add** inside the standard error square root, even though we are taking the difference $\\bar{x}_1 - \\bar{x}_2$!"
  },
  {
    "id": "form-ch11-02",
    "chapter": 11,
    "title": "Two Independent Means Pooled $t$-Test ($\\sigma_1^2 = \\sigma_2^2$ Unknown, Assumed Equal)",
    "category": "Two-Sample Hypothesis Tests",
    "latex": "s_p^2 = \\frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}, \\qquad t = \\frac{(\\bar{x}_1 - \\bar{x}_2) - (\\mu_1 - \\mu_2)_0}{\\sqrt{s_p^2\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}} \\sim t_{n_1 + n_2 - 2}",
    "symbols": [
      {
        "sym": "$s_p^2$",
        "desc": "Pooled sample variance (weighted average of $s_1^2$ and $s_2^2$)"
      },
      {
        "sym": "$\\nu = n_1 + n_2 - 2$",
        "desc": "Degrees of freedom for the pooled $t$-statistic"
      }
    ],
    "whenToUse": "Use when comparing two independent normal populations whose variances are unknown but assumed equal ($\\sigma_1^2 = \\sigma_2^2$).",
    "examTip": "$s_p^2$ must always lie strictly between $s_1^2$ and $s_2^2$. If your calculated $s_p^2$ is outside $[\\min(s_1^2, s_2^2), \\max(s_1^2, s_2^2)]$, re-check your arithmetic!"
  },
  {
    "id": "form-ch11-03",
    "chapter": 11,
    "title": "Two Independent Means Unequal-Variance $t$-Test ($\\sigma_1^2 \\neq \\sigma_2^2$ Unknown)",
    "category": "Two-Sample Hypothesis Tests",
    "latex": "t = \\frac{(\\bar{x}_1 - \\bar{x}_2) - (\\mu_1 - \\mu_2)_0}{\\sqrt{\\frac{s_1^2}{n_1} + \\frac{s_2^2}{n_2}}}, \\qquad \\nu = \\frac{\\left(\\frac{s_1^2}{n_1} + \\frac{s_2^2}{n_2}\\right)^2}{\\frac{(s_1^2/n_1)^2}{n_1 - 1} + \\frac{(s_2^2/n_2)^2}{n_2 - 1}}",
    "symbols": [
      {
        "sym": "$s_1^2, s_2^2$",
        "desc": "Sample variances (not pooled)"
      },
      {
        "sym": "$\\nu$",
        "desc": "Welch-Satterthwaite effective degrees of freedom"
      }
    ],
    "whenToUse": "Use when comparing two independent means with unknown and unequal population variances ($\\sigma_1^2 \\neq \\sigma_2^2$).",
    "examTip": "Do NOT pool the variances when the question explicitly states 'population variances cannot be assumed equal'."
  },
  {
    "id": "form-ch11-04",
    "chapter": 11,
    "title": "Paired / Dependent Samples $t$-Test ($\\mu_d$)",
    "category": "Paired Samples Inference",
    "latex": "d_i = x_{1i} - x_{2i}, \\qquad \\bar{d} = \\frac{1}{n}\\sum_{i=1}^{n} d_i, \\qquad s_d = \\sqrt{\\frac{\\sum d_i^2 - (\\sum d_i)^2/n}{n - 1}}, \\qquad t = \\frac{\\bar{d} - \\mu_{d0}}{s_d / \\sqrt{n}} \\sim t_{n-1}",
    "symbols": [
      {
        "sym": "$d_i$",
        "desc": "Difference for matched pair $i$ (e.g., Before minus After)"
      },
      {
        "sym": "$\\bar{d}, s_d$",
        "desc": "Mean and standard deviation of the $n$ paired differences"
      },
      {
        "sym": "$\\nu = n - 1$",
        "desc": "Degrees of freedom (where $n$ is the number of **pairs**)"
      }
    ],
    "whenToUse": "Use when measurements are taken on the **same subjects** (Before/After) or naturally matched pairs.",
    "examTip": "In a paired test with $n$ pairs ($2n$ raw numbers), the degrees of freedom are $\\nu = n - 1$, NOT $2n - 2$!"
  },
  {
    "id": "form-ch11-05",
    "chapter": 11,
    "title": "Two Population Proportions $z$-Test ($H_0: \\pi_1 = \\pi_2$)",
    "category": "Two-Sample Proportions",
    "latex": "\\hat{p}_c = \\frac{x_1 + x_2}{n_1 + n_2} = \\frac{n_1\\hat{p}_1 + n_2\\hat{p}_2}{n_1 + n_2}, \\qquad z = \\frac{\\hat{p}_1 - \\hat{p}_2}{\\sqrt{\\hat{p}_c(1 - \\hat{p}_c)\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}} \\sim N(0, 1)",
    "symbols": [
      {
        "sym": "$\\hat{p}_1 = x_1/n_1,\\; \\hat{p}_2 = x_2/n_2$",
        "desc": "Sample proportions in groups 1 and 2"
      },
      {
        "sym": "$\\hat{p}_c$",
        "desc": "Pooled sample proportion under $H_0: \\pi_1 = \\pi_2$"
      }
    ],
    "whenToUse": "Use to test $H_0: \\pi_1 - \\pi_2 = 0$ between two independent binomial proportions.",
    "examTip": "For a **Confidence Interval** for $\\pi_1 - \\pi_2$, do NOT pool: use $\\sqrt{\\frac{\\hat{p}_1(1-\\hat{p}_1)}{n_1} + \\frac{\\hat{p}_2(1-\\hat{p}_2)}{n_2}}$."
  },
  {
    "id": "form-ch11-06",
    "chapter": 11,
    "title": "$F$-Test for Equality of Two Population Variances ($H_0: \\sigma_1^2 = \\sigma_2^2$)",
    "category": "Variance Comparison",
    "latex": "F = \\frac{s_1^2}{s_2^2} \\sim F_{n_1 - 1,\\, n_2 - 1} \\quad \\text{under } H_0: \\sigma_1^2 = \\sigma_2^2",
    "symbols": [
      {
        "sym": "$s_1^2, s_2^2$",
        "desc": "Sample variances of populations 1 and 2"
      },
      {
        "sym": "$\\nu_1 = n_1 - 1,\\; \\nu_2 = n_2 - 1$",
        "desc": "Numerator and denominator degrees of freedom"
      }
    ],
    "whenToUse": "Use to test whether two normal populations have equal variances before deciding between the pooled $t$-test and unequal-variance $t$-test.",
    "examTip": "By placing the larger sample variance in the numerator ($s_{\\max}^2 / s_{\\min}^2$), $F \\ge 1$ and you only need the upper-tail $F$-table!"
  },
  {
    "id": "form-ch12-01",
    "chapter": 12,
    "title": "Sample Size Determination for Estimating Population Mean $\\mu$",
    "category": "Sample Size Determination",
    "latex": "n = \\left(\\frac{z_{\\alpha/2}\\,\\sigma}{E}\\right)^2 = \\frac{z_{\\alpha/2}^2\\,\\sigma^2}{E^2}",
    "symbols": [
      {
        "sym": "$n$",
        "desc": "Required minimum sample size (always round **UP** to the next integer)"
      },
      {
        "sym": "$z_{\\alpha/2}$",
        "desc": "Standard Normal critical value for desired confidence level $1 - \\alpha$"
      },
      {
        "sym": "$\\sigma$",
        "desc": "Known or pilot-estimated population standard deviation"
      },
      {
        "sym": "$E$",
        "desc": "Maximum permissible margin of error ($|\\bar{x} - \\mu| \\le E$)"
      }
    ],
    "whenToUse": "Use during survey planning to find the minimum sample size $n$ needed to estimate $\\mu$ within $\\pm E$ at confidence level $1 - \\alpha$.",
    "examTip": "Even if $n = 61.04$, you MUST round **UP** to $n = 62$ (rounding down to $61$ would make the margin of error slightly exceed $E$)."
  },
  {
    "id": "form-ch12-02",
    "chapter": 12,
    "title": "Sample Size Determination for Estimating Population Proportion $\\pi$",
    "category": "Sample Size Determination",
    "latex": "n = \\frac{z_{\\alpha/2}^2\\, p(1 - p)}{E^2} \\qquad \\left(\\text{use } p = 0.5 \\implies n = \\frac{0.25\\, z_{\\alpha/2}^2}{E^2} \\text{ if } p \\text{ unknown}\\right)",
    "symbols": [
      {
        "sym": "$p$",
        "desc": "Preliminary estimate of population proportion $\\pi$ (or $p = 0.5$ if unknown)"
      },
      {
        "sym": "$E$",
        "desc": "Maximum permissible margin of error expressed as a decimal (e.g., $3\\% \\implies E = 0.03$)"
      }
    ],
    "whenToUse": "Use to determine the minimum sample size required to estimate a population proportion $\\pi$ within $\\pm E$.",
    "examTip": "When no prior estimate of $p$ is given, set $p = 0.5$ because $p(1-p)$ achieves its maximum value of $0.25$ at $p = 0.5$, guaranteeing a conservative sample size."
  },
  {
    "id": "form-ch12-03",
    "chapter": 12,
    "title": "Finite Population Correction (FPC) for Sample Size & Standard Error",
    "category": "Sample Size Determination",
    "latex": "\\text{FPC} = \\sqrt{\\frac{N - n}{N - 1}}, \\qquad n_{\\text{adj}} = \\frac{n_0}{1 + \\frac{n_0 - 1}{N}} \\approx \\frac{n_0 N}{N + n_0}",
    "symbols": [
      {
        "sym": "$N$",
        "desc": "Known finite population size"
      },
      {
        "sym": "$n_0$",
        "desc": "Unadjusted sample size computed assuming an infinite population"
      },
      {
        "sym": "$n_{\\text{adj}}$",
        "desc": "Finite-population adjusted sample size"
      }
    ],
    "whenToUse": "Use when sampling without replacement from a finite population of size $N$ where $n/N > 0.05$.",
    "examTip": "Because $\\frac{N-n}{N-1} < 1$, the FPC reduces the standard error and lowers the required sample size $n_{\\text{adj}} < n_0$."
  }
];

window.STTN122_DECISION_TREES = [
  {
    "id": "tree-one-sample",
    "chapters": "Chapters 9 & 10 • One-Population Inference",
    "title": "Decision Tree 1: Selecting the Correct One-Sample Confidence Interval or Test Statistic",
    "description": "Follow the parameter of interest ($\\mu$, $\\pi$, or $\\sigma^2$) and whether the population variance $\\sigma^2$ is known or unknown.",
    "headers": [
      "Target Parameter & Condition",
      "Distribution",
      "Confidence Interval Formula",
      "Hypothesis Test Statistic ($H_0$)"
    ],
    "branches": [
      [
        "Population Mean $\\mu$ — **$\\sigma$ Known** (Normal pop or $n \\ge 30$)",
        "Standard Normal $Z \\sim N(0,1)$",
        "$\\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$",
        "$z = \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}}$"
      ],
      [
        "Population Mean $\\mu$ — **$\\sigma$ Unknown** (Sample $s$ used)",
        "Student's $t$ with $\\nu = n - 1$",
        "$\\bar{x} \\pm t_{\\alpha/2,\\, n-1}\\frac{s}{\\sqrt{n}}$",
        "$t = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}}$"
      ],
      [
        "Population Proportion $\\pi$ (Binomial counts $x$ out of $n$, $\\hat{p} = x/n$)",
        "Standard Normal $Z \\sim N(0,1)$",
        "$\\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$",
        "$z = \\frac{\\hat{p} - \\pi_0}{\\sqrt{\\pi_0(1-\\pi_0)/n}}$"
      ],
      [
        "Population Variance $\\sigma^2$ (Normal population)",
        "Chi-Square $\\chi^2$ with $\\nu = n - 1$",
        "$\\left[\\frac{(n-1)s^2}{\\chi^2_{\\alpha/2, n-1}},\\; \\frac{(n-1)s^2}{\\chi^2_{1-\\alpha/2, n-1}}\\right]$",
        "$\\chi^2 = \\frac{(n-1)s^2}{\\sigma_0^2}$"
      ]
    ]
  },
  {
    "id": "tree-two-sample",
    "chapters": "Chapter 11 • Two-Population Inference",
    "title": "Decision Tree 2: Selecting the Correct Two-Sample Test Statistic",
    "description": "Distinguish first between Independent Samples vs. Paired (Dependent) Samples, then check variance assumptions.",
    "headers": [
      "Sampling Design & Variance Assumption",
      "Test Statistic Formula",
      "Degrees of Freedom ($\\nu$)",
      "Critical Value Distribution"
    ],
    "branches": [
      [
        "Two Independent Means ($\\mu_1 - \\mu_2$): **$\\sigma_1^2, \\sigma_2^2$ Both Known**",
        "$z = \\frac{(\\bar{x}_1 - \\bar{x}_2) - (\\mu_1 - \\mu_2)_0}{\\sqrt{\\frac{\\sigma_1^2}{n_1} + \\frac{\\sigma_2^2}{n_2}}}$",
        "N/A ($\\infty$)",
        "Standard Normal $z_{\\alpha}$ or $z_{\\alpha/2}$"
      ],
      [
        "Two Independent Means ($\\mu_1 - \\mu_2$): **$\\sigma_1^2 = \\sigma_2^2$ Unknown, Assumed Equal (Pooled)**",
        "$t = \\frac{(\\bar{x}_1 - \\bar{x}_2) - (\\mu_1 - \\mu_2)_0}{\\sqrt{s_p^2\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}}, \\quad s_p^2 = \\frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2}$",
        "$\\nu = n_1 + n_2 - 2$",
        "Student's $t_{\\alpha, n_1+n_2-2}$"
      ],
      [
        "Two Independent Means ($\\mu_1 - \\mu_2$): **$\\sigma_1^2 \\neq \\sigma_2^2$ Unknown & Unequal**",
        "$t = \\frac{(\\bar{x}_1 - \\bar{x}_2) - (\\mu_1 - \\mu_2)_0}{\\sqrt{\\frac{s_1^2}{n_1} + \\frac{s_2^2}{n_2}}}$",
        "Welch-Satterthwaite $\\nu$",
        "Student's $t_{\\alpha, \\nu}$"
      ],
      [
        "Paired / Matched Samples ($\\mu_d$, where $d_i = x_{1i} - x_{2i}$)",
        "$t = \\frac{\\bar{d} - \\mu_{d0}}{s_d / \\sqrt{n}}$",
        "$\\nu = n - 1$ ($n =$ number of pairs)",
        "Student's $t_{\\alpha, n-1}$"
      ],
      [
        "Two Independent Proportions ($\\pi_1 - \\pi_2$, testing $H_0: \\pi_1 = \\pi_2$)",
        "$z = \\frac{\\hat{p}_1 - \\hat{p}_2}{\\sqrt{\\hat{p}_c(1-\\hat{p}_c)\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}}, \\quad \\hat{p}_c = \\frac{x_1+x_2}{n_1+n_2}$",
        "N/A ($\\infty$)",
        "Standard Normal $z_{\\alpha}$ or $z_{\\alpha/2}$"
      ],
      [
        "Ratio of Two Population Variances ($H_0: \\sigma_1^2 = \\sigma_2^2$)",
        "$F = \\frac{s_1^2}{s_2^2}$",
        "$\\nu_1 = n_1 - 1,\\; \\nu_2 = n_2 - 1$",
        "$F$-Distribution $F_{\\alpha, \\nu_1, \\nu_2}$"
      ]
    ]
  },
  {
    "id": "tree-descriptive",
    "chapters": "Chapters 3, 4 & 5 • Descriptive Measures",
    "title": "Decision Tree 3: Ungrouped vs. Grouped Continuous Formulas",
    "description": "Use exact order-statistic formulas for raw ungrouped data, and class-boundary/midpoint interpolation formulas for grouped frequency tables.",
    "headers": [
      "Measure",
      "Ungrouped Raw Data ($x_1, \\dots, x_n$)",
      "Grouped Frequency Table ($k$ classes, frequencies $f_i$, midpoints $x_i$)",
      "Key Exam Nuance"
    ],
    "branches": [
      [
        "Arithmetic Mean ($\\bar{x}$)",
        "$\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i$",
        "$\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{k} f_i x_i$",
        "Use class midpoints $x_i = (l_i + u_i)/2$ for grouped data."
      ],
      [
        "Median ($M_e$)",
        "Order data; position $= \\frac{n+1}{2}$",
        "$M_e = l_{me} + \\frac{c}{f_{me}}\\left(\\frac{n}{2} - F_{me-1}\\right)$",
        "Grouped median class is first class with $F_i \\ge \\frac{n}{2}$."
      ],
      [
        "Quartiles ($Q_1, Q_3$)",
        "Order data; position $= \\frac{j(n+1)}{4}$",
        "$Q_j = l_{Q_j} + \\frac{c}{f_{Q_j}}\\left(\\frac{j\\cdot n}{4} - F_{Q_j-1}\\right)$",
        "$IQR = Q_3 - Q_1$ and $QD = \\frac{Q_3 - Q_1}{2}$."
      ],
      [
        "Mode ($M_o$)",
        "Most frequently occurring value",
        "$M_o = l_{mo} + c\\left(\\frac{f_{mo} - f_{mo-1}}{2f_{mo} - f_{mo-1} - f_{mo+1}}\\right)$",
        "Modal class is the class with maximum frequency $f_{mo}$."
      ],
      [
        "Sample Variance ($s^2$)",
        "$s^2 = \\frac{1}{n-1}\\left[\\sum x_i^2 - \\frac{(\\sum x_i)^2}{n}\\right]$",
        "$s^2 = \\frac{1}{n-1}\\left[\\sum f_i x_i^2 - \\frac{(\\sum f_i x_i)^2}{n}\\right]$",
        "Always divide by $n - 1$ for sample variance."
      ]
    ]
  }
];
