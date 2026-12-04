window.STTN122_CHAPTERS = [
  {
    "chapter": 2,
    "title": "Sampling Methods",
    "subtitle": "Populations, Censuses, Probability & Non-Probability Sampling Designs",
    "weightBadge": "Foundation • Chapter 2",
    "svgVisual": "sampling-methods",
    "overview": "Sampling theory bridges the gap between an entire **population** ($N$ elements, described by unknown **parameters** such as $\\mu, \\sigma^2, \\pi$) and an observed **sample** ($n$ elements, summarized by **statistics** such as $\\bar{x}, s^2, \\hat{p}$). Probability sampling methods guarantee every element a known, non-zero chance of selection, enabling valid statistical inference.",
    "learningObjectives": [
      "Distinguish between a population ($N$) and a sample ($n$), and between a parameter ($\\mu, \\sigma, \\pi$) and a statistic ($\\bar{x}, s, \\hat{p}$).",
      "Compare a complete census with a sample survey in terms of cost, speed, accuracy, and destructive testing.",
      "Execute Simple Random Sampling (with and without replacement), Proportional Stratified Random Sampling ($n_i = \\frac{N_i}{N}n$), Systematic Sampling ($k = N/n$), and Cluster Sampling.",
      "Identify non-probability sampling methods (Convenience, Quota, Judgement/Purposive, and Snowball sampling) and explain why they cannot support formal margin-of-error inference.",
      "Differentiate between sampling error (random variation controllable via $n$) and non-sampling errors (selection bias, non-response bias, measurement error)."
    ],
    "sections": [
      {
        "id": "ch2-sec1",
        "title": "2.1 Fundamental Concepts: Population, Sample, Census & Frame",
        "content": "A **population** (or universe) of size $N$ is the complete collection of all elements under investigation. A **sampling unit** is an individual element selected from the **sampling frame** (the complete, non-overlapping list of all $N$ population units). A **census** enumerates all $N$ units, whereas a **sample survey** observes a subset of $n < N$ units.",
        "keyPoints": [
          "**Parameter**: A fixed (usually unknown) numerical characteristic of the population ($\\mu, \\sigma^2, \\pi$).",
          "**Statistic**: A random variable computed from sample observations ($\\bar{x}, s^2, \\hat{p}$) used to estimate a parameter.",
          "A sample survey is **mandatory** when the population is infinite or when testing is destructive (e.g., testing the breaking strength of steel cables or lifespan of fuses)."
        ],
        "comparisonTable": {
          "headers": [
            "Criterion",
            "Probability Sampling",
            "Non-Probability Sampling"
          ],
          "rows": [
            [
              "Selection Mechanism",
              "Objective random mechanism (every unit has known $p_i > 0$)",
              "Subjective human judgement, convenience, or quotas"
            ],
            [
              "Examples",
              "Simple Random, Stratified, Systematic, Cluster",
              "Convenience, Quota, Judgement (Purposive), Snowball"
            ],
            [
              "Sampling Error Estimation",
              "Can compute exact standard errors and confidence intervals",
              "Cannot quantify sampling error or confidence levels"
            ],
            [
              "Selection Bias",
              "Eliminated by randomisation",
              "High risk of selection and researcher bias"
            ]
          ]
        }
      },
      {
        "id": "ch2-sec2",
        "title": "2.2 Probability Sampling Designs (SRS, Stratified, Systematic, Cluster)",
        "content": "In **Simple Random Sampling Without Replacement (SRSWOR)**, each of the $\\binom{N}{n}$ possible samples of size $n$ has an equal probability $1/\\binom{N}{n}$ of selection. In **Stratified Random Sampling**, the population of size $N$ is divided into $k$ mutually exclusive, internally **homogeneous** strata of sizes $N_1, N_2, \\dots, N_k$, and a simple random sample of size $n_i = \\frac{N_i}{N}n$ is drawn independently from **every** stratum.",
        "keyPoints": [
          "**Random Number Table Rules (SRS)**: Determine digit-grouping width $d$ strictly from Population Size $N$ (for $N = 10^k$, use $k-1$ digits with `00..0` representing $N$, or $k$ digits `0001`–$N$). The valid pool is `1` to $N$ with leading zeros (e.g., `001` to $N$ or `0001` to $N$), **NEVER** `100` to $N$ or `1000` to $N$. Concatenate digits continuously across row breaks without dropping leftover digits at the end of a row.",
          "**Systematic Sampling**: Compute step interval $k = \\lfloor N/n \\rfloor$, pick a random start $r \\in \\{1, \\dots, k\\}$, and select units $r,\\; r+k,\\; r+2k, \\dots, r+(n-1)k$.",
          "**Cluster Sampling**: Divide the population into naturally occurring, internally **heterogeneous** groups (clusters, e.g., city blocks or schools), and randomly select a sample of whole clusters.",
          "**Stratified vs. Cluster Contrast**: Strata are homogeneous within and heterogeneous between (sample from **all** strata); Clusters are heterogeneous within and homogeneous between (sample only **some** clusters)."
        ]
      },
      {
        "id": "ch2-sec3",
        "title": "2.3 Non-Probability Methods, Sampling Error & Bias",
        "content": "Non-probability samples are useful for exploratory pilot studies but lack a known probability structure. **Quota sampling** partitions the population into subgroups like stratified sampling, but interviewers fill subgroup quotas at their own convenience rather than randomly. **Snowball sampling** is used for hidden or hard-to-reach populations where initial respondents refer subsequent participants.",
        "keyPoints": [
          "**Sampling Error**: The natural discrepancy $|\\bar{x} - \\mu|$ caused by observing only a sample $n$ instead of the full population $N$. Decreases as $n$ increases.",
          "**Non-Sampling Error**: Errors arising from defective sampling frames, non-response, leading questions, or recording mistakes. Does **not** decrease as $n$ increases (and can worsen in a large census)."
        ]
      }
    ],
    "workedArchetypes": [
      {
        "title": "Archetype 2.1: Proportional Stratified Sample Allocation",
        "problem": "A company has $N = 2\\,500$ employees across four grades: Grade A ($N_1 = 250$), Grade B ($N_2 = 500$), Grade C ($N_3 = 1\\,000$), and Grade D ($N_4 = 750$). Calculate the proportional stratified sample allocation for a total sample of $n = 150$.",
        "steps": [
          "Apply the proportional allocation formula: $$n_i = \\frac{N_i}{N}\\cdot n$$",
          "Grade A: $n_1 = \\frac{250}{2\\,500}\\times 150 = 0.10 \\times 150 = 15$",
          "Grade B: $n_2 = \\frac{500}{2\\,500}\\times 150 = 0.20 \\times 150 = 30$",
          "Grade C: $n_3 = \\frac{1\\,000}{2\\,500}\\times 150 = 0.40 \\times 150 = 60$",
          "Grade D: $n_4 = \\frac{750}{2\\,500}\\times 150 = 0.30 \\times 150 = 45$",
          "Check total: $\\sum_{i=1}^4 n_i = 15 + 30 + 60 + 45 = 150 = n$."
        ],
        "takeaway": "Each stratum's sample fraction $n_i/n$ exactly mirrors its population weight $N_i/N$."
      },
      {
        "title": "Archetype 2.2: Systematic Sampling Sequence",
        "problem": "From an ordered invoice register of $N = 1\\,200$ invoices, a systematic sample of $n = 30$ invoices is required. If the random starting number drawn between $1$ and $k$ is $r = 17$, find the first four and the last invoice numbers in the sample.",
        "steps": [
          "Calculate the sampling interval: $$k = \\frac{N}{n} = \\frac{1\\,200}{30} = 40$$",
          "Generate the sequence $r + (j-1)k$ for $j = 1, 2, 3, 4$: $17,\\; 17+40 = 57,\\; 17+80 = 97,\\; 17+120 = 137$.",
          "Find the $30$-th element ($j = 30$): $17 + (30 - 1)\\times 40 = 17 + 1\\,160 = 1\\,177$."
        ],
        "takeaway": "The $j$-th selected unit in systematic sampling is always $r + (j - 1)k$."
      },
      {
        "title": "Archetype 2.3: Random Number Table Sampling (First Principles vs. Memo Notes)",
        "problem": "A simple random sample without replacement of $n = 3$ people is drawn from a population of $N = 1\\,132$ people using the random digit rows: Row 1: `667298560444135948990882` and Row 2: `729135642771609400127345`. Find the first three people included in the sample.",
        "steps": [
          "Determine digit-grouping width $d$ strictly from Population Size $N = 1\\,132$: since $N = 1\\,132$ has $4$ digits, read $d = 4$-digit groups continuously from left to right.",
          "Define the valid pool: $0001$ to $1132$ (i.e., $1$ to $1\\,132$ with leading zeros, **never** restricting to $1000$–$1132$!).",
          "Read Row 1 ($24$ digits): `6672` ($>1132$, skip), `9856` ($>1132$, skip), `0444` ($= 444$, **1st**), `1359` ($>1132$, skip), `4899` ($>1132$, skip), `0882` ($= 882$, **2nd**).",
          "Continue into Row 2: `7291` (skip), `3564` (skip), `2771` (skip), `6094` (skip), `0012` ($= 12$, **3rd**)."
        ],
        "takeaway": "Always include leading-zero numbers (`0001`–$N$) and concatenate leftover digits continuously across row breaks."
      }
    ],
    "examTraps": [
      {
        "trap": "Dropping Leading-Zero Numbers or Leftover Row-End Digits in Random Tables",
        "fix": "For a population of size $N$ (e.g., $N = 1\\,132$), the valid pool is `0001` to $N$ (`0444` $= 444$ and `0012` $= 12$ are valid!), **never** `1000` to $N$. Concatenate leftover digits at the end of a row continuously with the start of the next row (and watch for `[OFFICIAL EXAMINER MEMO NOTE]` where an old exam key skipped initial 3-digit groups)."
      },
      {
        "trap": "Confusing Quota Sampling with Stratified Random Sampling",
        "fix": "Both divide the population into subgroups, but **Stratified Random Sampling** selects units **randomly** within each stratum (Probability method), whereas **Quota Sampling** lets interviewers pick units **non-randomly** until quotas are met (Non-probability method)."
      },
      {
        "trap": "Confusing Stratified Design with Cluster Design",
        "fix": "Use **Stratified** when subgroups are internally homogeneous (e.g., Freshman/Sophomore/Senior) and sample from **every** subgroup. Use **Cluster** when subgroups are internally diverse mini-populations (e.g., geographic city blocks) and randomly select **some** clusters."
      },
      {
        "trap": "Believing a Larger Sample Size Eliminates Non-Sampling Bias",
        "fix": "Increasing $n$ only reduces random **sampling error** ($\\sigma/\\sqrt{n}$); it does **not** fix selection bias, frame under-coverage, or leading questionnaire wording."
      }
    ]
  },
  {
    "chapter": 3,
    "title": "Frequency Distributions & Graphical Representation",
    "subtitle": "Data Types, Measurement Scales, Sturges' Rule, Histograms, Polygons & Ogives",
    "weightBadge": "Core Descriptive • Chapter 3",
    "svgVisual": "ogive-histogram",
    "overview": "Raw data must be organized according to its **type** (qualitative vs. quantitative; discrete vs. continuous) and **scale of measurement** (Nominal, Ordinal, Interval, Ratio). Grouping continuous data into $k$ class intervals using **Sturges' Rule** yields frequency tables, histograms, frequency polygons, and cumulative frequency polygons (ogives).",
    "learningObjectives": [
      "Classify variables by data type (qualitative/categorical vs. quantitative discrete or continuous) and level of measurement (Nominal, Ordinal, Interval, Ratio).",
      "Apply Sturges' rule $k \\approx 1 + 3.3\\log_{10}(n) = 1 + 1.44\\ln(n)$ and compute class width $c = \\frac{x_{\\max}-x_{\\min}}{k}$.",
      "Construct absolute ($f_i$), relative ($f_i/n$), percentage, and less-than cumulative ($<F_i$) frequency distributions.",
      "Plot and interpret Histograms (over class boundaries), Frequency Polygons (at class midpoints $x_i$), Less-Than Ogives (at upper class boundaries $u_i$), Stem-and-Leaf displays, Bar charts, and Pie charts."
    ],
    "sections": [
      {
        "id": "ch3-sec1",
        "title": "3.1 Data Types & The Four Scales of Measurement",
        "content": "**Qualitative (categorical)** variables record non-numerical attributes, whereas **Quantitative** variables record numerical quantities—either **Discrete** (countable integers, e.g., number of claims) or **Continuous** (measurable on a continuum, e.g., mass, time, temperature). Every variable belongs to one of four hierarchical measurement scales:",
        "keyPoints": [
          "**Nominal**: Categories with no natural order (e.g., blood type, marital status, faculty code). Only mode and counts are valid.",
          "**Ordinal**: Categories with a meaningful rank order, but differences between ranks are not equal (e.g., service rating: Poor/Fair/Good, military rank).",
          "**Interval**: Quantitative scale with equal unit differences but **no true (absolute) zero**—zero is arbitrary, so ratios are meaningless (e.g., temperature in $^\\circ\\text{C}$ or $^\\circ\\text{F}$, calendar year).",
          "**Ratio**: Quantitative scale with equal intervals **and a true absolute zero** indicating complete absence of the attribute (e.g., income in Rand, height, weight, reaction time)."
        ],
        "comparisonTable": {
          "headers": [
            "Scale Level",
            "Meaningful Order?",
            "Equal Differences?",
            "True Absolute Zero?",
            "Canonical Examples"
          ],
          "rows": [
            [
              "Nominal",
              "No ($=$ or $\\neq$ only)",
              "No",
              "No",
              "Gender, ID number, Eye colour, Brand"
            ],
            [
              "Ordinal",
              "Yes ($<$ or $>$)",
              "No",
              "No",
              "Academic letter grade, Star rating, Socio-economic class"
            ],
            [
              "Interval",
              "Yes",
              "Yes ($+$ and $-$)",
              "No (Arbitrary $0$)",
              "Temperature in $^\\circ\\text{C}$, IQ score, Calendar year"
            ],
            [
              "Ratio",
              "Yes",
              "Yes",
              "Yes ($\\times$ and $\\div$ valid)",
              "Salary (R), Age (years), Distance (km), Kelvin temperature"
            ]
          ]
        }
      },
      {
        "id": "ch3-sec2",
        "title": "3.2 Constructing Grouped Frequency Distributions (Sturges' Rule)",
        "content": "To summarize $n$ raw continuous observations into a frequency table, first determine the number of classes $k$ using **Sturges' rule** (STTN122 2026 Formula Sheet): $$k = 1 + 1.4\\ln(n) \\quad (\\approx 1 + 3.3\\log_{10}(n))$$ Next, compute the range $R = x_{\\max} - x_{\\min}$ and determine the class width $w = \\frac{R}{k}$, rounding up to a convenient unit so that $k \\times w > R$.",
        "keyPoints": [
          "**Class Boundaries ($l_i$ to $u_i$)**: Continuous non-overlapping limits without gaps (e.g., $[10, 20), [20, 30)$ or $9.5\\text{--}19.5$).",
          "**Class Midpoint ($x_i$)**: $x_i = \\frac{l_i + u_i}{2}$, representing all observations in class $i$ for polygon plotting and grouped mean/variance.",
          "**Less-Than Cumulative Frequency ($F_m$)**: Total number of observations strictly less than the **upper boundary** $u_m$ of class $m$."
        ]
      },
      {
        "id": "ch3-sec3",
        "title": "3.3 Graphical Representations (Histograms, Polygons, Ogives & Stem-and-Leaf)",
        "content": "Different data types require specific graphical displays: **Bar charts** (with gaps between bars) and **Pie charts** ($\\theta_i = \\frac{f_i}{n}\\times 360^\\circ$) represent qualitative/discrete categories, whereas **Histograms** (adjacent bars with no gaps over class boundaries), **Frequency Polygons**, and **Ogives** represent continuous grouped data.",
        "keyPoints": [
          "**Histogram**: Horizontal axis = class boundaries; Vertical axis = frequency $f_i$ (or relative frequency).",
          "**Frequency Polygon**: Plot points $(x_i, f_i)$ at **class midpoints** and anchor the ends to zero on the horizontal axis at one midpoint below the first class and one midpoint above the last class.",
          "**Less-Than Ogive (`<` Cumulative Polygon)**: Plot $(u_i, F_i)$ at **upper class boundaries**, starting at $(l_1, 0)$."
        ]
      }
    ],
    "workedArchetypes": [
      {
        "title": "Archetype 3.1: Sturges' Rule & Class Width Calculation",
        "problem": "A sample of $n = 80$ battery lifetimes has a minimum value of $x_{\\min} = 142\\text{ hours}$ and a maximum value of $x_{\\max} = 218\\text{ hours}$. Determine the recommended number of classes $k$ using Sturges' rule and the minimum integer class width $c$.",
        "steps": [
          "Apply the STTN122 Sturges' rule formula for $n = 80$: $$k = 1 + 1.4\\ln(80) = 1 + 1.4(4.3820) = 7.13 \\implies k = 7\\text{ classes}$$",
          "Compute the range: $R = x_{\\max} - x_{\\min} = 218 - 142 = 76$.",
          "Compute raw class width: $$c = \\frac{R}{k} = \\frac{76}{7} = 10.857 \\implies c = 11\\text{ (or } 12\\text{)} \\text{ hours}$$"
        ],
        "takeaway": "Always ensure $k \\times c > R$ so both the minimum and maximum observations fit comfortably inside the intervals."
      }
    ],
    "examTraps": [
      {
        "trap": "Plotting an Ogive at Class Midpoints Instead of Upper Class Boundaries",
        "fix": "A **Frequency Polygon** is plotted at **class midpoints** $(x_i, f_i)$, whereas a **Less-Than Ogive** (`<F`) MUST be plotted at **upper class boundaries** $(u_i, F_i)$, anchored at $(l_1, 0)$."
      },
      {
        "trap": "Classifying Temperature in Celsius ($^\\circ\\text{C}$) as a Ratio Variable",
        "fix": "Because $0^\\circ\\text{C}$ is an arbitrary freezing point of water (not the absence of thermal energy), $40^\\circ\\text{C}$ is NOT 'twice as hot' as $20^\\circ\\text{C}$. Celsius and Fahrenheit are **Interval** scales!"
      },
      {
        "trap": "Computing Class Width as Upper Limit Minus Lower Limit for Discrete Limits",
        "fix": "For integer classes written as $10\\text{--}14,\\; 15\\text{--}19$, the true boundaries are $9.5\\text{--}14.5$, so the class width is $c = 14.5 - 9.5 = 5$ (NOT $14 - 10 = 4$)."
      }
    ]
  },
  {
    "chapter": 4,
    "title": "Descriptive Measures of Location",
    "subtitle": "Ungrouped & Grouped Mean, Median, Mode, Quartiles, Percentiles & Skewness",
    "weightBadge": "High Exam Weight • Chapter 4",
    "svgVisual": "skewness-location",
    "overview": "Measures of central tendency (**Mean $\\bar{x}$**, **Median $M_e$**, **Mode $M_o$**) locate the centre of a distribution, while non-central fractiles (**Quartiles $Q_1, Q_2, Q_3$**, **Deciles $D_1\\dots D_9$**, and **Percentiles $P_1\\dots P_{99}$**) partition ordered data into equal proportions. Comparing $\\bar{x}, M_e,$ and $M_o$ immediately reveals the direction of skewness.",
    "learningObjectives": [
      "Compute the Arithmetic Mean ($\\bar{x}$), Median ($M_e$), Mode ($M_o$), Quartiles ($Q_1, Q_3$), and Percentiles ($P_m$) for ungrouped raw data.",
      "Apply the exact interpolation formulas for Grouped Mean, Grouped Median, Grouped Mode, and Grouped Quantiles from continuous frequency tables.",
      "Determine distribution symmetry or skewness using the relative positions of $\\bar{x}$, $M_e$, and $M_o$."
    ],
    "sections": [
      {
        "id": "ch4-sec1",
        "title": "4.1 Ungrouped Measures of Central Tendency & Quantiles",
        "content": "For ungrouped observations $x_1, x_2, \\dots, x_n$, the arithmetic mean is $\\bar{x} = \\frac{1}{n}\\sum_{i=1}^n x_i$. To find the median $M_e$ or any quantile ($Q_j, D_j, P_m$), **first sort the data in ascending order** $x_{(1)} \\le x_{(2)} \\le \\dots \\le x_{(n)}$ and compute the exact rank position using $(n+1)$:",
        "keyPoints": [
          "**Median Position**: $\\text{Pos}(M_e) = \\frac{n+1}{2}$. If $n$ is odd, $M_e = x_{((n+1)/2)}$; if $n$ is even, $M_e = \\frac{x_{(n/2)} + x_{(n/2 + 1)}}{2}$.",
          "**Quartile Position**: $\\text{Pos}(Q_j) = \\frac{j(n+1)}{4}$ for $j = 1, 2, 3$.",
          "**Percentile Position**: $\\text{Pos}(P_m) = \\frac{m(n+1)}{100}$ for $m = 1, \\dots, 99$. If $\\text{Pos} = k.d$, interpolate as $x_{(k)} + d\\cdot(x_{(k+1)} - x_{(k)})$."
        ]
      },
      {
        "id": "ch4-sec2",
        "title": "4.2 Grouped Frequency Table Formulas for Mean, Median, Mode & Quantiles",
        "content": "When raw observations are condensed into $k$ class intervals $[l_i, u_i)$ with frequencies $f_i$ and midpoints $x_i = (l_i + u_i)/2$, we use midpoint approximation for the mean and linear boundary interpolation for the median, quantiles, and mode:",
        "keyPoints": [
          "**Grouped Mean**: $\\bar{x} = \\frac{1}{n}\\sum_{i=1}^k f_i x_i$ where $n = \\sum f_i$.",
          "**Grouped Median**: $M_e = l_{me} + \\frac{c}{f_{me}}\\left(\\frac{n}{2} - F_{me-1}\\right)$, where the median class is the first class with cumulative frequency $F_i \\ge \\frac{n}{2}$.",
          "**Grouped Mode**: $M_o = l_{mo} + c\\left(\\frac{f_{mo} - f_{mo-1}}{2f_{mo} - f_{mo-1} - f_{mo+1}}\\right)$, where the modal class has the highest frequency $f_{mo}$.",
          "**Ogive Linear Interpolation Formula**: $\\frac{P_2 - P_1}{T_2 - T_1} = \\frac{P - P_1}{T_g - T_1}$ (used to interpolate percentiles, quartiles, or cumulative counts between class boundaries $T_1$ and $T_2$)."
        ],
        "comparisonTable": {
          "headers": [
            "Distribution Shape",
            "Relationship Among $\\bar{x}, M_e, M_o$",
            "Tail Direction",
            "Best Measure of Location"
          ],
          "rows": [
            [
              "Symmetric",
              "$\\bar{x} = M_e = M_o$",
              "Balanced tails",
              "Arithmetic Mean $\\bar{x}$"
            ],
            [
              "Positively Skewed (Right-Skewed)",
              "$M_o < M_e < \\bar{x}$",
              "Long tail to the right ($+$)",
              "Median $M_e$ (resistant to high outliers)"
            ],
            [
              "Negatively Skewed (Left-Skewed)",
              "$\\bar{x} < M_e < M_o$",
              "Long tail to the left ($-$)",
              "Median $M_e$ (resistant to low outliers)"
            ]
          ]
        }
      }
    ],
    "workedArchetypes": [
      {
        "title": "Archetype 4.1: Grouped Median & Mode Interpolation",
        "problem": "In a grouped distribution of $n = 60$ commuters, the class $[20,\\; 30)$ has frequency $f = 18$, the preceding class $[10,\\; 20)$ has cumulative frequency $F = 15$ (and frequency $11$), and the following class $[30,\\; 40)$ has frequency $12$. Compute the grouped Median $M_e$ and Mode $M_o$ assuming $[20,\\; 30)$ is the modal class.",
        "steps": [
          "Locate the median class: $\\frac{n}{2} = \\frac{60}{2} = 30$. Since $F_{[10,20)} = 15 < 30$ and $F_{[20,30)} = 15 + 18 = 33 \\ge 30$, the median class is $[20,\\; 30)$ with $l_{me} = 20, c = 10, f_{me} = 18, F_{me-1} = 15$.",
          "Compute $M_e$: $$M_e = 20 + \\frac{10}{18}(30 - 15) = 20 + \\frac{150}{18} = 20 + 8.333 = 28.33$$",
          "Compute $M_o$ with $l_{mo}=20, c=10, f_{mo}=18, f_{mo-1}=11, f_{mo+1}=12$: $$M_o = 20 + 10\\left(\\frac{18 - 11}{2(18) - 11 - 12}\\right) = 20 + 10\\left(\\frac{7}{13}\\right) = 25.38$$"
        ],
        "takeaway": "Always verify that both $M_e$ and $M_o$ fall strictly inside the interval $[20,\\; 30)$!"
      }
    ],
    "examTraps": [
      {
        "trap": "Computing Ungrouped Median or Quartiles Without Sorting the Data First",
        "fix": "Always sort the raw numbers in ascending order $x_{(1)} \\le x_{(2)} \\le \\dots \\le x_{(n)}$ before applying $\\frac{j(n+1)}{4}$."
      },
      {
        "trap": "Using $F_{me}$ Instead of $F_{me-1}$ in the Grouped Median Formula",
        "fix": "$F_{me-1}$ is the cumulative frequency of the class **strictly before** the median class, so that $\\left(\\frac{n}{2} - F_{me-1}\\right)$ is always positive."
      },
      {
        "trap": "Reversing the Skewness Inequality",
        "fix": "Remember: the **Mean $\\bar{x}$ is always pulled toward the long tail**, and the **Median $M_e$ always sits between $\\bar{x}$ and $M_o$**."
      }
    ]
  },
  {
    "chapter": 5,
    "title": "Descriptive Measures of Spread",
    "subtitle": "Range, IQR, Quartile Deviation, Variance, Standard Deviation, CV & Box Plots",
    "weightBadge": "High Exam Weight • Chapter 5",
    "svgVisual": "boxplot-spread",
    "overview": "Two datasets can have the exact same mean $\\bar{x}$ yet completely different variability. Measures of spread quantify dispersion around the centre using absolute distance (**Range $R$**, **Interquartile Range $IQR$**, **Quartile Deviation $QD$**), squared deviations around the mean (**Variance $s^2$** and **Standard Deviation $s$**), or unitless relative dispersion (**Coefficient of Variation $CV$**).",
    "learningObjectives": [
      "Compute Range ($R$), Interquartile Range ($IQR = Q_3 - Q_1$), and Quartile Deviation ($QD = \\frac{Q_3 - Q_1}{2}$).",
      "Calculate Sample Variance ($s^2$) and Standard Deviation ($s$) for both ungrouped and grouped datasets using the shortcut sum-of-squares formulas.",
      "Compare relative dispersion across datasets with different units or means using the Coefficient of Variation ($CV = \\frac{s}{\\bar{x}}\\times 100\\%$).",
      "Construct the Five-Number Summary ($\\text{Min}, Q_1, M_e, Q_3, \\text{Max}$) and identify outliers using Box-and-Whisker inner fences."
    ],
    "sections": [
      {
        "id": "ch5-sec1",
        "title": "5.1 Variance, Standard Deviation & Coefficient of Variation",
        "content": "Because $\\sum (x_i - \\bar{x}) = 0$ identically, sample variance squares the deviations and divides by degrees of freedom $n - 1$ to yield an unbiased estimator of $\\sigma^2$: $$s^2 = \\frac{1}{n-1}\\sum_{i=1}^n (x_i - \\bar{x})^2 = \\frac{1}{n-1}\\left[\\sum_{i=1}^n x_i^2 - \\frac{(\\sum_{i=1}^n x_i)^2}{n}\\right]$$ For grouped data with class frequencies $f_i$ and midpoints $x_i$, replace $x_i$ with $f_i x_i$: $$s^2 = \\frac{1}{n-1}\\left[\\sum_{i=1}^k f_i x_i^2 - \\frac{(\\sum_{i=1}^k f_i x_i)^2}{n}\\right]$$",
        "keyPoints": [
          "**Standard Deviation ($s = \\sqrt{s^2}$)**: Restores the original units of measurement (unlike $s^2$, which is in squared units).",
          "**Coefficient of Variation ($CV$)**: $CV = \\frac{s}{\\bar{x}}\\times 100\\%$ measures relative variability per unit of the mean.",
          "**Effect of Linear Transformations ($y_i = a + bx_i$)**: Adding a constant $a$ shifts the mean ($\\bar{y} = a + b\\bar{x}$) but leaves spread **unchanged** ($s_y = |b|s_x,\\; s_y^2 = b^2 s_x^2$)."
        ]
      },
      {
        "id": "ch5-sec2",
        "title": "5.2 Five-Number Summary, IQR, Quartile Deviation & Box Plots",
        "content": "The **Five-Number Summary** consists of $\\text{Min},\\; Q_1,\\; M_e,\\; Q_3,\\; \\text{Max}$. A **Box-and-Whisker Plot** draws a box from $Q_1$ to $Q_3$ (length $= IQR = Q_3 - Q_1$) with a vertical line at the median $M_e$, and whiskers extending to the most extreme observations inside the **inner fences**: $$\\text{Lower Fence} = Q_1 - 1.5\\times IQR, \\qquad \\text{Upper Fence} = Q_3 + 1.5\\times IQR$$",
        "keyPoints": [
          "Any observation strictly below $Q_1 - 1.5\\times IQR$ or strictly above $Q_3 + 1.5\\times IQR$ is flagged as an **outlier**.",
          "If the distance $Q_3 - M_e > M_e - Q_1$ and the right whisker is longer than the left whisker, the distribution is **positively skewed**."
        ]
      }
    ],
    "workedArchetypes": [
      {
        "title": "Archetype 5.1: Shortcut Sample Variance & Coefficient of Variation",
        "problem": "For a sample of $n = 6$ observations, $\\sum x_i = 42$ and $\\sum x_i^2 = 334$. Calculate the sample mean $\\bar{x}$, sample variance $s^2$, sample standard deviation $s$, and coefficient of variation $CV$.",
        "steps": [
          "Compute the sample mean: $\\bar{x} = \\frac{42}{6} = 7.0$.",
          "Compute the sample variance using the shortcut formula: $$s^2 = \\frac{1}{6 - 1}\\left[334 - \\frac{42^2}{6}\\right] = \\frac{1}{5}\\left[334 - 294\\right] = \\frac{40}{5} = 8.0$$",
          "Compute the sample standard deviation: $s = \\sqrt{8.0} = 2.8284$.",
          "Compute the Coefficient of Variation: $$CV = \\frac{2.8284}{7.0}\\times 100\\% = 40.41\\%$$"
        ],
        "takeaway": "Variance $s^2$ can NEVER be negative! If you obtain a negative numerator, you accidentally swapped $\\sum x_i^2$ and $(\\sum x_i)^2$."
      }
    ],
    "examTraps": [
      {
        "trap": "Dividing by $n$ Instead of $n - 1$ for Sample Variance $s^2$",
        "fix": "Always divide by $n - 1$ when computing sample variance $s^2$. Dividing by $n$ gives the biased population variance $\\sigma^2$."
      },
      {
        "trap": "Confusing Interquartile Range ($IQR$) with Quartile Deviation ($QD$)",
        "fix": "$IQR = Q_3 - Q_1$, whereas Quartile Deviation (semi-interquartile range) is half of that: $QD = \\frac{Q_3 - Q_1}{2}$."
      },
      {
        "trap": "Adding a Constant to Variance When Data Are Shifted",
        "fix": "If every observation is increased by $+50$, the mean increases by $+50$, but the range, $IQR$, variance $s^2$, and standard deviation $s$ remain **completely unchanged**!"
      }
    ]
  },
  {
    "chapter": 6,
    "title": "Simple Regression & Correlation Analysis",
    "subtitle": "Scatter Plots, Pearson's r, Least-Squares Line, R² & Multiple Regression R_a²",
    "weightBadge": "Major Exam Topic • Chapter 6",
    "svgVisual": "regression-scatter",
    "overview": "Regression and correlation analyse bivariate paired data $(x_i, y_i)$ where $X$ is the **independent (explanatory/predictor)** variable and $Y$ is the **dependent (response)** variable, as well as multiple linear regression $y = \\beta_0 + \\beta_1 x_1 + \\dots + \\beta_k x_k + \\varepsilon$. **Correlation ($r$)** measures linear association, whereas **Regression ($\\hat{y} = a + bx$)** models the functional relationship for prediction.",
    "learningObjectives": [
      "Compute the corrected sums of squares $S_{xx}, S_{yy}$ and cross-product $S_{xy}$ from raw data or summary totals.",
      "Estimate the Least-Squares Regression Line $\\hat{y} = a + bx$ (where $b = S_{xy}/S_{xx}$ and $a = \\bar{y} - b\\bar{x}$) and interpret the slope $b$ and intercept $a$.",
      "Calculate Pearson's correlation coefficient $r$ and the Coefficient of Determination $R^2 = r^2$, and distinguish interpolation from extrapolation.",
      "Interpret Multiple Regression computer output, compute Adjusted $R_a^2 = 1 - \\frac{n-1}{n-k-1}(1 - R^2)$, and interpret partial slope coefficients (holding other predictors constant)."
    ],
    "sections": [
      {
        "id": "ch6-sec1",
        "title": "6.1 Method of Least Squares ($\\hat{y} = b_0 + b_1 x$) & Residuals",
        "content": "Given $n$ pairs $(x_i, y_i)$, the Method of Least Squares chooses $b_0$ and $b_1$ to minimize the Residual Sum of Squares $SSE = \\sum_{i=1}^n e_i^2 = \\sum_{i=1}^n (y_i - \\hat{y}_i)^2$: $$b_1 = \\frac{S_{xy}}{S_{xx}} = \\frac{\\sum x_i y_i - \\frac{(\\sum x_i)(\\sum y_i)}{n}}{\\sum x_i^2 - \\frac{(\\sum x_i)^2}{n}}, \\qquad b_0 = \\bar{y} - b_1\\bar{x}$$",
        "keyPoints": [
          "**Slope Interpretation ($b_1$)**: The estimated change in the dependent variable $Y$ for a $1$-unit increase in the independent variable $X$.",
          "**Intercept Interpretation ($b_0$)**: The predicted value of $Y$ when $X = 0$ (only physically meaningful if $X = 0$ lies near the observed domain of $X$).",
          "**Danger of Extrapolation**: Predicting $\\hat{y}$ for values of $x$ far outside $[x_{\\min}, x_{\\max}]$ is unreliable because the linear relationship may not hold outside the sample range."
        ]
      },
      {
        "id": "ch6-sec2",
        "title": "6.2 Pearson's $r$, Coefficient of Determination $R^2$ & Multiple Regression $R_a^2$",
        "content": "Pearson's product-moment correlation coefficient $r = \\frac{s_{xy}}{s_x s_y}$ satisfies $-1 \\le r \\le +1$. Squaring $r$ gives the **Coefficient of Determination** $R^2 = r^2$, the proportion of variation in $Y$ explained by the model. For multiple regression with $n$ observations and $k$ predictors, the **Adjusted Coefficient of Determination** penalizes extra predictors: $$R_a^2 = 1 - \\frac{n - 1}{n - k - 1}(1 - R^2)$$",
        "keyPoints": [
          "Algebraic identity linking $r$ and $b$: $b = r\\frac{s_y}{s_x}$, so $r$ and $b$ **always share the same algebraic sign**.",
          "Multiple regression partial slope $b_j$: the average change in $Y$ per $1$-unit increase in $X_j$, **provided all other predictors remain constant**.",
          "In multiple regression variable-contribution tables, $R^2_i$ gives the $R^2$ of the reduced model when predictor $X_i$ is removed, and $R^2 - R^2_i$ measures $X_i$'s unique contribution."
        ]
      }
    ],
    "workedArchetypes": [
      {
        "title": "Archetype 6.1: Complete Regression, Correlation & Hypothesis Test",
        "problem": "For $n = 11$ branches, advertising spend $x$ and sales $y$ yield $\\bar{x} = 20, \\bar{y} = 100, S_{xx} = 250, S_{yy} = 1\\,600,$ and $S_{xy} = 500$. Find (a) the least-squares regression line $\\hat{y} = b_0 + b_1 x$, (b) Pearson's $r$ and $R^2$, and (c) the test statistic $t$ for $H_0: \\rho = 0$.",
        "steps": [
          "Compute slope $b_1$ and intercept $b_0$: $$b_1 = \\frac{S_{xy}}{S_{xx}} = \\frac{500}{250} = 2.0, \\qquad b_0 = \\bar{y} - b_1\\bar{x} = 100 - 2.0(20) = 60.0 \\implies \\hat{y} = 60 + 2x$$",
          "Compute Pearson's $r$ and $R^2$: $$r = \\frac{500}{\\sqrt{250 \\times 1\\,600}} = \\frac{500}{\\sqrt{400\\,000}} = \\frac{500}{632.4555} = +0.7906, \\qquad R^2 = r^2 = 0.6250\\; (62.5\\%)$$",
          "Compute the $t$-statistic with $\\nu = n - 2 = 9$: $$t = 0.7906\\sqrt{\\frac{11 - 2}{1 - 0.6250}} = 0.7906\\sqrt{\\frac{9}{0.375}} = 0.7906\\sqrt{24} = 3.873$$"
        ],
        "takeaway": "Notice $R^2 = \\frac{b_1 S_{xy}}{S_{yy}} = \\frac{2.0 \\times 500}{1\\,600} = \\frac{1\\,000}{1\\,600} = 0.625$ directly!"
      }
    ],
    "examTraps": [
      {
        "trap": "Dividing $S_{xy}$ by $S_{yy}$ Instead of $S_{xx}$ When Computing Slope $b_1$",
        "fix": "For the regression of $Y$ on $X$ ($\\hat{y} = b_0 + b_1 x$), the denominator of $b_1 = \\frac{S_{xy}}{S_{xx}}$ is ALWAYS $S_{xx}$ (the independent variable's sum of squares)."
      },
      {
        "trap": "Reporting a Negative Sign for $R^2$ or Forgetting the Negative Sign of $r$ When Given $R^2$ and $b_1 < 0$",
        "fix": "$R^2 = r^2$ is ALWAYS non-negative ($0 \\le R^2 \\le 1$). Conversely, if given $R^2 = 0.81$ and $\\hat{y} = 50 - 3.2x$, then $r = -\\sqrt{0.81} = -0.90$ because $b_1 = -3.2 < 0$!"
      },
      {
        "trap": "Using $\\nu = n - 1$ Instead of $\\nu = n - 2$ in the Correlation $t$-Test",
        "fix": "Bivariate regression/correlation estimates two parameters, so degrees of freedom are always $\\nu = n - 2$."
      }
    ]
  },
  {
    "chapter": 7,
    "title": "Time-Series Analysis",
    "subtitle": "Trend, Seasonal, Cyclical & Irregular Components, Moving Averages & Zero-Sum Trend",
    "weightBadge": "Major Exam Topic • Chapter 7",
    "svgVisual": "timeseries-decomposition",
    "overview": "A **time series** $Y_1, Y_2, \\dots, Y_n$ is a sequence of observations recorded at regular chronological intervals (monthly, quarterly, annually). Classical time-series analysis examines four movement components—**Long-Term Trend ($L$ or $T$)**, **Seasonal Variation ($S$)**, **Cyclical Fluctuation ($C$)**, and **Irregular Shock ($I$)**—and estimates trends via **Moving Averages** and the **Zero-Sum Least-Squares Trend Line**.",
    "learningObjectives": [
      "Define and distinguish the four time-series movement components ($L/T, S, C, I$).",
      "Compute odd-period ($3$-year, $5$-year) Moving Averages to smooth short-term fluctuations.",
      "Apply zero-sum time coding ($\\sum x_i = 0$) with a chosen origin year to fit $\\hat{y} = a + bx$ using $a = \\bar{y}$ and $b = \\frac{\\sum xy}{\\sum x^2}$.",
      "Forecast future time-series values by substituting the coded future period $x$ into $\\hat{y} = a + bx$."
    ],
    "sections": [
      {
        "id": "ch7-sec1",
        "title": "7.1 The Four Components of a Time Series ($T, S, C, I$)",
        "content": "Every chronological business or economic series is driven by four distinct forces:",
        "keyPoints": [
          "**Trend ($T_t$)**: Smooth, long-term upward or downward movement over many years (driven by population growth, technology, or inflation).",
          "**Seasonal Variation ($S_t$)**: Regular, periodic fluctuations that repeat within **one calendar year or less** (e.g., Q4 retail peak, winter electricity demand).",
          "**Cyclical Variation ($C_t$)**: Multi-year wave-like expansions and contractions around the trend (business cycles lasting $2\\text{--}10+$ years).",
          "**Irregular / Random Variation ($I_t$)**: Unpredictable, short-term erratic shocks (strikes, floods, sudden policy announcements)."
        ],
        "comparisonTable": {
          "headers": [
            "Feature",
            "Seasonal Component ($S_t$)",
            "Cyclical Component ($C_t$)"
          ],
          "rows": [
            [
              "Duration of Cycle",
              "Strictly within 1 year (quarterly, monthly, weekly)",
              "Multi-year ($2$ to $10+$ years)"
            ],
            [
              "Regularity of Timing",
              "Fixed calendar timing every year",
              "Variable duration and unpredictable turning points"
            ],
            [
              "Primary Cause",
              "Weather, holidays, school/tax calendar",
              "Macroeconomic expansions and recessions"
            ]
          ]
        }
      },
      {
        "id": "ch7-sec2",
        "title": "7.2 Moving Averages & Zero-Sum Coded Least-Squares Trend",
        "content": "A **$k$-year moving average** replaces each middle period's value with the arithmetic mean of $k$ consecutive observations (e.g., $3$-year MA at $t$ averages $Y_{t-1}, Y_t, Y_{t+1}$, losing $(k-1)/2$ observations at each end). For the **zero-sum least-squares trend line** $\\hat{y} = a + bx$, shifting the origin so $\\sum x = 0$ simplifies the normal equations to: $$a = \\bar{y} = \\frac{\\sum y}{n}, \\qquad b = \\frac{\\sum xy}{\\sum x^2}$$",
        "keyPoints": [
          "**Odd number of years ($n$ odd)**: Set $x = 0$ at the middle year ($\\dots, -2, -1, 0, 1, 2, \\dots$).",
          "**Even number of years ($n$ even)**: Use symmetric odd integers ($\\dots, -3, -1, +1, +3, \\dots$) centred between the two middle years.",
          "**Forecasting**: Always compute $x_{\\text{future}}$ relative to the exact year of origin used to fit $a$ and $b$."
        ]
      }
    ],
    "workedArchetypes": [
      {
        "title": "Archetype 7.1: 3-Year Moving Average & Zero-Sum Coded Trend Forecast",
        "problem": "Annual sales (in R thousands) from 2018 to 2022 are $1200, 1350, 1500, 1600, 1750$. (a) Compute the 3-year moving average for 2020. (b) Fit the zero-sum trend line with 2020 as origin and forecast 2025.",
        "steps": [
          "(a) 3-year MA for 2020 averages 2019, 2020, and 2021: $$\\text{MA}_{2020} = \\frac{1350 + 1500 + 1600}{3} = 1483.33$$",
          "(b) With origin $2020$, $x = [-2, -1, 0, 1, 2]$ so $\\sum x = 0$ and $\\sum x^2 = 10$.",
          "Compute $a = \\frac{7400}{5} = 1480$ and $b = \\frac{-2(1200) - 1(1350) + 0 + 1(1600) + 2(1750)}{10} = \\frac{1350}{10} = 135$.",
          "For 2025, $x = 2025 - 2020 = 5$: $\\hat{y}_{2025} = 1480 + 135(5) = 2155$."
        ],
        "takeaway": "Moving averages lose observations at both ends of the series; zero-sum coding makes $\\sum x = 0$ so $b = \\sum xy / \\sum x^2$."
      }
    ],
    "examTraps": [
      {
        "trap": "Using $x = 2025$ Instead of Coded $x = 2025 - \\text{Origin}$ in Forecasts",
        "fix": "When the trend line is fitted with zero-sum coding (e.g. origin $= 2020$), you MUST substitute $x = \\text{target year} - \\text{origin} = 5$, not the raw calendar year."
      },
      {
        "trap": "Confusing Cyclical Movement ($C$) with Irregular Variation ($I$)",
        "fix": "Natural disasters (floods, droughts) and human shocks (strikes, wars) cause **irregular variation ($I$)**; multi-year business expansions/contractions around the trend are **cyclical ($C$)**."
      }
    ]
  },
  {
    "chapter": 8,
    "title": "Probability & Probability Distributions",
    "subtitle": "Probability Rules, Continuous PDFs, Normal Distribution, CLT & Student's t",
    "weightBadge": "Highest Exam Weight • Chapter 8",
    "svgVisual": "normal-clt",
    "overview": "Probability theory provides the mathematical foundation for statistical inference. Chapter 8 covers classical probability rules, **continuous random variables** (PDF $f(x)$ vs. probabilities as areas, and reading relative frequency histograms), the **Normal distribution $N(\\mu, \\sigma^2)$**, the **Central Limit Theorem** for $\\bar{X}$, and **Student's $t$** sampling distribution.",
    "learningObjectives": [
      "Apply sample spaces, the Addition Rule $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$, and Conditional Probability $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$.",
      "Test for mutual exclusivity ($P(A \\cap B) = 0$) vs. statistical independence ($P(A \\cap B) = P(A)P(B)$).",
      "Distinguish PDF values $f(x)$ from interval probabilities $P(a \\le X \\le b) = P(a < X < b)$ for continuous random variables (where $P(X = x) = 0$), and read probabilities from relative frequency histograms.",
      "Standardize normal variables ($Z = \\frac{X-\\mu}{\\sigma}$) and sample means ($Z = \\frac{\\bar{X}-\\mu}{\\sigma/\\sqrt{n}}$ via the Central Limit Theorem), including inverse normal quantiles."
    ],
    "sections": [
      {
        "id": "ch8-sec1",
        "title": "8.1 Probability Rules, Independence & Continuous Random Variables",
        "content": "For any events $A$ and $B$ in sample space $S$, $0 \\le P(A) \\le 1$, $P(S) = 1$, and $P(\\bar{A}) = 1 - P(A)$. The general addition and multiplication rules govern unions and intersections:",
        "keyPoints": [
          "**Addition Rule**: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
          "**Conditional Probability**: $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$ for $P(B) > 0$.",
          "**Continuous Random Variable $X$**: $P(X = x) = 0$ for any exact point $x$, so $P(a \\le X \\le b) = P(a < X < b)$. Note $f(x)$ is a *density* height, NOT a probability ($P(a \\le X \\le b) \\neq f(b) - f(a)$)."
        ],
        "comparisonTable": {
          "headers": [
            "Property",
            "Mutually Exclusive (Disjoint) Events",
            "Statistically Independent Events"
          ],
          "rows": [
            [
              "Defining Condition",
              "$A \\cap B = \\emptyset \\implies P(A \\cap B) = 0$",
              "$P(A \\cap B) = P(A)\\cdot P(B)$"
            ],
            [
              "Conditional Probability $P(A \\mid B)$",
              "$P(A \\mid B) = 0$ (if $B$ happens, $A$ cannot)",
              "$P(A \\mid B) = P(A)$ ($B$ has no effect on $A$)"
            ],
            [
              "Addition Rule $P(A \\cup B)$",
              "$P(A) + P(B)$",
              "$P(A) + P(B) - P(A)P(B)$"
            ]
          ]
        }
      },
      {
        "id": "ch8-sec2",
        "title": "8.2 Normal Distribution, Central Limit Theorem & Student's $t$",
        "content": "If $X \\sim N(\\mu, \\sigma^2)$, then $Z = \\frac{X - \\mu}{\\sigma} \\sim N(0, 1)$. By the **Central Limit Theorem (CLT)**, for random samples of size $n$ from any population with mean $\\mu$ and variance $\\sigma^2$, the sample mean $\\bar{X}$ is approximately normally distributed with mean $E(\\bar{X}) = \\mu$ and standard error $\\sigma_{\\bar{X}} = \\frac{\\sigma}{\\sqrt{n}}$: $$Z = \\frac{\\bar{X} - \\mu}{\\sigma / \\sqrt{n}} \\sim N(0, 1)$$",
        "keyPoints": [
          "**Individual Normal Observation $X$**: $Z = \\frac{X - \\mu}{\\sigma} \\sim N(0, 1)$.",
          "**Sample Mean $\\bar{X}$ (CLT)**: $Z = \\frac{\\bar{X} - \\mu}{\\sigma / \\sqrt{n}} \\sim N(0, 1)$ with standard error $\\sigma_{\\bar{X}} = \\frac{\\sigma}{\\sqrt{n}}$.",
          "**Student's $t_{n-1}$**: Replacing unknown $\\sigma$ with sample $S$ gives $t = \\frac{\\bar{X}-\\mu}{S/\\sqrt{n}} \\sim t_{n-1}$ (symmetric, heavier tails than $Z$)."
        ]
      }
    ],
    "workedArchetypes": [
      {
        "title": "Archetype 8.2: Individual Observation $X$ vs. Sample Mean $\\bar{X}$ (CLT)",
        "problem": "Monthly water consumption is normally distributed with $\\mu = 30\\text{ kL}$ and $\\sigma = 6\\text{ kL}$. Find (a) $P(X > 33)$ for a single household, and (b) $P(\\bar{X} > 33)$ for a random sample of $n = 16$ households.",
        "steps": [
          "(a) For a single household $X$, standardize with $\\sigma = 6$: $$z = \\frac{33 - 30}{6} = +0.50 \\implies P(Z > 0.50) = 1 - 0.6915 = 0.3085$$",
          "(b) For the sample mean $\\bar{X}$ of $n = 16$, use the standard error $\\sigma_{\\bar{X}} = \\frac{6}{\\sqrt{16}} = 1.5$: $$z = \\frac{33 - 30}{1.5} = +2.00 \\implies P(Z > 2.00) = 1 - 0.9772 = 0.0228$$"
        ],
        "takeaway": "Averaging $n = 16$ observations cuts the standard deviation by a factor of $\\sqrt{16} = 4$, making extreme sample averages much rarer!"
      }
    ],
    "examTraps": [
      {
        "trap": "Equating Mutually Exclusive with Independent",
        "fix": "If $P(A) > 0$ and $P(B) > 0$, mutually exclusive events have $P(A \\cap B) = 0$, whereas independent events have $P(A \\cap B) = P(A)P(B) > 0$. They are never the same!"
      },
      {
        "trap": "Forgetting $\\sqrt{n}$ in the Denominator When Computing Probabilities for $\\bar{X}$",
        "fix": "Read the question carefully: if it asks about a **single item** $X$, divide by $\\sigma$; if it asks about the **mean of $n$ items** $\\bar{X}$, divide by $\\sigma/\\sqrt{n}$."
      },
      {
        "trap": "Using $\\sigma^2$ Instead of $\\sigma$ when Standardizing $X \\sim N(\\mu, \\sigma^2)$",
        "fix": "Standard notation $X \\sim N(50, 16)$ gives the **variance** $\\sigma^2 = 16$, so you must take the square root $\\sigma = \\sqrt{16} = 4$ before computing $Z = (X - 50)/4$!"
      }
    ]
  },
  {
    "chapter": 9,
    "title": "Point & Interval Estimation",
    "subtitle": "Unbiased Estimators, Confidence Intervals for Mean μ (z vs. t) & Proportion π",
    "weightBadge": "High Exam Weight • Chapter 9",
    "svgVisual": "confidence-intervals",
    "overview": "A **point estimate** (such as $\\bar{x}$ for $\\mu$ or $\\hat{p}$ for $\\pi$) provides a single number but no indication of precision. An **interval estimate (Confidence Interval)** surrounds the point estimate with a **Margin of Error ($E$)** derived from the sampling distribution, guaranteeing that $100(1-\\alpha)\\%$ of such intervals constructed from repeated samples will capture the true population parameter.",
    "learningObjectives": [
      "Evaluate point estimators using the criteria of Unbiasedness ($E(\\hat{\\theta}) = \\theta$), Efficiency (minimum variance), and Consistency.",
      "Construct and interpret $100(1-\\alpha)\\%$ Confidence Intervals for $\\mu$ when $\\sigma$ is known ($z$-interval) and when $\\sigma$ is unknown ($t$-interval with $\\nu = n - 1$).",
      "Construct and interpret $100(1-\\alpha)\\%$ Confidence Intervals for a population proportion $\\pi$ using $\\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$.",
      "Extract the point estimate $\\bar{x}$ and margin of error $E$ directly from given confidence limits $[L, U]$."
    ],
    "sections": [
      {
        "id": "ch9-sec1",
        "title": "9.1 Properties of Good Point Estimators",
        "content": "An estimator $\\hat{\\theta}$ is a rule/formula that produces a point estimate from sample data:",
        "keyPoints": [
          "**Unbiasedness**: $E(\\hat{\\theta}) = \\theta$. The sample mean $\\bar{X}$, sample variance $S^2$ (with divisor $n-1$), and sample proportion $\\hat{p}$ are all unbiased estimators of $\\mu, \\sigma^2,$ and $\\pi$.",
          "**Efficiency**: Among two unbiased estimators, the one with the **smaller variance** $\\text{Var}(\\hat{\\theta})$ is more efficient (for normal data, $\\text{Var}(\\bar{X}) < \\text{Var}(M_e)$).",
          "**Consistency**: As $n \\to \\infty$, $\\hat{\\theta}$ converges in probability to $\\theta$ because its standard error shrinks to $0$."
        ]
      },
      {
        "id": "ch9-sec2",
        "title": "9.2 Confidence Intervals for $\\mu$ ($z$ vs. $t$) and Proportion $\\pi$",
        "content": "Every symmetric confidence interval has the structure $\\text{Point Estimate} \\pm (\\text{Critical Value})\\times(\\text{Standard Error})$:",
        "keyPoints": [
          "**Mean $\\mu$ with $\\sigma$ Known**: $\\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$.",
          "**Mean $\\mu$ with $\\sigma$ Unknown**: $\\bar{x} \\pm t_{\\alpha/2, n-1}\\frac{s}{\\sqrt{n}}$.",
          "**Proportion $\\pi$**: $\\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$ where $\\hat{p} = \\frac{x}{n}$.",
          "**Recovering $\\bar{x}$ and $E$ from $[L, U]$**: $\\bar{x} = \\frac{L + U}{2}$ and $E = \\frac{U - L}{2}$."
        ],
        "comparisonTable": {
          "headers": [
            "Confidence Level $(1-\\alpha)$",
            "Significance $\\alpha$",
            "Tail Area $\\alpha/2$",
            "$z_{\\alpha/2}$ Critical Value"
          ],
          "rows": [
            [
              "$90\\%$",
              "$0.10$",
              "$0.050$",
              "$1.645$"
            ],
            [
              "$95\\%$",
              "$0.05$",
              "$0.025$",
              "$1.960$"
            ],
            [
              "$98\\%$",
              "$0.02$",
              "$0.010$",
              "$2.326$"
            ],
            [
              "$99\\%$",
              "$0.01$",
              "$0.005$",
              "$2.576$"
            ]
          ]
        }
      }
    ],
    "workedArchetypes": [
      {
        "title": "Archetype 9.1: 95% Student's t Confidence Interval for μ (σ Unknown)",
        "problem": "A random sample of $n = 16$ bags of maize meal yields a sample mean weight of $\\bar{x} = 12.40\\text{ kg}$ and a sample standard deviation of $s = 0.80\\text{ kg}$. Construct a $95\\%$ confidence interval for the true population mean weight $\\mu$.",
        "steps": [
          "Since population $\\sigma$ is unknown, use the $t$-distribution with $\\nu = n - 1 = 15$ degrees of freedom.",
          "For a $95\\%$ confidence level, $\\alpha = 0.05 \\implies \\alpha/2 = 0.025$, giving $t_{0.025, 15} = 2.131$.",
          "Compute the standard error and margin of error: $$SE = \\frac{s}{\\sqrt{n}} = \\frac{0.80}{\\sqrt{16}} = 0.20, \\qquad E = 2.131 \\times 0.20 = 0.4262$$",
          "Form the interval: $12.40 \\pm 0.4262 \\implies [11.97\\text{ kg};\\; 12.83\\text{ kg}]$."
        ],
        "takeaway": "Increasing the confidence level (e.g., from $95\\%$ to $99\\%$) increases $t_{\\alpha/2}$ and makes the interval **wider**, whereas increasing $n$ makes the interval **narrower**."
      }
    ],
    "examTraps": [
      {
        "trap": "Misinterpreting a 95% Confidence Interval as 'There is a 95% Probability that μ Lies in [11.97, 12.83]'",
        "fix": "The population parameter $\\mu$ is a **fixed constant**, not a random variable! Once computed, the interval either contains $\\mu$ or it does not; $95\\%$ refers to the long-run success rate of the **procedure** across repeated samples."
      },
      {
        "trap": "Using $t_{\\alpha, n-1}$ Instead of $t_{\\alpha/2, n-1}$ for a Confidence Interval",
        "fix": "Confidence intervals are always two-sided, so always split $\\alpha$ into two tails of $\\alpha/2$ each!"
      }
    ]
  },
  {
    "chapter": 10,
    "title": "Hypothesis Testing — One Population",
    "subtitle": "Null & Alternative Hypotheses, Type I & II Errors, One-Sample z & t Tests",
    "weightBadge": "Highest Exam Weight • Chapter 10",
    "svgVisual": "one-sample-z-t",
    "overview": "A ** statistical hypothesis test** evaluates a claim about a population parameter by weighing sample evidence against a baseline **Null Hypothesis ($H_0$)** in favour of a research **Alternative Hypothesis ($H_1$)**. Decisions are made at significance level $\\alpha$ using either the **Critical Value (Rejection Region)** method or the **$p$-value** method.",
    "learningObjectives": [
      "Formulate $H_0$ (always containing $=, \\le,$ or $\\ge$) and $H_a$ ($\\neq$ two-tailed, $>$ right-tailed, or $<$ left-tailed).",
      "Define Type I error ($\\alpha = P(\\text{Reject } H_0 \\mid H_0 \\text{ true})$), Type II error ($\\beta = P(\\text{Fail to reject } H_0 \\mid H_0 \\text{ false})$), and Statistical Power ($1 - \\beta$).",
      "Conduct one-sample $z$-tests ($\\sigma$ known or large $n$) and $t$-tests ($\\sigma$ unknown, $\\nu = n - 1$) for a population mean $\\mu$.",
      "Conduct one-sample $z$-tests for a population proportion $\\pi$ using $z = \\frac{\\hat{p} - \\pi_0}{\\sqrt{\\pi_0(1-\\pi_0)/n}}$."
    ],
    "sections": [
      {
        "id": "ch10-sec1",
        "title": "10.1 Structure of Hypothesis Testing & Type I / Type II Errors",
        "content": "The **Null Hypothesis ($H_0$)** represents the status quo or no-effect value (e.g., $H_0: \\mu = \\mu_0$) and always includes equality. The **Alternative Hypothesis ($H_1$)** represents the research claim we seek evidence to support:",
        "keyPoints": [
          "**Two-Tailed Test ($H_1: \\mu \\neq \\mu_0$)**: Reject $H_0$ if $|\\text{Test Stat}| > \\text{Crit}_{\\alpha/2}$.",
          "**Right-Tailed Test ($H_1: \\mu > \\mu_0$)**: Reject $H_0$ if $\\text{Test Stat} > +\\text{Crit}_{\\alpha}$.",
          "**Left-Tailed Test ($H_1: \\mu < \\mu_0$)**: Reject $H_0$ if $\\text{Test Stat} < -\\text{Crit}_{\\alpha}$.",
          "**Universal $p$-value Rule**: Reject $H_0$ if and only if $p\\text{-value} \\le \\alpha$."
        ],
        "comparisonTable": {
          "headers": [
            "Decision \\ True State of Nature",
            "$H_0$ is Actually TRUE",
            "$H_0$ is Actually FALSE ($H_1$ True)"
          ],
          "rows": [
            [
              "Fail to Reject $H_0$",
              "Correct Decision (Probability $= 1 - \\alpha$)",
              "**Type II Error** (Probability $= \\beta$)"
            ],
            [
              "Reject $H_0$",
              "**Type I Error** (Significance level $= \\alpha$)",
              "Correct Decision (**Power** $= 1 - \\beta$)"
            ]
          ]
        }
      },
      {
        "id": "ch10-sec2",
        "title": "10.2 One-Sample Test Statistics for $\\mu$ and $\\pi$",
        "content": "Every one-sample test statistic measures how many standard errors the sample point estimate lies away from the hypothesized parameter under $H_0$:",
        "keyPoints": [
          "**Mean $\\mu$ ($\\sigma$ Known / Large Sample)**: $Z = \\frac{\\bar{X} - \\mu_0}{\\sigma / \\sqrt{n}} \\sim N(0,1)$ (or $S/\\sqrt{n}$ when $n$ is large).",
          "**Mean $\\mu$ ($\\sigma$ Unknown)**: $T = \\frac{\\bar{X} - \\mu_0}{S / \\sqrt{n}} \\sim t_{n-1}$.",
          "**Proportion $\\pi$**: $Z = \\frac{\\hat{P} - \\pi_0}{\\sqrt{\\pi_0(1 - \\pi_0)/n}} \\sim N(0,1)$."
        ]
      }
    ],
    "workedArchetypes": [
      {
        "title": "Archetype 10.1: One-Sample Proportion z-Test",
        "problem": "A telecommunications provider claims that at most $10\\%$ of its customers experience dropped calls ($H_0: \\pi = 0.10$). In a random sample of $n = 400$ customers, $x = 52$ report dropped calls. Test at $\\alpha = 0.05$ whether the true proportion exceeds $10\\%$ ($H_1: \\pi > 0.10$).",
        "steps": [
          "Compute the sample proportion: $\\hat{p} = \\frac{52}{400} = 0.13$.",
          "Compute the test statistic using the null proportion $\\pi_0 = 0.10$: $$z = \\frac{0.13 - 0.10}{\\sqrt{\\frac{0.10(1 - 0.10)}{400}}} = \\frac{0.03}{\\sqrt{0.000225}} = \\frac{0.03}{0.015} = +2.00$$",
          "Find the right-tailed critical value at $\\alpha = 0.05$: $z_{0.05} = +1.645$.",
          "Conclusion: Since $z_{\\text{calc}} = 2.00 > 1.645$ (and $p\\text{-value} = 0.0228 < 0.05$), **reject $H_0$** and conclude at the $5\\%$ significance level that the dropped-call proportion exceeds $10\\%$."
        ],
        "takeaway": "Always use $\\pi_0(1-\\pi_0)$ in the denominator of the hypothesis test statistic, NOT $\\hat{p}(1-\\hat{p})$!"
      }
    ],
    "examTraps": [
      {
        "trap": "Writing Sample Statistics ($\\bar{x}$ or $\\hat{p}$) Inside $H_0$ or $H_1$",
        "fix": "Hypotheses are ALWAYS statements about **population parameters** ($\\mu, \\pi, \\sigma^2, \\rho$), never about sample statistics ($\\bar{x}, \\hat{p}, s^2, r$)."
      },
      {
        "trap": "Saying 'Accept $H_0$' Instead of 'Fail to Reject $H_0$'",
        "fix": "Failing to reject $H_0$ only means sample evidence is insufficient to disprove $H_0$ at level $\\alpha$; it does not prove $H_0$ is definitely true."
      }
    ]
  },
  {
    "chapter": 11,
    "title": "Hypothesis Testing — Two Populations",
    "subtitle": "Independent Means (Large-Sample Z & Pooled t) and Two Population Proportions (Z)",
    "weightBadge": "Highest Exam Weight • Chapter 11",
    "svgVisual": "two-sample-comparison",
    "overview": "Chapter 11 extends hypothesis testing to compare **two independent populations**: the difference between two means ($\\mu_1 - \\mu_2$) using either large-sample $Z$ or the pooled-variance $t$-test ($\\nu = n_1 + n_2 - 2$), and the difference between two proportions ($\\pi_1 - \\pi_2$) using the pooled proportion $\\hat{P} = \\frac{X_1 + X_2}{n_1 + n_2}$.",
    "learningObjectives": [
      "Formulate two-sample null and alternative hypotheses for $\\mu_1 - \\mu_2$ and $\\pi_1 - \\pi_2$.",
      "Conduct large-sample $Z$-tests for two independent means ($Z = \\frac{\\bar{X}_1 - \\bar{X}_2}{\\sqrt{S_1^2/n_1 + S_2^2/n_2}}$), including back-solving for an unknown sample size $n_1$ or $n_2$.",
      "Compute the pooled sample standard deviation $S_p = \\sqrt{\\frac{(n_1-1)S_1^2 + (n_2-1)S_2^2}{n_1+n_2-2}}$ and conduct the pooled $t$-test ($\\nu = n_1 + n_2 - 2$).",
      "Conduct the two-proportion $Z$-test using the pooled proportion $\\hat{P} = \\frac{X_1+X_2}{n_1+n_2}$."
    ],
    "sections": [
      {
        "id": "ch11-sec1",
        "title": "11.1 Comparing Two Independent Population Means ($\\mu_1 - \\mu_2$)",
        "content": "When two random samples of sizes $n_1$ and $n_2$ are drawn **independently** from two populations, choose between three cases based on the population variances $\\sigma_1^2, \\sigma_2^2$:",
        "keyPoints": [
          "**Large-Sample Two-Mean $Z$-Test**: $Z = \\frac{\\bar{X}_1 - \\bar{X}_2}{\\sqrt{(S_1^2/n_1) + (S_2^2/n_2)}} \\sim N(0,1)$.",
          "**Pooled-Variance $t$-Test ($\\sigma_1^2 = \\sigma_2^2$ Unknown, Assumed Equal)**: Compute $S_p = \\sqrt{\\frac{(n_1-1)S_1^2 + (n_2-1)S_2^2}{n_1+n_2-2}}$ and $T = \\frac{\\bar{X}_1 - \\bar{X}_2}{S_p\\sqrt{\\frac{1}{n_1} + \\frac{1}{n_2}}} \\sim t_{n_1+n_2-2}$."
        ]
      },
      {
        "id": "ch11-sec2",
        "title": "11.2 Two Population Proportions ($\\pi_1 - \\pi_2$)",
        "content": "To test $H_0: \\pi_1 = \\pi_2$ between two independent populations, pool the total successes across both samples to estimate the common null proportion $\\hat{P} = \\frac{X_1 + X_2}{n_1 + n_2}$.",
        "keyPoints": [
          "**Pooled Proportion**: $\\hat{P} = \\frac{X_1 + X_2}{n_1 + n_2}$.",
          "**Two Proportions $Z$-Statistic**: $Z = \\frac{\\hat{P}_1 - \\hat{P}_2}{\\sqrt{\\hat{P}(1-\\hat{P})\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}} \\sim N(0,1)$."
        ]
      }
    ],
    "workedArchetypes": [
      {
        "title": "Archetype 11.1: Two-Sample Pooled t-Test for Independent Means",
        "problem": "Two teaching methods are compared using independent random samples: Group 1 ($n_1 = 12, \\bar{x}_1 = 78.0, s_1 = 6.0$) and Group 2 ($n_2 = 10, \\bar{x}_2 = 72.0, s_2 = 5.0$). Assuming equal population variances ($\\sigma_1^2 = \\sigma_2^2$), calculate the pooled variance $s_p^2$, the test statistic $t$ for $H_0: \\mu_1 - \\mu_2 = 0$, and the degrees of freedom $\\nu$.",
        "steps": [
          "Calculate degrees of freedom: $\\nu = n_1 + n_2 - 2 = 12 + 10 - 2 = 20$.",
          "Compute pooled variance $s_p^2$ (remembering to square $s_1=6$ and $s_2=5$): $$s_p^2 = \\frac{(12 - 1)(6.0)^2 + (10 - 1)(5.0)^2}{12 + 10 - 2} = \\frac{11(36) + 9(25)}{20} = \\frac{396 + 225}{20} = \\frac{621}{20} = 31.05$$",
          "Compute the pooled $t$-statistic: $$t = \\frac{78.0 - 72.0}{\\sqrt{31.05\\left(\\frac{1}{12} + \\frac{1}{10}\\right)}} = \\frac{6.0}{\\sqrt{31.05(0.18333)}} = \\frac{6.0}{\\sqrt{5.6925}} = \\frac{6.0}{2.3859} = +2.515$$"
        ],
        "takeaway": "Always check whether the problem gives standard deviations ($s_1, s_2$) or variances ($s_1^2, s_2^2$) before substituting into $s_p^2$!"
      }
    ],
    "examTraps": [
      {
        "trap": "Subtracting Variances Inside the Standard Error Square Root ($\\frac{\\sigma_1^2}{n_1} - \\frac{\\sigma_2^2}{n_2}$)",
        "fix": "Because $\\text{Var}(\\bar{X}_1 - \\bar{X}_2) = \\text{Var}(\\bar{X}_1) + \\text{Var}(\\bar{X}_2)$, variances ALWAYS **add** under the square root!"
      }
    ]
  }
];
