// STTN122 Canonical Curriculum Definitions (Chapters 2-12)
// Based on Elementary Statistical Methods (7th Edition) & NWU STTN122 Course Material
window.STTN122_DEFINITIONS = [
  {
    "id": "def-ch2-01",
    "chapter": 2,
    "term": "Population",
    "symbol": "$N$",
    "category": "Sampling & Surveys",
    "definition": "The complete collection of all elements, individuals, or items of interest in a statistical investigation about which conclusions are to be drawn, with total size denoted by $N$.",
    "distinctionNote": "Do not confuse the target population ($N$) with the sample ($n$). If data are collected from every single element in the population ($n = N$), the study is a census rather than a sample survey.",
    "relatedTerms": [
      "Sample",
      "Census",
      "Parameter",
      "Sampling Frame"
    ]
  },
  {
    "id": "def-ch2-02",
    "chapter": 2,
    "term": "Sample",
    "symbol": "$n$",
    "category": "Sampling & Surveys",
    "definition": "A finite subset of $n$ elements ($n < N$) selected from the population $N$ to observe and analyze in order to make statistical inferences about the entire population.",
    "distinctionNote": "A sample is only useful for statistical inference if it is representative of the population, which requires probability sampling methods rather than subjective selection.",
    "relatedTerms": [
      "Population",
      "Statistic",
      "Probability Sampling",
      "Sample Survey"
    ]
  },
  {
    "id": "def-ch2-03",
    "chapter": 2,
    "term": "Parameter",
    "symbol": "$\\mu, \\sigma^{2}, \\sigma, \\pi$",
    "category": "Sampling & Surveys",
    "definition": "A fixed numerical summary measure that describes a characteristic of an entire population, such as the population mean $\\mu$, population variance $\\sigma^{2}$, or population proportion $\\pi$.",
    "distinctionNote": "Parameters are fixed constants (usually unknown unless a census is conducted) and are denoted by Greek letters ($\\mu, \\sigma, \\pi$), whereas statistics vary from sample to sample and use Roman letters ($\\bar{x}, s, \\hat{p}$).",
    "relatedTerms": [
      "Statistic",
      "Population",
      "Point Estimator"
    ]
  },
  {
    "id": "def-ch2-04",
    "chapter": 2,
    "term": "Statistic",
    "symbol": "$\\bar{x}, s^{2}, s, \\hat{p}$",
    "category": "Sampling & Surveys",
    "definition": "A numerical summary measure calculated strictly from sample observations ($n$), such as the sample mean $\\bar{x}$, sample variance $s^{2}$, or sample proportion $\\hat{p}$, used to estimate an unknown population parameter.",
    "distinctionNote": "Because a statistic depends on which random sample is drawn, it is a random variable with its own sampling distribution, unlike a population parameter which is a fixed constant.",
    "relatedTerms": [
      "Parameter",
      "Sample",
      "Sampling Distribution"
    ]
  },
  {
    "id": "def-ch2-05",
    "chapter": 2,
    "term": "Census vs. Sample Survey",
    "symbol": "$n = N \\text{ vs. } n < N$",
    "category": "Sampling & Surveys",
    "definition": "A census observes and records data for every element in the population ($n = N$), whereas a sample survey observes only a selected subset ($n < N$) of the population.",
    "distinctionNote": "NWU Exam Trap: When a census is conducted, statistical inference (confidence intervals and hypothesis testing) is unnecessary because the exact population parameters are known, though descriptive statistics are still required to summarize the data.",
    "relatedTerms": [
      "Population",
      "Sample",
      "Statistical Inference",
      "Descriptive Statistics"
    ]
  },
  {
    "id": "def-ch2-06",
    "chapter": 2,
    "term": "Sampling Frame",
    "symbol": "—",
    "category": "Sampling & Surveys",
    "definition": "The physical or electronic list, directory, map, or register of all identifiable sampling units in the population from which the sample is actually drawn.",
    "distinctionNote": "A discrepancy between the target population and the sampling frame (such as an outdated telephone directory omitting cell-phone-only households) causes frame error, a major source of non-sampling selection bias.",
    "relatedTerms": [
      "Population",
      "Simple Random Sampling",
      "Non-Sampling Error"
    ]
  },
  {
    "id": "def-ch2-07",
    "chapter": 2,
    "term": "Simple Random Sampling (SRS)",
    "symbol": "$\\binom{N}{n}$",
    "category": "Sampling & Surveys",
    "definition": "A probability sampling technique in which every individual element in the population of size $N$ has an equal probability of selection, and every possible subset of size $n$ has an equal chance of being chosen.",
    "distinctionNote": "Can be performed with replacement (an element can be chosen more than once) or without replacement (each element is chosen at most once). When using a random number table for $N = 8010$, read $4$-digit groups and skip numbers $> 8010$ or $0000$.",
    "relatedTerms": [
      "Stratified Random Sampling",
      "Systematic Sampling",
      "Sampling Frame"
    ]
  },
  {
    "id": "def-ch2-08",
    "chapter": 2,
    "term": "Stratified Random Sampling",
    "symbol": "$n_{i} = \\frac{N_{i}}{N}n$",
    "category": "Sampling & Surveys",
    "definition": "A probability sampling method where a heterogeneous population of size $N$ is partitioned into $k$ non-overlapping, internally homogeneous subgroups called strata ($N_{1} + N_{2} + \\dots + N_{k} = N$), and a simple random sample of size $n_{i}$ is drawn independently from each stratum.",
    "distinctionNote": "Contrast with cluster sampling: in stratified sampling, strata are homogeneous within and heterogeneous between, and we sample from EVERY stratum using proportional allocation $n_{i} = \\frac{N_{i}}{N}n$.",
    "relatedTerms": [
      "Cluster Sampling",
      "Simple Random Sampling",
      "Proportional Allocation"
    ]
  },
  {
    "id": "def-ch2-09",
    "chapter": 2,
    "term": "Cluster Sampling & Systematic Sampling",
    "symbol": "$k = \\frac{N}{n}$",
    "category": "Sampling & Surveys",
    "definition": "In cluster sampling, the population is divided into natural geographic or organizational groups (clusters) that are internally heterogeneous, and a random sample of clusters is selected. In systematic sampling, elements are numbered $1$ to $N$, a random start $r \\in \\{1, \\dots, k\\}$ is chosen, and every $k$-th element ($k = \\text{round}(N/n)$) is selected.",
    "distinctionNote": "Cluster sampling is cost-effective when no master list of individuals exists (only a list of clusters like universities or city blocks). Systematic sampling fails if the list has a hidden periodic cycle matching $k$.",
    "relatedTerms": [
      "Stratified Random Sampling",
      "Simple Random Sampling",
      "Probability Sampling"
    ]
  },
  {
    "id": "def-ch2-10",
    "chapter": 2,
    "term": "Sampling Error vs. Non-Sampling Error",
    "symbol": "$\\bar{x} - \\mu$",
    "category": "Sampling & Surveys",
    "definition": "Sampling error is the natural, random discrepancy between a sample statistic and the true population parameter caused solely by observing a subset $n < N$. Non-sampling error (including observation error, recording mistakes, and non-response bias) arises from human or procedural flaws during data collection.",
    "distinctionNote": "NWU Exam Favourite: Mistakenly recording a rugby player's height as $1.98\\text{ m}$ instead of $1.89\\text{ m}$ is a sampling observation error (non-sampling error), NOT a sampling error! Increasing $n$ reduces sampling error but cannot fix non-sampling bias.",
    "relatedTerms": [
      "Non-Probability Sampling",
      "Census vs. Sample Survey",
      "Bias"
    ]
  },
  {
    "id": "def-ch3-01",
    "chapter": 3,
    "term": "Qualitative vs. Quantitative Data",
    "symbol": "—",
    "category": "Data & Distributions",
    "definition": "Qualitative (categorical) data classify elements into non-numerical categories or attributes (or numerical codes where arithmetic is meaningless), whereas quantitative data represent numerical counts or measurements on which arithmetic operations are meaningful.",
    "distinctionNote": "Even if qualitative categories are coded with numbers (e.g., $1 = \\text{Apple}, 2 = \\text{Banana}, 3 = \\text{Pear}$), it is NOT sensible to calculate the arithmetic mean $\\bar{x}$ of those codes; only the mode $M_{o}$ is meaningful.",
    "relatedTerms": [
      "Discrete vs. Continuous Data",
      "Nominal Scale",
      "Ordinal Scale"
    ]
  },
  {
    "id": "def-ch3-02",
    "chapter": 3,
    "term": "Discrete vs. Continuous Data",
    "symbol": "$x_{i} \\in \\mathbb{Z} \\text{ vs. } x \\in [a, b]$",
    "category": "Data & Distributions",
    "definition": "Discrete quantitative data arise from counting processes and can assume only isolated (usually integer) values, whereas continuous quantitative data arise from measuring processes and can assume any real value within a continuous interval.",
    "distinctionNote": "Examples of discrete data: number of bedrooms in a house, number of students passing STTN122. Examples of continuous data: time taken to write a test, mass in $\\text{kg}$, height in $\\text{m}$.",
    "relatedTerms": [
      "Qualitative vs. Quantitative Data",
      "Interval Scale",
      "Ratio Scale"
    ]
  },
  {
    "id": "def-ch3-03",
    "chapter": 3,
    "term": "Nominal & Ordinal Measurement Scales",
    "symbol": "—",
    "category": "Data & Distributions",
    "definition": "The nominal scale classifies qualitative data into mutually exclusive, unordered categories (e.g., gender, blood type). The ordinal scale classifies data into categories that have a meaningful natural rank order, but where differences between ranks are not quantifiable (e.g., service ratings: poor, fair, good).",
    "distinctionNote": "Both nominal and ordinal scales apply to qualitative data. For nominal data, only the mode and frequency proportions can be used; for ordinal data, both the mode and median can be determined, but never the mean.",
    "relatedTerms": [
      "Interval & Ratio Measurement Scales",
      "Qualitative vs. Quantitative Data"
    ]
  },
  {
    "id": "def-ch3-04",
    "chapter": 3,
    "term": "Interval & Ratio Measurement Scales",
    "symbol": "$0 \\text{ arbitrary vs. } 0 \\text{ absolute}$",
    "category": "Data & Distributions",
    "definition": "The interval scale measures quantitative data with equal unit differences between values but has no true (absolute) zero point (e.g., temperature in $^{\\circ}\\text{C}$, calendar year). The ratio scale has both equal unit intervals and a true absolute zero indicating the complete absence of the attribute (e.g., income, mass, count of students).",
    "distinctionNote": "Because the ratio scale has a true zero, ratios like 'twice as much' ($20\\text{ kg}$ vs. $10\\text{ kg}$) are valid. On the interval scale ($20^{\\circ}\\text{C}$ vs. $10^{\\circ}\\text{C}$), differences are meaningful, but ratios are not.",
    "relatedTerms": [
      "Nominal & Ordinal Measurement Scales",
      "Discrete vs. Continuous Data"
    ]
  },
  {
    "id": "def-ch3-05",
    "chapter": 3,
    "term": "Sturges' Rule",
    "symbol": "$k \\approx 1 + 1.4\\ln(n)$",
    "category": "Data & Distributions",
    "definition": "An empirical guideline used to determine the approximate number of class intervals $k$ when grouping $n$ raw observations into a frequency distribution: $k = 1 + 1.4\\ln(n)$ (on the NWU formula sheet) or equivalently $k = 1 + 3.3\\log_{10}(n) \\approx 1 + 1.44\\ln(n)$.",
    "distinctionNote": "Always check the exact formula sheet formula $k = 1 + 1.4\\ln(n)$ in NWU exams and round $k$ to a convenient integer (typically rounding up to the next integer so all observations fit).",
    "relatedTerms": [
      "Class Width",
      "Grouped Frequency Distribution",
      "Range"
    ]
  },
  {
    "id": "def-ch3-06",
    "chapter": 3,
    "term": "Class Width & Class Midpoint",
    "symbol": "$w = \\frac{R}{k}, \\quad m_{i} = \\frac{l_{i} + u_{i}}{2}$",
    "category": "Data & Distributions",
    "definition": "The class width $w$ (or $c$) is the length of a class interval, estimated as $w = \\frac{R}{k} = \\frac{x_{\\max} - x_{\\min}}{k}$ and equals the difference between upper and lower boundaries of a class ($u_{i} - l_{i}$). The class midpoint $m_{i}$ (or $x_{i}$) is the exact center of the $i$-th class interval: $m_{i} = \\frac{l_{i} + u_{i}}{2}$.",
    "distinctionNote": "When calculating the mean or variance of grouped continuous data, the fundamental assumption is that all $f_{i}$ observations within class $i$ are concentrated at the class midpoint $m_{i}$ because the original raw values are no longer available.",
    "relatedTerms": [
      "Sturges' Rule",
      "Grouped Frequency Distribution",
      "Arithmetic Mean"
    ]
  },
  {
    "id": "def-ch3-07",
    "chapter": 3,
    "term": "Frequency, Relative Frequency & Percentage Frequency",
    "symbol": "$f_{i}, \\quad r_{i} = \\frac{f_{i}}{n}, \\quad 100r_{i}\\%$",
    "category": "Data & Distributions",
    "definition": "The class frequency $f_{i}$ is the count of observations falling into class $i$ ($\\sum_{i=1}^{k} f_{i} = n$). The relative frequency $r_{i} = \\frac{f_{i}}{n}$ expresses this count as a proportion of the sample size ($\\sum_{i=1}^{k} r_{i} = 1$), and multiplying by $100$ yields the percentage frequency.",
    "distinctionNote": "In a pie chart, the central angle for category $i$ is calculated directly from its relative frequency: $\\text{Angle}_{i} = r_{i} \\times 360^{\\circ} = \\frac{f_{i}}{n} \\times 360^{\\circ}$.",
    "relatedTerms": [
      "Cumulative Frequency",
      "Pie Chart & Bar Chart",
      "Histogram"
    ]
  },
  {
    "id": "def-ch3-08",
    "chapter": 3,
    "term": "Cumulative Frequency Distribution",
    "symbol": "$F_{i} = \\sum_{j=1}^{i} f_{j}$",
    "category": "Data & Distributions",
    "definition": "A running total of frequencies showing how many observations lie below the upper boundary of each class ('less-than' cumulative frequency, $<F$) or at/above the lower boundary of each class ('greater-than' cumulative frequency, $>F$).",
    "distinctionNote": "To recover an individual class frequency $f_{i}$ from a 'less-than' cumulative frequency column, subtract consecutive cumulative frequencies: $f_{i} = F_{i} - F_{i-1}$. The final '<' cumulative frequency always equals the sample size $n$.",
    "relatedTerms": [
      "Ogive (Cumulative Frequency Polygon)",
      "Frequency, Relative Frequency & Percentage Frequency"
    ]
  },
  {
    "id": "def-ch3-09",
    "chapter": 3,
    "term": "Histogram & Frequency Polygon",
    "symbol": "—",
    "category": "Data & Distributions",
    "definition": "A histogram is a graph of a grouped continuous frequency distribution using adjacent vertical rectangles whose bases span the class boundaries $[l_{i}, u_{i})$ and whose heights represent $f_{i}$ or $r_{i}$. A frequency polygon connects the points $(m_{i}, f_{i})$ above each class midpoint with straight lines, anchored to zero on the horizontal axis one class width below the first midpoint and above the last midpoint.",
    "distinctionNote": "Unlike a bar chart (used for qualitative or discrete data, with gaps between bars), a histogram has NO gaps between adjacent rectangles because the horizontal scale is continuous.",
    "relatedTerms": [
      "Class Width & Class Midpoint",
      "Ogive (Cumulative Frequency Polygon)",
      "Bar & Pie Charts"
    ]
  },
  {
    "id": "def-ch3-10",
    "chapter": 3,
    "term": "Ogive (Cumulative Frequency Polygon) & Stem-and-Leaf Plot",
    "symbol": "$(u_{i}, F_{i})$",
    "category": "Data & Distributions",
    "definition": "An ogive plots cumulative frequencies $F_{i}$ (or cumulative percentages) against the upper class boundaries $u_{i}$, starting at $(l_{1}, 0)$ and rising monotonically to $(u_{k}, n)$. A stem-and-leaf plot splits each raw numerical observation into a leading 'stem' (e.g., tens digit) and a trailing 'leaf' (e.g., ones digit), preserving the exact raw values while displaying distribution shape.",
    "distinctionNote": "Because a stem-and-leaf plot retains every exact individual observation, you use UNGROUPED formulas ($\\frac{n+1}{2}, \\frac{n+1}{4}$) for its median and quartiles. On an ogive, raw values are lost, so you read quantiles at $\\frac{n}{2}, \\frac{n}{4}, \\frac{3n}{4}$ on the vertical cumulative frequency axis.",
    "relatedTerms": [
      "Cumulative Frequency Distribution",
      "Median",
      "Quartiles, Deciles & Percentiles"
    ]
  },
  {
    "id": "def-ch4-01",
    "chapter": 4,
    "term": "Arithmetic Mean (Ungrouped Data)",
    "symbol": "$\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_{i}$",
    "category": "Measures of Location",
    "definition": "The sum of all $n$ individual observations in a sample divided by the sample size $n$. For an entire population of $N$ elements, the population mean is $\\mu = \\frac{1}{N}\\sum_{i=1}^{N} x_{i}$.",
    "distinctionNote": "The arithmetic mean is unique and uses every observation in the dataset, making it mathematically tractable, but it is highly sensitive to extreme values (outliers) and skewness. The sum of deviations from the mean is always zero: $\\sum_{i=1}^{n}(x_{i} - \\bar{x}) = 0$.",
    "relatedTerms": [
      "Arithmetic Mean (Grouped Data)",
      "Median",
      "Skewness & Location Relationships"
    ]
  },
  {
    "id": "def-ch4-02",
    "chapter": 4,
    "term": "Arithmetic Mean (Grouped Data)",
    "symbol": "$\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{k} f_{i}m_{i}$",
    "category": "Measures of Location",
    "definition": "For grouped discrete data with values $x_{i}$ and frequencies $f_{i}$, $\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{k} f_{i}x_{i}$. For grouped continuous data with class intervals, $\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{k} f_{i}m_{i}$, where $m_{i}$ is the midpoint of class $i$ and $n = \\sum_{i=1}^{k} f_{i}$.",
    "distinctionNote": "Never divide by the number of classes $k$! Always divide $\\sum f_{i}m_{i}$ by the total frequency $n = \\sum f_{i}$. This yields an approximation to the true raw mean under the assumption that observations in class $i$ are centered at $m_{i}$.",
    "relatedTerms": [
      "Arithmetic Mean (Ungrouped Data)",
      "Class Width & Class Midpoint"
    ]
  },
  {
    "id": "def-ch4-03",
    "chapter": 4,
    "term": "Median (Ungrouped Data)",
    "symbol": "$\\tilde{x} \\text{ or } M_{e}$",
    "category": "Measures of Location",
    "definition": "The middle value of an ordered array (arranged from smallest to largest) that divides the dataset into two equal halves ($50\\%$ below and $50\\%$ above). Its rank position in an ordered array of size $n$ is $\\text{Position} = \\frac{n+1}{2}$.",
    "distinctionNote": " ALWAYS sort the data in ascending order before finding the median! If $n$ is odd, $\\tilde{x}$ is the exact middle observation; if $n$ is even, $\\tilde{x}$ is the average of the $\\left(\\frac{n}{2}\\right)$-th and $\\left(\\frac{n}{2}+1\\right)$-th ordered observations. Unlike $\\bar{x}$, the median is robust against outliers.",
    "relatedTerms": [
      "Median (Grouped Data & Ogive)",
      "Quartiles, Deciles & Percentiles",
      "Arithmetic Mean (Ungrouped Data)"
    ]
  },
  {
    "id": "def-ch4-04",
    "chapter": 4,
    "term": "Median (Grouped Data & Ogive)",
    "symbol": "$M_{e} = l_{me} + \\frac{c}{f_{me}}\\left(\\frac{n}{2} - F_{me-1}\\right)$",
    "category": "Measures of Location",
    "definition": "For continuous grouped data, the median class is the first class whose cumulative frequency $F_{i} \\geq \\frac{n}{2}$. The median is interpolated using the lower boundary $l_{me}$, class width $c$, median class frequency $f_{me}$, and cumulative frequency of the preceding class $F_{me-1}$, or read directly off an ogive at cumulative frequency $\\frac{n}{2}$.",
    "distinctionNote": "Notice the critical distinction on the NWU formula sheet: ungrouped median position uses $\\frac{n+1}{2}$, whereas grouped/ogive median position uses $\\frac{n}{2}$!",
    "relatedTerms": [
      "Median (Ungrouped Data)",
      "Ogive (Cumulative Frequency Polygon) & Stem-and-Leaf Plot"
    ]
  },
  {
    "id": "def-ch4-05",
    "chapter": 4,
    "term": "Mode (Ungrouped & Grouped Data)",
    "symbol": "$M_{o} = l_{mo} + c\\frac{f_{mo} - f_{mo-1}}{2f_{mo} - f_{mo-1} - f_{mo+1}}$",
    "category": "Measures of Location",
    "definition": "The value (or category) that occurs with the highest frequency in a dataset. For grouped continuous data, the modal class is the interval with the highest frequency $f_{mo}$ (or highest frequency density if widths differ), and $M_{o}$ is interpolated from the adjacent class frequencies $f_{mo-1}$ and $f_{mo+1}$.",
    "distinctionNote": "The mode is the ONLY measure of location that can be used for nominal qualitative data. However, a dataset may have no mode (if all values occur once), one mode (unimodal), two modes (bimodal), or multiple modes (multimodal).",
    "relatedTerms": [
      "Qualitative vs. Quantitative Data",
      "Skewness & Location Relationships"
    ]
  },
  {
    "id": "def-ch4-06",
    "chapter": 4,
    "term": "Quartiles, Deciles & Percentiles (Ungrouped)",
    "symbol": "$q_{1}, q_{2}, q_{3}; \\quad D_{k}; \\quad P_{k}$",
    "category": "Measures of Location",
    "definition": "Non-central location measures (quantiles) that divide an ordered array into equal proportions: quartiles divide data into $4$ parts ($25\\%, 50\\%, 75\\%$) at positions $q_{1} = \\frac{n+1}{4}$, $q_{2} = \\frac{2(n+1)}{4}$, $q_{3} = \\frac{3(n+1)}{4}$; deciles into $10$ parts at $\\frac{k(n+1)}{10}$; percentiles into $100$ parts at $\\frac{k(n+1)}{100}$.",
    "distinctionNote": "On the NWU formula sheet, when a quantile position has integer part $h$ and decimal part $b$, interpolate between ordered observations $x_{(h)}$ and $x_{(h+1)}$ using: $\\text{Value} = h^{\\text{th}} + b \\times \\left((h+1)^{\\text{th}} - h^{\\text{th}}\\right)$.",
    "relatedTerms": [
      "Quartiles (Grouped Data & Ogive)",
      "Interquartile Range (IQR) & Quartile Deviation",
      "Five-Number Summary"
    ]
  },
  {
    "id": "def-ch4-07",
    "chapter": 4,
    "term": "Quartiles (Grouped Data & Ogive)",
    "symbol": "$q_{k} = l_{q} + \\frac{c}{f_{q}}\\left(\\frac{kn}{4} - F_{q-1}\\right)$",
    "category": "Measures of Location",
    "definition": "For grouped continuous distributions or cumulative frequency polygons (ogives), the first and third quartiles correspond to cumulative frequency positions $\\frac{n}{4}$ and $\\frac{3n}{4}$ (or $25\\%$ and $75\\%$ of $n$).",
    "distinctionNote": "When an exam question states '75% of students exceeded mark $x$', that means $25\\%$ scored below $x$, so $x$ is the first quartile $q_{1}$ (at cumulative frequency $0.25n$), NOT $q_{3}$!",
    "relatedTerms": [
      "Quartiles, Deciles & Percentiles (Ungrouped)",
      "Ogive (Cumulative Frequency Polygon) & Stem-and-Leaf Plot"
    ]
  },
  {
    "id": "def-ch4-08",
    "chapter": 4,
    "term": "Skewness & Location Relationships",
    "symbol": "$\\bar{x} \\text{ vs. } M_{e} \\text{ vs. } M_{o}$",
    "category": "Measures of Location",
    "definition": "A characterization of the asymmetry of a distribution based on the relative positions of its mean, median, and mode: Symmetric if $\\bar{x} = M_{e} = M_{o}$; Positively skewed (right-tailed) if $\\bar{x} > M_{e} > M_{o}$; Negatively skewed (left-tailed) if $\\bar{x} < M_{e} < M_{o}$.",
    "distinctionNote": "Because extreme values in a long tail pull the arithmetic mean $\\bar{x}$ toward that tail, $\\bar{x}$ is always pulled furthest in the direction of the skew, while $M_{e}$ sits between $M_{o}$ and $\\bar{x}$.",
    "relatedTerms": [
      "Arithmetic Mean (Ungrouped Data)",
      "Median (Ungrouped Data)",
      "Mode (Ungrouped & Grouped Data)"
    ]
  },
  {
    "id": "def-ch4-09",
    "chapter": 4,
    "term": "Linear Interpolation Formula for Ordered Ranks",
    "symbol": "$h^{\\text{th}} + b \\times \\left((h+1)^{\\text{th}} - h^{\\text{th}}\\right)$",
    "category": "Measures of Location",
    "definition": "The exact NWU formula sheet rule for converting a fractional rank position $p = h + b$ (where $h = \\lfloor p \\rfloor$ is the integer part and $b = p - h$ is the fractional part) into a data value from an ordered array.",
    "distinctionNote": "Example: if $n = 8$, the position of $q_{3}$ is $\\frac{3(8+1)}{4} = 6.75$, so $h = 6$ and $b = 0.75$. Thus $q_{3} = x_{(6)} + 0.75(x_{(7)} - x_{(6)})$. Never simply average $x_{(6)}$ and $x_{(7)}$ when $b = 0.75$!",
    "relatedTerms": [
      "Quartiles, Deciles & Percentiles (Ungrouped)",
      "Median (Ungrouped Data)"
    ]
  },
  {
    "id": "def-ch5-01",
    "chapter": 5,
    "term": "Range",
    "symbol": "$R = x_{\\max} - x_{\\min}$",
    "category": "Measures of Spread",
    "definition": "The simplest measure of absolute dispersion, defined for ungrouped data as the difference between the largest observation $x_{\\max}$ and the smallest observation $x_{\\min}$. For grouped data, $R = \\text{upper boundary of largest class} - \\text{lower boundary of smallest class}$.",
    "distinctionNote": "Because $R$ depends solely on the two most extreme values, it ignores the spread of the remaining $n-2$ observations and is severely distorted by outliers.",
    "relatedTerms": [
      "Interquartile Range (IQR) & Quartile Deviation",
      "Sample Variance & Standard Deviation"
    ]
  },
  {
    "id": "def-ch5-02",
    "chapter": 5,
    "term": "Interquartile Range (IQR) & Quartile Deviation",
    "symbol": "$q_{R} = q_{3} - q_{1}, \\quad q_{d} = \\frac{q_{3} - q_{1}}{2}$",
    "category": "Measures of Spread",
    "definition": "The interquartile range $q_{R}$ (or $IQR$) measures the spread of the middle $50\\%$ of ordered observations: $q_{R} = q_{3} - q_{1}$. The quartile deviation $q_{d}$ (or semi-interquartile range $QD$) is half the interquartile range: $q_{d} = \\frac{q_{3} - q_{1}}{2}$.",
    "distinctionNote": "NWU Exam Trap: Read carefully whether the question asks for the interquartile range ($q_{R} = q_{3} - q_{1}$) or the quartile deviation ($q_{d} = \\frac{q_{3} - q_{1}}{2}$)! Neither can ever be negative because $q_{3} \\geq q_{1}$ always.",
    "relatedTerms": [
      "Quartiles, Deciles & Percentiles (Ungrouped)",
      "Box-and-Whisker Plot & Tukey's Outlier Fences"
    ]
  },
  {
    "id": "def-ch5-03",
    "chapter": 5,
    "term": "Population Variance & Standard Deviation",
    "symbol": "$\\sigma^{2} = \\frac{1}{N}\\sum_{i=1}^{N}(x_{i} - \\mu)^{2}, \\quad \\sigma = \\sqrt{\\sigma^{2}}$",
    "category": "Measures of Spread",
    "definition": "The population variance $\\sigma^{2}$ is the average of the squared deviations of all $N$ population elements from the population mean $\\mu$. The population standard deviation $\\sigma = \\sqrt{\\sigma^{2}}$ restores the measure of spread to the original units of measurement.",
    "distinctionNote": "Population variance divides by $N$, whereas sample variance $s^{2}$ divides by $n - 1$ (degrees of freedom) so that $E(S^{2}) = \\sigma^{2}$ is an unbiased estimator.",
    "relatedTerms": [
      "Sample Variance & Standard Deviation (Ungrouped)",
      "Parameter"
    ]
  },
  {
    "id": "def-ch5-04",
    "chapter": 5,
    "term": "Sample Variance & Standard Deviation (Ungrouped)",
    "symbol": "$s^{2} = \\frac{\\sum x_{i}^{2} - n\\bar{x}^{2}}{n - 1}, \\quad s = \\sqrt{s^{2}}$",
    "category": "Measures of Spread",
    "definition": "The sample variance $s^{2} = \\frac{1}{n-1}\\sum_{i=1}^{n}(x_{i} - \\bar{x})^{2} = \\frac{1}{n-1}\\left[\\sum_{i=1}^{n} x_{i}^{2} - \\frac{(\\sum_{i=1}^{n} x_{i})^{2}}{n}\\right]$ measures squared dispersion around $\\bar{x}$ with $n - 1$ degrees of freedom. The sample standard deviation is its positive square root $s = \\sqrt{s^{2}}$.",
    "distinctionNote": "Avoid premature rounding of $\\bar{x}$ when using $\\sum x_{i}^{2} - n\\bar{x}^{2}$; use the exact formula $\\sum x_{i}^{2} - \\frac{(\\sum x_{i})^{2}}{n}$ or your calculator's `STAT` mode ($s_{x}$) to prevent rounding drift.",
    "relatedTerms": [
      "Sample Variance & Standard Deviation (Grouped)",
      "Coefficient of Variation (CV)"
    ]
  },
  {
    "id": "def-ch5-05",
    "chapter": 5,
    "term": "Sample Variance & Standard Deviation (Grouped)",
    "symbol": "$s^{2} = \\frac{\\sum f_{i}m_{i}^{2} - n\\bar{x}^{2}}{n - 1}$",
    "category": "Measures of Spread",
    "definition": "For grouped discrete data ($x_{i}$) or grouped continuous data (class midpoints $m_{i}$) with class frequencies $f_{i}$ and total sample size $n = \\sum_{i=1}^{k} f_{i}$, the sample variance is $s^{2} = \\frac{1}{n-1}\\left[\\sum_{i=1}^{k} f_{i}m_{i}^{2} - n\\bar{x}^{2}\\right]$.",
    "distinctionNote": "Common mistake: squaring $f_{i}m_{i}$ as $(f_{i}m_{i})^{2}$ instead of multiplying $f_{i}$ by $m_{i}^{2}$, or dividing by $k - 1$ instead of $n - 1$. Always compute $f_{i} \\times (m_{i})^{2}$ and divide by $n - 1$!",
    "relatedTerms": [
      "Sample Variance & Standard Deviation (Ungrouped)",
      "Arithmetic Mean (Grouped Data)"
    ]
  },
  {
    "id": "def-ch5-06",
    "chapter": 5,
    "term": "Coefficient of Variation (CV)",
    "symbol": "$V = \\frac{s}{\\bar{x}} \\times 100$",
    "category": "Measures of Spread",
    "definition": "A dimensionless (unit-free) measure of relative dispersion that expresses the sample standard deviation $s$ as a percentage of the sample mean $\\bar{x}$: $V = \\frac{s}{\\bar{x}} \\times 100\\%$.",
    "distinctionNote": "NWU Exam Trap: Watch out for distractors that invert the fraction as $\\frac{\\bar{x}}{s} \\times 100$! Because $V$ is unitless, it is the ideal measure for comparing the variability of two datasets measured in different units (e.g., $\\text{kg}$ vs. $\\text{cm}$) or having vastly different means.",
    "relatedTerms": [
      "Sample Variance & Standard Deviation (Ungrouped)",
      "Standard Score (z-Score)"
    ]
  },
  {
    "id": "def-ch5-07",
    "chapter": 5,
    "term": "Standard Score (z-Score)",
    "symbol": "$z = \\frac{x - \\bar{x}}{s}$",
    "category": "Measures of Spread",
    "definition": "The number of standard deviations by which an individual observation $x$ lies above ($z > 0$) or below ($z < 0$) the mean $\\bar{x}$ (or population mean $\\mu$ via $z = \\frac{x - \\mu}{\\sigma}$).",
    "distinctionNote": "Transforming observations into $z$-scores standardizes the distribution to have a mean of $0$ and a standard deviation of $1$, allowing direct comparison of relative standing across different distributions.",
    "relatedTerms": [
      "Coefficient of Variation (CV)",
      "Standard Normal Distribution"
    ]
  },
  {
    "id": "def-ch5-08",
    "chapter": 5,
    "term": "Five-Number Summary",
    "symbol": "$(\\text{Min}, q_{1}, \\tilde{x}, q_{3}, \\text{Max})$",
    "category": "Measures of Spread",
    "definition": "A concise five-value summary of a dataset's center, spread, and extremes consisting of: Minimum ($x_{\\min}$), First Quartile ($q_{1}$), Median ($\\tilde{x}$ or $q_{2}$), Third Quartile ($q_{3}$), and Maximum ($x_{\\max}$).",
    "distinctionNote": "NWU Exam Trap: The middle value of the five-number summary is ALWAYS the MEDIAN ($\\tilde{x}$), never the arithmetic mean ($\\bar{x}$)!",
    "relatedTerms": [
      "Box-and-Whisker Plot & Tukey's Outlier Fences",
      "Quartiles, Deciles & Percentiles (Ungrouped)"
    ]
  },
  {
    "id": "def-ch5-09",
    "chapter": 5,
    "term": "Box-and-Whisker Plot & Tukey's Outlier Fences",
    "symbol": "$q_{1} - 1.5q_{R} \\text{ and } q_{3} + 1.5q_{R}$",
    "category": "Measures of Spread",
    "definition": "A graphical display of the five-number summary where a rectangular box spans from $q_{1}$ to $q_{3}$ with a line at the median $\\tilde{x}$, and whiskers extend to the most extreme non-outlier observations inside Tukey's inner fences: $\\text{Lower Fence} = q_{1} - 1.5q_{R}$ and $\\text{Upper Fence} = q_{3} + 1.5q_{R}$.",
    "distinctionNote": "Any observation smaller than $q_{1} - 1.5q_{R}$ or greater than $q_{3} + 1.5q_{R}$ is flagged as an outlier. Skewness is read from the box plot: if the distance $q_{3} - \\tilde{x} > \\tilde{x} - q_{1}$ and the right whisker is longer, the distribution is positively skewed.",
    "relatedTerms": [
      "Five-Number Summary",
      "Interquartile Range (IQR) & Quartile Deviation",
      "Skewness & Location Relationships"
    ]
  },
  {
    "id": "def-ch5-10",
    "chapter": 5,
    "term": "Empirical Rule & Chebyshev's Theorem",
    "symbol": "$\\bar{x} \\pm ks$",
    "category": "Measures of Spread",
    "definition": "For bell-shaped (normal) distributions, the Empirical Rule states that approximately $68\\%$, $95\\%$, and $99.7\\%$ of observations fall within $\\bar{x} \\pm s$, $\\bar{x} \\pm 2s$, and $\\bar{x} \\pm 3s$. For any distribution regardless of shape, Chebyshev's Theorem guarantees at least $1 - \\frac{1}{k^{2}}$ of observations lie within $k > 1$ standard deviations of the mean.",
    "distinctionNote": "For $k = 2$, Chebyshev's theorem guarantees at least $1 - \\frac{1}{2^{2}} = 75\\%$ for any skewed dataset, whereas a symmetric bell-shaped dataset contains $\\approx 95\\%$.",
    "relatedTerms": [
      "Standard Score (z-Score)",
      "Sample Variance & Standard Deviation (Ungrouped)"
    ]
  },
  {
    "id": "def-ch6-01",
    "chapter": 6,
    "term": "Bivariate Dataset & Scatter Plot",
    "symbol": "$(x_{1}, y_{1}), \\dots, (x_{n}, y_{n})$",
    "category": "Regression & Correlation",
    "definition": "A bivariate dataset consists of paired observations $(x_{i}, y_{i})$ measured simultaneously on two variables $X$ (independent/explanatory variable, plotted on the horizontal axis) and $Y$ (dependent/response variable, plotted on the vertical axis) in a scatter plot.",
    "distinctionNote": "Always plot the independent variable $x$ on the horizontal axis and the dependent variable $y$ (the variable being explained or predicted) on the vertical axis as the first visual check for linearity.",
    "relatedTerms": [
      "Pearson's Product-Moment Correlation Coefficient",
      "Method of Least Squares Regression Line"
    ]
  },
  {
    "id": "def-ch6-02",
    "chapter": 6,
    "term": "Joint & Marginal Frequency Distributions",
    "symbol": "$f_{ij}, \\quad r_{ij} = \\frac{f_{ij}}{n}$",
    "category": "Regression & Correlation",
    "definition": "A two-way contingency table summarizing discrete bivariate data $(x, y)$, where interior cells show the joint frequencies $f_{ij}$ (or joint relative frequencies $r_{ij}$) and the row and column totals give the marginal distributions of $x$ and $y$ separately.",
    "distinctionNote": "If the conditional distribution of $y$ changes across different rows of $x$, the variables $x$ and $y$ are statistically dependent. All joint relative frequencies across the entire table sum to $1.00$.",
    "relatedTerms": [
      "Bivariate Dataset & Scatter Plot",
      "Statistical Independence"
    ]
  },
  {
    "id": "def-ch6-03",
    "chapter": 6,
    "term": "Sample Covariance",
    "symbol": "$s_{xy} = \\frac{\\sum x_{i}y_{i} - \\frac{1}{n}\\sum x_{i}\\sum y_{i}}{n - 1}$",
    "category": "Regression & Correlation",
    "definition": "A measure of the joint linear co-movement between two quantitative variables $X$ and $Y$: $s_{xy} = \\frac{1}{n-1}\\sum_{i=1}^{n}(x_{i} - \\bar{x})(y_{i} - \\bar{y})$.",
    "distinctionNote": "While the sign of $s_{xy}$ indicates the direction of the linear relationship ($s_{xy} > 0$ positive, $s_{xy} < 0$ negative), its magnitude depends on the measurement units of $x$ and $y$, which is why we standardize $s_{xy}$ by $s_{x}s_{y}$ to get Pearson's $r$.",
    "relatedTerms": [
      "Pearson's Product-Moment Correlation Coefficient",
      "Sample Variance & Standard Deviation (Ungrouped)"
    ]
  },
  {
    "id": "def-ch6-04",
    "chapter": 6,
    "term": "Pearson's Product-Moment Correlation Coefficient",
    "symbol": "$r = \\frac{s_{xy}}{s_{x}s_{y}}$",
    "category": "Regression & Correlation",
    "definition": "A dimensionless measure of the strength and direction of the linear relationship between two continuous variables $X$ and $Y$, satisfying $-1 \\leq r \\leq 1$.",
    "distinctionNote": "NWU Exam Traps: (1) $r = 0$ means NO LINEAR relationship, NOT 'no relationship at all' (a strong quadratic curve can have $r \\approx 0$). (2) High correlation ($r \\approx \\pm 1$) does NOT imply causation (a third lurking variable may drive both $x$ and $y$).",
    "relatedTerms": [
      "Sample Covariance",
      "Coefficient of Determination",
      "Spearman's Rank Correlation Coefficient"
    ]
  },
  {
    "id": "def-ch6-05",
    "chapter": 6,
    "term": "Hypothesis Test for Zero Population Correlation",
    "symbol": "$t = r\\sqrt{\\frac{n-2}{1-r^{2}}}$",
    "category": "Regression & Correlation",
    "definition": "A parametric $t$-test with $\\nu = n - 2$ degrees of freedom used to test $H_{0}: \\rho = 0$ (no linear correlation in the population) against $H_{1}: \\rho \\neq 0$, $\\rho > 0$, or $\\rho < 0$.",
    "distinctionNote": "In simple linear regression, testing $H_{0}: \\rho = 0$ is mathematically identical to testing whether the true population slope is zero ($H_{0}: \\beta_{1} = 0$).",
    "relatedTerms": [
      "Pearson's Product-Moment Correlation Coefficient",
      "Method of Least Squares Regression Line"
    ]
  },
  {
    "id": "def-ch6-06",
    "chapter": 6,
    "term": "Spearman's Rank Correlation Coefficient",
    "symbol": "$r_{s} = 1 - \\frac{6\\sum d_{i}^{2}}{n(n^{2}-1)}$",
    "category": "Regression & Correlation",
    "definition": "A non-parametric measure of monotonic association calculated from the differences $d_{i} = R(x_{i}) - R(y_{i})$ between the ranks of $x_{i}$ and $y_{i}$ across $n$ paired observations, with $-1 \\leq r_{s} \\leq 1$.",
    "distinctionNote": "Use Spearman's $r_{s}$ instead of Pearson's $r$ when data are measured on an ordinal scale (ranks), when extreme outliers distort Pearson's $r$, or when the relationship is monotonic but non-linear.",
    "relatedTerms": [
      "Pearson's Product-Moment Correlation Coefficient",
      "Nominal & Ordinal Measurement Scales"
    ]
  },
  {
    "id": "def-ch6-07",
    "chapter": 6,
    "term": "Method of Least Squares Regression Line",
    "symbol": "$\\hat{y} = a + bx$",
    "category": "Regression & Correlation",
    "definition": "The unique straight line $\\hat{y} = a + bx$ (or $\\hat{y} = b_{0} + b_{1}x$) that minimizes the sum of squared vertical residuals $SSE = \\sum_{i=1}^{n}(y_{i} - \\hat{y}_{i})^{2}$, with slope $b = \\frac{\\sum x_{i}y_{i} - \\frac{1}{n}\\sum x_{i}\\sum y_{i}}{\\sum x_{i}^{2} - \\frac{1}{n}(\\sum x_{i})^{2}}$ and $y$-intercept $a = \\bar{y} - b\\bar{x}$.",
    "distinctionNote": "The slope $b$ represents the average change in $y$ for a $1$-unit increase in $x$, and ALWAYS has the exact same algebraic sign ($+$ or $-$) as Pearson's $r$. The least-squares line always passes through the centroid $(\\bar{x}, \\bar{y})$.",
    "relatedTerms": [
      "Residual",
      "Interpolation vs. Extrapolation",
      "Coefficient of Determination"
    ]
  },
  {
    "id": "def-ch6-08",
    "chapter": 6,
    "term": "Residual",
    "symbol": "$e_{i} = y_{i} - \\hat{y}_{i}$",
    "category": "Regression & Correlation",
    "definition": "The vertical signed distance between the actual observed value $y_{i}$ of the dependent variable and the value $\\hat{y}_{i} = a + bx_{i}$ predicted by the estimated regression line.",
    "distinctionNote": "Always compute observed minus predicted ($y_{i} - \\hat{y}_{i}$), never $\\hat{y}_{i} - y_{i}$! For any least-squares line with an intercept, the algebraic sum of the residuals is zero: $\\sum_{i=1}^{n} e_{i} = 0$.",
    "relatedTerms": [
      "Method of Least Squares Regression Line",
      "Coefficient of Determination"
    ]
  },
  {
    "id": "def-ch6-09",
    "chapter": 6,
    "term": "Interpolation vs. Extrapolation",
    "symbol": "$x \\in [x_{\\min}, x_{\\max}] \\text{ vs. } x \\notin [x_{\\min}, x_{\\max}]$",
    "category": "Regression & Correlation",
    "definition": "Interpolation predicts $\\hat{y}$ for a given $x$-value that falls INSIDE the observed interval $[x_{\\min}, x_{\\max}]$. Extrapolation predicts $\\hat{y}$ for an $x$-value that falls OUTSIDE $[x_{\\min}, x_{\\max}]$.",
    "distinctionNote": "NWU Exam Favourite: Extrapolation is dangerous and unreliable because there is no guarantee that the linear relationship continues to hold outside the experimental range $[x_{\\min}, x_{\\max}]$. Notice that the boundary endpoints $x = x_{\\min}$ and $x = x_{\\max}$ are inside $[x_{\\min}, x_{\\max}]$ and thus count as interpolation!",
    "relatedTerms": [
      "Method of Least Squares Regression Line",
      "Bivariate Dataset & Scatter Plot"
    ]
  },
  {
    "id": "def-ch6-10",
    "chapter": 6,
    "term": "Coefficient of Determination & Adjusted R-Squared",
    "symbol": "$R^{2} = r^{2} = \\frac{SSR}{SST}, \\quad R_{a}^{2}$",
    "category": "Regression & Correlation",
    "definition": "The coefficient of determination $R^{2}$ ($0 \\leq R^{2} \\leq 1$) measures the proportion of total variation in the dependent variable $y$ that is explained by the regression model. In multiple regression with $k$ predictors, Adjusted $R^{2}$ is $R_{a}^{2} = 1 - \\frac{n-1}{n-k-1}(1 - R^{2})$.",
    "distinctionNote": "NWU Exam Trap: Watch the phrasing! Correct: 'The least-squares regression line fits the data very well' ($R^{2}$ close to $1$). FALSE statement trap from Dec 2024 Q16: 'The data fit the least-squares regression line' (the model fits the data, not the other way around!).",
    "relatedTerms": [
      "Pearson's Product-Moment Correlation Coefficient",
      "Method of Least Squares Regression Line"
    ]
  },
  {
    "id": "def-ch7-01",
    "chapter": 7,
    "term": "Time Series",
    "symbol": "$Y_{t} \\quad (t = 1, 2, \\dots, n)$",
    "category": "Time-Series Analysis",
    "definition": "A sequence of numerical observations on a variable recorded chronologically at successive points in time with equal time durations (e.g., monthly, quarterly, or annually) between consecutive observations.",
    "distinctionNote": "The defining requirement of a standard time series in STTN122 is equal time intervals between observations, enabling decomposition into systematic movement components.",
    "relatedTerms": [
      "Long-Term Secular Trend",
      "Seasonal Variation",
      "Cyclical Variation",
      "Irregular Variation"
    ]
  },
  {
    "id": "def-ch7-02",
    "chapter": 7,
    "term": "Long-Term Secular Trend",
    "symbol": "$T_{t} \\text{ or } L_{t}$",
    "category": "Time-Series Analysis",
    "definition": "The smooth, systematic upward or downward movement of a time series over an extended period of many years, driven by structural factors such as population growth, urbanization, technological innovation, or long-run economic development.",
    "distinctionNote": "A long-term trend does not have to be linear (e.g., a product life-cycle curve is S-shaped), though when it is linear we estimate it via the zero-sum least-squares method or moving averages.",
    "relatedTerms": [
      "Time Series",
      "Zero-Sum Coding Method for Linear Trend",
      "Moving Average (m-Period)"
    ]
  },
  {
    "id": "def-ch7-03",
    "chapter": 7,
    "term": "Cyclical Variation",
    "symbol": "$C_{t}$",
    "category": "Time-Series Analysis",
    "definition": "Long-term wave-like oscillations or swings above and below the long-term secular trend occurring over multi-year periods (typically $2$ to $10+$ years), most commonly associated with macroeconomic business cycles (expansion, peak, recession, trough).",
    "distinctionNote": "Distinguish Cyclical ($C$) from Seasonal ($S$): Cyclical movements span multiple years with variable duration and amplitude, whereas Seasonal movements repeat strictly within a single $12$-month calendar year.",
    "relatedTerms": [
      "Seasonal Variation",
      "Long-Term Secular Trend"
    ]
  },
  {
    "id": "def-ch7-04",
    "chapter": 7,
    "term": "Seasonal Variation",
    "symbol": "$S_{t}$",
    "category": "Time-Series Analysis",
    "definition": "Regular, repetitive, and predictable intra-year patterns of fluctuation that recur every year during the same month or quarter due to weather seasons, public/school holidays, or religious festivals.",
    "distinctionNote": "If a time series is recorded only as annual totals (one value per year), seasonal variation is not visible in the data; seasonal variation requires sub-annual data (quarterly, monthly, weekly).",
    "relatedTerms": [
      "Cyclical Variation",
      "Ratio-to-Moving-Average Seasonal Index",
      "Deseasonalized Data"
    ]
  },
  {
    "id": "def-ch7-05",
    "chapter": 7,
    "term": "Irregular (Random) Variation",
    "symbol": "$I_{t}$",
    "category": "Time-Series Analysis",
    "definition": "Erratic, unpredictable, short-term fluctuations in a time series that occur randomly or are triggered by isolated, non-recurring shocks such as floods, droughts, fires, strikes, pandemics, or wars.",
    "distinctionNote": "Because irregular variation $I_{t}$ is completely unpredictable, smoothing techniques such as $m$-period moving averages are designed to average out $I_{t}$ so the underlying trend can be seen.",
    "relatedTerms": [
      "Moving Average (m-Period)",
      "Time Series"
    ]
  },
  {
    "id": "def-ch7-06",
    "chapter": 7,
    "term": "Multiplicative vs. Additive Time-Series Models",
    "symbol": "$Y_{t} = T_{t} \\times S_{t} \\times C_{t} \\times I_{t}$",
    "category": "Time-Series Analysis",
    "definition": "The Multiplicative Model ($Y_{t} = T_{t} \\times S_{t} \\times C_{t} \\times I_{t}$) assumes the components interact proportionally (seasonal swings grow as the trend level grows), whereas the Additive Model ($Y_{t} = T_{t} + S_{t} + C_{t} + I_{t}$) assumes components are independent with constant absolute seasonal amplitude.",
    "distinctionNote": "In economic and business data, the multiplicative model is standard because seasonal peaks (e.g., December retail sales) scale as a percentage of the underlying trend.",
    "relatedTerms": [
      "Time Series",
      "Ratio-to-Moving-Average Seasonal Index"
    ]
  },
  {
    "id": "def-ch7-07",
    "chapter": 7,
    "term": "Zero-Sum Coding Method for Linear Trend",
    "symbol": "$\\sum_{i=1}^{n} x_{i} = 0, \\quad a = \\frac{\\sum y_{i}}{n}, \\quad b = \\frac{\\sum x_{i}y_{i}}{\\sum x_{i}^{2}}$",
    "category": "Time-Series Analysis",
    "definition": "A simplification of the least-squares regression formulas for an odd number of years $n$ where the middle year (origin) is coded as $x = 0$ and other years as $x_{i} = \\text{Year}_{i} - \\text{Origin}$, ensuring $\\sum_{i=1}^{n} x_{i} = 0$.",
    "distinctionNote": "Because $\\sum x_{i} = 0$, the intercept simplifies to $a = \\bar{y} = \\frac{\\sum y_{i}}{n}$ and the slope simplifies to $b = \\frac{\\sum x_{i}y_{i}}{\\sum x_{i}^{2}}$. When forecasting for a future or past year, ALWAYS substitute $x = \\text{Target Year} - \\text{Origin Year}$, never the raw 4-digit calendar year!",
    "relatedTerms": [
      "Long-Term Secular Trend",
      "Method of Least Squares Regression Line"
    ]
  },
  {
    "id": "def-ch7-08",
    "chapter": 7,
    "term": "Moving Average (m-Period & Centered)",
    "symbol": "$MA_{t}^{(m)} = \\frac{1}{m}\\sum_{j} Y_{t+j}$",
    "category": "Time-Series Analysis",
    "definition": "An artificial smoothed series where each observation is replaced by the arithmetic mean of itself and adjacent observations over a window of length $m$. When $m$ is even (e.g., $k = 4$ quarters or $k = 12$ months), a $2$-period average of consecutive moving averages yields a Centered Moving Average ($CMA_{t}$) aligned with actual time periods.",
    "distinctionNote": "For an odd $m$-year moving average (e.g., $m = 3$ or $m = 5$), $\\frac{m-1}{2}$ periods are lost at the beginning AND $\\frac{m-1}{2}$ periods are lost at the end ($1$ lost on each side for $m=3$; $2$ lost on each side for $m=5$).",
    "relatedTerms": [
      "Long-Term Secular Trend",
      "Irregular (Random) Variation",
      "Ratio-to-Moving-Average Seasonal Index"
    ]
  },
  {
    "id": "def-ch7-09",
    "chapter": 7,
    "term": "Ratio-to-Moving-Average Seasonal Index & Deseasonalizing",
    "symbol": "$SI_{j}, \\quad Y_{t}^{\\text{deseas}} = \\frac{Y_{t}}{SI_{t}} \\times 100$",
    "category": "Time-Series Analysis",
    "definition": "A seasonal index $SI_{j}$ expresses each season $j$ as a percentage of the centered moving average ($\\frac{Y_{t}}{CMA_{t}} \\times 100$), averaged by season and normalized so that $\\sum_{j=1}^{k} SI_{j} = k \\times 100$ (e.g., $400$ for $4$ quarters). Dividing observed data $Y_{t}$ by $\\frac{SI_{t}}{100}$ removes seasonal fluctuations (deseasonalizing).",
    "distinctionNote": "To forecast with both trend and seasonality under the multiplicative model, first evaluate the linear trend $\\hat{T}_{t} = a + bx_{t}$, then multiply by $\\frac{SI_{t}}{100}$: $\\hat{Y}_{t} = \\hat{T}_{t} \\times \\frac{SI_{t}}{100}$.",
    "relatedTerms": [
      "Seasonal Variation",
      "Moving Average (m-Period & Centered)",
      "Multiplicative vs. Additive Time-Series Models"
    ]
  },
  {
    "id": "def-ch8-01",
    "chapter": 8,
    "term": "Experiment, Sample Space & Event",
    "symbol": "$\\Omega \\text{ (or } S\\text{)}, \\quad A \\subseteq \\Omega$",
    "category": "Probability & Distributions",
    "definition": "An experiment is any process of observation or measurement with uncertain outcomes. The sample space $\\Omega$ (or $S$) is the set of all possible outcomes of the experiment, and an event $A$ is any subset of outcomes in $\\Omega$ ($A \\subseteq \\Omega$).",
    "distinctionNote": "For equally likely outcomes, the classical probability of event $A$ is $P(A) = \\frac{n(A)}{n(\\Omega)}$, satisfying $0 \\leq P(A) \\leq 1$, $P(\\Omega) = 1$, and $P(\\bar{A}) = 1 - P(A)$.",
    "relatedTerms": [
      "Mutually Exclusive Events & Addition Rule",
      "Permutations & Combinations"
    ]
  },
  {
    "id": "def-ch8-02",
    "chapter": 8,
    "term": "Permutations & Combinations",
    "symbol": "${}^{n}P_{r} = \\frac{n!}{(n-r)!}, \\quad \\binom{n}{r} = \\frac{n!}{r!(n-r)!}$",
    "category": "Probability & Distributions",
    "definition": "Counting rules for selecting $r$ distinct objects from $n$ distinct objects without replacement: a permutation ${}^{n}P_{r}$ counts ordered arrangements (order matters), whereas a combination $\\binom{n}{r}$ counts unordered subsets (order does not matter).",
    "distinctionNote": "Remember $0! = 1$. Because each subset of size $r$ can be ordered in $r!$ ways, ${}^{n}P_{r} = r! \\times \\binom{n}{r}$.",
    "relatedTerms": [
      "Experiment, Sample Space & Event",
      "Binomial Distribution"
    ]
  },
  {
    "id": "def-ch8-03",
    "chapter": 8,
    "term": "Mutually Exclusive Events & Addition Rule",
    "symbol": "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
    "category": "Probability & Distributions",
    "definition": "The general addition rule gives the probability that event $A$ OR event $B$ (or both) occurs. Two events $A$ and $B$ are mutually exclusive (disjoint) if they cannot occur simultaneously ($A \\cap B = \\emptyset \\implies P(A \\cap B) = 0$), simplifying the addition rule to $P(A \\cup B) = P(A) + P(B)$.",
    "distinctionNote": "Do NOT confuse 'mutually exclusive' ($P(A \\cap B) = 0$) with 'statistically independent' ($P(A \\cap B) = P(A)P(B)$). If $P(A) > 0$ and $P(B) > 0$, mutually exclusive events are ALWAYS dependent!",
    "relatedTerms": [
      "Conditional Probability & Statistical Independence",
      "Experiment, Sample Space & Event"
    ]
  },
  {
    "id": "def-ch8-04",
    "chapter": 8,
    "term": "Conditional Probability & Statistical Independence",
    "symbol": "$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$",
    "category": "Probability & Distributions",
    "definition": "The conditional probability $P(A \\mid B)$ is the probability that event $A$ occurs given that event $B$ has already occurred ($P(B) > 0$). Events $A$ and $B$ are statistically independent if knowing $B$ occurred does not change the probability of $A$: $P(A \\mid B) = P(A)$, or equivalently $P(A \\cap B) = P(A)P(B)$.",
    "distinctionNote": "The general multiplication rule is $P(A \\cap B) = P(B)P(A \\mid B) = P(A)P(B \\mid A)$. Only replace this with $P(A)P(B)$ when independence is explicitly stated or verified.",
    "relatedTerms": [
      "Mutually Exclusive Events & Addition Rule",
      "Theorem of Total Probability & Bayes' Theorem"
    ]
  },
  {
    "id": "def-ch8-05",
    "chapter": 8,
    "term": "Theorem of Total Probability & Bayes' Theorem",
    "symbol": "$P(B_{k} \\mid A) = \\frac{P(B_{k})P(A \\mid B_{k})}{\\sum_{j=1}^{m} P(B_{j})P(A \\mid B_{j})}$",
    "category": "Probability & Distributions",
    "definition": "If $B_{1}, B_{2}, \\dots, B_{m}$ form a mutually exclusive and exhaustive partition of $\\Omega$, the Law of Total Probability states $P(A) = \\sum_{j=1}^{m} P(B_{j})P(A \\mid B_{j})$, and Bayes' Theorem updates the prior probability $P(B_{k})$ to the posterior probability $P(B_{k} \\mid A)$ after observing $A$.",
    "distinctionNote": "In Bayes' Theorem problems (e.g., medical screening or factory defectives), the denominator of Bayes' formula is simply the total probability $P(A)$ across all branches leading to $A$.",
    "relatedTerms": [
      "Conditional Probability & Statistical Independence",
      "Experiment, Sample Space & Event"
    ]
  },
  {
    "id": "def-ch8-06",
    "chapter": 8,
    "term": "Discrete Random Variable, Expected Value & Variance",
    "symbol": "$E(X) = \\mu = \\sum x p(x), \\quad \\sigma^{2} = \\sum (x-\\mu)^{2}p(x)$",
    "category": "Probability & Distributions",
    "definition": "A random variable $X$ assigns a real number to each outcome in $\\Omega$. If $X$ is discrete with probability mass function $p(x) = P(X = x)$ satisfying $p(x) \\geq 0$ and $\\sum p(x) = 1$, its mean (expected value) is $\\mu = E(X) = \\sum x p(x)$ and its variance is $\\sigma^{2} = E(X^{2}) - [E(X)]^{2}$.",
    "distinctionNote": "Always check the shortcut variance identity $\\text{Var}(X) = \\left[\\sum x^{2}p(x)\\right] - \\mu^{2}$, which is much faster and less error-prone than summing $(x - \\mu)^{2}p(x)$.",
    "relatedTerms": [
      "Binomial Distribution",
      "Continuous Random Variable & Probability Density Function"
    ]
  },
  {
    "id": "def-ch8-07",
    "chapter": 8,
    "term": "Binomial, Hypergeometric & Poisson Distributions",
    "symbol": "$P(X=x) = \\binom{n}{x}p^{x}(1-p)^{n-x}$",
    "category": "Probability & Distributions",
    "definition": "Three core discrete distributions: (1) Binomial $B(n, p)$ counts successes in $n$ independent Bernoulli trials with constant success probability $p$ ($\\mu = np, \\sigma^{2} = np(1-p)$); (2) Hypergeometric samples $n$ items WITHOUT replacement from $N$ items containing $K$ successes; (3) Poisson($\\lambda$) counts rare events in a fixed interval ($P(X=x) = \\frac{e^{-\\lambda}\\lambda^{x}}{x!}, \\mu = \\sigma^{2} = \\lambda$).",
    "distinctionNote": "Use Binomial when sampling WITH replacement (or from an infinite population), and Hypergeometric when sampling WITHOUT replacement from a small finite population $N$.",
    "relatedTerms": [
      "Discrete Random Variable, Expected Value & Variance",
      "Permutations & Combinations"
    ]
  },
  {
    "id": "def-ch8-08",
    "chapter": 8,
    "term": "Continuous Random Variable & Probability Density Function",
    "symbol": "$f(x), \\quad P(a \\leq X \\leq b) = \\int_{a}^{b} f(x)\\,dx$",
    "category": "Probability & Distributions",
    "definition": "A continuous random variable $X$ can take any value in an interval, described by a probability density curve $f(x) \\geq 0$ whose total area under the curve equals $1$. The probability that $X$ falls between $a$ and $b$ equals the area under $f(x)$ between $a$ and $b$.",
    "distinctionNote": "For any continuous random variable, the probability of assuming a single exact point value is zero: $P(X = a) = 0$. Therefore, strict and non-strict inequalities have identical probabilities: $P(X < a) = P(X \\leq a)$!",
    "relatedTerms": [
      "Normal & Standard Normal Distribution",
      "Discrete Random Variable, Expected Value & Variance"
    ]
  },
  {
    "id": "def-ch8-09",
    "chapter": 8,
    "term": "Normal & Standard Normal Distribution",
    "symbol": "$X \\sim N(\\mu, \\sigma^{2}), \\quad Z = \\frac{X - \\mu}{\\sigma} \\sim N(0, 1)$",
    "category": "Probability & Distributions",
    "definition": "The normal distribution $N(\\mu, \\sigma^{2})$ is a bell-shaped, symmetric continuous distribution centered at $\\mu$ (where mean $=$ median $=$ mode) with spread controlled by $\\sigma$. Standardizing via $Z = \\frac{X - \\mu}{\\sigma}$ transforms $X$ to the standard normal distribution $Z \\sim N(0, 1)$ with mean $0$ and standard deviation $1$.",
    "distinctionNote": "CRITICAL NWU TRAP: In the notation $X \\sim N(\\mu, \\sigma^{2})$, the second number is the VARIANCE $\\sigma^{2}$, NOT the standard deviation $\\sigma$! For example, if $X \\sim N(3, 4)$, then $\\mu = 3$ and $\\sigma^{2} = 4 \\implies \\sigma = \\sqrt{4} = 2$! Always divide by $\\sigma = 2$, never by $\\sigma^{2} = 4$.",
    "relatedTerms": [
      "Continuous Random Variable & Probability Density Function",
      "Sampling Distribution & Central Limit Theorem (CLT)"
    ]
  },
  {
    "id": "def-ch8-10",
    "chapter": 8,
    "term": "Sampling Distribution & Central Limit Theorem (CLT)",
    "symbol": "$\\bar{X} \\sim N\\left(\\mu, \\frac{\\sigma^{2}}{n}\\right), \\quad Z = \\frac{\\bar{X} - \\mu}{\\sigma/\\sqrt{n}}$",
    "category": "Probability & Distributions",
    "definition": "The probability distribution of a sample statistic (such as $\\bar{X}$ or $\\hat{P}$) across all possible random samples of size $n$ is its sampling distribution. The Central Limit Theorem (CLT) states that for a sufficiently large sample size ($n \\geq 30$), the sampling distribution of $\\bar{X}$ is approximately normal with mean $\\mu_{\\bar{X}} = \\mu$ and standard error $\\sigma_{\\bar{X}} = \\frac{\\sigma}{\\sqrt{n}}$, regardless of the population's shape.",
    "distinctionNote": "NWU Exam Check: Look carefully at whether a question asks for the probability of a SINGLE randomly chosen individual ($P(X > a)$, divide by $\\sigma$) or the AVERAGE of $n$ sampled individuals ($P(\\bar{X} > a)$, divide by $\\frac{\\sigma}{\\sqrt{n}}$)!",
    "relatedTerms": [
      "Normal & Standard Normal Distribution",
      "Standard Error"
    ]
  },
  {
    "id": "def-ch8-11",
    "chapter": 8,
    "term": "Chi-Square, Student's t, and F Distributions",
    "symbol": "$\\chi^{2}_{\\nu}, \\quad t_{\\nu}, \\quad F(\\nu_{1}, \\nu_{2})$",
    "category": "Probability & Distributions",
    "definition": "Three fundamental sampling distributions derived from a normal population: (1) Student's $t_{n-1} = \\frac{\\bar{X}-\\mu}{S/\\sqrt{n}}$ is symmetric and bell-shaped with heavier tails than $Z$; (2) Chi-square $\\chi^{2}_{n-1} = \\frac{(n-1)S^{2}}{\\sigma^{2}}$ is non-negative and positively skewed; (3) $F(\\nu_{1}, \\nu_{2}) = \\frac{S_{1}^{2}/\\sigma_{1}^{2}}{S_{2}^{2}/\\sigma_{2}^{2}}$ is non-negative and positively skewed, indexed by numerator ($\\nu_{1}$) and denominator ($\\nu_{2}$) degrees of freedom.",
    "distinctionNote": "As degrees of freedom $\\nu = n - 1 \\to \\infty$, the $t_{\\nu}$ distribution converges to the standard normal $Z \\sim N(0, 1)$, which is why NWU exams often use $Z$ when $n \\geq 30$.",
    "relatedTerms": [
      "Sampling Distribution & Central Limit Theorem (CLT)",
      "Confidence Interval for Population Mean (Sigma Unknown)"
    ]
  },
  {
    "id": "def-ch9-01",
    "chapter": 9,
    "term": "Point Estimator vs. Point Estimate",
    "symbol": "$\\hat{\\theta} \\text{ vs. } \\hat{\\theta}_{\\text{obs}}$",
    "category": "Estimation & Confidence Intervals",
    "definition": "A point estimator $\\hat{\\theta}$ is the mathematical rule or random variable (e.g., $\\bar{X}, S^{2}, \\hat{P}$) used to estimate an unknown parameter $\\theta$, whereas a point estimate is the single specific number (e.g., $\\bar{x} = 55\\%, \\hat{p} = 0.063$) obtained after substituting sample data.",
    "distinctionNote": "A point estimate alone gives no indication of how close it is to the true parameter $\\theta$; an interval estimate (confidence interval) incorporates the standard error to quantify precision.",
    "relatedTerms": [
      "Unbiasedness, Efficiency & Consistency",
      "Confidence Interval & Confidence Level"
    ]
  },
  {
    "id": "def-ch9-02",
    "chapter": 9,
    "term": "Unbiasedness, Efficiency & Consistency",
    "symbol": "$E(\\hat{\\theta}) = \\theta, \\quad \\text{Var}(\\hat{\\theta}_{1}) < \\text{Var}(\\hat{\\theta}_{2})$",
    "category": "Estimation & Confidence Intervals",
    "definition": "Three desirable properties of a point estimator $\\hat{\\theta}$: (1) Unbiasedness means its expected value equals the true parameter, $E(\\hat{\\theta}) = \\theta$ ($\\text{Bias} = E(\\hat{\\theta}) - \\theta = 0$); (2) Efficiency means having the smaller variance among unbiased estimators; (3) Consistency means $\\hat{\\theta}$ converges in probability to $\\theta$ as $n \\to \\infty$.",
    "distinctionNote": "The sample mean $\\bar{X}$, sample proportion $\\hat{P}$, and sample variance $S^{2}$ (dividing by $n-1$) are all unbiased estimators of $\\mu, \\pi,$ and $\\sigma^{2}$ respectively.",
    "relatedTerms": [
      "Point Estimator vs. Point Estimate",
      "Standard Error"
    ]
  },
  {
    "id": "def-ch9-03",
    "chapter": 9,
    "term": "Standard Error",
    "symbol": "$SE(\\bar{X}) = \\frac{\\sigma}{\\sqrt{n}} \\text{ or } \\frac{s}{\\sqrt{n}}$",
    "category": "Estimation & Confidence Intervals",
    "definition": "The standard deviation of the sampling distribution of a statistic, measuring the typical sample-to-sample variability of the estimator around the true parameter. For the sample mean, $SE(\\bar{X}) = \\frac{s}{\\sqrt{n}}$; for the sample proportion, $SE(\\hat{P}) = \\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$.",
    "distinctionNote": "Because $\\sqrt{n}$ is in the denominator, quadrupling the sample size ($4n$) cuts the standard error (and the confidence interval width) in half.",
    "relatedTerms": [
      "Sampling Distribution & Central Limit Theorem (CLT)",
      "Margin of Error (Sampling Precision)"
    ]
  },
  {
    "id": "def-ch9-04",
    "chapter": 9,
    "term": "Confidence Interval & Confidence Level",
    "symbol": "$1 - \\alpha \\quad (\\text{e.g., } 90\\%, 95\\%, 99\\%)$",
    "category": "Estimation & Confidence Intervals",
    "definition": "An interval $[L, U]$ constructed from sample data such that, across repeated random samples of size $n$, a proportion $1 - \\alpha$ of such constructed intervals will contain the true fixed population parameter $\\theta$.",
    "distinctionNote": "NWU Exam Interpretation Trap (Nov 2016 Q26): NEVER say '$99\\%$ of learners receive between $52\\%$ and $66\\%$' or 'the sample proportion $\\hat{p}$ has a $99\\%$ chance of lying in the interval'. Correct: 'We are $99\\%$ confident that the TRUE POPULATION parameter ($\\mu$ or $\\pi$) lies between $L$ and $U$.'",
    "relatedTerms": [
      "Critical Value",
      "Margin of Error (Sampling Precision)"
    ]
  },
  {
    "id": "def-ch9-05",
    "chapter": 9,
    "term": "Critical Value",
    "symbol": "$z_{\\alpha/2}, \\quad t_{\\alpha/2, n-1}$",
    "category": "Estimation & Confidence Intervals",
    "definition": "The cutoff value on the horizontal axis of a reference distribution ($Z$ or $t$) that cuts off an upper-tail probability of $\\frac{\\alpha}{2}$ on each side for a two-sided $(1-\\alpha)100\\%$ confidence interval (or $\\alpha$ in one tail for a one-tailed hypothesis test).",
    "distinctionNote": "Memorize the three standard normal two-sided critical values for speed in exams: $90\\% \\implies z_{0.05} = 1.645$ (or $1.65$); $95\\% \\implies z_{0.025} = 1.96$; $99\\% \\implies z_{0.005} = 2.575$ (or $2.58$).",
    "relatedTerms": [
      "Confidence Interval & Confidence Level",
      "Normal & Standard Normal Distribution"
    ]
  },
  {
    "id": "def-ch9-06",
    "chapter": 9,
    "term": "Margin of Error (Sampling Precision)",
    "symbol": "$E = z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}} \\text{ or } z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$",
    "category": "Estimation & Confidence Intervals",
    "definition": "The half-width $E$ added to and subtracted from the point estimate to form a symmetric confidence interval ($\\text{Point Estimate} \\pm E$), representing the maximum likely estimation error at confidence level $1 - \\alpha$.",
    "distinctionNote": "Total width of a symmetric confidence interval $[L, U]$ is $W = U - L = 2E$, and the point estimate is always the exact midpoint $\\frac{L + U}{2}$. Increasing the confidence level (e.g., from $95\\%$ to $99\\%$) INCREASES $z_{\\alpha/2}$ and therefore INCREASES the width of the interval!",
    "relatedTerms": [
      "Confidence Interval & Confidence Level",
      "Sample Size Determination for Mean"
    ]
  },
  {
    "id": "def-ch9-07",
    "chapter": 9,
    "term": "Confidence Interval for Population Mean (z vs. t)",
    "symbol": "$\\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}} \\text{ vs. } \\bar{x} \\pm t_{\\alpha/2, n-1}\\frac{s}{\\sqrt{n}}$",
    "category": "Estimation & Confidence Intervals",
    "definition": "When $\\sigma^{2}$ is known (or $n \\geq 30$ under the NWU large-sample formula sheet convention), the $(1-\\alpha)100\\%$ confidence interval for $\\mu$ uses $z_{\\alpha/2}$. When $\\sigma^{2}$ is unknown and $n$ is small from a normal population, it uses Student's $t_{\\alpha/2, n-1}$ with $\\nu = n - 1$ degrees of freedom.",
    "distinctionNote": "Notice on the NWU STTN122 Paper 1 formula sheet that only the standard normal table is provided and the formula $\\left[\\bar{X} - z_{\\alpha/2}\\frac{S}{\\sqrt{n}} ; \\bar{X} + z_{\\alpha/2}\\frac{S}{\\sqrt{n}}\\right]$ is used for large samples ($n \\geq 30$). When a $t$-table is given for small $n$, use $t_{\\alpha/2, n-1}$.",
    "relatedTerms": [
      "Confidence Interval & Confidence Level",
      "Chi-Square, Student's t, and F Distributions"
    ]
  },
  {
    "id": "def-ch9-08",
    "chapter": 9,
    "term": "Confidence Interval for Population Proportion",
    "symbol": "$\\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$",
    "category": "Estimation & Confidence Intervals",
    "definition": "A large-sample $(1-\\alpha)100\\%$ confidence interval for the true population proportion $\\pi$, where $\\hat{p} = \\frac{x}{n}$ is the observed sample proportion of successes.",
    "distinctionNote": "In confidence intervals for $\\pi$, the true $\\pi$ is unknown, so we plug $\\hat{p}(1-\\hat{p})$ into the standard error $\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$. In contrast, in a Chapter 10 hypothesis test for $H_{0}: \\pi = \\pi_{0}$, we use the null value $\\sqrt{\\frac{\\pi_{0}(1-\\pi_{0})}{n}}$!",
    "relatedTerms": [
      "One-Sample z-Test for Population Proportion",
      "Confidence Interval & Confidence Level"
    ]
  },
  {
    "id": "def-ch9-09",
    "chapter": 9,
    "term": "Confidence Interval for Population Variance",
    "symbol": "$\\left[\\frac{(n-1)s^{2}}{\\chi^{2}_{\\alpha/2, n-1}}, \\; \\frac{(n-1)s^{2}}{\\chi^{2}_{1-\\alpha/2, n-1}}\\right]$",
    "category": "Estimation & Confidence Intervals",
    "definition": "A $(1-\\alpha)100\\%$ confidence interval for the population variance $\\sigma^{2}$ of a normal distribution, based on the pivotal quantity $\\chi^{2} = \\frac{(n-1)S^{2}}{\\sigma^{2}} \\sim \\chi^{2}_{n-1}$. Taking square roots of both endpoints gives the confidence interval for $\\sigma$.",
    "distinctionNote": "Because the $\\chi^{2}_{n-1}$ distribution is skewed and not centered at zero, this confidence interval is NOT symmetric around $s^{2}$, and the larger critical value $\\chi^{2}_{\\alpha/2, n-1}$ goes in the denominator of the LOWER bound!",
    "relatedTerms": [
      "Chi-Square, Student's t, and F Distributions",
      "One-Sample Chi-Square Test for Variance"
    ]
  },
  {
    "id": "def-ch10-01",
    "chapter": 10,
    "term": "Null Hypothesis & Alternative Hypothesis",
    "symbol": "$H_{0} \\text{ vs. } H_{1} \\text{ (or } H_{a}\\text{)}$",
    "category": "Hypothesis Testing",
    "definition": "The null hypothesis $H_{0}$ is the baseline claim of 'no difference' or status quo that always contains the equality sign ($=$, $\\leq$, or $\\geq$, standardized as $H_{0}: \\theta = \\theta_{0}$ on NWU exams). The alternative (research) hypothesis $H_{1}$ (or $H_{a}$) is the specific research claim to be proved ($\\theta \\neq \\theta_{0}$, $\\theta > \\theta_{0}$, or $\\theta < \\theta_{0}$).",
    "distinctionNote": "NWU Exam Rules: (1) Hypotheses are ALWAYS statements about POPULATION PARAMETERS ($\\mu, \\pi, \\sigma^{2}$), NEVER sample statistics ($\\bar{x}, \\hat{p}, s^{2}$)! Any option containing $\\bar{x}$ or $\\hat{p}$ in $H_{0}$ or $H_{a}$ is immediately wrong. (2) $H_{0}$ always has `$=$`, and $H_{a}$ always has `$<$`, `$>$`, or `$\\neq$`. ",
    "relatedTerms": [
      "One-Tailed vs. Two-Tailed Tests",
      "Type I Error, Type II Error & Power of a Test"
    ]
  },
  {
    "id": "def-ch10-02",
    "chapter": 10,
    "term": "Type I Error, Type II Error & Power of a Test",
    "symbol": "$\\alpha = P(\\text{Reject } H_{0} \\mid H_{0} \\text{ true}), \\quad \\beta, \\quad 1 - \\beta$",
    "category": "Hypothesis Testing",
    "definition": "A Type I error occurs when we reject a true null hypothesis $H_{0}$ (probability $= \\alpha$, the significance level). A Type II error occurs when we fail to reject a false null hypothesis $H_{0}$ (probability $= \\beta$). The Power of a test ($1 - \\beta$) is the probability of correctly rejecting a false $H_{0}$.",
    "distinctionNote": "For a fixed sample size $n$, decreasing $\\alpha$ increases $\\beta$. The only way to reduce both $\\alpha$ and $\\beta$ simultaneously is to increase the sample size $n$.",
    "relatedTerms": [
      "Significance Level",
      "Null Hypothesis & Alternative Hypothesis"
    ]
  },
  {
    "id": "def-ch10-03",
    "chapter": 10,
    "term": "Significance Level",
    "symbol": "$\\alpha \\quad (\\text{typically } 0.01, 0.05, 0.10)$",
    "category": "Hypothesis Testing",
    "definition": "The maximum pre-specified risk probability $\\alpha$ of committing a Type I error (rejecting $H_{0}$ when $H_{0}$ is actually true) that the researcher is willing to tolerate.",
    "distinctionNote": "The significance level $\\alpha$ is the complement of the confidence level $1 - \\alpha$: a two-tailed test at $\\alpha = 0.05$ corresponds directly to a $95\\%$ confidence interval.",
    "relatedTerms": [
      "Type I Error, Type II Error & Power of a Test",
      "Critical Region & Decision Rule (Critical Value Approach)"
    ]
  },
  {
    "id": "def-ch10-04",
    "chapter": 10,
    "term": "One-Tailed vs. Two-Tailed Tests",
    "symbol": "$H_{a}: \\theta < \\theta_{0}, \\; H_{a}: \\theta > \\theta_{0}, \\; H_{a}: \\theta \\neq \\theta_{0}$",
    "category": "Hypothesis Testing",
    "definition": "A test is left-tailed if $H_{a}: \\theta < \\theta_{0}$ (rejection region in left tail), right-tailed if $H_{a}: \\theta > \\theta_{0}$ (rejection region in right tail), and two-tailed if $H_{a}: \\theta \\neq \\theta_{0}$ (rejection region split equally with $\\frac{\\alpha}{2}$ in both tails).",
    "distinctionNote": "Keywords in word problems: 'less than, fewer, decreased, below' $\\implies$ left-tailed ($<$); 'more than, exceeds, increased, greater' $\\implies$ right-tailed ($>$); 'differs from, not equal to, changed, disprove that it equals' $\\implies$ two-tailed ($\\neq$).",
    "relatedTerms": [
      "Null Hypothesis & Alternative Hypothesis",
      "p-Value & p-Value Decision Rule"
    ]
  },
  {
    "id": "def-ch10-05",
    "chapter": 10,
    "term": "Test Statistic",
    "symbol": "$z_{\\text{calc}}, \\quad t_{\\text{calc}}, \\quad \\chi^{2}_{\\text{calc}}, \\quad F_{\\text{calc}}$",
    "category": "Hypothesis Testing",
    "definition": "A standardized quantity calculated from sample data under the assumption that $H_{0}$ is true, measuring how many standard errors the sample point estimate lies away from the hypothesized parameter value $\\theta_{0}$.",
    "distinctionNote": "Every location test statistic follows the universal template: $\\text{Test Statistic} = \\frac{\\text{Sample Statistic} - \\text{Hypothesized Parameter under } H_{0}}{\\text{Standard Error of the Statistic}}$.",
    "relatedTerms": [
      "One-Sample z-Test & t-Test for Population Mean",
      "One-Sample z-Test for Population Proportion"
    ]
  },
  {
    "id": "def-ch10-06",
    "chapter": 10,
    "term": "Critical Region & Decision Rule (Critical Value Approach)",
    "symbol": "$|z_{\\text{calc}}| \\geq z_{\\alpha/2}$",
    "category": "Hypothesis Testing",
    "definition": "The rejection region is the set of extreme test statistic values for which $H_{0}$ is rejected at level $\\alpha$: reject $H_{0}$ if $z_{\\text{calc}} \\leq -z_{\\alpha}$ (left-tailed), $z_{\\text{calc}} \\geq z_{\\alpha}$ (right-tailed), or $|z_{\\text{calc}}| \\geq z_{\\alpha/2}$ (two-tailed).",
    "distinctionNote": "We never 'accept $H_{0}$' or 'prove $H_{0}$ is true'; if the test statistic falls in the non-rejection region, we state 'Do not reject $H_{0}$ (insufficient evidence to support $H_{a}$ at level $\\alpha$)'.",
    "relatedTerms": [
      "p-Value & p-Value Decision Rule",
      "Significance Level"
    ]
  },
  {
    "id": "def-ch10-07",
    "chapter": 10,
    "term": "p-Value & p-Value Decision Rule",
    "symbol": "$p\\text{-value} \\leq \\alpha \\implies \\text{Reject } H_{0}$",
    "category": "Hypothesis Testing",
    "definition": "The $p$-value is the probability, assuming $H_{0}$ is true, of obtaining a test statistic at least as extreme as the value actually observed (in the direction of $H_{a}$). Decision rule: Reject $H_{0}$ if $p\\text{-value} \\leq \\alpha$; Do NOT reject $H_{0}$ if $p\\text{-value} > \\alpha$.",
    "distinctionNote": "NWU Exam Favourite (Nov 2016 Q30 & Dec 2024 Q30): For left-tailed ($H_{a}: \\theta < \\theta_{0}$), $p\\text{-value} = P(Z \\leq z_{\\text{calc}})$; for right-tailed ($H_{a}: \\theta > \\theta_{0}$), $p\\text{-value} = P(Z \\geq z_{\\text{calc}}) = 1 - P(Z \\leq z_{\\text{calc}})$; for two-tailed ($H_{a}: \\theta \\neq \\theta_{0}$), $p\\text{-value} = 2P(Z \\geq |z_{\\text{calc}}|)$.",
    "relatedTerms": [
      "Critical Region & Decision Rule (Critical Value Approach)",
      "Significance Level"
    ]
  },
  {
    "id": "def-ch10-08",
    "chapter": 10,
    "term": "One-Sample z-Test & t-Test for Population Mean",
    "symbol": "$z = \\frac{\\bar{x} - \\mu_{0}}{\\sigma/\\sqrt{n}}, \\quad t = \\frac{\\bar{x} - \\mu_{0}}{s/\\sqrt{n}}$",
    "category": "Hypothesis Testing",
    "definition": "Parametric tests for $H_{0}: \\mu = \\mu_{0}$ using $z$ when population standard deviation $\\sigma$ is known (or $n \\geq 30$ under large-sample normal approximation on the NWU formula sheet) and Student's $t$ with $\\nu = n - 1$ degrees of freedom when $\\sigma$ is unknown in a normal population.",
    "distinctionNote": "On the NWU STTN122 exam formula sheet, the one-sample test statistic is written $Z = \\frac{\\bar{X} - \\mu_{0}}{S/\\sqrt{n}}$ because only the $Z$-table is attached to the MCQ paper.",
    "relatedTerms": [
      "Confidence Interval for Population Mean (z vs. t)",
      "Test Statistic"
    ]
  },
  {
    "id": "def-ch10-09",
    "chapter": 10,
    "term": "One-Sample z-Test for Population Proportion & Chi-Square Test for Variance",
    "symbol": "$z = \\frac{\\hat{p} - \\pi_{0}}{\\sqrt{\\pi_{0}(1-\\pi_{0})/n}}, \\quad \\chi^{2} = \\frac{(n-1)s^{2}}{\\sigma_{0}^{2}}$",
    "category": "Hypothesis Testing",
    "definition": "To test $H_{0}: \\pi = \\pi_{0}$, the large-sample $z$-test uses the hypothesized proportion $\\pi_{0}$ in the standard error $\\sqrt{\\frac{\\pi_{0}(1-\\pi_{0})}{n}}$. To test $H_{0}: \\sigma^{2} = \\sigma_{0}^{2}$ in a normal population, the $\\chi^{2}$-test uses $\\chi^{2} = \\frac{(n-1)s^{2}}{\\sigma_{0}^{2}}$ with $\\nu = n - 1$ degrees of freedom.",
    "distinctionNote": "Notice that the NWU exam formula sheet occasionally prints $s = \\sqrt{\\frac{\\hat{P}(1-\\hat{P})}{n}}$; in exam MCQ calculations (like Dec 2024 Q30), check whether $\\pi_{0}$ or $\\hat{p}$ matches the given test statistic!",
    "relatedTerms": [
      "Confidence Interval for Population Proportion",
      "Confidence Interval for Population Variance"
    ]
  },
  {
    "id": "def-ch11-01",
    "chapter": 11,
    "term": "Independent vs. Paired (Dependent) Samples",
    "symbol": "$\\mu_{1} - \\mu_{2} \\text{ vs. } \\mu_{d}$",
    "category": "Hypothesis Testing",
    "definition": "Two samples are independent if the selection of elements in Sample 1 ($n_{1}$) has no relationship with or influence on the selection of elements in Sample 2 ($n_{2}$). Two samples are paired (dependent) if observations occur in natural matched pairs (e.g., 'before and after' measurements on the same $n$ subjects, or twins).",
    "distinctionNote": "Independent samples can have different sample sizes ($n_{1} \\neq n_{2}$), whereas paired samples MUST have the exact same number of observations ($n_{1} = n_{2} = n$) because we reduce each pair $(x_{1i}, x_{2i})$ to a single difference $d_{i} = x_{1i} - x_{2i}$.",
    "relatedTerms": [
      "Two-Sample z-Test for Independent Means",
      "Paired Difference t-Test"
    ]
  },
  {
    "id": "def-ch11-02",
    "chapter": 11,
    "term": "Two-Sample z-Test for Independent Means",
    "symbol": "$z = \\frac{(\\bar{x}_{1} - \\bar{x}_{2}) - (\\mu_{1} - \\mu_{2})_{0}}{\\sqrt{\\frac{\\sigma_{1}^{2}}{n_{1}} + \\frac{\\sigma_{2}^{2}}{n_{2}}}}$",
    "category": "Hypothesis Testing",
    "definition": "A test for the difference between two independent population means ($H_{0}: \\mu_{1} = \\mu_{2}$, i.e., $\\mu_{1} - \\mu_{2} = 0$) when $\\sigma_{1}^{2}, \\sigma_{2}^{2}$ are known or both sample sizes are large ($n_{1}, n_{2} \\geq 30$, substituting $S_{1}^{2}$ and $S_{2}^{2}$ on the NWU formula sheet).",
    "distinctionNote": "Variance of a difference is the SUM of the variances! Even though the numerator subtracts $\\bar{x}_{1} - \\bar{x}_{2}$, the denominator ALWAYS ADDS the variance terms: $\\sqrt{\\frac{S_{1}^{2}}{n_{1}} + \\frac{S_{2}^{2}}{n_{2}}}$. Never subtract under the square root!",
    "relatedTerms": [
      "Independent vs. Paired (Dependent) Samples",
      "Pooled-Variance Two-Sample t-Test"
    ]
  },
  {
    "id": "def-ch11-03",
    "chapter": 11,
    "term": "Pooled Sample Variance",
    "symbol": "$s_{p}^{2} = \\frac{(n_{1}-1)s_{1}^{2} + (n_{2}-1)s_{2}^{2}}{n_{1} + n_{2} - 2}$",
    "category": "Hypothesis Testing",
    "definition": "A weighted average of two sample variances $s_{1}^{2}$ and $s_{2}^{2}$ weighted by their respective degrees of freedom $n_{1}-1$ and $n_{2}-1$, used to estimate the common population variance $\\sigma^{2}$ when two independent normal populations have unknown but equal variances ($\\sigma_{1}^{2} = \\sigma_{2}^{2}$).",
    "distinctionNote": "The pooled variance $s_{p}^{2}$ must always lie numerically between $s_{1}^{2}$ and $s_{2}^{2}$ (and equals their simple average $\\frac{s_{1}^{2} + s_{2}^{2}}{2}$ if and only if $n_{1} = n_{2}$).",
    "relatedTerms": [
      "Pooled-Variance Two-Sample t-Test",
      "F-Test for Equality of Two Population Variances"
    ]
  },
  {
    "id": "def-ch11-04",
    "chapter": 11,
    "term": "Pooled-Variance Two-Sample t-Test",
    "symbol": "$t = \\frac{(\\bar{x}_{1} - \\bar{x}_{2}) - (\\mu_{1} - \\mu_{2})_{0}}{\\sqrt{s_{p}^{2}\\left(\\frac{1}{n_{1}} + \\frac{1}{n_{2}}\\right)}}, \\quad \\nu = n_{1} + n_{2} - 2$",
    "category": "Hypothesis Testing",
    "definition": "Case 2 for comparing two independent normal means when $\\sigma_{1}^{2}$ and $\\sigma_{2}^{2}$ are unknown but assumed equal ($\\sigma_{1}^{2} = \\sigma_{2}^{2}$), following a Student's $t$ distribution with $\\nu = n_{1} + n_{2} - 2$ degrees of freedom.",
    "distinctionNote": "Two degrees of freedom are lost ($n_{1} + n_{2} - 2$) because two sample means ($\\bar{x}_{1}$ and $\\bar{x}_{2}$) are estimated to compute $s_{1}^{2}$ and $s_{2}^{2}$.",
    "relatedTerms": [
      "Pooled Sample Variance",
      "Welch-Satterthwaite Unequal-Variance t-Test"
    ]
  },
  {
    "id": "def-ch11-05",
    "chapter": 11,
    "term": "Welch-Satterthwaite Unequal-Variance t-Test",
    "symbol": "$t = \\frac{(\\bar{x}_{1} - \\bar{x}_{2}) - (\\mu_{1} - \\mu_{2})_{0}}{\\sqrt{\\frac{s_{1}^{2}}{n_{1}} + \\frac{s_{2}^{2}}{n_{2}}}}$",
    "category": "Hypothesis Testing",
    "definition": "Case 3 for comparing two independent normal means when $\\sigma_{1}^{2}$ and $\\sigma_{2}^{2}$ are unknown and NOT assumed equal ($\\sigma_{1}^{2} \\neq \\sigma_{2}^{2}$), using separate sample variances without pooling.",
    "distinctionNote": "Notice that the formula for the Welch $t$-statistic has the exact same numerical form as the NWU large-sample $Z$-statistic $Z = \\frac{\\bar{X}_{1} - \\bar{X}_{2}}{\\sqrt{\\frac{S_{1}^{2}}{n_{1}} + \\frac{S_{2}^{2}}{n_{2}}}}$.",
    "relatedTerms": [
      "Two-Sample z-Test for Independent Means",
      "Pooled-Variance Two-Sample t-Test"
    ]
  },
  {
    "id": "def-ch11-06",
    "chapter": 11,
    "term": "Paired Difference t-Test",
    "symbol": "$d_{i} = x_{1i} - x_{2i}, \\quad t = \\frac{\\bar{d} - \\mu_{d0}}{s_{d}/\\sqrt{n}}, \\quad \\nu = n - 1$",
    "category": "Hypothesis Testing",
    "definition": "A test for the mean difference $\\mu_{d}$ of $n$ matched pairs, reducing the two-sample problem to a one-sample $t$-test on the differences $d_{i} = x_{1i} - x_{2i}$ with sample mean $\\bar{d} = \\frac{1}{n}\\sum d_{i}$, sample standard deviation $s_{d}$, and $\\nu = n - 1$ degrees of freedom.",
    "distinctionNote": "Degrees of freedom for a paired test with $n$ pairs ($2n$ measurements) is $\\nu = n - 1$, NOT $2n - 2$! Pairing removes subject-to-subject variation, increasing statistical power.",
    "relatedTerms": [
      "Independent vs. Paired (Dependent) Samples",
      "One-Sample z-Test & t-Test for Population Mean"
    ]
  },
  {
    "id": "def-ch11-07",
    "chapter": 11,
    "term": "Pooled Sample Proportion",
    "symbol": "$\\hat{p}_{c} = \\frac{x_{1} + x_{2}}{n_{1} + n_{2}} = \\frac{n_{1}\\hat{p}_{1} + n_{2}\\hat{p}_{2}}{n_{1} + n_{2}}$",
    "category": "Hypothesis Testing",
    "definition": "The combined estimate of the common population proportion $\\pi$ under the null hypothesis $H_{0}: \\pi_{1} = \\pi_{2}$, obtained by pooling the total successes $x_{1} + x_{2}$ over the total combined sample size $n_{1} + n_{2}$.",
    "distinctionNote": "Use the pooled proportion $\\hat{p}_{c}$ ONLY when testing $H_{0}: \\pi_{1} = \\pi_{2}$ (where $\\pi_{1} - \\pi_{2} = 0$). When constructing a confidence interval for $\\pi_{1} - \\pi_{2}$, do not pool—use $\\sqrt{\\frac{\\hat{p}_{1}(1-\\hat{p}_{1})}{n_{1}} + \\frac{\\hat{p}_{2}(1-\\hat{p}_{2})}{n_{2}}}$.",
    "relatedTerms": [
      "Two-Sample z-Test for Proportions",
      "One-Sample z-Test for Population Proportion"
    ]
  },
  {
    "id": "def-ch11-08",
    "chapter": 11,
    "term": "Two-Sample z-Test for Proportions",
    "symbol": "$z = \\frac{\\hat{p}_{1} - \\hat{p}_{2}}{\\sqrt{\\hat{p}_{c}(1-\\hat{p}_{c})\\left(\\frac{1}{n_{1}} + \\frac{1}{n_{2}}\\right)}}$",
    "category": "Hypothesis Testing",
    "definition": "A large-sample $z$-test for testing equality of two independent population proportions ($H_{0}: \\pi_{1} = \\pi_{2}$ vs. $H_{a}: \\pi_{1} \\neq \\pi_{2}, \\pi_{1} > \\pi_{2},$ or $\\pi_{1} < \\pi_{2}$) using the pooled proportion $\\hat{p}_{c}$ in the standard error.",
    "distinctionNote": "If Group 1 has a higher sample proportion than Group 2 ($\\hat{p}_{1} > \\hat{p}_{2}$), then $z_{\\text{calc}} > 0$, supporting a right-tailed alternative $H_{a}: \\pi_{1} > \\pi_{2}$.",
    "relatedTerms": [
      "Pooled Sample Proportion",
      "Confidence Interval for Population Proportion"
    ]
  },
  {
    "id": "def-ch11-09",
    "chapter": 11,
    "term": "F-Test for Equality of Two Population Variances",
    "symbol": "$F = \\frac{s_{1}^{2}}{s_{2}^{2}}, \\quad \\nu_{1} = n_{1} - 1, \\; \\nu_{2} = n_{2} - 1$",
    "category": "Hypothesis Testing",
    "definition": "A parametric test for $H_{0}: \\sigma_{1}^{2} = \\sigma_{2}^{2}$ across two independent normal populations using the ratio of sample variances $F = \\frac{s_{1}^{2}}{s_{2}^{2}}$, following an $F(\\nu_{1}, \\nu_{2})$ distribution with numerator degrees of freedom $\\nu_{1} = n_{1} - 1$ and denominator degrees of freedom $\\nu_{2} = n_{2} - 1$.",
    "distinctionNote": "This $F$-test is used in practice to decide whether to use Case 2 (pooled $t$-test, when $H_{0}: \\sigma_{1}^{2} = \\sigma_{2}^{2}$ is not rejected) or Case 3 (Welch $t$-test, when $H_{0}$ is rejected). By convention, placing the larger sample variance in the numerator ensures $F \\geq 1$ for upper-tail $F$-tables.",
    "relatedTerms": [
      "Chi-Square, Student's t, and F Distributions",
      "Pooled-Variance Two-Sample t-Test"
    ]
  },
  {
    "id": "def-ch12-01",
    "chapter": 12,
    "term": "Stages of a Sample Survey",
    "symbol": "—",
    "category": "Sampling & Surveys",
    "definition": "The systematic lifecycle of planning and executing a survey: (1) Statement of objectives, (2) Defining the target population, (3) Establishing the sampling frame, (4) Selecting the sampling design & sample size, (5) Choosing the data collection method & designing the questionnaire, (6) Conducting a pilot survey & fieldwork, and (7) Data editing, coding, analysis, and reporting.",
    "distinctionNote": "Skipping early design stages (such as failing to define the target population or omitting a pilot test) introduces severe non-sampling errors that cannot be corrected by statistical formulas later.",
    "relatedTerms": [
      "Pilot Survey",
      "Sampling Frame",
      "Questionnaire Design Principles"
    ]
  },
  {
    "id": "def-ch12-02",
    "chapter": 12,
    "term": "Personal (Face-to-Face) vs. Telephone vs. Mail/Online Surveys",
    "symbol": "—",
    "category": "Sampling & Surveys",
    "definition": "The primary modes of survey data collection: Personal interviews achieve the highest response rates and allow complex questions but are the most expensive and risk interviewer bias; Mail/self-administered online questionnaires are the cheapest and eliminate interviewer bias but suffer from the lowest response rates; Telephone interviews offer intermediate cost and speed.",
    "distinctionNote": "Direct observation (recording behavior without asking questions) avoids respondent memory or prestige bias altogether, but cannot measure internal attitudes, beliefs, or intentions.",
    "relatedTerms": [
      "Stages of a Sample Survey",
      "Response Error vs. Non-Response Error"
    ]
  },
  {
    "id": "def-ch12-03",
    "chapter": 12,
    "term": "Questionnaire Design Principles",
    "symbol": "—",
    "category": "Sampling & Surveys",
    "definition": "Best-practice rules for constructing valid survey instruments: keep questions short, simple, and unambiguous; avoid leading or loaded questions; avoid double-barreled questions (asking two things in one question); arrange questions logically from general/easy to sensitive; and prefer closed-ended (structured) questions for ease of coding.",
    "distinctionNote": "A question like 'Do you agree that the municipality's efficient water and electricity services are affordable?' is both leading ('efficient') and double-barreled ('water AND electricity').",
    "relatedTerms": [
      "Open-Ended vs. Closed-Ended Questions",
      "Pilot Survey"
    ]
  },
  {
    "id": "def-ch12-04",
    "chapter": 12,
    "term": "Open-Ended vs. Closed-Ended Questions",
    "symbol": "—",
    "category": "Sampling & Surveys",
    "definition": "Open-ended questions allow respondents to answer freely in their own words (rich exploratory detail, but difficult to code and analyze statistically), whereas closed-ended (structured) questions require selecting from a fixed list of mutually exclusive and exhaustive response options.",
    "distinctionNote": "Every closed-ended question must satisfy two logical criteria: its options must be mutually exclusive (no overlap, e.g., avoid '$10\\text{--}20$' and '$20\\text{--}30$') and collectively exhaustive (include an 'Other' category if needed).",
    "relatedTerms": [
      "Questionnaire Design Principles",
      "Qualitative vs. Quantitative Data"
    ]
  },
  {
    "id": "def-ch12-05",
    "chapter": 12,
    "term": "Pilot Survey (Pre-Test)",
    "symbol": "—",
    "category": "Sampling & Surveys",
    "definition": "A small-scale preliminary rehearsal of the survey conducted on a small subgroup drawn from the target population prior to the main fieldwork, used to test the questionnaire for ambiguous wording, estimate response rates, train fieldworkers, and obtain preliminary estimates of $\\sigma$ or $p$ for sample size formulas.",
    "distinctionNote": "When population standard deviation $\\sigma$ is unknown in the sample size formula $n = \\left(\\frac{z_{\\alpha/2}\\sigma}{E}\\right)^{2}$, a pilot survey provides the preliminary sample standard deviation $s$ to substitute for $\\sigma$.",
    "relatedTerms": [
      "Stages of a Sample Survey",
      "Sample Size Determination for Mean"
    ]
  },
  {
    "id": "def-ch12-06",
    "chapter": 12,
    "term": "Response Error vs. Non-Response Error",
    "symbol": "—",
    "category": "Sampling & Surveys",
    "definition": "Response error occurs when a respondent provides inaccurate or false information (due to prestige bias, memory lapse, leading questions, or interviewer influence). Non-response error (bias) occurs when selected units cannot be contacted or refuse to participate, and non-respondents differ systematically from respondents.",
    "distinctionNote": "Simply replacing non-respondents with convenient substitutes does not eliminate non-response bias; proper remedies include callbacks, incentives, and follow-up sub-sampling of non-respondents.",
    "relatedTerms": [
      "Sampling Error vs. Non-Sampling Error",
      "Personal (Face-to-Face) vs. Telephone vs. Mail/Online Surveys"
    ]
  },
  {
    "id": "def-ch12-07",
    "chapter": 12,
    "term": "Sample Size Determination for Population Mean",
    "symbol": "$n = \\left(\\frac{z_{\\alpha/2}\\sigma}{E}\\right)^{2}$",
    "category": "Sampling & Surveys",
    "definition": "The minimum sample size $n$ required to estimate a population mean $\\mu$ within a specified maximum margin of error (bound on error) $E$ at confidence level $1 - \\alpha$, derived by setting $E = z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$ and solving for $n$.",
    "distinctionNote": "CRITICAL ROUNDING RULE: Always round $n$ UP to the next whole integer (ceiling function $\\lceil n \\rceil$), even if the decimal is $42.08 \\to 43$! Rounding down to $42$ would make the margin of error slightly larger than the maximum allowed $E$.",
    "relatedTerms": [
      "Margin of Error (Sampling Precision)",
      "Sample Size Determination for Population Proportion",
      "Finite Population Correction (FPC) Factor"
    ]
  },
  {
    "id": "def-ch12-08",
    "chapter": 12,
    "term": "Sample Size Determination for Population Proportion",
    "symbol": "$n = \\frac{z_{\\alpha/2}^{2}p(1-p)}{E^{2}}$",
    "category": "Sampling & Surveys",
    "definition": "The minimum sample size $n$ required to estimate a population proportion $\\pi$ within margin of error $E$ at confidence level $1 - \\alpha$. If a prior or pilot estimate $p$ is available, use it; if NO prior estimate exists, substitute the conservative worst-case value $p = 0.5$.",
    "distinctionNote": "Why use $p = 0.5$ when no prior information is available? Because the product $p(1-p)$ achieves its absolute mathematical maximum of $0.5 \\times 0.5 = 0.25$ at $p = 0.5$, guaranteeing a large enough sample size regardless of the true $\\pi$. Also remember to convert percentage error (e.g., $3\\%$) to decimal ($E = 0.03$)!",
    "relatedTerms": [
      "Sample Size Determination for Population Mean",
      "Confidence Interval for Population Proportion"
    ]
  },
  {
    "id": "def-ch12-09",
    "chapter": 12,
    "term": "Finite Population Correction (FPC) Factor",
    "symbol": "$n_{\\text{adj}} = \\frac{n_{0}}{1 + \\frac{n_{0} - 1}{N}}$",
    "category": "Sampling & Surveys",
    "definition": "When sampling without replacement from a finite population of known size $N$ (especially when $\\frac{n_{0}}{N} > 0.05$), the initial required sample size $n_{0}$ is adjusted downward via $n_{\\text{adj}} = \\frac{n_{0}}{1 + \\frac{n_{0} - 1}{N}}$ (or $\\frac{N n_{0}}{N + n_{0} - 1}$), reflecting the variance reduction factor $\\frac{N-n}{N-1}$.",
    "distinctionNote": "The adjusted sample size $n_{\\text{adj}}$ is always smaller than $n_{0}$ because sampling a substantial fraction of a finite population without replacement provides more information per observation than sampling from an infinite population.",
    "relatedTerms": [
      "Sample Size Determination for Population Mean",
      "Sample Size Determination for Population Proportion"
    ]
  }
];
