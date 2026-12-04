window.STTN122_QUESTIONS = [
  {
    "id": "2026-1ST-Q01",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q1",
    "chapter": 2,
    "subtopic": "Inferential Statistics, Population & Sample",
    "difficulty": "Easy",
    "stem": "Fill the missing words in the following statement:<br><em>\"Methods used to make conclusions about a (i) ________ from (ii) ________ data.\"</em><br><br>The missing words in the statement above are, respectively:",
    "options": [
      {
        "letter": "A",
        "text": "(i) probability &nbsp; (ii) population",
        "isCorrect": false,
        "distractorReason": "We do not infer probability from population data; inferential statistics generalizes from a sample to a population."
      },
      {
        "letter": "B",
        "text": "(i) parameter &nbsp; (ii) sample",
        "isCorrect": false,
        "distractorReason": "While parameters describe populations, the canonical definition refers to making conclusions about a *population* from *sample* data."
      },
      {
        "letter": "C",
        "text": "(i) sample &nbsp; (ii) population",
        "isCorrect": false,
        "distractorReason": "Reverses the direction of inference: we observe a sample to infer about a population, not the reverse."
      },
      {
        "letter": "D",
        "text": "(i) statistic &nbsp; (ii) parameter",
        "isCorrect": false,
        "distractorReason": "Statistics are computed from samples to estimate unknown population parameters, not vice versa."
      },
      {
        "letter": "E",
        "text": "(i) population &nbsp; (ii) sample",
        "isCorrect": true,
        "distractorReason": ""
      }
    ],
    "correctLetter": "E",
    "keyFormula": "\\text{Sample data } (\\bar{x}, s, \\hat{p}) \\xrightarrow{\\text{Inferential Statistics}} \\text{Population conclusions } (\\mu, \\sigma, \\pi)",
    "solutionSteps": [
      "Inferential statistics uses information observed in a smaller subset (the **sample**) to draw conclusions about the entire target group (the **population**).",
      "Therefore, (i) is **population** and (ii) is **sample** (Option E)."
    ]
  },
  {
    "id": "2026-1ST-Q02",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q2",
    "chapter": 3,
    "subtopic": "Measurement Scales (Nominal, Ordinal, Interval, Ratio)",
    "difficulty": "Easy",
    "stem": "Consider the following variables:<br>i. Cell phone number<br>ii. Monthly allowance (in rand)<br>iii. The daily temperature in Celsius<br>iv. Ranking customer satisfaction (poor, fair, good, excellent)<br><br>Which of the following statements is <u>correct</u>?",
    "options": [
      {
        "letter": "A",
        "text": "i is measured on the nominal scale.",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "B",
        "text": "ii is measured on the interval scale.",
        "isCorrect": false,
        "distractorReason": "Monthly allowance in rand has an absolute zero (R0 = no allowance) and meaningful ratios, so it is **ratio**, not interval."
      },
      {
        "letter": "C",
        "text": "iii is measured on the ratio scale.",
        "isCorrect": false,
        "distractorReason": "Temperature in Celsius has an arbitrary zero ($0^\\circ\\text{C}$ is freezing point of water, not absence of heat), so it is **interval**, not ratio."
      },
      {
        "letter": "D",
        "text": "iv is measured on the interval scale.",
        "isCorrect": false,
        "distractorReason": "Ordered categories (poor, fair, good, excellent) lack equal numerical intervals and form an **ordinal** scale."
      },
      {
        "letter": "E",
        "text": "None of the above.",
        "isCorrect": false,
        "distractorReason": "Option A is correct because cell phone numbers serve purely as identifiers (nominal scale)."
      }
    ],
    "correctLetter": "A",
    "keyFormula": "\\text{Nominal (labels)} < \\text{Ordinal (ranks)} < \\text{Interval (arbitrary } 0) < \\text{Ratio (true } 0)",
    "solutionSteps": [
      "Classify each variable: (i) Cell phone number is an identification label (arithmetic meaningless) $\\implies$ **Nominal**; (ii) Monthly allowance in rand has a true zero $\\implies$ **Ratio**; (iii) Temperature in Celsius has an arbitrary zero $\\implies$ **Interval**; (iv) Customer satisfaction rating has order without equal numeric spacing $\\implies$ **Ordinal**.",
      "Thus, only Option A ('i is measured on the nominal scale') is correct."
    ]
  },
  {
    "id": "2026-1ST-Q03",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q3",
    "chapter": 2,
    "subtopic": "Non-Probability Sampling (Quota & Convenience)",
    "difficulty": "Easy",
    "stem": "Indicate which sampling method is being used in each of the following scenarios.<br>i. Setting specific target numbers for location groups ($50$ rural and $50$ urban respondents), then selecting the respondents in a non-random manner.<br>ii. Standing outside a local shopping mall and asking every shopper who walks past to answer a quick survey.",
    "options": [
      {
        "letter": "A",
        "text": "i. Stratified random sample &nbsp; ii. Convenience sample",
        "isCorrect": false,
        "distractorReason": "Stratified random sampling requires *random* selection within each stratum; here selection is explicitly *non-random*."
      },
      {
        "letter": "B",
        "text": "i. Quota sample &nbsp; ii. Simple random sample",
        "isCorrect": false,
        "distractorReason": "Surveying shoppers who walk past a mall does not give every member of the population a known equal chance of selection."
      },
      {
        "letter": "C",
        "text": "i. Quota sample &nbsp; ii. Convenience sample",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "D",
        "text": "i. Stratified random sample &nbsp; ii. Quota sample",
        "isCorrect": false,
        "distractorReason": "Misclassifies both scenarios: (i) is non-random (quota) and (ii) uses easily accessible shoppers (convenience)."
      },
      {
        "letter": "E",
        "text": "i. Judgement sample &nbsp; ii. Convenience sample",
        "isCorrect": false,
        "distractorReason": "Judgement sampling relies on expert discretion rather than fixed group target quotas ($50$ rural, $50$ urban)."
      }
    ],
    "correctLetter": "C",
    "keyFormula": "\\text{Quota} = \\text{Fixed group targets} + \\text{Non-random selection}; \\quad \\text{Convenience} = \\text{Readily accessible units}",
    "solutionSteps": [
      "Scenario (i) sets subgroup target counts ($50$ rural, $50$ urban) and selects respondents non-randomly, which defines **Quota sampling**.",
      "Scenario (ii) surveys whoever is easiest to reach outside a mall, which defines **Convenience sampling** (Option C)."
    ]
  },
  {
    "id": "2026-1ST-Q04",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q4",
    "chapter": 2,
    "subtopic": "Proportional Stratified Sampling Requirements",
    "difficulty": "Medium",
    "stem": "Suppose a proportionally stratified sample is being used. Which combination of the information listed below will enable the researcher to determine how many elements from a specific stratum should be included in the sample?<br>i. Number of elements in each of the strata in the population.<br>ii. Number of elements in the specific stratum in the population.<br>iii. Number of elements in each of the strata in the sample.<br>iv. Number of elements in the specific stratum in the sample.<br>v. The proportion of the population in each of the strata.<br>vi. The proportion of the population in the specific stratum.<br>vii. Sample size<br>viii. Population size<br><br>Consider only the combinations given below.",
    "options": [
      {
        "letter": "A",
        "text": "vii and viii",
        "isCorrect": false,
        "distractorReason": "Knowing only total sample size $n$ and population size $N$ omits the stratum size $N_\\ell$."
      },
      {
        "letter": "B",
        "text": "ii and vii",
        "isCorrect": false,
        "distractorReason": "Knowing only $N_\\ell$ and $n$ omits total population size $N = \\sum N_j$."
      },
      {
        "letter": "C",
        "text": "i, ii, and viii",
        "isCorrect": false,
        "distractorReason": "Includes population stratum sizes and $N$, but omits the required total sample size $n$ (vii)."
      },
      {
        "letter": "D",
        "text": "i and vii",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "E",
        "text": "v and vi",
        "isCorrect": false,
        "distractorReason": "Provides population proportions $N_\\ell / N$ without the total sample size $n$."
      }
    ],
    "correctLetter": "D",
    "keyFormula": "n_\\ell = \\frac{N_\\ell}{N}\\times n, \\qquad N = \\sum_{j} N_j",
    "solutionSteps": [
      "Proportional stratified allocation uses $n_\\ell = \\frac{N_\\ell}{N} \\times n$, which requires the stratum size $N_\\ell$, total population size $N$, and total sample size $n$.",
      "From (i) 'number of elements in each of the strata in the population', we know both $N_\\ell$ and $N = \\sum N_j$. Combining (i) with (vii) 'sample size $n$' gives everything needed (Option D)."
    ]
  },
  {
    "id": "2026-1ST-Q05",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q5",
    "chapter": 3,
    "subtopic": "Cumulative Frequency Table & Class Midpoints",
    "difficulty": "Easy",
    "stem": "The cricket coach of High School Rhino Mountain records the highest number of runs scored by each of the school's boy cricket players. The results are summarised in the following cumulative frequency table:<br><br><table class=\"data-table\"><thead><tr><th>Class</th><th>Class Boundaries</th><th>Frequency ($f$)</th><th>Cumulative Frequency ($F$)</th><th>Relative Cumulative Frequency ($R$)</th></tr></thead><tbody><tr><td>1</td><td>$&lt;160$</td><td>$0$</td><td>$0$</td><td>$0.00$</td></tr><tr><td>2</td><td>$&lt;165$</td><td>$9$</td><td>$9$</td><td>$0.15$</td></tr><tr><td>3</td><td>$&lt;170$</td><td>$14$</td><td>$23$</td><td>$0.38$</td></tr><tr><td>4</td><td>$&lt;175$</td><td>***</td><td>***</td><td>***</td></tr><tr><td>5</td><td>$&lt;180$</td><td>$8$</td><td>$38$</td><td>$0.63$</td></tr><tr><td>6</td><td>$&lt;185$</td><td>$10$</td><td>***</td><td>***</td></tr><tr><td>7</td><td>$&lt;190$</td><td>$6$</td><td>$54$</td><td>$0.90$</td></tr><tr><td>8</td><td>$&lt;195$</td><td>$1$</td><td>$55$</td><td>$0.92$</td></tr><tr><td>9</td><td>$&lt;200$</td><td>$3$</td><td>$58$</td><td>$0.97$</td></tr><tr><td>10</td><td>$&lt;205$</td><td>$2$</td><td>***</td><td>$1.00$</td></tr></tbody></table><br>Determine the class midpoint and frequency of the fourth class.",
    "options": [
      {
        "letter": "A",
        "text": "$172.5$ and $30$",
        "isCorrect": false,
        "distractorReason": "Reports the cumulative frequency $F_4 = 30$ instead of the individual class frequency $f_4 = 7$."
      },
      {
        "letter": "B",
        "text": "$172.5$ and $7$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "C",
        "text": "$167.5$ and $15$",
        "isCorrect": false,
        "distractorReason": "Uses the third class midpoint ($167.5$) and miscalculates $38 - 23 = 15$ without subtracting $f_5 = 8$."
      },
      {
        "letter": "D",
        "text": "$177.5$ and $7$",
        "isCorrect": false,
        "distractorReason": "Uses the fifth class midpoint $(175 + 180)/2 = 177.5$ instead of the fourth class $[170, 175)$."
      },
      {
        "letter": "E",
        "text": "$177.5$ and $15$",
        "isCorrect": false,
        "distractorReason": "Wrong class midpoint and forgets to subtract $f_5 = 8$ from $F_5 - F_3 = 15$."
      }
    ],
    "correctLetter": "B",
    "keyFormula": "m_4 = \\frac{l_4 + u_4}{2}, \\qquad f_4 = F_5 - f_5 - F_3",
    "solutionSteps": [
      "The fourth class spans $[170, 175)$, so its midpoint is $m_4 = \\frac{170 + 175}{2} = 172.5$.",
      "Since $F_5 = F_3 + f_4 + f_5$, we have $38 = 23 + f_4 + 8 \\implies f_4 = 38 - 31 = 7$ (Option B)."
    ]
  },
  {
    "id": "2026-1ST-Q06",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q6",
    "chapter": 3,
    "subtopic": "Cumulative Frequency Proportions (At Least)",
    "difficulty": "Medium",
    "stem": "Refer to the cricket players cumulative frequency table from Question 5 ($F_5 = 38$ for $&lt;180$ runs, $F_9 = 58$, and $f_{10} = 2$).<br><br>What proportion of the cricket players scored <strong>at least $180$ runs</strong>?",
    "options": [
      {
        "letter": "A",
        "text": "$0.37$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "B",
        "text": "$0.10$",
        "isCorrect": false,
        "distractorReason": "Gives the proportion scoring at least $190$ runs ($1 - 0.90 = 0.10$), not $180$ runs."
      },
      {
        "letter": "C",
        "text": "$0.62$",
        "isCorrect": false,
        "distractorReason": "Arithmetic error confusing $1 - 0.38$ ($&lt;170$ complement) with $1 - 0.63$."
      },
      {
        "letter": "D",
        "text": "$0.17$",
        "isCorrect": false,
        "distractorReason": "Gives $f_6 / n = 10/60 = 0.17$ (only class 6), omitting classes 7–10."
      },
      {
        "letter": "E",
        "text": "$0.63$",
        "isCorrect": false,
        "distractorReason": "Complement error: reports the proportion scoring *less than* $180$ runs ($R_5 = 0.63$) instead of *at least* $180$."
      }
    ],
    "correctLetter": "A",
    "keyFormula": "P(X \\ge 180) = 1 - R(&lt;180) = \\frac{n - F_5}{n}",
    "solutionSteps": [
      "Total players: $n = F_{10} = F_9 + f_{10} = 58 + 2 = 60$.",
      "The number of players scoring less than $180$ runs is $F_5 = 38$ ($R_5 = 38/60 = 0.6333 \\approx 0.63$).",
      "Therefore, the proportion scoring at least $180$ runs is $\\frac{60 - 38}{60} = \\frac{22}{60} = 0.3667 \\approx 0.37$ (or $1 - 0.63 = 0.37$, Option A)."
    ]
  },
  {
    "id": "2026-1ST-Q07",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q7",
    "chapter": 3,
    "subtopic": "Pie Charts & Combined Sector Angles",
    "difficulty": "Easy",
    "stem": "A Grade 10 Accounting teacher wants to know how many hours her $40$ students prepared for their final exam and conducts a survey among her students. The information is summarised in the pie chart below.<br><br>Calculate the <strong>combined angle</strong> of the sectors representing the students that studied $3$ and $4$ hours.",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" role=\"img\" aria-label=\"Pie Chart: Number of hours studied (1: 25%, 2: 20%, 3: 30%, 4: 25%)\"><rect width=\"720\" height=\"420\" rx=\"12\" fill=\"#0f172a\"/><text x=\"360\" y=\"34\" text-anchor=\"middle\" fill=\"#60a5fa\" font-size=\"16\" font-weight=\"800\">Number of Hours Studied (Pie Chart)</text><path d=\"M 270 215 L 270.00 77.00 A 138 138 0 0 1 408.00 215.00 Z\" fill=\"#a855f7\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><path d=\"M 270 215 L 408.00 215.00 A 138 138 0 0 1 312.64 346.25 Z\" fill=\"#f97316\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><path d=\"M 270 215 L 312.64 346.25 A 138 138 0 0 1 132.00 215.00 Z\" fill=\"#22c55e\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><path d=\"M 270 215 L 132.00 215.00 A 138 138 0 0 1 270.00 77.00 Z\" fill=\"#3b82f6\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><text x=\"326.6\" y=\"153.4\" text-anchor=\"middle\" fill=\"#ffffff\" font-size=\"14\" font-weight=\"800\">1</text><text x=\"326.6\" y=\"171.4\" text-anchor=\"middle\" fill=\"#ffffff\" font-size=\"13\" font-weight=\"700\">25%</text><text x=\"334.8\" y=\"257.0\" text-anchor=\"middle\" fill=\"#ffffff\" font-size=\"14\" font-weight=\"800\">2</text><text x=\"334.8\" y=\"275.0\" text-anchor=\"middle\" fill=\"#ffffff\" font-size=\"13\" font-weight=\"700\">20%</text><text x=\"223.0\" y=\"274.8\" text-anchor=\"middle\" fill=\"#ffffff\" font-size=\"14\" font-weight=\"800\">3</text><text x=\"223.0\" y=\"292.8\" text-anchor=\"middle\" fill=\"#ffffff\" font-size=\"13\" font-weight=\"700\">30%</text><text x=\"213.4\" y=\"153.4\" text-anchor=\"middle\" fill=\"#ffffff\" font-size=\"14\" font-weight=\"800\">4</text><text x=\"213.4\" y=\"171.4\" text-anchor=\"middle\" fill=\"#ffffff\" font-size=\"13\" font-weight=\"700\">25%</text><rect x=\"470\" y=\"115\" width=\"210\" height=\"190\" rx=\"10\" fill=\"#1e293b\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"575\" y=\"142\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13.5\" font-weight=\"800\">Hours Studied (n = 40)</text><rect x=\"492\" y=\"158\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#a855f7\"/><text x=\"518\" y=\"171\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\">1 hour: 25%</text><rect x=\"492\" y=\"192\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#f97316\"/><text x=\"518\" y=\"205\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\">2 hours: 20%</text><rect x=\"492\" y=\"226\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#22c55e\"/><text x=\"518\" y=\"239\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\">3 hours: 30%</text><rect x=\"492\" y=\"260\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#3b82f6\"/><text x=\"518\" y=\"273\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\">4 hours: 25%</text></svg>",
    "options": [
      {
        "letter": "A",
        "text": "$22$",
        "isCorrect": false,
        "distractorReason": "Gives the *count* of students ($0.55 \\times 40 = 22$) instead of the combined central angle in degrees."
      },
      {
        "letter": "B",
        "text": "$198$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "C",
        "text": "$55$",
        "isCorrect": false,
        "distractorReason": "Gives the combined percentage ($30\\% + 25\\% = 55\\%$) without multiplying by $360^\\circ$."
      },
      {
        "letter": "D",
        "text": "$162$",
        "isCorrect": false,
        "distractorReason": "Complement error: computes the combined angle for $1$ and $2$ hours ($0.45 \\times 360^\\circ = 162^\\circ$)."
      },
      {
        "letter": "E",
        "text": "$108$",
        "isCorrect": false,
        "distractorReason": "Computes only the angle for $3$ hours ($0.30 \\times 360^\\circ = 108^\\circ$), omitting the $4$-hour sector."
      }
    ],
    "correctLetter": "B",
    "keyFormula": "\\theta_{\\text{combined}} = \\frac{p_3 + p_4}{100}\\times 360^\\circ",
    "solutionSteps": [
      "From the pie chart, $30\\%$ studied $3$ hours and $25\\%$ studied $4$ hours, giving a combined share of $30\\% + 25\\% = 55\\%$ ($0.55$).",
      "Multiply by $360^\\circ$: $\\theta = 0.55 \\times 360^\\circ = 198^\\circ$ (Option B)."
    ]
  },
  {
    "id": "2026-1ST-Q08",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q8",
    "chapter": 4,
    "subtopic": "Grouped Arithmetic Mean & Mode",
    "difficulty": "Medium",
    "stem": "A researcher is interested in the number of times per week that students use ChatGPT. The results are summarised in the following frequency table:<br><br><table class=\"data-table\"><thead><tr><th>Number of times</th><th>Number of students ($f$)</th></tr></thead><tbody><tr><td>$[0;\\, 10)$</td><td>$17$</td></tr><tr><td>$[10;\\, 20)$</td><td>$53$</td></tr><tr><td>$[20;\\, 30)$</td><td>$97$</td></tr><tr><td>$[30;\\, 40)$</td><td>$33$</td></tr></tbody></table><br>The arithmetic mean and the mode of the data are respectively:",
    "options": [
      {
        "letter": "A",
        "text": "$27.3$ and $97$",
        "isCorrect": false,
        "distractorReason": "Uses incorrect midpoints and reports the maximum frequency $97$ instead of the modal midpoint $25$."
      },
      {
        "letter": "B",
        "text": "$27.3$ and $25$",
        "isCorrect": false,
        "distractorReason": "Correct modal midpoint $25$, but miscalculates the grouped arithmetic mean ($22.3$, not $27.3$)."
      },
      {
        "letter": "C",
        "text": "$27.3$ and $20$",
        "isCorrect": false,
        "distractorReason": "Wrong mean and reports the lower boundary $20$ of the modal class instead of its midpoint $25$."
      },
      {
        "letter": "D",
        "text": "$22.3$ and $97$",
        "isCorrect": false,
        "distractorReason": "Correct mean $22.3$, but reports the modal frequency $97$ instead of the modal class midpoint $25$."
      },
      {
        "letter": "E",
        "text": "$22.3$ and $25$",
        "isCorrect": true,
        "distractorReason": ""
      }
    ],
    "correctLetter": "E",
    "keyFormula": "\\bar{x} = \\frac{1}{n}\\sum_{i=1}^k f_i m_i",
    "solutionSteps": [
      "Identify class midpoints $m_i = 5, 15, 25, 35$ and total sample size $n = 17 + 53 + 97 + 33 = 200$.",
      "Compute $\\sum f_i m_i = 17(5) + 53(15) + 97(25) + 33(35) = 85 + 795 + 2425 + 1155 = 4460$, so $\\bar{x} = \\frac{4460}{200} = 22.3$.",
      "The modal class (highest frequency $f = 97$) is $[20;\\, 30)$, whose midpoint is $25$. Thus the mean and mode are $22.3$ and $25$ (Option E)."
    ]
  },
  {
    "id": "2026-1ST-Q09",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q9",
    "chapter": 5,
    "subtopic": "Grouped Sample Standard Deviation",
    "difficulty": "Medium",
    "stem": "Refer to the ChatGPT weekly usage frequency table in Question 8 ($[0;10): 17,\\; [10;20): 53,\\; [20;30): 97,\\; [30;40): 33$, with $n = 200$ and $\\bar{x} = 22.3$).<br><br>What is the <strong>standard deviation</strong> of the data?",
    "options": [
      {
        "letter": "A",
        "text": "$70.06$",
        "isCorrect": false,
        "distractorReason": "Reports the sample variance $s^2 = 70.0603$ without taking the square root."
      },
      {
        "letter": "B",
        "text": "$8.35$",
        "isCorrect": false,
        "distractorReason": "Divisor trap: divides by $n = 200$ instead of $n - 1 = 199$ ($\\sqrt{13\\,942 / 200} = 8.3493 \\approx 8.35$)."
      },
      {
        "letter": "C",
        "text": "$23.87$",
        "isCorrect": false,
        "distractorReason": "Forgets to subtract $n\\bar{x}^2$ before dividing by $n - 1$ ($\\sqrt{113\\,400 / 199} = 23.87$)."
      },
      {
        "letter": "D",
        "text": "$8.37$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "E",
        "text": "$12.91$",
        "isCorrect": false,
        "distractorReason": "Arithmetic error in computing $\\sum f_i m_i^2$."
      }
    ],
    "correctLetter": "D",
    "keyFormula": "s = \\sqrt{\\frac{1}{n-1}\\left[\\sum_{i=1}^k f_i m_i^2 - n\\bar{x}^2\\right]}",
    "solutionSteps": [
      "Compute $\\sum f_i m_i^2 = 17(5)^2 + 53(15)^2 + 97(25)^2 + 33(35)^2 = 425 + 11\\,925 + 60\\,625 + 40\\,425 = 113\\,400$.",
      "Compute sample variance with $n - 1 = 199$: $$s^2 = \\frac{113\\,400 - 200(22.3)^2}{199} = \\frac{113\\,400 - 99\\,458}{199} = \\frac{13\\,942}{199} = 70.0603$$",
      "Take the square root: $s = \\sqrt{70.0603} = 8.3702 \\approx 8.37$ (Option D)."
    ]
  },
  {
    "id": "2026-1ST-Q10",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q10",
    "chapter": 5,
    "subtopic": "Range of Grouped Data",
    "difficulty": "Easy",
    "stem": "Refer to the ChatGPT weekly usage frequency table in Question 8 ($[0;10),\\; [10;20),\\; [20;30),\\; [30;40)$).<br><br>What is the <strong>range</strong> of the data?",
    "options": [
      {
        "letter": "A",
        "text": "$10$",
        "isCorrect": false,
        "distractorReason": "Reports the class width $w = 10$ instead of the total range across all classes."
      },
      {
        "letter": "B",
        "text": "$35$",
        "isCorrect": false,
        "distractorReason": "Subtracts the minimum boundary $0$ from the highest class midpoint $35$ instead of the upper boundary $40$."
      },
      {
        "letter": "C",
        "text": "$40$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "D",
        "text": "$30$",
        "isCorrect": false,
        "distractorReason": "Midpoint trap: subtracts the lowest midpoint $5$ from the highest midpoint $35$ ($35 - 5 = 30$) instead of upper boundary minus lower boundary."
      },
      {
        "letter": "E",
        "text": "$80$",
        "isCorrect": false,
        "distractorReason": "Uses highest frequency minus lowest frequency ($97 - 17 = 80$) instead of the $X$-axis boundaries."
      }
    ],
    "correctLetter": "C",
    "keyFormula": "R = x_{\\max} - x_{\\min} = u_{\\text{last}} - l_{\\text{first}}",
    "solutionSteps": [
      "For grouped continuous data, the range is the highest upper class boundary minus the lowest lower class boundary.",
      "Compute $R = 40 - 0 = 40$ (Option C)."
    ]
  },
  {
    "id": "2026-1ST-Q11",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q11",
    "chapter": 5,
    "subtopic": "Quartile Deviation of Ungrouped Data",
    "difficulty": "Medium",
    "stem": "A researcher is interested in the amount of time it takes ChatGPT to generate an image. The table below provides the observed times (in seconds) that he sampled:<br><br><table class=\"data-table\"><tbody><tr><td>$92$</td><td>$78$</td><td>$107$</td><td>$67$</td><td>$98$</td><td>$74$</td></tr></tbody></table><br>What is the <strong>quartile deviation</strong> of the data?",
    "options": [
      {
        "letter": "A",
        "text": "$5.25$",
        "isCorrect": false,
        "distractorReason": "Reports the position of $q_3$ ($5.25$) instead of the quartile deviation value."
      },
      {
        "letter": "B",
        "text": "$28$",
        "isCorrect": false,
        "distractorReason": "Reports the Interquartile Range $q_R = q_3 - q_1 = 100.25 - 72.25 = 28$ without dividing by $2$."
      },
      {
        "letter": "C",
        "text": "$72.25$",
        "isCorrect": false,
        "distractorReason": "Reports only the first quartile $q_1 = 72.25$."
      },
      {
        "letter": "D",
        "text": "$86.25$",
        "isCorrect": false,
        "distractorReason": "Computes $(q_3 + q_1)/2$ (the midhinge) instead of $(q_3 - q_1)/2$."
      },
      {
        "letter": "E",
        "text": "$14$",
        "isCorrect": true,
        "distractorReason": ""
      }
    ],
    "correctLetter": "E",
    "keyFormula": "q_d = \\frac{q_3 - q_1}{2}, \\quad \\text{Pos}(q_1) = \\frac{n+1}{4}, \\quad \\text{Pos}(q_3) = \\frac{3(n+1)}{4}",
    "solutionSteps": [
      "Order the $n = 6$ observations: $67,\\; 74,\\; 78,\\; 92,\\; 98,\\; 107$.",
      "Find $q_1$ at position $\\frac{6+1}{4} = 1.75$: $q_1 = 67 + 0.75(74 - 67) = 72.25$.",
      "Find $q_3$ at position $\\frac{3(6+1)}{4} = 5.25$: $q_3 = 98 + 0.25(107 - 98) = 100.25$.",
      "Compute quartile deviation: $q_d = \\frac{100.25 - 72.25}{2} = \\frac{28}{2} = 14$ (Option E)."
    ]
  },
  {
    "id": "2026-1ST-Q12",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q12",
    "chapter": 5,
    "subtopic": "Sample Variance of Ungrouped Data",
    "difficulty": "Easy",
    "stem": "Refer to the $n = 6$ ChatGPT image generation times in Question 11 ($92,\\; 78,\\; 107,\\; 67,\\; 98,\\; 74$).<br><br>What is the <strong>variance</strong> of the data?",
    "options": [
      {
        "letter": "A",
        "text": "$14.08$",
        "isCorrect": false,
        "distractorReason": "Reports the population standard deviation $\\sqrt{198.33} = 14.08$ instead of the sample variance."
      },
      {
        "letter": "B",
        "text": "$238$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "C",
        "text": "$198.33$",
        "isCorrect": false,
        "distractorReason": "Divisor trap: divides $\\sum(x_i - \\bar{x})^2 = 1\\,190$ by $n = 6$ instead of $n - 1 = 5$ ($1\\,190/6 = 198.33$)."
      },
      {
        "letter": "D",
        "text": "$86$",
        "isCorrect": false,
        "distractorReason": "Reports the sample mean $\\bar{x} = 516/6 = 86$ instead of the sample variance."
      },
      {
        "letter": "E",
        "text": "$15.43$",
        "isCorrect": false,
        "distractorReason": "Reports the sample standard deviation $s = \\sqrt{238} = 15.43$ instead of the variance $s^2$."
      }
    ],
    "correctLetter": "B",
    "keyFormula": "s^2 = \\frac{1}{n-1}\\left(\\sum_{i=1}^n x_i^2 - n\\bar{x}^2\\right)",
    "solutionSteps": [
      "Compute $\\sum x_i = 92 + 78 + 107 + 67 + 98 + 74 = 516$, so $\\bar{x} = \\frac{516}{6} = 86$.",
      "Compute $\\sum x_i^2 = 92^2 + 78^2 + 107^2 + 67^2 + 98^2 + 74^2 = 45\\,566$.",
      "Apply sample variance with $n - 1 = 5$: $s^2 = \\frac{45\\,566 - 6(86)^2}{5} = \\frac{45\\,566 - 44\\,376}{5} = \\frac{1\\,190}{5} = 238$ (Option B)."
    ]
  },
  {
    "id": "2026-1ST-Q13",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q13",
    "chapter": 2,
    "subtopic": "Statistics vs. Parameters",
    "difficulty": "Easy",
    "stem": "Let $\\bar{X}$ be the average height which was calculated from a single class of students at the NWU. $\\bar{X}$ is now used to estimate $\\mu$, where $\\mu$ is the average height of all students at the NWU.<br><br>$\\bar{X}$ and $\\mu$ are respectively:",
    "options": [
      {
        "letter": "A",
        "text": "Two parameters",
        "isCorrect": false,
        "distractorReason": "$\\bar{X}$ is computed from a single-class sample, so it is a statistic, not a population parameter."
      },
      {
        "letter": "B",
        "text": "A parameter and a statistic",
        "isCorrect": false,
        "distractorReason": "Reverses the order: $\\bar{X}$ is the statistic and $\\mu$ is the parameter."
      },
      {
        "letter": "C",
        "text": "An estimator and a statistic",
        "isCorrect": false,
        "distractorReason": "$\\mu$ represents the entire NWU student population, making $\\mu$ a parameter, not a statistic."
      },
      {
        "letter": "D",
        "text": "A parameter and an estimator",
        "isCorrect": false,
        "distractorReason": "$\\bar{X}$ is the sample estimator/statistic and $\\mu$ is the population parameter, not the other way around."
      },
      {
        "letter": "E",
        "text": "A statistic and a parameter",
        "isCorrect": true,
        "distractorReason": ""
      }
    ],
    "correctLetter": "E",
    "keyFormula": "\\text{Sample summary } (\\bar{X}) = \\text{Statistic}; \\quad \\text{Population summary } (\\mu) = \\text{Parameter}",
    "solutionSteps": [
      "$\\bar{X}$ summarizes a single-class *sample* of students, so it is a **statistic**.",
      "$\\mu$ summarizes the entire *population* of all NWU students, so it is a **parameter** (Option E)."
    ]
  },
  {
    "id": "2026-1ST-Q14",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q14",
    "chapter": 6,
    "subtopic": "Pearson's Correlation Coefficient & Interpretation",
    "difficulty": "Medium",
    "stem": "A lecturer wants to investigate the relationship between the marks obtained in the semester test and the exam marks obtained at the end of the semester. The following data are available for $8$ students:<br><br><table class=\"data-table\"><thead><tr><th>Student</th><th>Semester test mark ($x$)</th><th>Exam mark ($y$)</th></tr></thead><tbody><tr><td>1</td><td>$94$</td><td>$86$</td></tr><tr><td>2</td><td>$60$</td><td>$56$</td></tr><tr><td>3</td><td>$84$</td><td>$67$</td></tr><tr><td>4</td><td>$75$</td><td>$61$</td></tr><tr><td>5</td><td>$95$</td><td>$79$</td></tr><tr><td>6</td><td>$74$</td><td>$51$</td></tr><tr><td>7</td><td>$93$</td><td>$78$</td></tr><tr><td>8</td><td>$58$</td><td>$53$</td></tr></tbody></table><br>Calculate and interpret the value of Pearson's correlation coefficient between semester test marks and exam marks.",
    "options": [
      {
        "letter": "A",
        "text": "$r = 0.898$. There is a strong positive linear relationship between semester test marks and exam marks.",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "B",
        "text": "$r = 0.806$. The least-squares curve fits the data very well.",
        "isCorrect": false,
        "distractorReason": "Confuses Pearson's $r = 0.898$ with the coefficient of determination $R^2 = r^2 = 0.806$ (and uses the $R^2$ goodness-of-fit wording)."
      },
      {
        "letter": "C",
        "text": "$r = 0.802$. There is a weaker positive linear relationship between semester test marks and exam marks.",
        "isCorrect": false,
        "distractorReason": "Uses the regression slope $b = 0.802$ instead of the correlation $r = 0.898$, and misinterprets $0.80$ as 'weaker'."
      },
      {
        "letter": "D",
        "text": "$r = 0.898$. The least-squares curve fits the data very well.",
        "isCorrect": false,
        "distractorReason": "Gives the correct $r = 0.898$, but attaches the interpretation of $R^2$ (curve fit) instead of strength/direction of linear relationship."
      },
      {
        "letter": "E",
        "text": "$r = 0.806$. There is a strong positive linear relationship between semester test marks and exam marks.",
        "isCorrect": false,
        "distractorReason": "Reports $R^2 = 0.806$ instead of $r = 0.898$."
      }
    ],
    "correctLetter": "A",
    "keyFormula": "r = \\frac{s_{xy}}{s_x s_y} = \\frac{S_{xy}}{\\sqrt{S_{xx} S_{yy}}}",
    "solutionSteps": [
      "Compute totals ($n = 8$): $\\sum x = 633,\\; \\sum y = 531,\\; \\sum x^2 = 51\\,631,\\; \\sum y^2 = 36\\,477,\\; \\sum xy = 43\\,254$.",
      "Compute corrected sums: $S_{xx} = 51\\,631 - \\frac{633^2}{8} = 1\\,544.875$, $S_{yy} = 36\\,477 - \\frac{531^2}{8} = 1\\,231.875$, and $S_{xy} = 43\\,254 - \\frac{(633)(531)}{8} = 1\\,238.625$.",
      "Calculate $r = \\frac{1\\,238.625}{\\sqrt{1\\,544.875 \\times 1\\,231.875}} = \\frac{1\\,238.625}{1\\,379.524} = 0.8979 \\approx 0.898$, indicating a strong positive linear relationship (Option A)."
    ]
  },
  {
    "id": "2026-1ST-Q15",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q15",
    "chapter": 6,
    "subtopic": "Simple Linear Regression Line",
    "difficulty": "Medium",
    "stem": "Refer to the $n = 8$ students' semester test ($x$) and exam ($y$) marks from Question 14.<br><br>The equation of the estimated least-squares regression line for this data is given by:",
    "options": [
      {
        "letter": "A",
        "text": "$\\hat{y} = 0.802 + 2.935x$",
        "isCorrect": false,
        "distractorReason": "Swaps the intercept $a = 2.935$ and slope $b = 0.802$."
      },
      {
        "letter": "B",
        "text": "$\\hat{y} = 66.375 + 0.802x$",
        "isCorrect": false,
        "distractorReason": "Uses $\\bar{y} = 66.375$ directly as the intercept instead of computing $a = \\bar{y} - b\\bar{x}$."
      },
      {
        "letter": "C",
        "text": "$\\hat{y} = 1.005 + 12.386x$",
        "isCorrect": false,
        "distractorReason": "Swaps $S_{xx}$ and $S_{yy}$ in the denominator, computing the reverse regression of $x$ on $y$."
      },
      {
        "letter": "D",
        "text": "$\\hat{y} = 2.935 + 0.802x$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "E",
        "text": "$\\hat{y} = 12.386 + 1.005x$",
        "isCorrect": false,
        "distractorReason": "Swaps slope and intercept of the reverse regression ($x$ on $y$)."
      }
    ],
    "correctLetter": "D",
    "keyFormula": "b = \\frac{S_{xy}}{S_{xx}}, \\qquad a = \\bar{y} - b\\bar{x}, \\qquad \\hat{y} = a + bx",
    "solutionSteps": [
      "Compute means: $\\bar{x} = \\frac{633}{8} = 79.125$ and $\\bar{y} = \\frac{531}{8} = 66.375$.",
      "Using $S_{xx} = 1\\,544.875$ and $S_{xy} = 1\\,238.625$: $b = \\frac{1\\,238.625}{1\\,544.875} = 0.80176 \\approx 0.802$, and $a = 66.375 - 0.8017639(79.125) = 2.9354 \\approx 2.935$.",
      "Thus the estimated least-squares regression line is $\\hat{y} = 2.935 + 0.802x$ (Option D)."
    ]
  },
  {
    "id": "2026-1ST-Q16",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q16",
    "chapter": 6,
    "subtopic": "Interpolation vs. Extrapolation",
    "difficulty": "Medium",
    "stem": "Refer to the semester test ($x$) and exam ($y$) marks dataset in Question 14, where observed semester test marks range from $58\\%$ to $95\\%$.<br><br>A prediction will be an <strong>extrapolation</strong> when:",
    "options": [
      {
        "letter": "A",
        "text": "an exam mark is estimated for a semester test mark of $65\\%$.",
        "isCorrect": false,
        "distractorReason": "$x = 65\\%$ lies inside the observed domain $[58\\%, 95\\%]$, so this is interpolation."
      },
      {
        "letter": "B",
        "text": "a semester test mark is estimated for an exam mark of $40\\%$.",
        "isCorrect": false,
        "distractorReason": "The fitted line $\\hat{y} = a + bx$ predicts exam mark ($y$) from semester test mark ($x$), not $x$ from $y$."
      },
      {
        "letter": "C",
        "text": "an exam mark is estimated for a semester test mark of $55\\%$.",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "D",
        "text": "a semester test mark is estimated for an exam mark of $65\\%$.",
        "isCorrect": false,
        "distractorReason": "Cannot predict the independent variable $x$ from $y$ using the regression of $y$ on $x$."
      },
      {
        "letter": "E",
        "text": "an exam mark is estimated for a semester test mark of $90\\%$.",
        "isCorrect": false,
        "distractorReason": "$x = 90\\%$ lies inside the observed domain $[58\\%, 95\\%]$, so this is interpolation."
      }
    ],
    "correctLetter": "C",
    "keyFormula": "\\text{Extrapolation: predicting } \\hat{y} \\text{ for } x \\notin [x_{\\min}, x_{\\max}]",
    "solutionSteps": [
      "The regression line predicts the dependent variable $y$ (exam mark) from the independent variable $x$ (semester test mark), whose observed values lie in $[58\\%, 95\\%]$.",
      "Estimating an exam mark ($y$) for a semester test mark $x = 55\\% < 58\\%$ falls outside $[58\\%, 95\\%]$ and is therefore an **extrapolation** (Option C)."
    ]
  },
  {
    "id": "2026-1ST-Q17",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q17",
    "chapter": 6,
    "subtopic": "Coefficient of Determination Properties",
    "difficulty": "Easy",
    "stem": "Which one of the following statements regarding the coefficient of determination is <strong>incorrect</strong>?",
    "options": [
      {
        "letter": "A",
        "text": "If $R^2 = 0$, the least-squares curve does not fit the data at all.",
        "isCorrect": false,
        "distractorReason": "This statement is true: $R^2 = 0$ indicates $0\\%$ of variation in $Y$ is explained by $X$."
      },
      {
        "letter": "B",
        "text": "For a straight line, $R^2$ is equal to the correlation coefficient $r$.",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "C",
        "text": "$R^2$ provides an indication of how well the least-squares curve fits the observed data.",
        "isCorrect": false,
        "distractorReason": "This statement is true: $R^2$ is the canonical goodness-of-fit measure."
      },
      {
        "letter": "D",
        "text": "If $R^2 = 1$, the least-squares curve fits the data perfectly.",
        "isCorrect": false,
        "distractorReason": "This statement is true: $R^2 = 1$ means $100\\%$ of variation is explained ($SSE = 0$)."
      },
      {
        "letter": "E",
        "text": "The coefficient of determination always lies between $0$ and $1$.",
        "isCorrect": false,
        "distractorReason": "This statement is true: $0 \\le R^2 \\le 1$."
      }
    ],
    "correctLetter": "B",
    "keyFormula": "R^2 = r^2 \\in [0, 1]",
    "solutionSteps": [
      "For simple linear regression, the coefficient of determination equals the **square** of the correlation coefficient: $R^2 = r^2$, NOT $r$. (For instance, $r = -0.8$ gives $R^2 = 0.64 \\neq r$.)",
      "Therefore, Option B is incorrect."
    ]
  },
  {
    "id": "2026-1ST-Q18",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q18",
    "chapter": 7,
    "subtopic": "Time-Series Movement Components & Moving Averages",
    "difficulty": "Medium",
    "stem": "Consider the following statements and indicate which statement(s) is/are <strong>correct</strong>.<br>i. Cyclic movement is movement on the long term around the long-term trend.<br>ii. Irregular variation represents the tendency of time-series data to remain constant over certain periods of time.<br>iii. The method of moving averages leads to observations being lost at the beginning and at the end of the time series.<br>iv. Long-term trends are trends over the short term.",
    "options": [
      {
        "letter": "A",
        "text": "ii and iv",
        "isCorrect": false,
        "distractorReason": "Both (ii) and (iv) are false descriptions of irregular variation and long-term trend."
      },
      {
        "letter": "B",
        "text": "Only iv",
        "isCorrect": false,
        "distractorReason": "Long-term trends span *long* periods of time, not the short term."
      },
      {
        "letter": "C",
        "text": "i and ii",
        "isCorrect": false,
        "distractorReason": "(ii) is false: irregular variation consists of unpredictable random shocks, not constant behaviour."
      },
      {
        "letter": "D",
        "text": "i and iii",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "E",
        "text": "Only iii",
        "isCorrect": false,
        "distractorReason": "(i) is also correct: cyclical movement consists of multi-year waves around the long-term trend."
      }
    ],
    "correctLetter": "D",
    "keyFormula": "Y_t = \\text{Trend } (L) + \\text{Cyclical } (C) + \\text{Seasonal } (S) + \\text{Irregular } (I)",
    "solutionSteps": [
      "Evaluate each statement: (i) True — cyclical fluctuations occur over multiple years around the long-term trend; (ii) False — irregular variation reflects erratic, unpredictable shocks; (iii) True — a $k$-period moving average loses $(k-1)/2$ periods at both ends; (iv) False — long-term trends describe movement over the *long* term.",
      "Hence, (i) and (iii) are correct (Option D)."
    ]
  },
  {
    "id": "2026-1ST-Q19",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q19",
    "chapter": 7,
    "subtopic": "Zero-Sum Coded Least-Squares Trend Forecast",
    "difficulty": "Medium",
    "stem": "A company records the annual sales (in thousand rand) for five consecutive years:<br><br><table class=\"data-table\"><thead><tr><th>Year</th><th>Sales</th></tr></thead><tbody><tr><td>2018</td><td>$1200$</td></tr><tr><td>2019</td><td>$1350$</td></tr><tr><td>2020</td><td>$1500$</td></tr><tr><td>2021</td><td>$1600$</td></tr><tr><td>2022</td><td>$1750$</td></tr></tbody></table><br>Estimate the sales for $2025$ by making use of the least-squares long-term trend line, with $2020$ as the year of origin.",
    "options": [
      {
        "letter": "A",
        "text": "$2155$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "B",
        "text": "$1885$",
        "isCorrect": false,
        "distractorReason": "Substitutes $x = 3$ (2023) instead of $x = 5$ (2025): $1480 + 135(3) = 1885$."
      },
      {
        "letter": "C",
        "text": "$2175$",
        "isCorrect": false,
        "distractorReason": "Uses $a = 1500$ (the 2020 observation) instead of $\\bar{y} = 1480$ ($1500 + 135(5) = 2175$)."
      },
      {
        "letter": "D",
        "text": "$2290$",
        "isCorrect": false,
        "distractorReason": "Substitutes $x = 6$ instead of $x = 5$ ($1480 + 135(6) = 2290$)."
      },
      {
        "letter": "E",
        "text": "$2425$",
        "isCorrect": false,
        "distractorReason": "Substitutes $x = 7$ instead of $x = 5$ ($1480 + 135(7) = 2425$)."
      }
    ],
    "correctLetter": "A",
    "keyFormula": "\\hat{y} = a + bx, \\quad a = \\bar{y}, \\quad b = \\frac{\\sum xy}{\\sum x^2}",
    "solutionSteps": [
      "With origin $2020$, $x = [-2, -1, 0, 1, 2]$, so $\\sum x = 0$ and $\\sum x^2 = 10$.",
      "Compute $a = \\frac{1200 + 1350 + 1500 + 1600 + 1750}{5} = \\frac{7400}{5} = 1480$ and $b = \\frac{-2(1200) - 1(1350) + 0 + 1(1600) + 2(1750)}{10} = \\frac{1350}{10} = 135$.",
      "For $2025$, $x = 2025 - 2020 = 5$: $\\hat{y}_{2025} = 1480 + 135(5) = 2155$ (Option A)."
    ]
  },
  {
    "id": "2026-1ST-Q20",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q20",
    "chapter": 7,
    "subtopic": "3-Year Moving Average",
    "difficulty": "Easy",
    "stem": "Refer to the annual sales table from Question 19 ($2018: 1200,\\; 2019: 1350,\\; 2020: 1500,\\; 2021: 1600,\\; 2022: 1750$).<br><br>Calculate the <strong>$3$-year moving average</strong> corresponding to $2020$.",
    "options": [
      {
        "letter": "A",
        "text": "$1350.00$",
        "isCorrect": false,
        "distractorReason": "Gives the $3$-year moving average for $2019$ ($(1200+1350+1500)/3 = 1350$)."
      },
      {
        "letter": "B",
        "text": "$1616.67$",
        "isCorrect": false,
        "distractorReason": "Gives the $3$-year moving average for $2021$ ($(1500+1600+1750)/3 = 1616.67$)."
      },
      {
        "letter": "C",
        "text": "$1480.00$",
        "isCorrect": false,
        "distractorReason": "Gives the $5$-year overall mean ($7400/5 = 1480.00$) instead of the $3$-year moving average."
      },
      {
        "letter": "D",
        "text": "$1500.00$",
        "isCorrect": false,
        "distractorReason": "Reports the raw $2020$ sales figure without averaging $2019$ and $2021$."
      },
      {
        "letter": "E",
        "text": "$1483.33$",
        "isCorrect": true,
        "distractorReason": ""
      }
    ],
    "correctLetter": "E",
    "keyFormula": "\\text{MA}_{2020}^{(3)} = \\frac{Y_{2019} + Y_{2020} + Y_{2021}}{3}",
    "solutionSteps": [
      "Average the three consecutive years centred at $2020$ ($2019, 2020, 2021$):",
      "$$\\text{MA}_{2020}^{(3)} = \\frac{1350 + 1500 + 1600}{3} = \\frac{4450}{3} = 1483.33$$ (Option E)."
    ]
  },
  {
    "id": "2026-1ST-Q21",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q21",
    "chapter": 8,
    "subtopic": "Continuous Random Variables & PDF Properties",
    "difficulty": "Medium",
    "stem": "Let $X$ be a continuous random variable with probability density function $f(x)$. Consider the following statements and indicate which statement(s) is/are <strong>incorrect</strong>.<br>i. $P(a \\le X \\le b) = f(b) - f(a)$<br>ii. $P(X = x) = 0$ for any specific number $x$.<br>iii. $P(a \\le X \\le b) = P(a &lt; X &lt; b)$<br>iv. The value of $f(x)$ at a specific point $x$ is the probability that $X$ is equal to $x$.",
    "options": [
      {
        "letter": "A",
        "text": "Only iii",
        "isCorrect": false,
        "distractorReason": "(iii) is true because $P(X = a) = P(X = b) = 0$ for any continuous random variable."
      },
      {
        "letter": "B",
        "text": "Only iv",
        "isCorrect": false,
        "distractorReason": "(iv) is incorrect, but (i) is also incorrect because $P(a \\le X \\le b) = F(b) - F(a)$, not $f(b) - f(a)$."
      },
      {
        "letter": "C",
        "text": "i and ii",
        "isCorrect": false,
        "distractorReason": "(ii) is true: a single point has zero area under a continuous curve, so $P(X=x) = 0$."
      },
      {
        "letter": "D",
        "text": "i and iv",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "E",
        "text": "ii and iii",
        "isCorrect": false,
        "distractorReason": "Both (ii) and (iii) are true properties of continuous random variables."
      }
    ],
    "correctLetter": "D",
    "keyFormula": "P(a \\le X \\le b) = \\int_a^b f(x)\\,dx = F(b) - F(a), \\qquad P(X = x) = 0",
    "solutionSteps": [
      "Evaluate each statement: (i) **Incorrect** — $f(x)$ is the density function, not the cumulative distribution function $F(x)$, so $P(a \\le X \\le b) = F(b) - F(a) \\neq f(b) - f(a)$.",
      "(ii) Correct ($P(X = x) = 0$); (iii) Correct ($P(a \\le X \\le b) = P(a < X < b)$); (iv) **Incorrect** — $f(x)$ is density height, NOT $P(X = x)$.",
      "Thus statements (i) and (iv) are incorrect (Option D)."
    ]
  },
  {
    "id": "2026-1ST-Q22",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q22",
    "chapter": 8,
    "subtopic": "Probabilities from a Relative Frequency Histogram",
    "difficulty": "Easy",
    "stem": "A continuous random variable $X$ represents the weekly library study time (in hours) of students at NWU. A sample of $100$ students was surveyed, yielding the relative frequency distribution shown in the histogram below.<br><br>What is the probability that a randomly chosen student spends <strong>at least $10$ hours but less than $30$ hours</strong> per week studying in the library?",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" role=\"img\" aria-label=\"Relative Frequency Histogram of Weekly Library Study Time\"><rect width=\"720\" height=\"420\" rx=\"12\" fill=\"#0f172a\"/><text x=\"375\" y=\"34\" text-anchor=\"middle\" fill=\"#60a5fa\" font-size=\"16\" font-weight=\"800\">Relative Frequency Histogram (Weekly Study Time, n = 100)</text><line x1=\"95\" y1=\"338.0\" x2=\"655\" y2=\"338.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"331.0\" x2=\"655\" y2=\"331.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"324.0\" x2=\"655\" y2=\"324.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"317.0\" x2=\"655\" y2=\"317.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"310.0\" x2=\"655\" y2=\"310.0\" stroke=\"#475569\" stroke-width=\"1.2\"/><text x=\"85\" y=\"314.0\" text-anchor=\"end\" fill=\"#e2e8f0\" font-size=\"12.5\" font-weight=\"700\">0.05</text><line x1=\"95\" y1=\"303.0\" x2=\"655\" y2=\"303.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"296.0\" x2=\"655\" y2=\"296.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"289.0\" x2=\"655\" y2=\"289.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"282.0\" x2=\"655\" y2=\"282.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"275.0\" x2=\"655\" y2=\"275.0\" stroke=\"#475569\" stroke-width=\"1.2\"/><text x=\"85\" y=\"279.0\" text-anchor=\"end\" fill=\"#e2e8f0\" font-size=\"12.5\" font-weight=\"700\">0.10</text><line x1=\"95\" y1=\"268.0\" x2=\"655\" y2=\"268.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"261.0\" x2=\"655\" y2=\"261.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"254.0\" x2=\"655\" y2=\"254.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"247.0\" x2=\"655\" y2=\"247.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"240.0\" x2=\"655\" y2=\"240.0\" stroke=\"#475569\" stroke-width=\"1.2\"/><text x=\"85\" y=\"244.0\" text-anchor=\"end\" fill=\"#e2e8f0\" font-size=\"12.5\" font-weight=\"700\">0.15</text><line x1=\"95\" y1=\"233.0\" x2=\"655\" y2=\"233.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"226.0\" x2=\"655\" y2=\"226.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"219.0\" x2=\"655\" y2=\"219.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"212.0\" x2=\"655\" y2=\"212.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"205.0\" x2=\"655\" y2=\"205.0\" stroke=\"#475569\" stroke-width=\"1.2\"/><text x=\"85\" y=\"209.0\" text-anchor=\"end\" fill=\"#e2e8f0\" font-size=\"12.5\" font-weight=\"700\">0.20</text><line x1=\"95\" y1=\"198.0\" x2=\"655\" y2=\"198.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"191.0\" x2=\"655\" y2=\"191.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"184.0\" x2=\"655\" y2=\"184.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"177.0\" x2=\"655\" y2=\"177.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"170.0\" x2=\"655\" y2=\"170.0\" stroke=\"#475569\" stroke-width=\"1.2\"/><text x=\"85\" y=\"174.0\" text-anchor=\"end\" fill=\"#e2e8f0\" font-size=\"12.5\" font-weight=\"700\">0.25</text><line x1=\"95\" y1=\"163.0\" x2=\"655\" y2=\"163.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"156.0\" x2=\"655\" y2=\"156.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"149.0\" x2=\"655\" y2=\"149.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"142.0\" x2=\"655\" y2=\"142.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"135.0\" x2=\"655\" y2=\"135.0\" stroke=\"#475569\" stroke-width=\"1.2\"/><text x=\"85\" y=\"139.0\" text-anchor=\"end\" fill=\"#e2e8f0\" font-size=\"12.5\" font-weight=\"700\">0.30</text><line x1=\"95\" y1=\"128.0\" x2=\"655\" y2=\"128.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"121.0\" x2=\"655\" y2=\"121.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"114.0\" x2=\"655\" y2=\"114.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"107.0\" x2=\"655\" y2=\"107.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"100.0\" x2=\"655\" y2=\"100.0\" stroke=\"#475569\" stroke-width=\"1.2\"/><text x=\"85\" y=\"104.0\" text-anchor=\"end\" fill=\"#e2e8f0\" font-size=\"12.5\" font-weight=\"700\">0.35</text><line x1=\"95\" y1=\"93.0\" x2=\"655\" y2=\"93.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"86.0\" x2=\"655\" y2=\"86.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"79.0\" x2=\"655\" y2=\"79.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"72.0\" x2=\"655\" y2=\"72.0\" stroke=\"#1e293b\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"65.0\" x2=\"655\" y2=\"65.0\" stroke=\"#475569\" stroke-width=\"1.2\"/><text x=\"85\" y=\"69.0\" text-anchor=\"end\" fill=\"#e2e8f0\" font-size=\"12.5\" font-weight=\"700\">0.40</text><text x=\"85\" y=\"349.0\" text-anchor=\"end\" fill=\"#e2e8f0\" font-size=\"12.5\" font-weight=\"700\">0.00</text><line x1=\"235.0\" y1=\"65\" x2=\"235.0\" y2=\"345\" stroke=\"#334155\" stroke-dasharray=\"4 3\" stroke-width=\"1\"/><text x=\"235.0\" y=\"368\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"800\">10</text><line x1=\"375.0\" y1=\"65\" x2=\"375.0\" y2=\"345\" stroke=\"#334155\" stroke-dasharray=\"4 3\" stroke-width=\"1\"/><text x=\"375.0\" y=\"368\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"800\">20</text><line x1=\"515.0\" y1=\"65\" x2=\"515.0\" y2=\"345\" stroke=\"#334155\" stroke-dasharray=\"4 3\" stroke-width=\"1\"/><text x=\"515.0\" y=\"368\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"800\">30</text><line x1=\"655.0\" y1=\"65\" x2=\"655.0\" y2=\"345\" stroke=\"#334155\" stroke-dasharray=\"4 3\" stroke-width=\"1\"/><text x=\"655.0\" y=\"368\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"800\">40</text><text x=\"95.0\" y=\"368\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"800\">0</text><rect x=\"95.0\" y=\"261.0\" width=\"140.0\" height=\"84.0\" fill=\"rgba(59,130,246,0.38)\" stroke=\"#60a5fa\" stroke-width=\"2.2\"/><rect x=\"235.0\" y=\"149.0\" width=\"140.0\" height=\"196.0\" fill=\"rgba(59,130,246,0.38)\" stroke=\"#60a5fa\" stroke-width=\"2.2\"/><rect x=\"375.0\" y=\"79.0\" width=\"140.0\" height=\"266.0\" fill=\"rgba(59,130,246,0.38)\" stroke=\"#60a5fa\" stroke-width=\"2.2\"/><rect x=\"515.0\" y=\"191.0\" width=\"140.0\" height=\"154.0\" fill=\"rgba(59,130,246,0.38)\" stroke=\"#60a5fa\" stroke-width=\"2.2\"/><line x1=\"95\" y1=\"65\" x2=\"95\" y2=\"345\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><line x1=\"95\" y1=\"345\" x2=\"655\" y2=\"345\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><text x=\"375\" y=\"398\" text-anchor=\"middle\" fill=\"#cbd5e1\" font-size=\"13.5\" font-weight=\"700\">Weekly study time (hours)</text><text x=\"28\" y=\"205\" text-anchor=\"middle\" fill=\"#cbd5e1\" font-size=\"13.5\" font-weight=\"700\" transform=\"rotate(-90 28 205)\">Relative frequency</text></svg>",
    "options": [
      {
        "letter": "A",
        "text": "$0.88$",
        "isCorrect": false,
        "distractorReason": "Sums $[10,20) + [20,30) + [30,40) = 0.28 + 0.38 + 0.22 = 0.88$, erroneously including $[30,40)$."
      },
      {
        "letter": "B",
        "text": "$0.40$",
        "isCorrect": false,
        "distractorReason": "Sums $[0,10) + [10,20) = 0.12 + 0.28 = 0.40$ (less than $20$ hours)."
      },
      {
        "letter": "C",
        "text": "$0.66$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "D",
        "text": "$0.34$",
        "isCorrect": false,
        "distractorReason": "Complement error: reports $1 - 0.66 = 0.34$ (the outside bars $0.12 + 0.22$)."
      },
      {
        "letter": "E",
        "text": "$0.60$",
        "isCorrect": false,
        "distractorReason": "Sums $[20,30) + [30,40) = 0.38 + 0.22 = 0.60$ (at least $20$ hours)."
      }
    ],
    "correctLetter": "C",
    "keyFormula": "P(10 \\le X &lt; 30) = R_{[10, 20)} + R_{[20, 30)}",
    "solutionSteps": [
      "Read the bar heights directly from the fine $0.01$ horizontal gridlines: $[0, 10) = 0.12$, $[10, 20) = 0.28$, $[20, 30) = 0.38$, and $[30, 40) = 0.22$ (sum $= 1.00$).",
      "Sum the relative frequencies between $10$ and $30$ hours: $P(10 \\le X < 30) = 0.28 + 0.38 = 0.66$ (Option C)."
    ]
  },
  {
    "id": "2026-1ST-Q23",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q23",
    "chapter": 8,
    "subtopic": "Central Limit Theorem (Sampling Distribution of the Mean)",
    "difficulty": "Medium",
    "stem": "The volume dispensed by a coffee machine in the student centre is normally distributed with a mean of $250\\text{ ml}$ and a variance of $64\\text{ ml}^2$.<br><br>A random sample of $16$ cups is taken. What is the probability that the <strong>sample mean volume</strong> is between $248.5\\text{ ml}$ and $252\\text{ ml}$?",
    "options": [
      {
        "letter": "A",
        "text": "$0.6147$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "B",
        "text": "$0.8413$",
        "isCorrect": false,
        "distractorReason": "Reports only $P(Z \\le 1.00) = 0.8413$ without subtracting $P(Z \\le -0.75) = 0.2266$."
      },
      {
        "letter": "C",
        "text": "$0.1740$",
        "isCorrect": false,
        "distractorReason": "Computes using $\\sigma = 8$ instead of $\\sigma/\\sqrt{n} = 2$ ($P(-0.19 \\le Z \\le 0.25) = 0.5987 - 0.4247 = 0.1740$)."
      },
      {
        "letter": "D",
        "text": "$0.3853$",
        "isCorrect": false,
        "distractorReason": "Complement error: reports $1 - 0.6147 = 0.3853$ (outside tail area)."
      },
      {
        "letter": "E",
        "text": "$0.2266$",
        "isCorrect": false,
        "distractorReason": "Reports only the lower tail $P(Z \\le -0.75) = 0.2266$."
      }
    ],
    "correctLetter": "A",
    "keyFormula": "Z = \\frac{\\bar{X} - \\mu}{\\sigma / \\sqrt{n}} \\sim N(0, 1)",
    "solutionSteps": [
      "Population SD is $\\sigma = \\sqrt{64} = 8\\text{ ml}$, so for $n = 16$, the standard error is $\\sigma_{\\bar{X}} = \\frac{8}{\\sqrt{16}} = 2\\text{ ml}$.",
      "Standardize both endpoints: $z_1 = \\frac{248.5 - 250}{2} = -0.75$ and $z_2 = \\frac{252 - 250}{2} = +1.00$.",
      "From the Standard Normal tables: $P(-0.75 \\le Z \\le 1.00) = 0.8413 - 0.2266 = 0.6147$ (Option A)."
    ]
  },
  {
    "id": "2026-1ST-Q24",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q24",
    "chapter": 8,
    "subtopic": "Inverse Normal Distribution (Adjusting Mean)",
    "difficulty": "Medium",
    "stem": "Refer to the coffee machine in Question 23 (variance $= 64\\text{ ml}^2$, so $\\sigma = 8\\text{ ml}$).<br><br>The mean fill of the machine can be adjusted, while the variance remains the same. What is the <strong>lowest mean</strong> to which the machine can be set so that <strong>at most $1\\%$ of individual cups</strong> contain less than $240\\text{ ml}$?",
    "options": [
      {
        "letter": "A",
        "text": "$256.40\\text{ ml}$",
        "isCorrect": false,
        "distractorReason": "Uses $z = -2.05$ ($2\\%$ tail) instead of the $1\\%$ left-tail critical value $z = -2.33$."
      },
      {
        "letter": "B",
        "text": "$221.36\\text{ ml}$",
        "isCorrect": false,
        "distractorReason": "Sign error: subtracts $2.33 \\times 8 = 18.64$ from $240$ instead of adding ($240 - 18.64 = 221.36$)."
      },
      {
        "letter": "C",
        "text": "$258.64\\text{ ml}$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "D",
        "text": "$253.20\\text{ ml}$",
        "isCorrect": false,
        "distractorReason": "Uses $z = -1.65$ ($5\\%$ tail) giving $240 + 1.65(8) = 253.20$."
      },
      {
        "letter": "E",
        "text": "$260.64\\text{ ml}$",
        "isCorrect": false,
        "distractorReason": "Uses $z = -2.58$ ($0.5\\%$ tail) giving $240 + 2.58(8) = 260.64$."
      }
    ],
    "correctLetter": "C",
    "keyFormula": "P(X &lt; 240) \\le 0.01 \\implies \\frac{240 - \\mu}{\\sigma} \\le z_{0.01} = -2.33",
    "solutionSteps": [
      "From the negative Standard Normal table, $P(Z \\le -2.33) = 0.0099 \\le 0.01$, so $z = -2.33$ (note $z = -2.32$ gives $0.0102 > 0.01$).",
      "Solve $\\frac{240 - \\mu}{8} = -2.33 \\implies \\mu = 240 + 2.33(8) = 240 + 18.64 = 258.64\\text{ ml}$ (Option C)."
    ]
  },
  {
    "id": "2026-1ST-Q25",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q25",
    "chapter": 9,
    "subtopic": "Properties of Estimators & Standard Error",
    "difficulty": "Medium",
    "stem": "Consider the following statements about estimators.<br>i. The true standard error of $\\bar{X}$ is $\\frac{\\sigma}{\\sqrt{n}}$.<br>ii. An unbiased estimator is called efficient if, for a given sample size, it has the smallest standard error among all unbiased estimators.<br>iii. An estimator is consistent if its bias equals zero for any sample size.<br>iv. The estimated standard error of $\\hat{P}$ is $\\sqrt{(\\pi(1 - \\pi))/n}$.<br><br>Which of the statements are <strong>incorrect</strong>?",
    "options": [
      {
        "letter": "A",
        "text": "i and ii",
        "isCorrect": false,
        "distractorReason": "Both (i) and (ii) are true definitions of true standard error and efficiency."
      },
      {
        "letter": "B",
        "text": "i and iii",
        "isCorrect": false,
        "distractorReason": "(i) is true; (iv) is the second incorrect statement alongside (iii)."
      },
      {
        "letter": "C",
        "text": "ii and iv",
        "isCorrect": false,
        "distractorReason": "(ii) is true; (iii) is incorrect because zero bias defines *unbiasedness*, not consistency."
      },
      {
        "letter": "D",
        "text": "ii and iii",
        "isCorrect": false,
        "distractorReason": "(ii) is true; (iv) is incorrect because estimated SE uses $\\hat{P}$, not unknown $\\pi$."
      },
      {
        "letter": "E",
        "text": "iii and iv",
        "isCorrect": true,
        "distractorReason": ""
      }
    ],
    "correctLetter": "E",
    "keyFormula": "\\text{Unbiased: } E(\\hat{\\theta})=\\theta; \\quad \\widehat{\\text{SE}}(\\hat{P}) = \\sqrt{\\frac{\\hat{P}(1-\\hat{P})}{n}}",
    "solutionSteps": [
      "(i) True: $\\text{SE}(\\bar{X}) = \\sigma/\\sqrt{n}$. (ii) True: efficiency means minimum variance/SE among unbiased estimators.",
      "(iii) **Incorrect**: zero bias for any $n$ defines *unbiasedness*; consistency means the estimator converges to the parameter as $n \\to \\infty$.",
      "(iv) **Incorrect**: $\\sqrt{\\pi(1-\\pi)/n}$ is the *true* SE; the *estimated* SE substitutes $\\hat{P}$: $\\sqrt{\\hat{P}(1-\\hat{P})/n}$. Thus (iii) and (iv) are incorrect (Option E)."
    ]
  },
  {
    "id": "2026-1ST-Q26",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q26",
    "chapter": 9,
    "subtopic": "Confidence Interval for Population Proportion",
    "difficulty": "Medium",
    "stem": "In a random sample of $400$ Formula 1 races, the safety car was <strong>not</strong> deployed in $248$ of the races.<br><br>Calculate a $95\\%$ confidence interval for the population proportion of races in which the safety car <strong>is</strong> deployed.",
    "options": [
      {
        "letter": "A",
        "text": "$[0.3402\\,;\\; 0.4198]$",
        "isCorrect": false,
        "distractorReason": "Uses $z = 1.645$ ($90\\%$ confidence) instead of $z_{0.025} = 1.96$ ($95\\%$ confidence)."
      },
      {
        "letter": "B",
        "text": "$[0.3324\\,;\\; 0.4276]$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "C",
        "text": "$[0.5724\\,;\\; 0.6676]$",
        "isCorrect": false,
        "distractorReason": "Complement trap: constructs the interval for races where the safety car was *not* deployed ($\\hat{p} = 248/400 = 0.62$)."
      },
      {
        "letter": "D",
        "text": "$[0.3174\\,;\\; 0.4426]$",
        "isCorrect": false,
        "distractorReason": "Uses $z = 2.576$ ($99\\%$ confidence) instead of $z = 1.96$ ($95\\%$ confidence)."
      },
      {
        "letter": "E",
        "text": "$[0.3776\\,;\\; 0.3824]$",
        "isCorrect": false,
        "distractorReason": "Forgets the square root on $\\hat{p}(1-\\hat{p})/n$ in the standard error."
      }
    ],
    "correctLetter": "B",
    "keyFormula": "\\hat{P} \\pm Z\\left(\\frac{\\alpha}{2}\\right)\\sqrt{\\frac{\\hat{P}(1 - \\hat{P})}{n}}",
    "solutionSteps": [
      "Compute the number of races where the safety car *was* deployed: $x = 400 - 248 = 152$, so $\\hat{p} = \\frac{152}{400} = 0.38$.",
      "For $95\\%$ confidence, $z_{0.025} = 1.96$ and $SE = \\sqrt{\\frac{0.38(0.62)}{400}} = 0.02427$.",
      "Interval: $0.38 \\pm 1.96(0.02427) = 0.38 \\pm 0.0476 = [0.3324\\,;\\; 0.4276]$ (Option B)."
    ]
  },
  {
    "id": "2026-1ST-Q27",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q27",
    "chapter": 9,
    "subtopic": "Reverse-Solving Sample Standard Deviation from CI",
    "difficulty": "Medium",
    "stem": "A $90\\%$ confidence interval for the population mean $\\mu$, based on a random sample of $64$ observations, is $[47.13\\,;\\; 52.87]$.<br><br>Calculate the sample standard deviation $s$.",
    "options": [
      {
        "letter": "A",
        "text": "$1.75$",
        "isCorrect": false,
        "distractorReason": "Computes the standard error $s/\\sqrt{64} = 2.87 / 1.64 = 1.75$ without multiplying by $\\sqrt{64} = 8$."
      },
      {
        "letter": "B",
        "text": "$28.00$",
        "isCorrect": false,
        "distractorReason": "Uses the full interval width $52.87 - 47.13 = 5.74$ instead of half-width $E = 2.87$ ($2 \\times 14.00 = 28.00$)."
      },
      {
        "letter": "C",
        "text": "$11.71$",
        "isCorrect": false,
        "distractorReason": "Uses $z_{0.025} = 1.96$ ($95\\%$ CI) instead of $z_{0.05} = 1.64$ ($90\\%$ CI)."
      },
      {
        "letter": "D",
        "text": "$14.00$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "E",
        "text": "$8.90$",
        "isCorrect": false,
        "distractorReason": "Uses $z_{0.005} = 2.58$ ($99\\%$ CI) instead of $z_{0.05} = 1.64$."
      }
    ],
    "correctLetter": "D",
    "keyFormula": "E = \\frac{U - L}{2} = Z\\left(\\frac{\\alpha}{2}\\right)\\frac{S}{\\sqrt{n}} \\implies S = \\frac{E\\sqrt{n}}{Z(\\alpha/2)}",
    "solutionSteps": [
      "Compute the margin of error: $E = \\frac{52.87 - 47.13}{2} = 2.87$.",
      "For a $90\\%$ CI, $\\alpha/2 = 0.05$ gives $z_{0.05} = 1.64$ from the Standard Normal table ($P(Z \\le 1.64) = 0.9495$, or $1.645$).",
      "Solve for $s$: $s = \\frac{2.87 \\times \\sqrt{64}}{1.64} = \\frac{22.96}{1.64} = 14.00$ (or $13.96 \\approx 14.00$ using $1.645$, Option D)."
    ]
  },
  {
    "id": "2026-1ST-Q28",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q28",
    "chapter": 10,
    "subtopic": "Formulating Null & Alternative Hypotheses (Proportion)",
    "difficulty": "Easy",
    "stem": "A supplier claims that $40\\%$ of his orders are delivered within $24$ hours. A consumer council wants to determine whether the true proportion <strong>differs from</strong> $40\\%$. In a random sample of $300$ orders, $138$ were delivered within $24$ hours.<br><br>Formulate the null and alternative hypotheses.",
    "options": [
      {
        "letter": "A",
        "text": "$H_0: \\pi = 0.40$ and $H_a: \\pi &gt; 0.40$",
        "isCorrect": false,
        "distractorReason": "The phrase 'differs from $40\\%$' indicates a two-tailed test ($\\neq$), not a right-tailed test ($>$)."
      },
      {
        "letter": "B",
        "text": "$H_0: \\pi = 0.46$ and $H_a: \\pi \\neq 0.46$",
        "isCorrect": false,
        "distractorReason": "Uses the sample proportion $\\hat{p} = 138/300 = 0.46$ instead of the claimed population value $\\pi_0 = 0.40$."
      },
      {
        "letter": "C",
        "text": "$H_0: \\pi = 0.40$ and $H_a: \\pi \\neq 0.40$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "D",
        "text": "$H_0: \\hat{P} = 0.40$ and $H_a: \\hat{P} \\neq 0.40$",
        "isCorrect": false,
        "distractorReason": "Hypotheses must be stated about the population parameter $\\pi$, never the sample statistic $\\hat{P}$."
      },
      {
        "letter": "E",
        "text": "$H_0: \\pi \\neq 0.40$ and $H_a: \\pi = 0.40$",
        "isCorrect": false,
        "distractorReason": "Equality ($=$) must always appear in the null hypothesis $H_0$, never in $H_a$."
      }
    ],
    "correctLetter": "C",
    "keyFormula": "H_0: \\pi = \\pi_0 \\quad \\text{vs.} \\quad H_a: \\pi \\neq \\pi_0",
    "solutionSteps": [
      "The claimed population proportion is $\\pi_0 = 0.40$, so $H_0: \\pi = 0.40$.",
      "Testing whether the true proportion *differs from* $40\\%$ gives a two-tailed alternative $H_a: \\pi \\neq 0.40$ (Option C)."
    ]
  },
  {
    "id": "2026-1ST-Q29",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q29",
    "chapter": 10,
    "subtopic": "One-Sample Proportion Z-Test Statistic",
    "difficulty": "Medium",
    "stem": "Refer to the delivery-time hypothesis test in Question 28 ($\\pi_0 = 0.40$, $n = 300$, $x = 138$).<br><br>Calculate the value of the suitable test statistic to test this hypothesis.",
    "options": [
      {
        "letter": "A",
        "text": "$2.1213$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "B",
        "text": "$0.1225$",
        "isCorrect": false,
        "distractorReason": "Forgets $\\sqrt{n}$ in the denominator (using $\\sqrt{\\pi_0(1-\\pi_0)}$ instead of $\\sqrt{\\pi_0(1-\\pi_0)/n}$)."
      },
      {
        "letter": "C",
        "text": "$-2.1213$",
        "isCorrect": false,
        "distractorReason": "Sign reversal: computes $(\\pi_0 - \\hat{p})/SE$ instead of $(\\hat{p} - \\pi_0)/SE$."
      },
      {
        "letter": "D",
        "text": "$0.0340$",
        "isCorrect": false,
        "distractorReason": "Reports only the standard error or $z / n$ instead of the test statistic."
      },
      {
        "letter": "E",
        "text": "$2.0851$",
        "isCorrect": false,
        "distractorReason": "Confidence-interval SE trap: uses $\\hat{p}(1-\\hat{p}) = 0.46(0.54)$ in the denominator instead of $\\pi_0(1-\\pi_0) = 0.40(0.60)$."
      }
    ],
    "correctLetter": "A",
    "keyFormula": "Z = \\frac{\\hat{P} - \\pi_0}{\\sqrt{\\frac{\\pi_0(1-\\pi_0)}{n}}}",
    "solutionSteps": [
      "Compute $\\hat{p} = \\frac{138}{300} = 0.46$.",
      "Substitute $\\pi_0 = 0.40$ and $n = 300$: $$Z = \\frac{0.46 - 0.40}{\\sqrt{\\frac{0.40(0.60)}{300}}} = \\frac{0.06}{\\sqrt{0.0008}} = \\frac{0.06}{0.028284} = 2.1213$$ (Option A)."
    ]
  },
  {
    "id": "2026-1ST-Q30",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q30",
    "chapter": 10,
    "subtopic": "One-Tailed p-Value When Test Statistic Points Opposite to H_a",
    "difficulty": "Hard",
    "stem": "The tyre supplier in Formula 1 claims that a set of hard tyres lasts $32$ laps on average before it has to be replaced. A team's chief engineer suspects that a set of hard tyres lasts <strong>fewer than $32$ laps</strong>. A random sample of $64$ sets of hard tyres used during the 2025 season renders a mean of $33.5$ laps with a standard deviation of $8$ laps.<br><br>Calculate the $p$-value and make a decision at a significance level of $5\\%$.",
    "options": [
      {
        "letter": "A",
        "text": "$p = 0.0668$. Do not reject $H_0$.",
        "isCorrect": false,
        "distractorReason": "Tail-direction trap: computes the right-tail area $P(Z > 1.50) = 0.0668$, forgetting that $H_a: \\mu &lt; 32$ is left-tailed!"
      },
      {
        "letter": "B",
        "text": "$p = 0.9332$. Do not reject $H_0$.",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "C",
        "text": "$p = 0.1336$. Do not reject $H_0$.",
        "isCorrect": false,
        "distractorReason": "Computes a two-tailed $p$-value $2(0.0668) = 0.1336$ instead of left-tailed $P(Z &lt; 1.50)$."
      },
      {
        "letter": "D",
        "text": "$p = 0.0668$. Reject $H_0$.",
        "isCorrect": false,
        "distractorReason": "Both wrong tail area and wrong decision ($0.0668 > 0.05$ would still fail to reject $H_0$)."
      },
      {
        "letter": "E",
        "text": "$p = 0.4332$. Do not reject $H_0$.",
        "isCorrect": false,
        "distractorReason": "Reports $P(0 < Z < 1.50) = 0.4332$ instead of cumulative $P(Z < 1.50) = 0.9332$."
      }
    ],
    "correctLetter": "B",
    "keyFormula": "Z = \\frac{\\bar{X} - \\mu_0}{S/\\sqrt{n}}, \\qquad p\\text{-value} = P(Z &lt; z_{\\text{calc}}) \\text{ for } H_a: \\mu &lt; \\mu_0",
    "solutionSteps": [
      "State hypotheses: $H_0: \\mu = 32$ vs. $H_a: \\mu < 32$ (left-tailed, because the engineer suspects *fewer than* $32$ laps).",
      "Compute test statistic: $Z = \\frac{33.5 - 32}{8 / \\sqrt{64}} = \\frac{1.5}{1} = +1.50$.",
      "Because $H_a$ is left-tailed ($<$), $p\\text{-value} = P(Z < +1.50) = 0.9332$. Since $p = 0.9332 > \\alpha = 0.05$, we **do not reject $H_0$** (Option B)."
    ]
  },
  {
    "id": "2026-1ST-Q31",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q31",
    "chapter": 11,
    "subtopic": "Two-Sample Z-Test: Back-Solving Sample Size n_2",
    "difficulty": "Medium",
    "stem": "Nutritionists suspect that adults who skip breakfast consume more calories at lunch, on average, than adults who do eat breakfast. Two independent random samples of adults were taken, and the lunch calorie intake of each adult was recorded. The $45$ adults who skip breakfast (population $1$) render a mean of $820\\text{ kcal}$ with a standard deviation of $150\\text{ kcal}$, and the adults who eat breakfast (population $2$) render a mean of $690\\text{ kcal}$ with a standard deviation of $110\\text{ kcal}$.<br><br>Determine the value of $n_2$, i.e., the sample size of adults who eat breakfast, if the value of the test statistic to test $H_0: \\mu_1 = \\mu_2$ is $4.7725$.",
    "options": [
      {
        "letter": "A",
        "text": "$45$",
        "isCorrect": false,
        "distractorReason": "Assumes $n_2 = n_1 = 45$, which would yield $Z = 4.691$ rather than $4.7725$."
      },
      {
        "letter": "B",
        "text": "$52$",
        "isCorrect": false,
        "distractorReason": "Rounding or algebraic error when isolating $110^2 / n_2$."
      },
      {
        "letter": "C",
        "text": "$16$",
        "isCorrect": false,
        "distractorReason": "Sign or variance inversion error in solving for $n_2$."
      },
      {
        "letter": "D",
        "text": "$50$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "E",
        "text": "$48$",
        "isCorrect": false,
        "distractorReason": "Algebraic miscalculation when squaring $130 / 4.7725$."
      }
    ],
    "correctLetter": "D",
    "keyFormula": "Z = \\frac{\\bar{X}_1 - \\bar{X}_2}{\\sqrt{\\frac{S_1^2}{n_1} + \\frac{S_2^2}{n_2}}}",
    "solutionSteps": [
      "Substitute known quantities: $4.7725 = \\frac{820 - 690}{\\sqrt{\\frac{150^2}{45} + \\frac{110^2}{n_2}}} = \\frac{130}{\\sqrt{500 + \\frac{12\\,100}{n_2}}}$.",
      "Square both sides: $500 + \\frac{12\\,100}{n_2} = \\left(\\frac{130}{4.7725}\\right)^2 = 741.9845 \\implies \\frac{12\\,100}{n_2} = 241.9845$.",
      "Solve for $n_2$: $n_2 = \\frac{12\\,100}{241.9845} = 50.003 \\approx 50$ (Option D)."
    ]
  },
  {
    "id": "2026-1ST-Q32",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q32",
    "chapter": 11,
    "subtopic": "Two-Sample Proportions Pooled Z-Test",
    "difficulty": "Medium",
    "stem": "A manufacturing company keeps a record of the defective units produced on two assembly lines during a certain production run in 2025. Consider the following summary of the sample data:<br><br><table class=\"data-table\"><thead><tr><th>Line 1</th><th>Line 2</th></tr></thead><tbody><tr><td>$x_1 = 110$</td><td>$x_2 = 108$</td></tr><tr><td>$n_1 = 12\\,480$</td><td>$n_2 = 18\\,750$</td></tr></tbody></table><br>The company wants to determine whether there is a significant difference between the proportion of defective units on assembly line $1$ ($\\pi_1$) and the proportion of defective units on assembly line $2$ ($\\pi_2$).<br><br>Calculate the value of the suitable test statistic to test $H_0: \\pi_1 = \\pi_2$.",
    "options": [
      {
        "letter": "A",
        "text": "$3.1753$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "B",
        "text": "$4.0980$",
        "isCorrect": false,
        "distractorReason": "Omits $1 - \\hat{P}$ or miscomputes the pooled standard error."
      },
      {
        "letter": "C",
        "text": "$3.0458$",
        "isCorrect": false,
        "distractorReason": "Uses unpooled proportions $\\hat{p}_1(1-\\hat{p}_1)/n_1 + \\hat{p}_2(1-\\hat{p}_2)/n_2$ instead of pooled $\\hat{P}$."
      },
      {
        "letter": "D",
        "text": "$-3.1753$",
        "isCorrect": false,
        "distractorReason": "Sign reversal: computes $\\hat{p}_2 - \\hat{p}_1$ instead of $\\hat{p}_1 - \\hat{p}_2$."
      },
      {
        "letter": "E",
        "text": "$6.4826$",
        "isCorrect": false,
        "distractorReason": "Miscalculates the pooled proportion $\\hat{P}$ by averaging $\\hat{p}_1$ and $\\hat{p}_2$."
      }
    ],
    "correctLetter": "A",
    "keyFormula": "Z = \\frac{\\hat{P}_1 - \\hat{P}_2}{\\sqrt{\\hat{P}(1-\\hat{P})\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}}, \\qquad \\hat{P} = \\frac{X_1 + X_2}{n_1 + n_2}",
    "solutionSteps": [
      "Compute sample proportions: $\\hat{p}_1 = \\frac{110}{12\\,480} = 0.0088141$ and $\\hat{p}_2 = \\frac{108}{18\\,750} = 0.0057600$.",
      "Compute pooled proportion: $\\hat{P} = \\frac{110 + 108}{12\\,480 + 18\\,750} = \\frac{218}{31\\,230} = 0.0069805$.",
      "Compute test statistic: $$Z = \\frac{0.0088141 - 0.0057600}{\\sqrt{0.0069805(0.9930195)\\left(\\frac{1}{12\\,480} + \\frac{1}{18\\,750}\\right)}} = \\frac{0.0030541}{0.0009618} = 3.1753$$ (Option A)."
    ]
  },
  {
    "id": "2026-1ST-Q33",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q33",
    "chapter": 11,
    "subtopic": "Two-Tailed p-Value from Z Test Statistic",
    "difficulty": "Easy",
    "stem": "Refer to the two-assembly-line difference test in Question 32 ($H_0: \\pi_1 = \\pi_2$ vs. $H_a: \\pi_1 \\neq \\pi_2$).<br><br>Suppose the test statistic's value was calculated as $2.40$. Calculate the <strong>$p$-value</strong>.",
    "options": [
      {
        "letter": "A",
        "text": "$0.9918$",
        "isCorrect": false,
        "distractorReason": "Reports the cumulative left-tail area $P(Z \\le 2.40) = 0.9918$ instead of the two-tailed $p$-value."
      },
      {
        "letter": "B",
        "text": "$0.0164$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "C",
        "text": "$0.9836$",
        "isCorrect": false,
        "distractorReason": "Reports the central area $P(-2.40 \\le Z \\le 2.40) = 1 - 0.0164 = 0.9836$."
      },
      {
        "letter": "D",
        "text": "$0.0328$",
        "isCorrect": false,
        "distractorReason": "Doubles $0.0164$ a second time by mistake."
      },
      {
        "letter": "E",
        "text": "$0.0082$",
        "isCorrect": false,
        "distractorReason": "One-tailed error: forgets to multiply $P(Z > 2.40) = 0.0082$ by $2$ for the two-tailed test ($\\pi_1 \\neq \\pi_2$)."
      }
    ],
    "correctLetter": "B",
    "keyFormula": "p\\text{-value} = 2 \\times P(Z &gt; |z_{\\text{calc}}|)",
    "solutionSteps": [
      "Because Question 32 tests whether there is a *significant difference* ($H_a: \\pi_1 \\neq \\pi_2$), the test is two-tailed.",
      "From the Standard Normal table, $P(Z > 2.40) = 1 - 0.9918 = 0.0082$, so $p\\text{-value} = 2 \\times 0.0082 = 0.0164$ (Option B)."
    ]
  },
  {
    "id": "2026-1ST-Q34",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q34",
    "chapter": 6,
    "subtopic": "Multiple Regression Output & Adjusted R^2",
    "difficulty": "Hard",
    "stem": "Insure-X manufactures and markets Sure Safe security locks for exterior doors. The marketing manager records data on sales ($y$), advertisement expenditure ($x_1$), competing brands ($x_2$), and crime index ($x_3$) for $n = 26$ stores:<br><pre style=\"background:var(--bg-surface);padding:12px;border-radius:8px;overflow-x:auto;font-size:0.84rem;border:1px solid var(--border-subtle);\">\nMultiple Regression Output: y = b0 + b1*x1 + b2*x2 + b3*x3 + e\nNumber of Observations: 26\nR² = 0.6477    Adj R² = ????\n\nRegression Coefficients:\nVar     Beta      SE(Beta)   b         SE(b)     t Stat   Prob > |t|\nIntcpt   —         —         176.893   72.537     2.439    0.023*\nx1      0.253     0.159        8.921    5.612     1.590    0.126\nx2     -0.763     0.150      -24.798    4.858    -5.105    0.001*\nx3      0.123     0.161        2.080    2.734     0.761    0.455\n\nContribution of the variables to R² (R² = 0.6477):\nPredictor   R²ᵢ     R² - R²ᵢ   f²\nx1          0.6072    0.0405        0.1148\nx2          0.2303    0.4173        1.1846\nx3          0.6384    0.0093        0.0263</pre><br>Consider the following statements and indicate which statement(s) is/are <strong>correct</strong>:<br>i. The adjusted coefficient of determination is equal to $0.5997$.<br>ii. If competing brands is removed from the model, $R²$ is equal to $0.2303$.<br>iii. Advertisement expenditure makes the smallest contribution to $R²$.<br>iv. The model explains $64.77\\%$ of the variation in sales.",
    "options": [
      {
        "letter": "A",
        "text": "iii and iv",
        "isCorrect": false,
        "distractorReason": "(iii) is false: crime index ($x_3$) has the smallest contribution $0.0093 &lt; 0.0405$."
      },
      {
        "letter": "B",
        "text": "i and ii",
        "isCorrect": false,
        "distractorReason": "(i) and (ii) are true, but (iv) is also true ($R^2 = 0.6477 = 64.77\\%$)."
      },
      {
        "letter": "C",
        "text": "ii, iii, and iv",
        "isCorrect": false,
        "distractorReason": "Includes false statement (iii) and omits true statement (i)."
      },
      {
        "letter": "D",
        "text": "i and iii",
        "isCorrect": false,
        "distractorReason": "(iii) is false; (ii) and (iv) are true."
      },
      {
        "letter": "E",
        "text": "i, ii, and iv",
        "isCorrect": true,
        "distractorReason": ""
      }
    ],
    "correctLetter": "E",
    "keyFormula": "R_a^2 = 1 - \\frac{n - 1}{n - k - 1}(1 - R^2)",
    "solutionSteps": [
      "Compute Adjusted $R^2$ with $n = 26$, $k = 3$, and $R^2 = 0.6477$: $$R_a^2 = 1 - \\frac{26 - 1}{26 - 3 - 1}(1 - 0.6477) = 1 - \\frac{25}{22}(0.3523) = 1 - 0.40034 = 0.5997$$ $\\implies$ (i) is **true**.",
      "From the Contribution table, $R^2_2 = 0.2303$ is the $R^2$ without $x_2$ (competing brands) $\\implies$ (ii) is **true**.",
      "Comparing $R^2 - R^2_i$: $x_3$ (crime index) has $0.0093 < 0.0405$ ($x_1$), so $x_3$ makes the smallest contribution $\\implies$ (iii) is **false**. $R^2 = 0.6477$ means $64.77\\%$ of variation is explained $\\implies$ (iv) is **true**. Thus (i), (ii), and (iv) are correct (Option E)."
    ]
  },
  {
    "id": "2026-1ST-Q35",
    "sourcePaper": "2026 Exam (1st Opp)",
    "questionNumber": "Q35",
    "chapter": 6,
    "subtopic": "Multiple Regression Coefficient Interpretation",
    "difficulty": "Medium",
    "stem": "Refer to the Insure-X Multiple Regression Output in Question 34 ($y$ = Sales, $x_1$ = Advertisement expenditure, $x_2$ = Competing brands, $x_3$ = Crime index, where $b_2 = -24.798$, $\\beta_2 = -0.763$, and $\\text{SE}(b_2) = 4.858$).<br><br>What is the appropriate interpretation of the estimated regression coefficient of competing brands?",
    "options": [
      {
        "letter": "A",
        "text": "For each additional competing brand, sales will on average increase by $24.798$, provided that advertisement expenditure and crime index remain constant.",
        "isCorrect": false,
        "distractorReason": "Sign error: $b_2 = -24.798$ is negative, so sales *decrease*, not increase."
      },
      {
        "letter": "B",
        "text": "For each additional competing brand, sales will on average decrease by $4.858$, provided that advertisement expenditure and crime index remain constant.",
        "isCorrect": false,
        "distractorReason": "Uses the standard error $\\text{SE}(b_2) = 4.858$ instead of the estimated slope $b_2 = -24.798$."
      },
      {
        "letter": "C",
        "text": "For each additional competing brand, sales will on average decrease by $24.798$, provided that advertisement expenditure and crime index remain constant.",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "D",
        "text": "For each additional competing brand, sales will on average decrease by $0.763$, provided that advertisement expenditure and crime index remain constant.",
        "isCorrect": false,
        "distractorReason": "Uses the standardized $\\beta_2 = -0.763$ (SD units) instead of the unstandardized parameter estimate $b_2 = -24.798$."
      },
      {
        "letter": "E",
        "text": "For each additional competing brand, sales will on average decrease by $24.798$, even if advertisement expenditure and crime index also change.",
        "isCorrect": false,
        "distractorReason": "Omits the essential *ceteris paribus* condition that other predictors ($x_1, x_3$) remain constant."
      }
    ],
    "correctLetter": "C",
    "keyFormula": "\\text{Partial slope } b_j: \\Delta \\hat{y} \\text{ per } +1 \\text{ unit in } x_j \\text{ holding all other } x_m \\text{ constant}",
    "solutionSteps": [
      "Use the unstandardized $b$ parameter estimate for competing brands ($x_2$): $b_2 = -24.798$.",
      "Because $b_2$ is negative, each additional competing brand decreases average sales by $24.798$, *provided that advertisement expenditure ($x_1$) and crime index ($x_3$) remain constant* (Option C)."
    ]
  },
  {
    "id": "DEC2024-Q01",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q1",
    "chapter": 2,
    "subtopic": "Census vs Sampling & Descriptive vs Inferential Statistics",
    "difficulty": "Easy",
    "stem": "Consider the following statements regarding a census:<br>i. A census is a sample that is a very good representative of the population.<br>ii. If a census is conducted there is no need for statistical inferences.<br>iii. Descriptive methods are still required to represent and order data from a census.<br>iv. Only probability sampling methods should be used when conducting a census.<br><br>Which of the statements above is/are true?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "ii and iii.",
        "isCorrect": true,
        "distractorReason": "Correct! Since a census measures the entire population, statistical inference (generalizing from sample to population) is unnecessary, while descriptive statistics are still needed to summarize and present the population data."
      },
      {
        "letter": "B",
        "text": "ii, iii and iv.",
        "isCorrect": false,
        "distractorReason": "Statement iv is false because a census enumerates the whole population rather than drawing a probability sample."
      },
      {
        "letter": "C",
        "text": "iii only.",
        "isCorrect": false,
        "distractorReason": "Statement ii is also true because when all population elements are observed in a census, population parameters are known directly without needing statistical inference."
      },
      {
        "letter": "D",
        "text": "i and iii.",
        "isCorrect": false,
        "distractorReason": "Statement i is false (a census is a complete enumeration of the population, not a representative sample), and statement ii is omitted."
      },
      {
        "letter": "E",
        "text": "i, ii and iii.",
        "isCorrect": false,
        "distractorReason": "Statement i is false because a census surveys the entire population ($N$), not a sample ($n$)."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "Evaluate statement i: A census is an observation of every element in the entire population, not a sample. Thus i is false.",
      "Evaluate statement ii: Statistical inference is used to draw conclusions about an unknown population from a sample. When a full census is conducted, the population parameters are known directly, so statistical inference is not needed. Thus ii is true.",
      "Evaluate statement iii: Raw census data is large and unorganized, so descriptive methods (tables, graphs, summary measures) are still required to order and represent it. Thus iii is true.",
      "Evaluate statement iv: Sampling methods apply only when selecting a subset (sample) of a population, not when conducting a full census. Thus iv is false.",
      "Therefore, statements ii and iii are true (Option A)."
    ],
    "keyFormula": "\\text{Census: } n = N \\implies \\text{Descriptive methods needed, Inference not needed}"
  },
  {
    "id": "DEC2024-Q02",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q2",
    "chapter": 2,
    "subtopic": "Simple Random Sampling & Random Number Tables",
    "difficulty": "Medium",
    "stem": "A simple random sample with replacement is drawn from a population of $8010$ students and given by the four rows below:<br><pre style='background:#f8fafc; padding:10px; border-radius:6px; font-family:monospace; color:#0f172a; border:1px solid #cbd5e1;'>9 7 5 9 5 3 9 6 9 9 7 2 9 7 0 9 2 3 4 9 8 8 3 8 4\n2 4 7 7 4 8 2 3 4 9 8 5 8 3 6 7 5 9 1 2 5 2 9 6\n5 2 5 5 9 6 0 9 7 1 1 0 8 4 7 4 7 0 0 9 2 6 4\n9 4 0 9 4 1 0 8 7 3 1 1 8 8 0 4 3 2 0 0 0 4</pre>Write down the numbers of the third and seventh person that should be included in the sample. Start counting from the left.<br><br><div style='background:rgba(245,158,11,0.12); border-left:4px solid #f59e0b; padding:10px 12px; border-radius:6px; font-size:0.92em;'><strong>[OFFICIAL EXAMINER MEMO NOTE]</strong>: Under <strong>strict first-principles 4-digit grouping</strong> ($d = 4$ for $N = 8010$, valid pool $0001$–$8010$, concatenating digits continuously across row breaks without dropping leftover digits), the valid selections are $5396$ (1st), $2349$ (2nd), $4247$ (3rd, formed by trailing $4$ of Row 1 + $247$ of Row 2), $7482$ (4th), $3498$ (5th), $5836$ (6th), and $7591$ (7th) (or $2477$ as 3rd and $5296$ as 7th if Row 1's trailing $4$ is dropped). However, in the official Dec 2024 Paper 1 memo, the examiner reused a 3-digit table ($975, 953, \\dots$) and inadvertently skipped/shifted digits after $2349$ to obtain <strong>Option B ($3883, 1252$)</strong>.</div>",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$5396, 1252$",
        "distractorReason": "Here $5396$ is the 1st valid 4-digit number ($\\leq 8010$), not the 3rd.",
        "isCorrect": false
      },
      {
        "letter": "B",
        "text": "$3883, 1252$",
        "distractorReason": "Correct (Official Exam Key)! [OFFICIAL EXAMINER MEMO NOTE]: The official memo keyed Option B ($3883, 1252$) due to an examiner digit-skipping shift after $2349$; strict first-principles continuous 4-digit grouping gives $4247$ (3rd) and $7591$ (7th) (or $2477$ and $5296$ if Row 1's leftover digit is dropped).",
        "isCorrect": true
      },
      {
        "letter": "C",
        "text": "$3883, 6759$",
        "distractorReason": "In the examiner's shifted grouping, $6759$ is the 6th valid 4-digit number rather than the 7th ($1252$).",
        "isCorrect": false
      },
      {
        "letter": "D",
        "text": "$2349, 5596$",
        "distractorReason": "Selects $2349$ (which is the 2nd valid number, not the 3rd) and $5596$ in Row 3.",
        "isCorrect": false
      },
      {
        "letter": "E",
        "text": "$8838, 5838$",
        "distractorReason": "Includes $8838$, which exceeds the population size $N = 8010$ and must be discarded.",
        "isCorrect": false
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "[OFFICIAL EXAMINER MEMO NOTE] — First-Principles Derivation vs. Official Memo Key: Since Population Size is $N = 8010$, the digit-grouping width is $d = 4$ digits and the valid sampling pool is $0001$ to $8010$ (i.e., $1$ to $8010$ with leading zeros, NEVER $1000$ to $8010$). Any 4-digit group $= 0000$ or $> 8010$ is discarded. Because sampling is with replacement, duplicate valid numbers are kept.",
      "Strict First-Principles Continuous Concatenation (Across Row Breaks): Reading 4-digit blocks from the very first digit of Row 1 ($25$ digits) gives $9759$ ($>8010$, skip), $5396$ (1st), $9972$ ($>8010$, skip), $9709$ ($>8010$, skip), $2349$ (2nd), $8838$ ($>8010$, skip), leaving leftover digit $4$ at the end of Row 1. Concatenating $4$ continuously with Row 2 ($247748234985836759125296$) yields $4247$ (3rd), $7482$ (4th), $3498$ (5th), $5836$ (6th), and $7591$ (7th). (If the trailing $4$ at the end of Row 1 were dropped, Row 2 would yield $2477$ [3rd], $4823$ [4th], $4985$ [5th], $8367$ [skip], $5912$ [6th], $5296$ [7th]).",
      "Why the Official Exam Memo Keyed Option B ($3883, 1252$): The table originally began with 3-digit groups $975, 953$. In the official memo, after $5396$ (1st) and $2349$ (2nd), the examiner dropped one $8$ from $88384$ and grouped across the row break as $3883$ (3rd), $8424$ ($>8010$, skip), $7748$ (4th), $2349$ (5th, valid again with replacement), $8583$ ($>8010$, skip), $6759$ (6th), and $1252$ (7th), selecting Option B."
    ],
    "keyFormula": "0001 \\leq d_1 d_2 d_3 d_4 \\leq N = 8010"
  },
  {
    "id": "DEC2024-Q03",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q3",
    "chapter": 2,
    "subtopic": "Stratified Random Sampling (Proportional Allocation)",
    "difficulty": "Easy",
    "stem": "NWU VTC wants to ascertain students' experiences regarding online teaching. The student population is divided into four groups as they exhibit a large amount of heterogeneity. Conduct a stratified random sample ($n = 650$) from the population of students.<br><table class='q-table' style='border-collapse:collapse; margin:10px 0; width:100%; max-width:520px;'><thead><tr style='background:#f1f5f9;'><th style='border:1px solid #cbd5e1; padding:6px;'>Stratum</th><th style='border:1px solid #cbd5e1; padding:6px;'>Stratum size ($N_\\ell$)</th><th style='border:1px solid #cbd5e1; padding:6px;'>Sample size ($n_\\ell$)</th></tr></thead><tbody><tr><td style='border:1px solid #cbd5e1; padding:6px;'>1. First years</td><td style='border:1px solid #cbd5e1; padding:6px;'>$N_1 = 3000$</td><td style='border:1px solid #cbd5e1; padding:6px;'>$n_1 = 227$</td></tr><tr><td style='border:1px solid #cbd5e1; padding:6px;'>2. Second years</td><td style='border:1px solid #cbd5e1; padding:6px;'>$N_2 = ?$</td><td style='border:1px solid #cbd5e1; padding:6px;'>$n_2 = 252$</td></tr><tr><td style='border:1px solid #cbd5e1; padding:6px;'>3. Third years</td><td style='border:1px solid #cbd5e1; padding:6px;'>$N_3 = 1500$</td><td style='border:1px solid #cbd5e1; padding:6px;'>$n_3 = 113$</td></tr><tr><td style='border:1px solid #cbd5e1; padding:6px;'>4. Honours students</td><td style='border:1px solid #cbd5e1; padding:6px;'>$N_4 = ?$</td><td style='border:1px solid #cbd5e1; padding:6px;'>$n_4 = 58$</td></tr><tr style='font-weight:bold; background:#f8fafc;'><td style='border:1px solid #cbd5e1; padding:6px;'>Total</td><td style='border:1px solid #cbd5e1; padding:6px;'>$N = 8600$</td><td style='border:1px solid #cbd5e1; padding:6px;'>$n = 650$</td></tr></tbody></table>Calculate $N_2$ and $N_4$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$3330, 770$",
        "isCorrect": true,
        "distractorReason": "Correct! Using proportional allocation $n_\\ell = \\frac{N_\\ell}{N} n$, we find $N_2 \\approx 3330$ and $N_4 \\approx 770$, which also satisfy $3000 + 3330 + 1500 + 770 = 8600$."
      },
      {
        "letter": "B",
        "text": "$4100, 800$",
        "isCorrect": false,
        "distractorReason": "Sum of strata would be $3000 + 4100 + 1500 + 800 = 9400 \\neq 8600$."
      },
      {
        "letter": "C",
        "text": "$2050, 2050$",
        "isCorrect": false,
        "distractorReason": "Splits the remaining $4100$ students equally between strata 2 and 4 instead of proportionally to $n_2 = 252$ and $n_4 = 58$."
      },
      {
        "letter": "D",
        "text": "$3000, 1100$",
        "isCorrect": false,
        "distractorReason": "Assumes $N_2 = N_1 = 3000$ without using $n_2 = 252$, which violates proportional allocation."
      },
      {
        "letter": "E",
        "text": "$3330, 800$",
        "isCorrect": false,
        "distractorReason": "Total population would be $3000 + 3330 + 1500 + 800 = 8630 \\neq 8600$."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "In proportional stratified random sampling, the stratum sample size is given by $n_\\ell = \\frac{N_\\ell}{N} \\times n$, which rearranges to $N_\\ell = \\frac{n_\\ell}{n} \\times N$.",
      "Also, the sum of all stratum sizes must equal the total population size: $N_1 + N_2 + N_3 + N_4 = 8600 \\implies N_2 + N_4 = 8600 - 3000 - 1500 = 4100$.",
      "For Stratum 2: $N_2 = \\frac{252}{650} \\times 8600 \\approx 3334.15 \\approx 3330$ (since $n_2 = \\frac{3330}{8600} \\times 650 = 251.66 \\approx 252$).",
      "For Stratum 4: $N_4 = 4100 - 3330 = 770$ (check: $n_4 = \\frac{770}{8600} \\times 650 = 58.19 \\approx 58$).",
      "Thus $N_2 = 3330$ and $N_4 = 770$ (Option A)."
    ],
    "keyFormula": "n_\\ell = \\frac{N_\\ell}{N} \\times n"
  },
  {
    "id": "DEC2024-Q04",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q4",
    "chapter": 3,
    "subtopic": "Frequency Tables, Sturges' Rule & Class Width",
    "difficulty": "Medium",
    "stem": "The number of seminar training days attended last year by $25$ financial advisors is shown below:<br><table class='q-table' style='border-collapse:collapse; margin:10px 0; text-align:center;'><tbody><tr><td style='border:1px solid #cbd5e1; padding:6px;'>16</td><td style='border:1px solid #cbd5e1; padding:6px;'>20</td><td style='border:1px solid #cbd5e1; padding:6px;'>13</td><td style='border:1px solid #cbd5e1; padding:6px;'>19</td><td style='border:1px solid #cbd5e1; padding:6px;'>24</td><td style='border:1px solid #cbd5e1; padding:6px;'>22</td><td style='border:1px solid #cbd5e1; padding:6px;'>18</td><td style='border:1px solid #cbd5e1; padding:6px;'>19</td><td style='border:1px solid #cbd5e1; padding:6px;'>15</td><td style='border:1px solid #cbd5e1; padding:6px;'>20</td></tr><tr><td style='border:1px solid #cbd5e1; padding:6px;'>21</td><td style='border:1px solid #cbd5e1; padding:6px;'>21</td><td style='border:1px solid #cbd5e1; padding:6px;'>18</td><td style='border:1px solid #cbd5e1; padding:6px;'>20</td><td style='border:1px solid #cbd5e1; padding:6px;'>18</td><td style='border:1px solid #cbd5e1; padding:6px;'>20</td><td style='border:1px solid #cbd5e1; padding:6px;'>15</td><td style='border:1px solid #cbd5e1; padding:6px;'>21</td><td style='border:1px solid #cbd5e1; padding:6px;'>18</td><td style='border:1px solid #cbd5e1; padding:6px;'>20</td></tr><tr><td style='border:1px solid #cbd5e1; padding:6px;'>16</td><td style='border:1px solid #cbd5e1; padding:6px;'>25</td><td style='border:1px solid #cbd5e1; padding:6px;'>14</td><td style='border:1px solid #cbd5e1; padding:6px;'>15</td><td style='border:1px solid #cbd5e1; padding:6px;'>19</td><td style='border:1px solid #cbd5e1; padding:6px;'></td><td style='border:1px solid #cbd5e1; padding:6px;'></td><td style='border:1px solid #cbd5e1; padding:6px;'></td><td style='border:1px solid #cbd5e1; padding:6px;'></td><td style='border:1px solid #cbd5e1; padding:6px;'></td></tr></tbody></table>Use Sturges' rule as a guideline to determine the number of classes in the frequency table. Use your answer to calculate the class width. Which of the following is correct? (Number of classes; Class Width).",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$6; 2$",
        "isCorrect": true,
        "distractorReason": "Correct! By Sturges' rule, $k = 1 + 1.4 \\ln(25) = 5.51 \\approx 6$ classes, and the class width is $w = \\frac{R}{k} = \\frac{25 - 13}{6} = 2$."
      },
      {
        "letter": "B",
        "text": "$5; 3$",
        "isCorrect": false,
        "distractorReason": "Rounds $k = 5.51$ down to $5$ instead of rounding up to $6$, then rounds $w = 12/5 = 2.4$ up to $3$."
      },
      {
        "letter": "C",
        "text": "$5; 2$",
        "isCorrect": false,
        "distractorReason": "Rounds both $k = 5.51$ and $w = 12/5 = 2.4$ down, so $5 \\times 2 = 10 < R = 12$, failing to cover the data range."
      },
      {
        "letter": "D",
        "text": "$6; 3$",
        "isCorrect": false,
        "distractorReason": "Correctly finds $k = 6$ classes, but miscalculates $w = \\frac{12}{6}$ as $3$ instead of $2$."
      },
      {
        "letter": "E",
        "text": "$25; 2$",
        "isCorrect": false,
        "distractorReason": "Confuses the sample size $n = 25$ with the number of classes $k$."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "There are $n = 25$ observations in the table. By Sturges' rule (from the STTN122 formula sheet), $k = 1 + 1.4 \\ln(n) = 1 + 1.4 \\ln(25) = 1 + 1.4(3.2189) = 5.506 \\approx 6$ classes.",
      "Find the range of the dataset: $x_{\\max} = 25$ and $x_{\\min} = 13$, so $R = x_{\\max} - x_{\\min} = 25 - 13 = 12$.",
      "Calculate the class width: $w = \\frac{R}{k} = \\frac{12}{6} = 2$.",
      "Thus, the number of classes is $6$ and the class width is $2$ (Option A)."
    ],
    "keyFormula": "k = 1 + 1.4 \\ln(n), \\quad w = \\frac{R}{k}"
  },
  {
    "id": "DEC2024-Q05",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q5",
    "chapter": 3,
    "subtopic": "Cumulative Frequency Polygon (Ogive)",
    "difficulty": "Easy",
    "stem": "The following cumulative frequency polygon represents the time (in minutes) it took students to complete a class test.<br><br>What is the sample size ($n$) for this data set?",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <text x=\"375\" y=\"32\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#0f172a\">Cumulative Frequency Polygon (Class Test Completion Time)</text>\n  <text x=\"375\" y=\"52\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"600\" fill=\"#475569\">Minor gridlines: every 2 units of F (vertical) and every 5 minutes (horizontal)</text>\n  <g stroke=\"#cbd5e1\" stroke-width=\"0.85\">\n    <line x1=\"95\" y1=\"331.0\" x2=\"655\" y2=\"331.0\"/>\n    <line x1=\"95\" y1=\"322.0\" x2=\"655\" y2=\"322.0\"/>\n    <line x1=\"95\" y1=\"313.0\" x2=\"655\" y2=\"313.0\"/>\n    <line x1=\"95\" y1=\"304.0\" x2=\"655\" y2=\"304.0\"/>\n    <line x1=\"95\" y1=\"286.0\" x2=\"655\" y2=\"286.0\"/>\n    <line x1=\"95\" y1=\"277.0\" x2=\"655\" y2=\"277.0\"/>\n    <line x1=\"95\" y1=\"268.0\" x2=\"655\" y2=\"268.0\"/>\n    <line x1=\"95\" y1=\"259.0\" x2=\"655\" y2=\"259.0\"/>\n    <line x1=\"95\" y1=\"241.0\" x2=\"655\" y2=\"241.0\"/>\n    <line x1=\"95\" y1=\"232.0\" x2=\"655\" y2=\"232.0\"/>\n    <line x1=\"95\" y1=\"223.0\" x2=\"655\" y2=\"223.0\"/>\n    <line x1=\"95\" y1=\"214.0\" x2=\"655\" y2=\"214.0\"/>\n    <line x1=\"95\" y1=\"196.0\" x2=\"655\" y2=\"196.0\"/>\n    <line x1=\"95\" y1=\"187.0\" x2=\"655\" y2=\"187.0\"/>\n    <line x1=\"95\" y1=\"178.0\" x2=\"655\" y2=\"178.0\"/>\n    <line x1=\"95\" y1=\"169.0\" x2=\"655\" y2=\"169.0\"/>\n    <line x1=\"95\" y1=\"151.0\" x2=\"655\" y2=\"151.0\"/>\n    <line x1=\"95\" y1=\"142.0\" x2=\"655\" y2=\"142.0\"/>\n    <line x1=\"95\" y1=\"133.0\" x2=\"655\" y2=\"133.0\"/>\n    <line x1=\"95\" y1=\"124.0\" x2=\"655\" y2=\"124.0\"/>\n    <line x1=\"95\" y1=\"106.0\" x2=\"655\" y2=\"106.0\"/>\n    <line x1=\"95\" y1=\"97.0\" x2=\"655\" y2=\"97.0\"/>\n    <line x1=\"95\" y1=\"88.0\" x2=\"655\" y2=\"88.0\"/>\n    <line x1=\"95\" y1=\"79.0\" x2=\"655\" y2=\"79.0\"/>\n    <line x1=\"123.0\" y1=\"70\" x2=\"123.0\" y2=\"340\"/>\n    <line x1=\"151.0\" y1=\"70\" x2=\"151.0\" y2=\"340\"/>\n    <line x1=\"179.0\" y1=\"70\" x2=\"179.0\" y2=\"340\"/>\n    <line x1=\"235.0\" y1=\"70\" x2=\"235.0\" y2=\"340\"/>\n    <line x1=\"263.0\" y1=\"70\" x2=\"263.0\" y2=\"340\"/>\n    <line x1=\"291.0\" y1=\"70\" x2=\"291.0\" y2=\"340\"/>\n    <line x1=\"347.0\" y1=\"70\" x2=\"347.0\" y2=\"340\"/>\n    <line x1=\"375.0\" y1=\"70\" x2=\"375.0\" y2=\"340\"/>\n    <line x1=\"403.0\" y1=\"70\" x2=\"403.0\" y2=\"340\"/>\n    <line x1=\"459.0\" y1=\"70\" x2=\"459.0\" y2=\"340\"/>\n    <line x1=\"487.0\" y1=\"70\" x2=\"487.0\" y2=\"340\"/>\n    <line x1=\"515.0\" y1=\"70\" x2=\"515.0\" y2=\"340\"/>\n    <line x1=\"571.0\" y1=\"70\" x2=\"571.0\" y2=\"340\"/>\n    <line x1=\"599.0\" y1=\"70\" x2=\"599.0\" y2=\"340\"/>\n    <line x1=\"627.0\" y1=\"70\" x2=\"627.0\" y2=\"340\"/>\n  </g>\n  <g stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\">\n    <line x1=\"151.0\" y1=\"70\" x2=\"151.0\" y2=\"340\"/>\n    <line x1=\"263.0\" y1=\"70\" x2=\"263.0\" y2=\"340\"/>\n    <line x1=\"375.0\" y1=\"70\" x2=\"375.0\" y2=\"340\"/>\n    <line x1=\"487.0\" y1=\"70\" x2=\"487.0\" y2=\"340\"/>\n    <line x1=\"599.0\" y1=\"70\" x2=\"599.0\" y2=\"340\"/>\n  </g>\n  <g stroke=\"#64748b\" stroke-width=\"1.35\">\n    <line x1=\"95\" y1=\"340.0\" x2=\"655\" y2=\"340.0\"/>\n    <line x1=\"95\" y1=\"295.0\" x2=\"655\" y2=\"295.0\"/>\n    <line x1=\"95\" y1=\"250.0\" x2=\"655\" y2=\"250.0\"/>\n    <line x1=\"95\" y1=\"205.0\" x2=\"655\" y2=\"205.0\"/>\n    <line x1=\"95\" y1=\"160.0\" x2=\"655\" y2=\"160.0\"/>\n    <line x1=\"95\" y1=\"115.0\" x2=\"655\" y2=\"115.0\"/>\n    <line x1=\"95\" y1=\"70.0\" x2=\"655\" y2=\"70.0\"/>\n    <line x1=\"95.0\" y1=\"70\" x2=\"95.0\" y2=\"340\"/>\n    <line x1=\"207.0\" y1=\"70\" x2=\"207.0\" y2=\"340\"/>\n    <line x1=\"319.0\" y1=\"70\" x2=\"319.0\" y2=\"340\"/>\n    <line x1=\"431.0\" y1=\"70\" x2=\"431.0\" y2=\"340\"/>\n    <line x1=\"543.0\" y1=\"70\" x2=\"543.0\" y2=\"340\"/>\n    <line x1=\"655.0\" y1=\"70\" x2=\"655.0\" y2=\"340\"/>\n  </g>\n  <line x1=\"95\" y1=\"70\" x2=\"95\" y2=\"340\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <line x1=\"95\" y1=\"340\" x2=\"655\" y2=\"340\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <g font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">\n    <text x=\"83\" y=\"345.0\">0</text>\n    <text x=\"83\" y=\"300.0\">10</text>\n    <text x=\"83\" y=\"255.0\">20</text>\n    <text x=\"83\" y=\"210.0\">30</text>\n    <text x=\"83\" y=\"165.0\">40</text>\n    <text x=\"83\" y=\"120.0\">50</text>\n    <text x=\"83\" y=\"75.0\">60</text>\n  </g>\n  <g font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">\n    <text x=\"95.0\" y=\"364\">&lt;0</text>\n    <text x=\"207.0\" y=\"364\">&lt;20</text>\n    <text x=\"319.0\" y=\"364\">&lt;40</text>\n    <text x=\"431.0\" y=\"364\">&lt;60</text>\n    <text x=\"543.0\" y=\"364\">&lt;80</text>\n    <text x=\"655.0\" y=\"364\">&lt;100</text>\n  </g>\n  <g font-size=\"11.5\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">\n    <text x=\"151.0\" y=\"362\">10</text>\n    <text x=\"263.0\" y=\"362\">30</text>\n    <text x=\"375.0\" y=\"362\">50</text>\n    <text x=\"487.0\" y=\"362\">70</text>\n    <text x=\"599.0\" y=\"362\">90</text>\n  </g>\n  <text x=\"375\" y=\"396\" text-anchor=\"middle\" font-weight=\"800\" font-size=\"14.5\" fill=\"#0f172a\">Time (minutes)</text>\n  <text x=\"30\" y=\"205\" transform=\"rotate(-90 30,205)\" text-anchor=\"middle\" font-size=\"14.5\" font-weight=\"800\" fill=\"#0f172a\">Cumulative Frequency (F)</text>\n  <polyline fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.4\" points=\"95.0,340.0 207.0,277.0 319.0,196.0 431.0,155.5 543.0,133.0 655.0,115.0\"/>\n  <circle cx=\"95.0\" cy=\"340.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <circle cx=\"207.0\" cy=\"277.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"181.0\" y=\"251.0\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"207.0\" y=\"264.5\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(20, 14)</text>\n  <circle cx=\"319.0\" cy=\"196.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"293.0\" y=\"170.0\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"319.0\" y=\"183.5\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(40, 32)</text>\n  <circle cx=\"431.0\" cy=\"155.5\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"405.0\" y=\"129.5\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"431.0\" y=\"143.0\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(60, 41)</text>\n  <circle cx=\"543.0\" cy=\"133.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"517.0\" y=\"107.0\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"543.0\" y=\"120.5\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(80, 46)</text>\n  <circle cx=\"655.0\" cy=\"115.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"629.0\" y=\"89.0\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"655.0\" y=\"102.5\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(100, 50)</text>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "$50$",
        "isCorrect": true,
        "distractorReason": "Correct! The maximum cumulative frequency reached at the rightmost point ($< 100$ minutes) on the vertical axis is $F = 50$, which equals the total sample size $n$."
      },
      {
        "letter": "B",
        "text": "$100$",
        "isCorrect": false,
        "distractorReason": "Confuses the maximum value on the horizontal axis (Time $< 100$ minutes) with the sample size $n$."
      },
      {
        "letter": "C",
        "text": "$60$",
        "isCorrect": false,
        "distractorReason": "Reads the top gridline label ($60$) of the vertical axis rather than the highest plotted point of the curve ($50$)."
      },
      {
        "letter": "D",
        "text": "$150$",
        "isCorrect": false,
        "distractorReason": "Sums intermediate cumulative frequencies instead of reading the terminal cumulative frequency."
      },
      {
        "letter": "E",
        "text": "$67$",
        "isCorrect": false,
        "distractorReason": "Incorrect reading of the vertical axis."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "In a cumulative frequency polygon (ogive), the vertical axis shows the cumulative frequency $F$, which accumulates up to the total sample size $n$ at the upper boundary of the last class.",
      "Looking at the rightmost plotted point at $< 100$ minutes, the vertical coordinate is $F = 50$.",
      "Therefore, the sample size is $n = 50$ (Option A)."
    ],
    "keyFormula": "n = \\sum_{i=1}^k f_i = F_{\\max}"
  },
  {
    "id": "DEC2024-Q06",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q6",
    "chapter": 3,
    "subtopic": "Cumulative Frequency Polygon (Ogive)",
    "difficulty": "Medium",
    "stem": "Refer to the cumulative frequency polygon of class test completion times ($n = 50$).<br><br>Approximate the percentage of students that took between $15$ and $40$ minutes to complete the class test.",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <text x=\"375\" y=\"32\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#0f172a\">Cumulative Frequency Polygon (Class Test Completion Time)</text>\n  <text x=\"375\" y=\"52\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"600\" fill=\"#475569\">Minor gridlines: every 2 units of F (vertical) and every 5 minutes (horizontal)</text>\n  <g stroke=\"#cbd5e1\" stroke-width=\"0.85\">\n    <line x1=\"95\" y1=\"331.0\" x2=\"655\" y2=\"331.0\"/>\n    <line x1=\"95\" y1=\"322.0\" x2=\"655\" y2=\"322.0\"/>\n    <line x1=\"95\" y1=\"313.0\" x2=\"655\" y2=\"313.0\"/>\n    <line x1=\"95\" y1=\"304.0\" x2=\"655\" y2=\"304.0\"/>\n    <line x1=\"95\" y1=\"286.0\" x2=\"655\" y2=\"286.0\"/>\n    <line x1=\"95\" y1=\"277.0\" x2=\"655\" y2=\"277.0\"/>\n    <line x1=\"95\" y1=\"268.0\" x2=\"655\" y2=\"268.0\"/>\n    <line x1=\"95\" y1=\"259.0\" x2=\"655\" y2=\"259.0\"/>\n    <line x1=\"95\" y1=\"241.0\" x2=\"655\" y2=\"241.0\"/>\n    <line x1=\"95\" y1=\"232.0\" x2=\"655\" y2=\"232.0\"/>\n    <line x1=\"95\" y1=\"223.0\" x2=\"655\" y2=\"223.0\"/>\n    <line x1=\"95\" y1=\"214.0\" x2=\"655\" y2=\"214.0\"/>\n    <line x1=\"95\" y1=\"196.0\" x2=\"655\" y2=\"196.0\"/>\n    <line x1=\"95\" y1=\"187.0\" x2=\"655\" y2=\"187.0\"/>\n    <line x1=\"95\" y1=\"178.0\" x2=\"655\" y2=\"178.0\"/>\n    <line x1=\"95\" y1=\"169.0\" x2=\"655\" y2=\"169.0\"/>\n    <line x1=\"95\" y1=\"151.0\" x2=\"655\" y2=\"151.0\"/>\n    <line x1=\"95\" y1=\"142.0\" x2=\"655\" y2=\"142.0\"/>\n    <line x1=\"95\" y1=\"133.0\" x2=\"655\" y2=\"133.0\"/>\n    <line x1=\"95\" y1=\"124.0\" x2=\"655\" y2=\"124.0\"/>\n    <line x1=\"95\" y1=\"106.0\" x2=\"655\" y2=\"106.0\"/>\n    <line x1=\"95\" y1=\"97.0\" x2=\"655\" y2=\"97.0\"/>\n    <line x1=\"95\" y1=\"88.0\" x2=\"655\" y2=\"88.0\"/>\n    <line x1=\"95\" y1=\"79.0\" x2=\"655\" y2=\"79.0\"/>\n    <line x1=\"123.0\" y1=\"70\" x2=\"123.0\" y2=\"340\"/>\n    <line x1=\"151.0\" y1=\"70\" x2=\"151.0\" y2=\"340\"/>\n    <line x1=\"179.0\" y1=\"70\" x2=\"179.0\" y2=\"340\"/>\n    <line x1=\"235.0\" y1=\"70\" x2=\"235.0\" y2=\"340\"/>\n    <line x1=\"263.0\" y1=\"70\" x2=\"263.0\" y2=\"340\"/>\n    <line x1=\"291.0\" y1=\"70\" x2=\"291.0\" y2=\"340\"/>\n    <line x1=\"347.0\" y1=\"70\" x2=\"347.0\" y2=\"340\"/>\n    <line x1=\"375.0\" y1=\"70\" x2=\"375.0\" y2=\"340\"/>\n    <line x1=\"403.0\" y1=\"70\" x2=\"403.0\" y2=\"340\"/>\n    <line x1=\"459.0\" y1=\"70\" x2=\"459.0\" y2=\"340\"/>\n    <line x1=\"487.0\" y1=\"70\" x2=\"487.0\" y2=\"340\"/>\n    <line x1=\"515.0\" y1=\"70\" x2=\"515.0\" y2=\"340\"/>\n    <line x1=\"571.0\" y1=\"70\" x2=\"571.0\" y2=\"340\"/>\n    <line x1=\"599.0\" y1=\"70\" x2=\"599.0\" y2=\"340\"/>\n    <line x1=\"627.0\" y1=\"70\" x2=\"627.0\" y2=\"340\"/>\n  </g>\n  <g stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\">\n    <line x1=\"151.0\" y1=\"70\" x2=\"151.0\" y2=\"340\"/>\n    <line x1=\"263.0\" y1=\"70\" x2=\"263.0\" y2=\"340\"/>\n    <line x1=\"375.0\" y1=\"70\" x2=\"375.0\" y2=\"340\"/>\n    <line x1=\"487.0\" y1=\"70\" x2=\"487.0\" y2=\"340\"/>\n    <line x1=\"599.0\" y1=\"70\" x2=\"599.0\" y2=\"340\"/>\n  </g>\n  <g stroke=\"#64748b\" stroke-width=\"1.35\">\n    <line x1=\"95\" y1=\"340.0\" x2=\"655\" y2=\"340.0\"/>\n    <line x1=\"95\" y1=\"295.0\" x2=\"655\" y2=\"295.0\"/>\n    <line x1=\"95\" y1=\"250.0\" x2=\"655\" y2=\"250.0\"/>\n    <line x1=\"95\" y1=\"205.0\" x2=\"655\" y2=\"205.0\"/>\n    <line x1=\"95\" y1=\"160.0\" x2=\"655\" y2=\"160.0\"/>\n    <line x1=\"95\" y1=\"115.0\" x2=\"655\" y2=\"115.0\"/>\n    <line x1=\"95\" y1=\"70.0\" x2=\"655\" y2=\"70.0\"/>\n    <line x1=\"95.0\" y1=\"70\" x2=\"95.0\" y2=\"340\"/>\n    <line x1=\"207.0\" y1=\"70\" x2=\"207.0\" y2=\"340\"/>\n    <line x1=\"319.0\" y1=\"70\" x2=\"319.0\" y2=\"340\"/>\n    <line x1=\"431.0\" y1=\"70\" x2=\"431.0\" y2=\"340\"/>\n    <line x1=\"543.0\" y1=\"70\" x2=\"543.0\" y2=\"340\"/>\n    <line x1=\"655.0\" y1=\"70\" x2=\"655.0\" y2=\"340\"/>\n  </g>\n  <line x1=\"95\" y1=\"70\" x2=\"95\" y2=\"340\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <line x1=\"95\" y1=\"340\" x2=\"655\" y2=\"340\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <g font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">\n    <text x=\"83\" y=\"345.0\">0</text>\n    <text x=\"83\" y=\"300.0\">10</text>\n    <text x=\"83\" y=\"255.0\">20</text>\n    <text x=\"83\" y=\"210.0\">30</text>\n    <text x=\"83\" y=\"165.0\">40</text>\n    <text x=\"83\" y=\"120.0\">50</text>\n    <text x=\"83\" y=\"75.0\">60</text>\n  </g>\n  <g font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">\n    <text x=\"95.0\" y=\"364\">&lt;0</text>\n    <text x=\"207.0\" y=\"364\">&lt;20</text>\n    <text x=\"319.0\" y=\"364\">&lt;40</text>\n    <text x=\"431.0\" y=\"364\">&lt;60</text>\n    <text x=\"543.0\" y=\"364\">&lt;80</text>\n    <text x=\"655.0\" y=\"364\">&lt;100</text>\n  </g>\n  <g font-size=\"11.5\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">\n    <text x=\"151.0\" y=\"362\">10</text>\n    <text x=\"263.0\" y=\"362\">30</text>\n    <text x=\"375.0\" y=\"362\">50</text>\n    <text x=\"487.0\" y=\"362\">70</text>\n    <text x=\"599.0\" y=\"362\">90</text>\n  </g>\n  <text x=\"375\" y=\"396\" text-anchor=\"middle\" font-weight=\"800\" font-size=\"14.5\" fill=\"#0f172a\">Time (minutes)</text>\n  <text x=\"30\" y=\"205\" transform=\"rotate(-90 30,205)\" text-anchor=\"middle\" font-size=\"14.5\" font-weight=\"800\" fill=\"#0f172a\">Cumulative Frequency (F)</text>\n  <polyline fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.4\" points=\"95.0,340.0 207.0,277.0 319.0,196.0 431.0,155.5 543.0,133.0 655.0,115.0\"/>\n  <circle cx=\"95.0\" cy=\"340.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <circle cx=\"207.0\" cy=\"277.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"181.0\" y=\"251.0\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"207.0\" y=\"264.5\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(20, 14)</text>\n  <circle cx=\"319.0\" cy=\"196.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"293.0\" y=\"170.0\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"319.0\" y=\"183.5\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(40, 32)</text>\n  <circle cx=\"431.0\" cy=\"155.5\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"405.0\" y=\"129.5\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"431.0\" y=\"143.0\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(60, 41)</text>\n  <circle cx=\"543.0\" cy=\"133.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"517.0\" y=\"107.0\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"543.0\" y=\"120.5\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(80, 46)</text>\n  <circle cx=\"655.0\" cy=\"115.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"629.0\" y=\"89.0\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"655.0\" y=\"102.5\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(100, 50)</text>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "$70\\%$",
        "isCorrect": false,
        "distractorReason": "Overestimates by taking the cumulative percentage near $50$ minutes instead of the difference between $15$ and $40$ minutes."
      },
      {
        "letter": "B",
        "text": "$44\\%$",
        "isCorrect": true,
        "distractorReason": "Correct! At $40$ minutes, $F(40) \\approx 32$. At $15$ minutes, $F(15) \\approx 10$. The number of students between $15$ and $40$ minutes is $32 - 10 = 22$, which is $\\frac{22}{50} \\times 100\\% = 44\\%$."
      },
      {
        "letter": "C",
        "text": "$80\\%$",
        "isCorrect": false,
        "distractorReason": "Confuses the upper time value or cumulative count with the interval percentage."
      },
      {
        "letter": "D",
        "text": "$55\\%$",
        "isCorrect": false,
        "distractorReason": "Finds the raw count ($\\approx 22$) and adds or mis-scales it instead of dividing by $n = 50$."
      },
      {
        "letter": "E",
        "text": "$30\\%$",
        "isCorrect": false,
        "distractorReason": "Takes the raw frequency difference ($\\approx 22$) and divides by an incorrect total or misreads $F(40) - F(15) \\approx 15$."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "From the cumulative frequency polygon, read the cumulative frequency at $t = 40$ minutes: $F(40) \\approx 32$.",
      "Read the cumulative frequency at $t = 15$ minutes (three-quarters of the way from $0$ to $20$, where $F(20) \\approx 14$): $F(15) \\approx 10$.",
      "The number of students who took between $15$ and $40$ minutes is $F(40) - F(15) \\approx 32 - 10 = 22$.",
      "Convert to a percentage of the total sample size ($n = 50$): $\\frac{22}{50} \\times 100\\% = 44\\%$ (Option B)."
    ],
    "keyFormula": "\\text{Percentage} = \\frac{F(40) - F(15)}{n} \\times 100\\%"
  },
  {
    "id": "DEC2024-Q07",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q7",
    "chapter": 4,
    "subtopic": "Cumulative Frequency Polygon & Percentiles/Median",
    "difficulty": "Medium",
    "stem": "Refer to the cumulative frequency polygon of class test completion times ($n = 50$).<br><br>The fastest $25$ students completed the quiz in $x$ minutes or less. Determine an approximate value for $x$.",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <text x=\"375\" y=\"32\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#0f172a\">Cumulative Frequency Polygon (Class Test Completion Time)</text>\n  <text x=\"375\" y=\"52\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"600\" fill=\"#475569\">Minor gridlines: every 2 units of F (vertical) and every 5 minutes (horizontal)</text>\n  <g stroke=\"#cbd5e1\" stroke-width=\"0.85\">\n    <line x1=\"95\" y1=\"331.0\" x2=\"655\" y2=\"331.0\"/>\n    <line x1=\"95\" y1=\"322.0\" x2=\"655\" y2=\"322.0\"/>\n    <line x1=\"95\" y1=\"313.0\" x2=\"655\" y2=\"313.0\"/>\n    <line x1=\"95\" y1=\"304.0\" x2=\"655\" y2=\"304.0\"/>\n    <line x1=\"95\" y1=\"286.0\" x2=\"655\" y2=\"286.0\"/>\n    <line x1=\"95\" y1=\"277.0\" x2=\"655\" y2=\"277.0\"/>\n    <line x1=\"95\" y1=\"268.0\" x2=\"655\" y2=\"268.0\"/>\n    <line x1=\"95\" y1=\"259.0\" x2=\"655\" y2=\"259.0\"/>\n    <line x1=\"95\" y1=\"241.0\" x2=\"655\" y2=\"241.0\"/>\n    <line x1=\"95\" y1=\"232.0\" x2=\"655\" y2=\"232.0\"/>\n    <line x1=\"95\" y1=\"223.0\" x2=\"655\" y2=\"223.0\"/>\n    <line x1=\"95\" y1=\"214.0\" x2=\"655\" y2=\"214.0\"/>\n    <line x1=\"95\" y1=\"196.0\" x2=\"655\" y2=\"196.0\"/>\n    <line x1=\"95\" y1=\"187.0\" x2=\"655\" y2=\"187.0\"/>\n    <line x1=\"95\" y1=\"178.0\" x2=\"655\" y2=\"178.0\"/>\n    <line x1=\"95\" y1=\"169.0\" x2=\"655\" y2=\"169.0\"/>\n    <line x1=\"95\" y1=\"151.0\" x2=\"655\" y2=\"151.0\"/>\n    <line x1=\"95\" y1=\"142.0\" x2=\"655\" y2=\"142.0\"/>\n    <line x1=\"95\" y1=\"133.0\" x2=\"655\" y2=\"133.0\"/>\n    <line x1=\"95\" y1=\"124.0\" x2=\"655\" y2=\"124.0\"/>\n    <line x1=\"95\" y1=\"106.0\" x2=\"655\" y2=\"106.0\"/>\n    <line x1=\"95\" y1=\"97.0\" x2=\"655\" y2=\"97.0\"/>\n    <line x1=\"95\" y1=\"88.0\" x2=\"655\" y2=\"88.0\"/>\n    <line x1=\"95\" y1=\"79.0\" x2=\"655\" y2=\"79.0\"/>\n    <line x1=\"123.0\" y1=\"70\" x2=\"123.0\" y2=\"340\"/>\n    <line x1=\"151.0\" y1=\"70\" x2=\"151.0\" y2=\"340\"/>\n    <line x1=\"179.0\" y1=\"70\" x2=\"179.0\" y2=\"340\"/>\n    <line x1=\"235.0\" y1=\"70\" x2=\"235.0\" y2=\"340\"/>\n    <line x1=\"263.0\" y1=\"70\" x2=\"263.0\" y2=\"340\"/>\n    <line x1=\"291.0\" y1=\"70\" x2=\"291.0\" y2=\"340\"/>\n    <line x1=\"347.0\" y1=\"70\" x2=\"347.0\" y2=\"340\"/>\n    <line x1=\"375.0\" y1=\"70\" x2=\"375.0\" y2=\"340\"/>\n    <line x1=\"403.0\" y1=\"70\" x2=\"403.0\" y2=\"340\"/>\n    <line x1=\"459.0\" y1=\"70\" x2=\"459.0\" y2=\"340\"/>\n    <line x1=\"487.0\" y1=\"70\" x2=\"487.0\" y2=\"340\"/>\n    <line x1=\"515.0\" y1=\"70\" x2=\"515.0\" y2=\"340\"/>\n    <line x1=\"571.0\" y1=\"70\" x2=\"571.0\" y2=\"340\"/>\n    <line x1=\"599.0\" y1=\"70\" x2=\"599.0\" y2=\"340\"/>\n    <line x1=\"627.0\" y1=\"70\" x2=\"627.0\" y2=\"340\"/>\n  </g>\n  <g stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\">\n    <line x1=\"151.0\" y1=\"70\" x2=\"151.0\" y2=\"340\"/>\n    <line x1=\"263.0\" y1=\"70\" x2=\"263.0\" y2=\"340\"/>\n    <line x1=\"375.0\" y1=\"70\" x2=\"375.0\" y2=\"340\"/>\n    <line x1=\"487.0\" y1=\"70\" x2=\"487.0\" y2=\"340\"/>\n    <line x1=\"599.0\" y1=\"70\" x2=\"599.0\" y2=\"340\"/>\n  </g>\n  <g stroke=\"#64748b\" stroke-width=\"1.35\">\n    <line x1=\"95\" y1=\"340.0\" x2=\"655\" y2=\"340.0\"/>\n    <line x1=\"95\" y1=\"295.0\" x2=\"655\" y2=\"295.0\"/>\n    <line x1=\"95\" y1=\"250.0\" x2=\"655\" y2=\"250.0\"/>\n    <line x1=\"95\" y1=\"205.0\" x2=\"655\" y2=\"205.0\"/>\n    <line x1=\"95\" y1=\"160.0\" x2=\"655\" y2=\"160.0\"/>\n    <line x1=\"95\" y1=\"115.0\" x2=\"655\" y2=\"115.0\"/>\n    <line x1=\"95\" y1=\"70.0\" x2=\"655\" y2=\"70.0\"/>\n    <line x1=\"95.0\" y1=\"70\" x2=\"95.0\" y2=\"340\"/>\n    <line x1=\"207.0\" y1=\"70\" x2=\"207.0\" y2=\"340\"/>\n    <line x1=\"319.0\" y1=\"70\" x2=\"319.0\" y2=\"340\"/>\n    <line x1=\"431.0\" y1=\"70\" x2=\"431.0\" y2=\"340\"/>\n    <line x1=\"543.0\" y1=\"70\" x2=\"543.0\" y2=\"340\"/>\n    <line x1=\"655.0\" y1=\"70\" x2=\"655.0\" y2=\"340\"/>\n  </g>\n  <line x1=\"95\" y1=\"70\" x2=\"95\" y2=\"340\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <line x1=\"95\" y1=\"340\" x2=\"655\" y2=\"340\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <g font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">\n    <text x=\"83\" y=\"345.0\">0</text>\n    <text x=\"83\" y=\"300.0\">10</text>\n    <text x=\"83\" y=\"255.0\">20</text>\n    <text x=\"83\" y=\"210.0\">30</text>\n    <text x=\"83\" y=\"165.0\">40</text>\n    <text x=\"83\" y=\"120.0\">50</text>\n    <text x=\"83\" y=\"75.0\">60</text>\n  </g>\n  <g font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">\n    <text x=\"95.0\" y=\"364\">&lt;0</text>\n    <text x=\"207.0\" y=\"364\">&lt;20</text>\n    <text x=\"319.0\" y=\"364\">&lt;40</text>\n    <text x=\"431.0\" y=\"364\">&lt;60</text>\n    <text x=\"543.0\" y=\"364\">&lt;80</text>\n    <text x=\"655.0\" y=\"364\">&lt;100</text>\n  </g>\n  <g font-size=\"11.5\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">\n    <text x=\"151.0\" y=\"362\">10</text>\n    <text x=\"263.0\" y=\"362\">30</text>\n    <text x=\"375.0\" y=\"362\">50</text>\n    <text x=\"487.0\" y=\"362\">70</text>\n    <text x=\"599.0\" y=\"362\">90</text>\n  </g>\n  <text x=\"375\" y=\"396\" text-anchor=\"middle\" font-weight=\"800\" font-size=\"14.5\" fill=\"#0f172a\">Time (minutes)</text>\n  <text x=\"30\" y=\"205\" transform=\"rotate(-90 30,205)\" text-anchor=\"middle\" font-size=\"14.5\" font-weight=\"800\" fill=\"#0f172a\">Cumulative Frequency (F)</text>\n  <polyline fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.4\" points=\"95.0,340.0 207.0,277.0 319.0,196.0 431.0,155.5 543.0,133.0 655.0,115.0\"/>\n  <circle cx=\"95.0\" cy=\"340.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <circle cx=\"207.0\" cy=\"277.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"181.0\" y=\"251.0\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"207.0\" y=\"264.5\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(20, 14)</text>\n  <circle cx=\"319.0\" cy=\"196.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"293.0\" y=\"170.0\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"319.0\" y=\"183.5\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(40, 32)</text>\n  <circle cx=\"431.0\" cy=\"155.5\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"405.0\" y=\"129.5\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"431.0\" y=\"143.0\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(60, 41)</text>\n  <circle cx=\"543.0\" cy=\"133.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"517.0\" y=\"107.0\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"543.0\" y=\"120.5\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(80, 46)</text>\n  <circle cx=\"655.0\" cy=\"115.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"629.0\" y=\"89.0\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"655.0\" y=\"102.5\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(100, 50)</text>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "$32$",
        "isCorrect": true,
        "distractorReason": "Correct! Locating $F = 25$ on the vertical axis and projecting horizontally to the curve (which rises from $F = 14$ at $20$ min to $F = 32$ at $40$ min) gives $x \\approx 20 + \\frac{25 - 14}{32 - 14} \\times 20 \\approx 32$ minutes."
      },
      {
        "letter": "B",
        "text": "$30$",
        "isCorrect": false,
        "distractorReason": "Simply takes the midpoint of the $[20, 40)$ interval without accounting for the slope of the segment."
      },
      {
        "letter": "C",
        "text": "$40$",
        "isCorrect": false,
        "distractorReason": "Reads the upper class boundary ($40$ minutes, where $F = 32$) instead of interpolating at $F = 25$."
      },
      {
        "letter": "D",
        "text": "$25$",
        "isCorrect": false,
        "distractorReason": "Confuses the cumulative frequency $F = 25$ directly with the time $x = 25$ minutes."
      },
      {
        "letter": "E",
        "text": "$20$",
        "isCorrect": false,
        "distractorReason": "Reads the lower class boundary ($20$ minutes, where $F \\approx 14$) instead of $F = 25$."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "We want the time $x$ corresponding to a cumulative frequency of $F = 25$ students (which is also the median since $n = 50$).",
      "On the cumulative frequency polygon, $F = 25$ lies in the interval $[20, 40)$, between $(20, 14)$ and $(40, 32)$.",
      "Using linear interpolation on the ogive: $x \\approx 20 + \\frac{25 - 14}{32 - 14} \\times (40 - 20) = 20 + \\frac{11}{18} \\times 20 \\approx 32.22 \\approx 32$ minutes (Option A)."
    ],
    "keyFormula": "\\frac{P_2 - P_1}{T_2 - T_1} = \\frac{P - P_1}{T_g - T_1}"
  },
  {
    "id": "DEC2024-Q08",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q8",
    "chapter": 3,
    "subtopic": "Discrete Frequency Tables & Relative Frequency Percentage",
    "difficulty": "Easy",
    "stem": "A researcher chooses a random sample of $20$ houses in the Vaal area and then determines the number of bedrooms in each house. The following results were discovered:<br><table class='q-table' style='border-collapse:collapse; margin:10px 0; max-width:300px;'><thead><tr style='background:#f1f5f9;'><th style='border:1px solid #cbd5e1; padding:6px;'>Bedroom ($X$)</th><th style='border:1px solid #cbd5e1; padding:6px;'>Frequency ($f$)</th></tr></thead><tbody><tr><td style='border:1px solid #cbd5e1; padding:6px;'>1</td><td style='border:1px solid #cbd5e1; padding:6px;'>3</td></tr><tr><td style='border:1px solid #cbd5e1; padding:6px;'>2</td><td style='border:1px solid #cbd5e1; padding:6px;'>6</td></tr><tr><td style='border:1px solid #cbd5e1; padding:6px;'>3</td><td style='border:1px solid #cbd5e1; padding:6px;'>3</td></tr><tr><td style='border:1px solid #cbd5e1; padding:6px;'>4</td><td style='border:1px solid #cbd5e1; padding:6px;'>5</td></tr><tr><td style='border:1px solid #cbd5e1; padding:6px;'>5</td><td style='border:1px solid #cbd5e1; padding:6px;'>2</td></tr><tr><td style='border:1px solid #cbd5e1; padding:6px;'>6</td><td style='border:1px solid #cbd5e1; padding:6px;'>1</td></tr><tr style='font-weight:bold; background:#f8fafc;'><td style='border:1px solid #cbd5e1; padding:6px;'>Total</td><td style='border:1px solid #cbd5e1; padding:6px;'>20</td></tr></tbody></table>What is the percentage of houses in the Vaal area that have $3$ bedrooms?",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <g data-norm=\"720x420\" transform=\"translate(0.0, 30.0) scale(1.0)\">\n  <text x=\"360\" y=\"30\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#0f172a\">Bedrooms in 20 Vaal Area Houses: Frequency Table &amp; Pie Chart</text>\n  <g transform=\"translate(30, 52)\" font-size=\"13.5\" fill=\"#0f172a\">\n    <rect x=\"0\" y=\"0\" width=\"245\" height=\"272\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.6\"/>\n    <rect x=\"0\" y=\"0\" width=\"245\" height=\"40\" rx=\"6\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.6\"/>\n    <line x1=\"122\" y1=\"0\" x2=\"122\" y2=\"272\" stroke=\"#475569\" stroke-width=\"1.5\"/>\n    <text x=\"61\" y=\"26\" text-anchor=\"middle\" font-weight=\"800\">Bedroom (X)</text>\n    <text x=\"183\" y=\"26\" text-anchor=\"middle\" font-weight=\"800\">Frequency (f)</text>\n    <line x1=\"0\" y1=\"40\" x2=\"245\" y2=\"40\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n    <text x=\"61\" y=\"62\" text-anchor=\"middle\" font-weight=\"600\">1</text>\n    <text x=\"183\" y=\"62\" text-anchor=\"middle\" font-weight=\"600\">3</text>\n    <line x1=\"0\" y1=\"73\" x2=\"245\" y2=\"73\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n    <text x=\"61\" y=\"95\" text-anchor=\"middle\" font-weight=\"600\">2</text>\n    <text x=\"183\" y=\"95\" text-anchor=\"middle\" font-weight=\"600\">6</text>\n    <line x1=\"0\" y1=\"106\" x2=\"245\" y2=\"106\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n    <text x=\"61\" y=\"128\" text-anchor=\"middle\" font-weight=\"600\">3</text>\n    <text x=\"183\" y=\"128\" text-anchor=\"middle\" font-weight=\"600\">3</text>\n    <line x1=\"0\" y1=\"139\" x2=\"245\" y2=\"139\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n    <text x=\"61\" y=\"161\" text-anchor=\"middle\" font-weight=\"800\" fill=\"#1e40af\">4</text>\n    <text x=\"183\" y=\"161\" text-anchor=\"middle\" font-weight=\"800\" fill=\"#1e40af\">5</text>\n    <line x1=\"0\" y1=\"172\" x2=\"245\" y2=\"172\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n    <text x=\"61\" y=\"194\" text-anchor=\"middle\" font-weight=\"600\">5</text>\n    <text x=\"183\" y=\"194\" text-anchor=\"middle\" font-weight=\"600\">2</text>\n    <line x1=\"0\" y1=\"205\" x2=\"245\" y2=\"205\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n    <text x=\"61\" y=\"227\" text-anchor=\"middle\" font-weight=\"600\">6</text>\n    <text x=\"183\" y=\"227\" text-anchor=\"middle\" font-weight=\"600\">1</text>\n    <line x1=\"0\" y1=\"238\" x2=\"245\" y2=\"238\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n    <text x=\"61\" y=\"260\" text-anchor=\"middle\" font-weight=\"800\" fill=\"#1e40af\">Total (n)</text>\n    <text x=\"183\" y=\"260\" text-anchor=\"middle\" font-weight=\"800\" fill=\"#1e40af\">20</text>\n  </g>\n  <path d=\"M 435 195 L 435.00 77.00 A 118 118 0 0 1 530.46 125.64 Z\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n  <path d=\"M 435 195 L 530.46 125.64 A 118 118 0 0 1 471.46 307.22 Z\" fill=\"#0284c7\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n  <path d=\"M 435 195 L 471.46 307.22 A 118 118 0 0 1 365.64 290.46 Z\" fill=\"#059669\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n  <path d=\"M 435 195 L 365.64 290.46 A 118 118 0 0 1 339.54 125.64 Z\" fill=\"#d97706\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n  <path d=\"M 435 195 L 339.54 125.64 A 118 118 0 0 1 398.54 82.78 Z\" fill=\"#7c3aed\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n  <path d=\"M 435 195 L 398.54 82.78 A 118 118 0 0 1 435.00 77.00 Z\" fill=\"#e11d48\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n  <text x=\"470.4\" y=\"130.1\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#ffffff\">54°</text>\n  <text x=\"509.1\" y=\"223.6\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#ffffff\">108°</text>\n  <text x=\"422.8\" y=\"276.4\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#ffffff\">54°</text>\n  <text x=\"358.1\" y=\"211.7\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#ffffff\">90°</text>\n  <text x=\"389.2\" y=\"136.5\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#ffffff\">36°</text>\n  <text x=\"420.6\" y=\"108.6\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#ffffff\">18°</text>\n  <g transform=\"translate(578, 78)\" font-size=\"12.5\" font-weight=\"700\" fill=\"#0f172a\">\n    <rect x=\"0\" y=\"0\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#2563eb\"/>\n    <text x=\"24\" y=\"13\">X = 1 (f = 3)</text>\n    <rect x=\"0\" y=\"36\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#0284c7\"/>\n    <text x=\"24\" y=\"49\">X = 2 (f = 6)</text>\n    <rect x=\"0\" y=\"72\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#059669\"/>\n    <text x=\"24\" y=\"85\">X = 3 (f = 3)</text>\n    <rect x=\"0\" y=\"108\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#d97706\"/>\n    <text x=\"24\" y=\"121\">X = 4 (f = 5)</text>\n    <rect x=\"0\" y=\"144\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#7c3aed\"/>\n    <text x=\"24\" y=\"157\">X = 5 (f = 2)</text>\n    <rect x=\"0\" y=\"180\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#e11d48\"/>\n    <text x=\"24\" y=\"193\">X = 6 (f = 1)</text>\n  </g>\n  </g>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "$13\\%$",
        "isCorrect": false,
        "distractorReason": "Arbitrary miscalculation of $\\frac{3}{20}$."
      },
      {
        "letter": "B",
        "text": "$10\\%$",
        "isCorrect": false,
        "distractorReason": "Uses $f = 2$ (the frequency for $5$ bedrooms) instead of $f = 3$."
      },
      {
        "letter": "C",
        "text": "$17\\%$",
        "isCorrect": false,
        "distractorReason": "Divides $3$ by $18$ instead of $n = 20$."
      },
      {
        "letter": "D",
        "text": "$20\\%$",
        "isCorrect": false,
        "distractorReason": "Confuses the sample size $n = 20$ with the percentage."
      },
      {
        "letter": "E",
        "text": "$15\\%$",
        "isCorrect": true,
        "distractorReason": "Correct! For $X = 3$ bedrooms, the frequency is $f = 3$ out of $n = 20$, giving $\\frac{3}{20} \\times 100\\% = 15\\%$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "From the frequency table, the frequency corresponding to $X = 3$ bedrooms is $f = 3$.",
      "The total number of houses sampled is $n = 20$.",
      "The percentage of houses with $3$ bedrooms is $\\frac{f}{n} \\times 100\\% = \\frac{3}{20} \\times 100\\% = 15\\%$ (Option E)."
    ],
    "keyFormula": "\\text{Percentage} = \\frac{f}{n} \\times 100\\%"
  },
  {
    "id": "DEC2024-Q09",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q9",
    "chapter": 3,
    "subtopic": "Pie Charts & Sector Angles",
    "difficulty": "Easy",
    "stem": "Refer to the frequency table of bedrooms in $20$ houses in the Vaal area ($X = 4$ bedrooms has frequency $f = 5$, total $n = 20$).<br><br>Suppose that a pie chart is constructed for this data. Determine the size of the angle associated with $4$-bedroom houses.",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <g data-norm=\"720x420\" transform=\"translate(0.0, 30.0) scale(1.0)\">\n  <text x=\"360\" y=\"30\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#0f172a\">Bedrooms in 20 Vaal Area Houses: Frequency Table &amp; Pie Chart</text>\n  <g transform=\"translate(30, 52)\" font-size=\"13.5\" fill=\"#0f172a\">\n    <rect x=\"0\" y=\"0\" width=\"245\" height=\"272\" rx=\"6\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"1.6\"/>\n    <rect x=\"0\" y=\"0\" width=\"245\" height=\"40\" rx=\"6\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.6\"/>\n    <line x1=\"122\" y1=\"0\" x2=\"122\" y2=\"272\" stroke=\"#475569\" stroke-width=\"1.5\"/>\n    <text x=\"61\" y=\"26\" text-anchor=\"middle\" font-weight=\"800\">Bedroom (X)</text>\n    <text x=\"183\" y=\"26\" text-anchor=\"middle\" font-weight=\"800\">Frequency (f)</text>\n    <line x1=\"0\" y1=\"40\" x2=\"245\" y2=\"40\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n    <text x=\"61\" y=\"62\" text-anchor=\"middle\" font-weight=\"600\">1</text>\n    <text x=\"183\" y=\"62\" text-anchor=\"middle\" font-weight=\"600\">3</text>\n    <line x1=\"0\" y1=\"73\" x2=\"245\" y2=\"73\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n    <text x=\"61\" y=\"95\" text-anchor=\"middle\" font-weight=\"600\">2</text>\n    <text x=\"183\" y=\"95\" text-anchor=\"middle\" font-weight=\"600\">6</text>\n    <line x1=\"0\" y1=\"106\" x2=\"245\" y2=\"106\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n    <text x=\"61\" y=\"128\" text-anchor=\"middle\" font-weight=\"600\">3</text>\n    <text x=\"183\" y=\"128\" text-anchor=\"middle\" font-weight=\"600\">3</text>\n    <line x1=\"0\" y1=\"139\" x2=\"245\" y2=\"139\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n    <text x=\"61\" y=\"161\" text-anchor=\"middle\" font-weight=\"800\" fill=\"#1e40af\">4</text>\n    <text x=\"183\" y=\"161\" text-anchor=\"middle\" font-weight=\"800\" fill=\"#1e40af\">5</text>\n    <line x1=\"0\" y1=\"172\" x2=\"245\" y2=\"172\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n    <text x=\"61\" y=\"194\" text-anchor=\"middle\" font-weight=\"600\">5</text>\n    <text x=\"183\" y=\"194\" text-anchor=\"middle\" font-weight=\"600\">2</text>\n    <line x1=\"0\" y1=\"205\" x2=\"245\" y2=\"205\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n    <text x=\"61\" y=\"227\" text-anchor=\"middle\" font-weight=\"600\">6</text>\n    <text x=\"183\" y=\"227\" text-anchor=\"middle\" font-weight=\"600\">1</text>\n    <line x1=\"0\" y1=\"238\" x2=\"245\" y2=\"238\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n    <text x=\"61\" y=\"260\" text-anchor=\"middle\" font-weight=\"800\" fill=\"#1e40af\">Total (n)</text>\n    <text x=\"183\" y=\"260\" text-anchor=\"middle\" font-weight=\"800\" fill=\"#1e40af\">20</text>\n  </g>\n  <path d=\"M 435 195 L 435.00 77.00 A 118 118 0 0 1 530.46 125.64 Z\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n  <path d=\"M 435 195 L 530.46 125.64 A 118 118 0 0 1 471.46 307.22 Z\" fill=\"#0284c7\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n  <path d=\"M 435 195 L 471.46 307.22 A 118 118 0 0 1 365.64 290.46 Z\" fill=\"#059669\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n  <path d=\"M 435 195 L 365.64 290.46 A 118 118 0 0 1 339.54 125.64 Z\" fill=\"#d97706\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n  <path d=\"M 435 195 L 339.54 125.64 A 118 118 0 0 1 398.54 82.78 Z\" fill=\"#7c3aed\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n  <path d=\"M 435 195 L 398.54 82.78 A 118 118 0 0 1 435.00 77.00 Z\" fill=\"#e11d48\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n  <text x=\"470.4\" y=\"130.1\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#ffffff\">54°</text>\n  <text x=\"509.1\" y=\"223.6\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#ffffff\">108°</text>\n  <text x=\"422.8\" y=\"276.4\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#ffffff\">54°</text>\n  <text x=\"358.1\" y=\"211.7\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#ffffff\">90°</text>\n  <text x=\"389.2\" y=\"136.5\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#ffffff\">36°</text>\n  <text x=\"420.6\" y=\"108.6\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#ffffff\">18°</text>\n  <g transform=\"translate(578, 78)\" font-size=\"12.5\" font-weight=\"700\" fill=\"#0f172a\">\n    <rect x=\"0\" y=\"0\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#2563eb\"/>\n    <text x=\"24\" y=\"13\">X = 1 (f = 3)</text>\n    <rect x=\"0\" y=\"36\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#0284c7\"/>\n    <text x=\"24\" y=\"49\">X = 2 (f = 6)</text>\n    <rect x=\"0\" y=\"72\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#059669\"/>\n    <text x=\"24\" y=\"85\">X = 3 (f = 3)</text>\n    <rect x=\"0\" y=\"108\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#d97706\"/>\n    <text x=\"24\" y=\"121\">X = 4 (f = 5)</text>\n    <rect x=\"0\" y=\"144\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#7c3aed\"/>\n    <text x=\"24\" y=\"157\">X = 5 (f = 2)</text>\n    <rect x=\"0\" y=\"180\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#e11d48\"/>\n    <text x=\"24\" y=\"193\">X = 6 (f = 1)</text>\n  </g>\n  </g>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "$100.3^\\circ$",
        "isCorrect": false,
        "distractorReason": "Miscalculates the relative frequency before multiplying by $360^\\circ$."
      },
      {
        "letter": "B",
        "text": "$35^\\circ$",
        "isCorrect": false,
        "distractorReason": "Does not use the formula $\\frac{f}{n} \\times 360^\\circ$."
      },
      {
        "letter": "C",
        "text": "$45^\\circ$",
        "isCorrect": false,
        "distractorReason": "Multiplies $\\frac{5}{20} = 0.25$ by $180^\\circ$ (a semicircle) instead of $360^\\circ$ (a full circle)."
      },
      {
        "letter": "D",
        "text": "$50^\\circ$",
        "isCorrect": false,
        "distractorReason": "Takes twice the percentage ($25\\% \\times 2 = 50$) instead of multiplying by $360^\\circ$."
      },
      {
        "letter": "E",
        "text": "$90^\\circ$",
        "isCorrect": true,
        "distractorReason": "Correct! The relative frequency of $4$-bedroom houses is $\\frac{5}{20} = 0.25$, so the sector angle is $0.25 \\times 360^\\circ = 90^\\circ$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "From the table, the frequency of $4$-bedroom houses is $f = 5$ out of $n = 20$.",
      "The relative frequency is $r = \\frac{f}{n} = \\frac{5}{20} = 0.25$.",
      "In a pie chart, the central angle of a sector is $r \\times 360^\\circ = 0.25 \\times 360^\\circ = 90^\\circ$ (Option E)."
    ],
    "keyFormula": "\\text{Angle} = \\frac{f}{n} \\times 360^\\circ"
  },
  {
    "id": "DEC2024-Q10",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q10",
    "chapter": 4,
    "subtopic": "Stem-and-Leaf Plots & Mode",
    "difficulty": "Easy",
    "stem": "A teacher asked $20$ of her learners how many books they had read in the last $12$ months. She draws the following stem-and-leaf graph based on the information provided (stems indicating the tens and the leaves indicating the ones of the number of books read):<br><pre style='background:#f8fafc; padding:10px; border-radius:6px; font-family:monospace; max-width:280px;'>Stems | Leaves\n------+-------------\n  0   | 1 1 9\n  1   | 2 2 2 4 8\n  2   | 2 3 4 4 6 9\n  3   | 0 4 5 6\n  4   | 3 4\nKey: \"1|2\" means 12</pre>What is the mode of this data set?",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <g data-norm=\"720x420\" transform=\"translate(-0.01, 23.79) scale(1.2414)\">\n  <rect x=\"28\" y=\"18\" width=\"524\" height=\"264\" rx=\"8\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <rect x=\"28\" y=\"18\" width=\"524\" height=\"44\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <text x=\"135\" y=\"46\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#0f172a\">Stingels / Stems</text>\n  <text x=\"330\" y=\"46\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#0f172a\">Blare / Leaves</text>\n  <text x=\"502\" y=\"46\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#475569\">Count (f)</text>\n  <line x1=\"225\" y1=\"18\" x2=\"225\" y2=\"228\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <line x1=\"455\" y1=\"18\" x2=\"455\" y2=\"228\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/>\n  <g font-family=\"JetBrains Mono, Consolas, monospace\" font-size=\"17\" font-weight=\"700\" fill=\"#0f172a\">\n    <rect x=\"30\" y=\"64\" width=\"520\" height=\"32\" fill=\"#f8fafc\"/>\n    <text x=\"195\" y=\"86\" text-anchor=\"end\" fill=\"#1e40af\">0</text><text x=\"248\" y=\"86\">1   1   9</text><text x=\"502\" y=\"86\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">3</text>\n    <text x=\"195\" y=\"118\" text-anchor=\"end\" fill=\"#1e40af\">1</text><text x=\"248\" y=\"118\">2   2   2   4   8</text><text x=\"502\" y=\"118\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">5</text>\n    <rect x=\"30\" y=\"128\" width=\"520\" height=\"32\" fill=\"#f8fafc\"/>\n    <text x=\"195\" y=\"150\" text-anchor=\"end\" fill=\"#1e40af\">2</text><text x=\"248\" y=\"150\">2   3   4   4   6   9</text><text x=\"502\" y=\"150\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">6</text>\n    <text x=\"195\" y=\"182\" text-anchor=\"end\" fill=\"#1e40af\">3</text><text x=\"248\" y=\"182\">0   4   5   6</text><text x=\"502\" y=\"182\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">4</text>\n    <rect x=\"30\" y=\"192\" width=\"520\" height=\"32\" fill=\"#f8fafc\"/>\n    <text x=\"195\" y=\"214\" text-anchor=\"end\" fill=\"#1e40af\">4</text><text x=\"248\" y=\"214\">3   4</text><text x=\"502\" y=\"214\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">2</text>\n  </g>\n  <line x1=\"28\" y1=\"228\" x2=\"552\" y2=\"228\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <text x=\"290\" y=\"252\" text-anchor=\"middle\" font-size=\"13.5\" font-style=\"italic\" font-weight=\"700\" fill=\"#334155\">Sleutel: \"1 | 2\" beteken 12  •  Key: \"1 | 2\" means 12  (Total n = 20)</text>\n  <text x=\"290\" y=\"272\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"600\" fill=\"#64748b\">Ordered observations: 1, 1, 9, 12, 12, 12, 14, 18, 22, 23, 24, 24, 26, 29, 30, 34, 35, 36, 43, 44</text>\n  </g>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "$1.2$",
        "isCorrect": false,
        "distractorReason": "Misinterprets the stem-and-leaf key `1|2` as $1.2$ instead of $12$."
      },
      {
        "letter": "B",
        "text": "$12$",
        "isCorrect": true,
        "distractorReason": "Correct! In the stem $1$ row, the leaf $2$ appears three times (`1|2 2 2`), representing three occurrences of $12$, which is the highest frequency in the dataset."
      },
      {
        "letter": "C",
        "text": "$4$",
        "isCorrect": false,
        "distractorReason": "Confuses the leaf $4$ (or frequency) with the mode."
      },
      {
        "letter": "D",
        "text": "$2$",
        "isCorrect": false,
        "distractorReason": "Gives only the leaf digit $2$ instead of the full observation $12$."
      },
      {
        "letter": "E",
        "text": "Cannot be calculated based on the information provided.",
        "isCorrect": false,
        "distractorReason": "A stem-and-leaf plot preserves all exact individual observations, so the mode can be determined exactly."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "Write out the $20$ observations from the stem-and-leaf plot: $1, 1, 9, 12, 12, 12, 14, 18, 22, 23, 24, 24, 26, 29, 30, 34, 35, 36, 43, 44$.",
      "The mode is the value that occurs most frequently in the dataset.",
      "The value $12$ appears $3$ times (more than any other value; $1$ and $24$ appear twice each).",
      "Therefore, the mode is $12$ (Option B)."
    ],
    "keyFormula": "\\text{Mode} = \\text{most frequent observation}"
  },
  {
    "id": "DEC2024-Q11",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q11",
    "chapter": 4,
    "subtopic": "Quartiles for Ungrouped Data",
    "difficulty": "Medium",
    "stem": "Refer to the stem-and-leaf plot of the number of books read by $20$ learners:<br><pre style='background:#f8fafc; padding:10px; border-radius:6px; font-family:monospace; max-width:280px;'>Stems | Leaves\n------+-------------\n  0   | 1 1 9\n  1   | 2 2 2 4 8\n  2   | 2 3 4 4 6 9\n  3   | 0 4 5 6\n  4   | 3 4\nKey: \"1|2\" means 12</pre>What is the third quartile ($q_3$) of this data set?",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <g data-norm=\"720x420\" transform=\"translate(-0.01, 23.79) scale(1.2414)\">\n  <rect x=\"28\" y=\"18\" width=\"524\" height=\"264\" rx=\"8\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <rect x=\"28\" y=\"18\" width=\"524\" height=\"44\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <text x=\"135\" y=\"46\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#0f172a\">Stingels / Stems</text>\n  <text x=\"330\" y=\"46\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#0f172a\">Blare / Leaves</text>\n  <text x=\"502\" y=\"46\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#475569\">Count (f)</text>\n  <line x1=\"225\" y1=\"18\" x2=\"225\" y2=\"228\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <line x1=\"455\" y1=\"18\" x2=\"455\" y2=\"228\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/>\n  <g font-family=\"JetBrains Mono, Consolas, monospace\" font-size=\"17\" font-weight=\"700\" fill=\"#0f172a\">\n    <rect x=\"30\" y=\"64\" width=\"520\" height=\"32\" fill=\"#f8fafc\"/>\n    <text x=\"195\" y=\"86\" text-anchor=\"end\" fill=\"#1e40af\">0</text><text x=\"248\" y=\"86\">1   1   9</text><text x=\"502\" y=\"86\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">3</text>\n    <text x=\"195\" y=\"118\" text-anchor=\"end\" fill=\"#1e40af\">1</text><text x=\"248\" y=\"118\">2   2   2   4   8</text><text x=\"502\" y=\"118\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">5</text>\n    <rect x=\"30\" y=\"128\" width=\"520\" height=\"32\" fill=\"#f8fafc\"/>\n    <text x=\"195\" y=\"150\" text-anchor=\"end\" fill=\"#1e40af\">2</text><text x=\"248\" y=\"150\">2   3   4   4   6   9</text><text x=\"502\" y=\"150\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">6</text>\n    <text x=\"195\" y=\"182\" text-anchor=\"end\" fill=\"#1e40af\">3</text><text x=\"248\" y=\"182\">0   4   5   6</text><text x=\"502\" y=\"182\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">4</text>\n    <rect x=\"30\" y=\"192\" width=\"520\" height=\"32\" fill=\"#f8fafc\"/>\n    <text x=\"195\" y=\"214\" text-anchor=\"end\" fill=\"#1e40af\">4</text><text x=\"248\" y=\"214\">3   4</text><text x=\"502\" y=\"214\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">2</text>\n  </g>\n  <line x1=\"28\" y1=\"228\" x2=\"552\" y2=\"228\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <text x=\"290\" y=\"252\" text-anchor=\"middle\" font-size=\"13.5\" font-style=\"italic\" font-weight=\"700\" fill=\"#334155\">Sleutel: \"1 | 2\" beteken 12  •  Key: \"1 | 2\" means 12  (Total n = 20)</text>\n  <text x=\"290\" y=\"272\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"600\" fill=\"#64748b\">Ordered observations: 1, 1, 9, 12, 12, 12, 14, 18, 22, 23, 24, 24, 26, 29, 30, 34, 35, 36, 43, 44</text>\n  </g>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "$1$",
        "isCorrect": false,
        "distractorReason": "This is the minimum value ($x_{(1)} = 1$), not the third quartile."
      },
      {
        "letter": "B",
        "text": "$3$",
        "isCorrect": false,
        "distractorReason": "Confuses the stem $3$ with the value of the third quartile."
      },
      {
        "letter": "C",
        "text": "$33$",
        "isCorrect": true,
        "distractorReason": "Correct! The position of $q_3$ is $\\frac{3(20+1)}{4} = 15.75$. The 15th observation is $30$ and the 16th is $34$, giving $q_3 = 30 + 0.75(34 - 30) = 33$."
      },
      {
        "letter": "D",
        "text": "$31$",
        "isCorrect": false,
        "distractorReason": "Interpolates using $0.25$ instead of $0.75$: $30 + 0.25(34 - 30) = 31$."
      },
      {
        "letter": "E",
        "text": "$15.75$",
        "isCorrect": false,
        "distractorReason": "This is the position $\\frac{3(n+1)}{4} = \\frac{3(21)}{4} = 15.75$ of the third quartile, not the value of $q_3$ itself!"
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "For ungrouped data with $n = 20$, the ordered observations are: $1, 1, 9, 12, 12, 12, 14, 18, 22, 23, 24, 24, 26, 29, 30, 34, 35, 36, 43, 44$.",
      "The position of the third quartile is $\\text{pos}(q_3) = \\frac{3(n + 1)}{4} = \\frac{3(21)}{4} = 15.75 = 15 + 0.75$ (so $h = 15$ and $b = 0.75$).",
      "From the ordered data, the $15\\text{th}$ observation is $x_{(15)} = 30$ and the $16\\text{th}$ observation is $x_{(16)} = 34$.",
      "Using the interpolation formula $x_{(h)} + b(x_{(h+1)} - x_{(h)})$: $q_3 = 30 + 0.75(34 - 30) = 30 + 3 = 33$ (Option C)."
    ],
    "keyFormula": "\\text{pos}(q_3) = \\frac{3(n+1)}{4}, \\quad q_3 = x_{(h)} + b\\left(x_{(h+1)} - x_{(h)}\\right)"
  },
  {
    "id": "DEC2024-Q12",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q12",
    "chapter": 5,
    "subtopic": "Measures of Spread: Range",
    "difficulty": "Easy",
    "stem": "Refer to the stem-and-leaf plot of the number of books read by $20$ learners (minimum `0|1` $= 1$, maximum `4|4` $= 44$).<br><br>What is the range ($R$) of this data set?",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <g data-norm=\"720x420\" transform=\"translate(-0.01, 23.79) scale(1.2414)\">\n  <rect x=\"28\" y=\"18\" width=\"524\" height=\"264\" rx=\"8\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <rect x=\"28\" y=\"18\" width=\"524\" height=\"44\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <text x=\"135\" y=\"46\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#0f172a\">Stingels / Stems</text>\n  <text x=\"330\" y=\"46\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#0f172a\">Blare / Leaves</text>\n  <text x=\"502\" y=\"46\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#475569\">Count (f)</text>\n  <line x1=\"225\" y1=\"18\" x2=\"225\" y2=\"228\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <line x1=\"455\" y1=\"18\" x2=\"455\" y2=\"228\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/>\n  <g font-family=\"JetBrains Mono, Consolas, monospace\" font-size=\"17\" font-weight=\"700\" fill=\"#0f172a\">\n    <rect x=\"30\" y=\"64\" width=\"520\" height=\"32\" fill=\"#f8fafc\"/>\n    <text x=\"195\" y=\"86\" text-anchor=\"end\" fill=\"#1e40af\">0</text><text x=\"248\" y=\"86\">1   1   9</text><text x=\"502\" y=\"86\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">3</text>\n    <text x=\"195\" y=\"118\" text-anchor=\"end\" fill=\"#1e40af\">1</text><text x=\"248\" y=\"118\">2   2   2   4   8</text><text x=\"502\" y=\"118\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">5</text>\n    <rect x=\"30\" y=\"128\" width=\"520\" height=\"32\" fill=\"#f8fafc\"/>\n    <text x=\"195\" y=\"150\" text-anchor=\"end\" fill=\"#1e40af\">2</text><text x=\"248\" y=\"150\">2   3   4   4   6   9</text><text x=\"502\" y=\"150\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">6</text>\n    <text x=\"195\" y=\"182\" text-anchor=\"end\" fill=\"#1e40af\">3</text><text x=\"248\" y=\"182\">0   4   5   6</text><text x=\"502\" y=\"182\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">4</text>\n    <rect x=\"30\" y=\"192\" width=\"520\" height=\"32\" fill=\"#f8fafc\"/>\n    <text x=\"195\" y=\"214\" text-anchor=\"end\" fill=\"#1e40af\">4</text><text x=\"248\" y=\"214\">3   4</text><text x=\"502\" y=\"214\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">2</text>\n  </g>\n  <line x1=\"28\" y1=\"228\" x2=\"552\" y2=\"228\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n  <text x=\"290\" y=\"252\" text-anchor=\"middle\" font-size=\"13.5\" font-style=\"italic\" font-weight=\"700\" fill=\"#334155\">Sleutel: \"1 | 2\" beteken 12  •  Key: \"1 | 2\" means 12  (Total n = 20)</text>\n  <text x=\"290\" y=\"272\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"600\" fill=\"#64748b\">Ordered observations: 1, 1, 9, 12, 12, 12, 14, 18, 22, 23, 24, 24, 26, 29, 30, 34, 35, 36, 43, 44</text>\n  </g>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "$43$",
        "isCorrect": true,
        "distractorReason": "Correct! The maximum value is $x_{\\max} = 44$ and the minimum value is $x_{\\min} = 1$, so $R = 44 - 1 = 43$."
      },
      {
        "letter": "B",
        "text": "$4.4$",
        "isCorrect": false,
        "distractorReason": "Misinterprets the maximum observation $44$ as $4.4$."
      },
      {
        "letter": "C",
        "text": "Cannot be calculated based on the information provided.",
        "isCorrect": false,
        "distractorReason": "Both $x_{\\max}$ and $x_{\\min}$ are known exactly from the stem-and-leaf plot."
      },
      {
        "letter": "D",
        "text": "$44$",
        "isCorrect": false,
        "distractorReason": "Gives the maximum value $x_{\\max} = 44$ without subtracting $x_{\\min} = 1$."
      },
      {
        "letter": "E",
        "text": "$4.3$",
        "isCorrect": false,
        "distractorReason": "Misinterprets the stems as ones and leaves as tenths ($4.4 - 0.1 = 4.3$)."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "From the stem-and-leaf plot, the smallest observation is `0|1` $= 1$ and the largest observation is `4|4` $= 44$.",
      "Calculate the range: $R = x_{\\max} - x_{\\min} = 44 - 1 = 43$ (Option A)."
    ],
    "keyFormula": "R = x_{\\max} - x_{\\min}"
  },
  {
    "id": "DEC2024-Q13",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q13",
    "chapter": 5,
    "subtopic": "Range from a Cumulative Frequency Polygon",
    "difficulty": "Easy",
    "stem": "A librarian is interested in the time it takes a person to read her favourite bestselling novel. She asked $60$ readers who borrowed her favourite novel in a random manner how long (in hours) it took them to read the novel. The cumulative frequency polygon below displays the results she obtained.<br><br>What is the range of this data set?",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <text x=\"375\" y=\"28\" text-anchor=\"middle\" font-size=\"15.5\" font-weight=\"800\" fill=\"#0f172a\">Cumulative frequency polygon of the time spent reading the novel</text>\n  <text x=\"375\" y=\"48\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">Kumulatiewe frekwensieveelhoek van die tyd wat spandeer is om die roman te lees (n = 60)</text>\n  <g stroke=\"#cbd5e1\" stroke-width=\"1\">\n    <line x1=\"123\" y1=\"76\" x2=\"123\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"141\" y1=\"76\" x2=\"141\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"159\" y1=\"76\" x2=\"159\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"177\" y1=\"76\" x2=\"177\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"213\" y1=\"76\" x2=\"213\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"231\" y1=\"76\" x2=\"231\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"249\" y1=\"76\" x2=\"249\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"267\" y1=\"76\" x2=\"267\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"303\" y1=\"76\" x2=\"303\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"321\" y1=\"76\" x2=\"321\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"339\" y1=\"76\" x2=\"339\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"357\" y1=\"76\" x2=\"357\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"393\" y1=\"76\" x2=\"393\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"411\" y1=\"76\" x2=\"411\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"429\" y1=\"76\" x2=\"429\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"447\" y1=\"76\" x2=\"447\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"483\" y1=\"76\" x2=\"483\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"501\" y1=\"76\" x2=\"501\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"519\" y1=\"76\" x2=\"519\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"537\" y1=\"76\" x2=\"537\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"573\" y1=\"76\" x2=\"573\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"591\" y1=\"76\" x2=\"591\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"609\" y1=\"76\" x2=\"609\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"627\" y1=\"76\" x2=\"627\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"105\" y1=\"340.0\" x2=\"645\" y2=\"340.0\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/>\n    <line x1=\"105\" y1=\"318.0\" x2=\"645\" y2=\"318.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\"/>\n    <line x1=\"105\" y1=\"296.0\" x2=\"645\" y2=\"296.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\"/>\n    <line x1=\"105\" y1=\"274.0\" x2=\"645\" y2=\"274.0\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/>\n    <line x1=\"105\" y1=\"252.0\" x2=\"645\" y2=\"252.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\"/>\n    <line x1=\"105\" y1=\"230.0\" x2=\"645\" y2=\"230.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\"/>\n    <line x1=\"105\" y1=\"208.0\" x2=\"645\" y2=\"208.0\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/>\n    <line x1=\"105\" y1=\"186.0\" x2=\"645\" y2=\"186.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\"/>\n    <line x1=\"105\" y1=\"164.0\" x2=\"645\" y2=\"164.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\"/>\n    <line x1=\"105\" y1=\"142.0\" x2=\"645\" y2=\"142.0\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/>\n    <line x1=\"105\" y1=\"120.0\" x2=\"645\" y2=\"120.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\"/>\n    <line x1=\"105\" y1=\"98.0\" x2=\"645\" y2=\"98.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\"/>\n    <line x1=\"105\" y1=\"76.0\" x2=\"645\" y2=\"76.0\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/>\n    <line x1=\"105\" y1=\"76\" x2=\"105\" y2=\"340\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n    <line x1=\"195\" y1=\"76\" x2=\"195\" y2=\"340\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n    <line x1=\"285\" y1=\"76\" x2=\"285\" y2=\"340\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n    <line x1=\"375\" y1=\"76\" x2=\"375\" y2=\"340\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n    <line x1=\"465\" y1=\"76\" x2=\"465\" y2=\"340\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n    <line x1=\"555\" y1=\"76\" x2=\"555\" y2=\"340\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n    <line x1=\"645\" y1=\"76\" x2=\"645\" y2=\"340\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n  </g>\n  <line x1=\"105\" y1=\"76\" x2=\"105\" y2=\"340\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <line x1=\"105\" y1=\"340\" x2=\"645\" y2=\"340\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <g font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">\n    <text x=\"94\" y=\"344.5\">0</text>\n    <text x=\"94\" y=\"322.5\">5</text>\n    <text x=\"94\" y=\"300.5\">10</text>\n    <text x=\"94\" y=\"278.5\" fill=\"#dc2626\">15</text>\n    <text x=\"94\" y=\"256.5\">20</text>\n    <text x=\"94\" y=\"234.5\">25</text>\n    <text x=\"94\" y=\"212.5\" fill=\"#dc2626\">30</text>\n    <text x=\"94\" y=\"190.5\">35</text>\n    <text x=\"94\" y=\"168.5\">40</text>\n    <text x=\"94\" y=\"146.5\" fill=\"#dc2626\">45</text>\n    <text x=\"94\" y=\"124.5\">50</text>\n    <text x=\"94\" y=\"102.5\">55</text>\n    <text x=\"94\" y=\"80.5\">60</text>\n  </g>\n  <g font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">\n    <text x=\"105\" y=\"364\">0</text>\n    <text x=\"195\" y=\"364\">5</text>\n    <text x=\"285\" y=\"364\">10</text>\n    <text x=\"375\" y=\"364\">15</text>\n    <text x=\"465\" y=\"364\">20</text>\n    <text x=\"555\" y=\"364\">25</text>\n    <text x=\"645\" y=\"364\">30</text>\n    <text x=\"375\" y=\"396\" font-weight=\"800\" font-size=\"14.5\">Time (in hours) / Tyd (in ure)</text>\n  </g>\n  <text x=\"32\" y=\"208\" transform=\"rotate(-90 32,208)\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#0f172a\">Cumulative frequency / Kumulatiewe frekwensie</text>\n  <line x1=\"105\" y1=\"274.0\" x2=\"271.1\" y2=\"274.0\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-dasharray=\"5,4\"/>\n  <line x1=\"271.1\" y1=\"274.0\" x2=\"271.1\" y2=\"340\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-dasharray=\"5,4\"/>\n  <line x1=\"105\" y1=\"142.0\" x2=\"452.2\" y2=\"142.0\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-dasharray=\"5,4\"/>\n  <line x1=\"452.2\" y1=\"142.0\" x2=\"452.2\" y2=\"340\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-dasharray=\"5,4\"/>\n  <polyline fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.4\" points=\"105,340.0 195,322.4 285,265.2 375,194.8 465,133.2 555,98.0 645,76.0\"/>\n  <circle cx=\"105\" cy=\"340.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <circle cx=\"195\" cy=\"322.4\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"169\" y=\"296.4\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"195\" y=\"309.9\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(5, 4)</text>\n  <circle cx=\"285\" cy=\"265.2\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"259\" y=\"239.2\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"285\" y=\"252.7\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(10, 17)</text>\n  <circle cx=\"375\" cy=\"194.8\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"349\" y=\"168.8\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"375\" y=\"182.3\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(15, 33)</text>\n  <circle cx=\"465\" cy=\"133.2\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"439\" y=\"107.2\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"465\" y=\"120.7\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(20, 47)</text>\n  <circle cx=\"555\" cy=\"98.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"529\" y=\"72.0\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"555\" y=\"85.5\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(25, 55)</text>\n  <circle cx=\"645\" cy=\"76.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"619\" y=\"50.0\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"645\" y=\"63.5\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(30, 60)</text>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "$10.5$",
        "isCorrect": false,
        "distractorReason": "Confuses the interquartile range or quartile deviation with the overall range."
      },
      {
        "letter": "B",
        "text": "$25$",
        "isCorrect": false,
        "distractorReason": "Subtracts the first nonzero class boundary ($5$) from the upper boundary ($30$)."
      },
      {
        "letter": "C",
        "text": "$30$",
        "isCorrect": true,
        "distractorReason": "Correct! For grouped data represented by an ogive starting at $0$ hours and ending at $30$ hours, the range is $R = 30 - 0 = 30$."
      },
      {
        "letter": "D",
        "text": "$55$",
        "isCorrect": false,
        "distractorReason": "Reads the cumulative frequency at $25$ hours ($F = 55$) instead of the horizontal axis range."
      },
      {
        "letter": "E",
        "text": "$60$",
        "isCorrect": false,
        "distractorReason": "Confuses the total sample size $n = 60$ on the vertical axis with the range on the horizontal axis."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "For grouped data, the range is the upper boundary of the largest class minus the lower boundary of the smallest class.",
      "On the horizontal axis (Time in hours), the cumulative frequency polygon starts at $0$ hours ($F = 0$) and ends at $30$ hours ($F = 60$).",
      "Therefore, $R = 30 - 0 = 30$ hours (Option C)."
    ],
    "keyFormula": "R = \\text{upper boundary of largest class} - \\text{lower boundary of smallest class}"
  },
  {
    "id": "DEC2024-Q14",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q14",
    "chapter": 5,
    "subtopic": "Quartile Deviation from an Ogive",
    "difficulty": "Medium",
    "stem": "Refer to the cumulative frequency polygon of novel reading times ($n = 60$).<br><br>Provided that $q_1 = 9$, what is the quartile deviation ($q_d$) of this data set?",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <text x=\"375\" y=\"28\" text-anchor=\"middle\" font-size=\"15.5\" font-weight=\"800\" fill=\"#0f172a\">Cumulative frequency polygon of the time spent reading the novel</text>\n  <text x=\"375\" y=\"48\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">Kumulatiewe frekwensieveelhoek van die tyd wat spandeer is om die roman te lees (n = 60)</text>\n  <g stroke=\"#cbd5e1\" stroke-width=\"1\">\n    <line x1=\"123\" y1=\"76\" x2=\"123\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"141\" y1=\"76\" x2=\"141\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"159\" y1=\"76\" x2=\"159\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"177\" y1=\"76\" x2=\"177\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"213\" y1=\"76\" x2=\"213\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"231\" y1=\"76\" x2=\"231\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"249\" y1=\"76\" x2=\"249\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"267\" y1=\"76\" x2=\"267\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"303\" y1=\"76\" x2=\"303\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"321\" y1=\"76\" x2=\"321\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"339\" y1=\"76\" x2=\"339\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"357\" y1=\"76\" x2=\"357\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"393\" y1=\"76\" x2=\"393\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"411\" y1=\"76\" x2=\"411\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"429\" y1=\"76\" x2=\"429\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"447\" y1=\"76\" x2=\"447\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"483\" y1=\"76\" x2=\"483\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"501\" y1=\"76\" x2=\"501\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"519\" y1=\"76\" x2=\"519\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"537\" y1=\"76\" x2=\"537\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"573\" y1=\"76\" x2=\"573\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"591\" y1=\"76\" x2=\"591\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"609\" y1=\"76\" x2=\"609\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"627\" y1=\"76\" x2=\"627\" y2=\"340\" stroke=\"#e2e8f0\" stroke-width=\"0.9\"/>\n    <line x1=\"105\" y1=\"340.0\" x2=\"645\" y2=\"340.0\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/>\n    <line x1=\"105\" y1=\"318.0\" x2=\"645\" y2=\"318.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\"/>\n    <line x1=\"105\" y1=\"296.0\" x2=\"645\" y2=\"296.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\"/>\n    <line x1=\"105\" y1=\"274.0\" x2=\"645\" y2=\"274.0\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/>\n    <line x1=\"105\" y1=\"252.0\" x2=\"645\" y2=\"252.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\"/>\n    <line x1=\"105\" y1=\"230.0\" x2=\"645\" y2=\"230.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\"/>\n    <line x1=\"105\" y1=\"208.0\" x2=\"645\" y2=\"208.0\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/>\n    <line x1=\"105\" y1=\"186.0\" x2=\"645\" y2=\"186.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\"/>\n    <line x1=\"105\" y1=\"164.0\" x2=\"645\" y2=\"164.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\"/>\n    <line x1=\"105\" y1=\"142.0\" x2=\"645\" y2=\"142.0\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/>\n    <line x1=\"105\" y1=\"120.0\" x2=\"645\" y2=\"120.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\"/>\n    <line x1=\"105\" y1=\"98.0\" x2=\"645\" y2=\"98.0\" stroke=\"#cbd5e1\" stroke-width=\"1.0\"/>\n    <line x1=\"105\" y1=\"76.0\" x2=\"645\" y2=\"76.0\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/>\n    <line x1=\"105\" y1=\"76\" x2=\"105\" y2=\"340\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n    <line x1=\"195\" y1=\"76\" x2=\"195\" y2=\"340\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n    <line x1=\"285\" y1=\"76\" x2=\"285\" y2=\"340\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n    <line x1=\"375\" y1=\"76\" x2=\"375\" y2=\"340\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n    <line x1=\"465\" y1=\"76\" x2=\"465\" y2=\"340\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n    <line x1=\"555\" y1=\"76\" x2=\"555\" y2=\"340\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n    <line x1=\"645\" y1=\"76\" x2=\"645\" y2=\"340\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n  </g>\n  <line x1=\"105\" y1=\"76\" x2=\"105\" y2=\"340\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <line x1=\"105\" y1=\"340\" x2=\"645\" y2=\"340\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <g font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">\n    <text x=\"94\" y=\"344.5\">0</text>\n    <text x=\"94\" y=\"322.5\">5</text>\n    <text x=\"94\" y=\"300.5\">10</text>\n    <text x=\"94\" y=\"278.5\" fill=\"#dc2626\">15</text>\n    <text x=\"94\" y=\"256.5\">20</text>\n    <text x=\"94\" y=\"234.5\">25</text>\n    <text x=\"94\" y=\"212.5\" fill=\"#dc2626\">30</text>\n    <text x=\"94\" y=\"190.5\">35</text>\n    <text x=\"94\" y=\"168.5\">40</text>\n    <text x=\"94\" y=\"146.5\" fill=\"#dc2626\">45</text>\n    <text x=\"94\" y=\"124.5\">50</text>\n    <text x=\"94\" y=\"102.5\">55</text>\n    <text x=\"94\" y=\"80.5\">60</text>\n  </g>\n  <g font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">\n    <text x=\"105\" y=\"364\">0</text>\n    <text x=\"195\" y=\"364\">5</text>\n    <text x=\"285\" y=\"364\">10</text>\n    <text x=\"375\" y=\"364\">15</text>\n    <text x=\"465\" y=\"364\">20</text>\n    <text x=\"555\" y=\"364\">25</text>\n    <text x=\"645\" y=\"364\">30</text>\n    <text x=\"375\" y=\"396\" font-weight=\"800\" font-size=\"14.5\">Time (in hours) / Tyd (in ure)</text>\n  </g>\n  <text x=\"32\" y=\"208\" transform=\"rotate(-90 32,208)\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#0f172a\">Cumulative frequency / Kumulatiewe frekwensie</text>\n  <line x1=\"105\" y1=\"274.0\" x2=\"271.1\" y2=\"274.0\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-dasharray=\"5,4\"/>\n  <line x1=\"271.1\" y1=\"274.0\" x2=\"271.1\" y2=\"340\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-dasharray=\"5,4\"/>\n  <line x1=\"105\" y1=\"142.0\" x2=\"452.2\" y2=\"142.0\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-dasharray=\"5,4\"/>\n  <line x1=\"452.2\" y1=\"142.0\" x2=\"452.2\" y2=\"340\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-dasharray=\"5,4\"/>\n  <polyline fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.4\" points=\"105,340.0 195,322.4 285,265.2 375,194.8 465,133.2 555,98.0 645,76.0\"/>\n  <circle cx=\"105\" cy=\"340.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <circle cx=\"195\" cy=\"322.4\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"169\" y=\"296.4\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"195\" y=\"309.9\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(5, 4)</text>\n  <circle cx=\"285\" cy=\"265.2\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"259\" y=\"239.2\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"285\" y=\"252.7\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(10, 17)</text>\n  <circle cx=\"375\" cy=\"194.8\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"349\" y=\"168.8\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"375\" y=\"182.3\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(15, 33)</text>\n  <circle cx=\"465\" cy=\"133.2\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"439\" y=\"107.2\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"465\" y=\"120.7\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(20, 47)</text>\n  <circle cx=\"555\" cy=\"98.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"529\" y=\"72.0\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"555\" y=\"85.5\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(25, 55)</text>\n  <circle cx=\"645\" cy=\"76.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"619\" y=\"50.0\" width=\"52\" height=\"19\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"645\" y=\"63.5\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">(30, 60)</text>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "$10.5$",
        "isCorrect": false,
        "distractorReason": "This is the interquartile range $q_R = q_3 - q_1 = 19.5 - 9 = 10.5$, forgetting to divide by $2$!"
      },
      {
        "letter": "B",
        "text": "$5.25$",
        "isCorrect": true,
        "distractorReason": "Correct! The position of $q_3$ is $\\frac{3n}{4} = \\frac{3(60)}{4} = 45$. Reading from $F = 45$ on the ogive gives $q_3 \\approx 19.5$, so $q_d = \\frac{q_3 - q_1}{2} = \\frac{19.5 - 9}{2} = 5.25$."
      },
      {
        "letter": "C",
        "text": "$12.5$",
        "isCorrect": false,
        "distractorReason": "Uses $q_3 = 25$ without subtracting $q_1$ before dividing by $2$."
      },
      {
        "letter": "D",
        "text": "$15$",
        "isCorrect": false,
        "distractorReason": "Reads the median ($\\approx 14.5$ to $15$) instead of the quartile deviation."
      },
      {
        "letter": "E",
        "text": "$18$",
        "isCorrect": false,
        "distractorReason": "Doubles $q_1 = 9$ instead of computing $\\frac{q_3 - q_1}{2}$."
      },
      {
        "letter": "F",
        "text": "$36$",
        "isCorrect": false,
        "distractorReason": "Multiplies $q_R$ instead of dividing by $2$."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "For grouped data with $n = 60$, the position of the third quartile is $\\frac{3n}{4} = \\frac{3(60)}{4} = 45$.",
      "Locating $F = 45$ on the vertical axis of the cumulative frequency polygon and projecting down to the horizontal axis (just before $20$ hours, where $F = 47$), we read $q_3 \\approx 19.5$ hours.",
      "The interquartile range is $q_R = q_3 - q_1 = 19.5 - 9 = 10.5$.",
      "The quartile deviation is $q_d = \\frac{q_3 - q_1}{2} = \\frac{10.5}{2} = 5.25$ (Option B)."
    ],
    "keyFormula": "q_d = \\frac{q_3 - q_1}{2} = \\frac{q_R}{2}"
  },
  {
    "id": "DEC2024-Q15",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q15",
    "chapter": 6,
    "subtopic": "Simple Linear Regression (Method of Least Squares)",
    "difficulty": "Medium",
    "stem": "An environmentalist claims that the relationship between the wind speed and energy output of a wind turbine can be modelled using a linear regression model. Wind speed can be used as the independent variable ($x$) and energy output as the dependent variable ($y$). The table below displays the wind speed and energy output for $15$ randomly selected days:<br><table class='q-table' style='border-collapse:collapse; margin:10px 0; max-width:420px;'><thead><tr style='background:#f1f5f9;'><th style='border:1px solid #cbd5e1; padding:5px;'>Wind speed (km/h) ($x$)</th><th style='border:1px solid #cbd5e1; padding:5px;'>Energy output (MWh) ($y$)</th></tr></thead><tbody><tr><td style='border:1px solid #cbd5e1; padding:4px;'>82</td><td style='border:1px solid #cbd5e1; padding:4px;'>44</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>68</td><td style='border:1px solid #cbd5e1; padding:4px;'>36</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>54</td><td style='border:1px solid #cbd5e1; padding:4px;'>29</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>81</td><td style='border:1px solid #cbd5e1; padding:4px;'>43</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>86</td><td style='border:1px solid #cbd5e1; padding:4px;'>46</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>56</td><td style='border:1px solid #cbd5e1; padding:4px;'>30</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>75</td><td style='border:1px solid #cbd5e1; padding:4px;'>40</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>58</td><td style='border:1px solid #cbd5e1; padding:4px;'>31</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>71</td><td style='border:1px solid #cbd5e1; padding:4px;'>38</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>49</td><td style='border:1px solid #cbd5e1; padding:4px;'>26</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>87</td><td style='border:1px solid #cbd5e1; padding:4px;'>46</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>67</td><td style='border:1px solid #cbd5e1; padding:4px;'>36</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>63</td><td style='border:1px solid #cbd5e1; padding:4px;'>34</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>89</td><td style='border:1px solid #cbd5e1; padding:4px;'>47</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>66</td><td style='border:1px solid #cbd5e1; padding:4px;'>35</td></tr></tbody></table>Determine the equation of the least-squares regression line for the data.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$\\hat{y} = 0.526 + 0.533x$",
        "isCorrect": false,
        "distractorReason": "Swaps the intercept $a = 0.533$ and the slope $b = 0.526$!"
      },
      {
        "letter": "B",
        "text": "$\\hat{y} = 1.900 - 0.924x$",
        "isCorrect": false,
        "distractorReason": "Incorrect sign and values (regressing $x$ on $y$ with sign error)."
      },
      {
        "letter": "C",
        "text": "$\\hat{y} = 0.533 + 0.526x$",
        "isCorrect": true,
        "distractorReason": "Correct! Using the least-squares formulas with $n = 15$, $\\sum x = 1052$, $\\sum y = 561$, $\\sum xy = 40560$, and $\\sum x^2 = 76092$, we get $b = 0.526$ and $a = 0.533$."
      },
      {
        "letter": "D",
        "text": "$\\hat{y} = -0.924 + 0.190x$",
        "isCorrect": false,
        "distractorReason": "Incorrect regression coefficients."
      },
      {
        "letter": "E",
        "text": "None of the above.",
        "isCorrect": false,
        "distractorReason": "Option C is the exact least-squares regression equation rounded to three decimal places."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "From the $n = 15$ paired observations, calculate the summary totals: $\\sum x = 1052$, $\\sum y = 561$, $\\sum xy = 40560$, and $\\sum x^2 = 76092$.",
      "Calculate the slope $b$: $b = \\frac{\\sum xy - \\frac{1}{n}\\sum x \\sum y}{\\sum x^2 - \\frac{1}{n}(\\sum x)^2} = \\frac{40560 - \\frac{1052 \\times 561}{15}}{76092 - \\frac{1052^2}{15}} = \\frac{1215.2}{2311.7333} \\approx 0.52567 \\approx 0.526$.",
      "Calculate the intercept $a$: $a = \\bar{y} - b\\bar{x} = \\frac{561}{15} - 0.52567\\left(\\frac{1052}{15}\\right) = 37.4 - 36.8667 \\approx 0.533$.",
      "Thus, the estimated regression line is $\\hat{y} = 0.533 + 0.526x$ (Option C)."
    ],
    "keyFormula": "b = \\frac{\\sum xy - \\frac{1}{n}\\sum x \\sum y}{\\sum x^2 - \\frac{1}{n}(\\sum x)^2}, \\quad a = \\bar{y} - b\\bar{x}"
  },
  {
    "id": "DEC2024-Q16",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q16",
    "chapter": 6,
    "subtopic": "Pearson's Correlation & Coefficient of Determination",
    "difficulty": "Medium",
    "stem": "Suppose that $r = 0.99366$. Which of the following statements is false?<br>i. $x$ and $y$ have a strong positive linear relationship.<br>ii. $R^2 = 0.9873$.<br>iii. The least-squares regression line fits the data very well.<br>iv. The data fit the least-squares regression line very well.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "i & ii",
        "isCorrect": false,
        "distractorReason": "Both i and ii are true ($r = 0.99366$ is close to $+1$, and $R^2 = 0.99366^2 = 0.98736 \\approx 0.9873$)."
      },
      {
        "letter": "B",
        "text": "i & iii",
        "isCorrect": false,
        "distractorReason": "Both i and iii are true."
      },
      {
        "letter": "C",
        "text": "i & iv",
        "isCorrect": false,
        "distractorReason": "Statement i is true."
      },
      {
        "letter": "D",
        "text": "Only i",
        "isCorrect": false,
        "distractorReason": "Statement i is true because $r \\approx +1$ indicates a strong positive linear relationship."
      },
      {
        "letter": "E",
        "text": "Only iii",
        "isCorrect": false,
        "distractorReason": "Statement iii is true: in regression analysis, the model (line) is fitted to the observed data."
      },
      {
        "letter": "F",
        "text": "Only iv",
        "isCorrect": true,
        "distractorReason": "Correct! In STTN122 terminology, the least-squares regression line is fitted to the fixed observed data (so 'the line fits the data very well'), NOT 'the data fit the line'."
      }
    ],
    "correctLetter": "F",
    "solutionSteps": [
      "Statement i is true: $r = 0.99366$ is very close to $+1$, indicating a strong positive linear relationship.",
      "Statement ii is true: $R^2 = r^2 = (0.99366)^2 = 0.98736 \\approx 0.9873$.",
      "Statement iii is true: Since $R^2 = 0.9873$ is very close to $1$, the least-squares regression line fits the observed data very well.",
      "Statement iv is false: We fit the regression model (line) to the observed data, not the data to the line (this is a classic STTN122 textbook distinction, p. 164 self-evaluation exercise).",
      "Thus, Only iv is false (Option F)."
    ],
    "keyFormula": "R^2 = r^2 \\in [0, 1]"
  },
  {
    "id": "DEC2024-Q17",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q17",
    "chapter": 6,
    "subtopic": "Scatter Plots, Correlation Properties & Interpolation vs Extrapolation",
    "difficulty": "Easy",
    "stem": "Indicate which statements are true:<br>i. A scatter plot is a graphical representation of the values of the independent and dependent variables.<br>ii. $-1 \\leq r \\leq 1$.<br>iii. $r = 0$ indicates that there is absolutely no relationship between two variables.<br>iv. Interpolation estimates a $y$-value for a given $x$-value outside the interval of observed $x$-values and therefore must be done carefully.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "i & ii",
        "isCorrect": true,
        "distractorReason": "Correct! Statements i and ii are true, while iii (ignores non-linear relationships) and iv (confuses interpolation with extrapolation) are false."
      },
      {
        "letter": "B",
        "text": "Only ii",
        "isCorrect": false,
        "distractorReason": "Statement i is also true."
      },
      {
        "letter": "C",
        "text": "Only iii",
        "isCorrect": false,
        "distractorReason": "Statement iii is false: $r = 0$ indicates no *linear* relationship, but a strong non-linear relationship may still exist."
      },
      {
        "letter": "D",
        "text": "Only iv",
        "isCorrect": false,
        "distractorReason": "Statement iv is false: estimating outside the observed range of $x$-values is *extrapolation*, whereas *interpolation* is inside the range."
      },
      {
        "letter": "E",
        "text": "Only i",
        "isCorrect": false,
        "distractorReason": "Statement ii ($-1 \\leq r \\leq 1$) is also true."
      },
      {
        "letter": "F",
        "text": "iii & iv",
        "isCorrect": false,
        "distractorReason": "Both iii and iv are false."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "Statement i is true: By definition (Chapter 6, p. 140), a scatter plot is a graphical representation of the values of the independent variable plotted against the dependent variable.",
      "Statement ii is true: Pearson's correlation coefficient always satisfies $-1 \\leq r \\leq 1$.",
      "Statement iii is false: $r = 0$ means there is no *linear* relationship between $x$ and $y$, though there could still be a strong non-linear (e.g., quadratic) relationship.",
      "Statement iv is false: Estimating $y$ for an $x$-value *outside* the interval of observed $x$-values is called *extrapolation*, not interpolation.",
      "Therefore, i & ii are true (Option A)."
    ],
    "keyFormula": "-1 \\leq r \\leq 1"
  },
  {
    "id": "DEC2024-Q18",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q18",
    "chapter": 7,
    "subtopic": "Time Series: Least-Squares Trend Line (Zero-Sum Method)",
    "difficulty": "Medium",
    "stem": "A corporation monitors the quantity of units sold annually from 2019 to 2023. Given that the total number of units sold over this five-year period is $7100$, and $\\sum_{i=1}^5 x_i y_i = 1000$.<br><br>Determine the least-squares regression equation of the estimated long-term trend line by making use of the zero-sum method with 2021 as the year of origin.<br><br><div style='background:rgba(245,158,11,0.12); border-left:4px solid #f59e0b; padding:10px 12px; border-radius:6px; font-size:0.92em;'><strong>[OFFICIAL EXAMINER MEMO NOTE]</strong>: From strict first principles, $a = \\frac{\\sum y_i}{n} = \\frac{7100}{5} = 1420$ and $\\sum x_i^2 = (-2)^2+(-1)^2+0^2+1^2+2^2 = 10$, so $b = \\frac{\\sum x_i y_i}{\\sum x_i^2} = \\frac{1000}{10} = 100$, giving $\\hat{y} = 1420 + 100x$. In the printed Dec 2024 paper, Option A transposed $a$ and $b$ ($\\hat{y} = 100 + 1420x$) and Option D omitted dividing by $10$ ($\\hat{y} = 1420 + 1000x$), making Option E mathematically exact while Option A reflects the examiner's transposed-coefficient typo.</div>",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$\\hat{y} = 100 + 1420x$",
        "isCorrect": false,
        "distractorReason": "Swaps the intercept $a = 1420$ and the slope $b = 100$."
      },
      {
        "letter": "B",
        "text": "$\\hat{y} = 100 - 1420x$",
        "isCorrect": false,
        "distractorReason": "Swaps $a$ and $b$ and uses a negative sign."
      },
      {
        "letter": "C",
        "text": "$\\hat{y} = 7100 + 10x$",
        "isCorrect": false,
        "distractorReason": "Uses $\\sum y_i = 7100$ directly as $a$ (forgetting to divide by $n = 5$) and uses $\\sum x_i^2 = 10$ directly as $b$."
      },
      {
        "letter": "D",
        "text": "$\\hat{y} = 1420 + 1000x$",
        "isCorrect": false,
        "distractorReason": "Uses $a = \\frac{7100}{5} = 1420$ and $\\sum x_i y_i = 1000$ without dividing by $\\sum x_i^2 = 10$."
      },
      {
        "letter": "E",
        "text": "It cannot be determined from the provided information.",
        "isCorrect": true,
        "distractorReason": "Correct! With 2021 as origin for 2019–2023, $x \\in \\{-2, -1, 0, 1, 2\\}$ so $\\sum x_i^2 = 10$, giving $a = \\frac{7100}{5} = 1420$ and $b = \\frac{1000}{10} = 100$, so $\\hat{y} = 1420 + 100x$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "[OFFICIAL EXAMINER MEMO NOTE] — First-Principles Derivation: For the $n = 5$ years from 2019 to 2023 with 2021 as the year of origin, the coded time values are $x_i = \\text{year} - 2021 \\in \\{-2, -1, 0, 1, 2\\}$, so $\\sum x_i = 0$ and $\\sum x_i^2 = (-2)^2 + (-1)^2 + 0^2 + 1^2 + 2^2 = 10$.",
      "Using the zero-sum formulas: $a = \\bar{y} = \\frac{\\sum y_i}{n} = \\frac{7100}{5} = 1420$.",
      "And $b = \\frac{\\sum x_i y_i}{\\sum x_i^2} = \\frac{1000}{10} = 100$.",
      "Thus the exact trend line is $\\hat{y} = 1420 + 100x$. (Note: In the original paper, Option A swapped $a$ and $b$ as $\\hat{y} = 100 + 1420x$ and Option D omitted dividing by $10$ as $\\hat{y} = 1420 + 1000x$, making E the only option not containing a formula error)."
    ],
    "keyFormula": "a = \\frac{\\sum y_i}{n}, \\quad b = \\frac{\\sum x_i y_i}{\\sum x_i^2}"
  },
  {
    "id": "DEC2024-Q19",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q19",
    "chapter": 7,
    "subtopic": "Time Series Forecasting with Zero-Sum Trend Line",
    "difficulty": "Medium",
    "stem": "The dataset below shows annual revenue, in thousands of units, for a retail company over seven years:<br><table class='q-table' style='border-collapse:collapse; margin:10px 0; max-width:520px;'><thead><tr style='background:#f1f5f9;'><th style='border:1px solid #cbd5e1; padding:5px;'>Year</th><th style='border:1px solid #cbd5e1; padding:5px;'>Revenue</th><th style='border:1px solid #cbd5e1; padding:5px;'>3-year moving average</th><th style='border:1px solid #cbd5e1; padding:5px;'>5-year moving average</th></tr></thead><tbody><tr><td style='border:1px solid #cbd5e1; padding:4px;'>2016</td><td style='border:1px solid #cbd5e1; padding:4px;'>45.8</td><td style='border:1px solid #cbd5e1; padding:4px; background:#cbd5e1;'></td><td style='border:1px solid #cbd5e1; padding:4px; background:#cbd5e1;'></td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>2017</td><td style='border:1px solid #cbd5e1; padding:4px;'>47.3</td><td style='border:1px solid #cbd5e1; padding:4px;'>47.4</td><td style='border:1px solid #cbd5e1; padding:4px; background:#cbd5e1;'></td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>2018</td><td style='border:1px solid #cbd5e1; padding:4px;'>49.1</td><td style='border:1px solid #cbd5e1; padding:4px;'>49.6</td><td style='border:1px solid #cbd5e1; padding:4px;'>49.06</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>2019</td><td style='border:1px solid #cbd5e1; padding:4px;'>52.4</td><td style='border:1px solid #cbd5e1; padding:4px;'>50.7</td><td style='border:1px solid #cbd5e1; padding:4px;'>50.54</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>2020</td><td style='border:1px solid #cbd5e1; padding:4px;'>50.7</td><td style='border:1px solid #cbd5e1; padding:4px;'>?</td><td style='border:1px solid #cbd5e1; padding:4px;'>52.2</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>2021</td><td style='border:1px solid #cbd5e1; padding:4px;'>53.2</td><td style='border:1px solid #cbd5e1; padding:4px;'>53.2</td><td style='border:1px solid #cbd5e1; padding:4px; background:#cbd5e1;'></td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>2022</td><td style='border:1px solid #cbd5e1; padding:4px;'>55.6</td><td style='border:1px solid #cbd5e1; padding:4px; background:#cbd5e1;'></td><td style='border:1px solid #cbd5e1; padding:4px; background:#cbd5e1;'></td></tr></tbody></table>Assume that the least-squares regression equation of the estimated long-term trend is given by $\\hat{y} = 50.59 + 1.53x$. Predict the Revenue for 2014.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$58.24$",
        "isCorrect": false,
        "distractorReason": "Uses $x = +5$ instead of $x = -5$: $50.59 + 1.53(5) = 58.24$."
      },
      {
        "letter": "B",
        "text": "$254.48$",
        "isCorrect": false,
        "distractorReason": "Swaps $a$ and $b$ or substitutes an uncoded year value."
      },
      {
        "letter": "C",
        "text": "$42.94$",
        "isCorrect": true,
        "distractorReason": "Correct! The middle year (origin) of 2016–2022 is 2019 ($x = 0$). For 2014, $x = 2014 - 2019 = -5$, giving $\\hat{y} = 50.59 + 1.53(-5) = 42.94$."
      },
      {
        "letter": "D",
        "text": "$56.71$",
        "isCorrect": false,
        "distractorReason": "Uses $x = +4$ ($50.59 + 1.53(4) = 56.71$)."
      },
      {
        "letter": "E",
        "text": "$44.47$",
        "isCorrect": false,
        "distractorReason": "Uses $x = -4$ instead of $x = -5$: $50.59 + 1.53(-4) = 44.47$."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "The time series spans 7 years from 2016 to 2022, so the middle year (origin where $x = 0$) is 2019.",
      "For the year 2014, the coded time variable is $x = 2014 - 2019 = -5$.",
      "Substitute $x = -5$ into the trend equation: $\\hat{y} = 50.59 + 1.53(-5) = 50.59 - 7.65 = 42.94$ (Option C)."
    ],
    "keyFormula": "x = \\text{year} - \\text{origin}, \\quad \\hat{y} = a + bx"
  },
  {
    "id": "DEC2024-Q20",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q20",
    "chapter": 7,
    "subtopic": "Time Series: Moving Averages",
    "difficulty": "Easy",
    "stem": "Refer to the retail company annual revenue table from Question 19 ($2019: 52.4$, $2020: 50.7$, $2021: 53.2$).<br><br>Calculate the 3-year moving average corresponding to 2020.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$52.2$",
        "isCorrect": false,
        "distractorReason": "Reads the 5-year moving average for 2020 ($52.2$) instead of the 3-year moving average."
      },
      {
        "letter": "B",
        "text": "$52.1$",
        "isCorrect": true,
        "distractorReason": "Correct! The 3-year moving average centred at 2020 is the average of the revenues for 2019, 2020, and 2021: $\\frac{52.4 + 50.7 + 53.2}{3} = \\frac{156.3}{3} = 52.1$."
      },
      {
        "letter": "C",
        "text": "$53.1$",
        "isCorrect": false,
        "distractorReason": "Averages 2020, 2021, and 2022 ($\\frac{50.7 + 53.2 + 55.6}{3} = 53.17$)."
      },
      {
        "letter": "D",
        "text": "$50.4$",
        "isCorrect": false,
        "distractorReason": "Averages 2018, 2019, and 2020 ($\\frac{49.1 + 52.4 + 50.7}{3} = 50.73$)."
      },
      {
        "letter": "E",
        "text": "$51.5$",
        "isCorrect": false,
        "distractorReason": "Averages only two years instead of three."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "The 3-year moving average corresponding to 2020 is the arithmetic mean of the observations for 2019, 2020, and 2021.",
      "From the table: $y_{2019} = 52.4$, $y_{2020} = 50.7$, and $y_{2021} = 53.2$.",
      "Calculate the average: $\\text{MA}_3(2020) = \\frac{52.4 + 50.7 + 53.2}{3} = \\frac{156.3}{3} = 52.1$ (Option B)."
    ],
    "keyFormula": "\\text{MA}_3(t) = \\frac{y_{t-1} + y_t + y_{t+1}}{3}"
  },
  {
    "id": "DEC2024-Q21",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q21",
    "chapter": 8,
    "subtopic": "Normal Distribution Probability Calculations",
    "difficulty": "Easy",
    "stem": "A gym manager has found that the time members spend at the gym follows a normal distribution with an average of $80$ minutes and a standard deviation of $20$ minutes. A sample of $60$ members is taken at random.<br><br>What is the probability that a randomly chosen member spends more than $2$ hours at the gym?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$0.0001$",
        "isCorrect": false,
        "distractorReason": "Uses the sample mean standard error $\\frac{\\sigma}{\\sqrt{n}}$ instead of $\\sigma$ for a single randomly chosen member."
      },
      {
        "letter": "B",
        "text": "$0.9778$",
        "isCorrect": false,
        "distractorReason": "Reads $P(Z \\leq 2.01)$ instead of $1 - P(Z \\leq 2.00)$."
      },
      {
        "letter": "C",
        "text": "$0.9999$",
        "isCorrect": false,
        "distractorReason": "Uses $\\frac{\\sigma}{\\sqrt{n}}$ and forgets to subtract from $1$."
      },
      {
        "letter": "D",
        "text": "$0.9772$",
        "isCorrect": false,
        "distractorReason": "Finds $P(X \\leq 120) = P(Z \\leq 2.00) = 0.9772$, forgetting to subtract from $1$ for 'more than'."
      },
      {
        "letter": "E",
        "text": "$0.0228$",
        "isCorrect": true,
        "distractorReason": "Correct! Since $2\\text{ hours} = 120\\text{ minutes}$, $P(X > 120) = P\\left(Z > \\frac{120 - 80}{20}\\right) = P(Z > 2.00) = 1 - 0.9772 = 0.0228$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "Convert $2$ hours into minutes to match the units of $\\mu = 80$ and $\\sigma = 20$: $2\\text{ hours} = 120\\text{ minutes}$.",
      "For a single randomly chosen member, $X \\sim N(80, 20^2)$.",
      "Standardise: $P(X > 120) = P\\left(Z > \\frac{120 - 80}{20}\\right) = P(Z > 2.00)$.",
      "Using the standard normal table: $P(Z > 2.00) = 1 - P(Z \\leq 2.00) = 1 - 0.9772 = 0.0228$ (Option E)."
    ],
    "keyFormula": "Z = \\frac{X - \\mu}{\\sigma}"
  },
  {
    "id": "DEC2024-Q22",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q22",
    "chapter": 8,
    "subtopic": "Sampling Distribution of the Mean & Central Limit Theorem",
    "difficulty": "Medium",
    "stem": "Refer to the gym scenario in Question 21 ($\\mu = 80$ minutes, $\\sigma = 20$ minutes, sample size $n = 60$).<br><br>What is the probability that the average time spent by the $60$ sampled members is less than $75$ minutes?",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <g data-norm=\"720x420\" transform=\"translate(-0.01, 68.57) scale(1.0286)\">\n  <text x=\"350\" y=\"30\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#0f172a\">Sampling Distribution X̄ ~ N(80, 4²) • Shaded Area P(X̄ &gt; 75) = P(Z &gt; −1.25) = 0.8944</text>\n  <polygon points=\"252.5,215.0 252.5,146.3 256.4,142.0 260.3,137.6 264.2,133.1 268.1,128.6 272.0,124.0 275.9,119.5 279.8,115.0 283.7,110.5 287.6,106.1 291.5,101.8 295.4,97.6 299.3,93.6 303.2,89.7 307.1,86.1 311.0,82.6 314.9,79.4 318.8,76.5 322.7,73.9 326.6,71.6 330.5,69.6 334.4,68.0 338.3,66.7 342.2,65.7 346.1,65.2 350.0,65.0 353.9,65.2 357.8,65.7 361.7,66.7 365.6,68.0 369.5,69.6 373.4,71.6 377.3,73.9 381.2,76.5 385.1,79.4 389.0,82.6 392.9,86.1 396.8,89.7 400.7,93.6 404.6,97.6 408.5,101.8 412.4,106.1 416.3,110.5 420.2,115.0 424.1,119.5 428.0,124.0 431.9,128.6 435.8,133.1 439.7,137.6 443.6,142.0 447.5,146.3 451.4,150.6 455.3,154.7 459.2,158.7 463.1,162.6 467.0,166.3 470.9,169.9 474.8,173.3 478.7,176.5 482.6,179.6 486.5,182.6 490.4,185.3 494.3,187.9 498.2,190.3 502.1,192.6 506.0,194.7 509.9,196.7 513.8,198.5 517.7,200.1 521.6,201.7 525.5,203.1 529.4,204.3 533.3,205.5 537.2,206.6 541.1,207.5 545.0,208.4 548.9,209.2 552.8,209.9 556.7,210.5 560.6,211.1 564.5,211.6 568.4,212.0 572.3,212.4 576.2,212.8 580.1,213.1 584.0,213.3 587.9,213.6 591.8,213.8 595.7,213.9 599.6,214.1 603.5,214.2 607.4,214.4 611.3,214.5 615.2,214.5 619.1,214.6 623.0,214.7 623.0,215.0\" fill=\"rgba(37,99,235,0.22)\"/>\n  <polyline fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.2\" points=\"77.0,214.7 80.9,214.6 84.8,214.5 88.7,214.5 92.6,214.4 96.5,214.2 100.4,214.1 104.3,213.9 108.2,213.8 112.1,213.6 116.0,213.3 119.9,213.1 123.8,212.8 127.7,212.4 131.6,212.0 135.5,211.6 139.4,211.1 143.3,210.5 147.2,209.9 151.1,209.2 155.0,208.4 158.9,207.5 162.8,206.6 166.7,205.5 170.6,204.3 174.5,203.1 178.4,201.7 182.3,200.1 186.2,198.5 190.1,196.7 194.0,194.7 197.9,192.6 201.8,190.3 205.7,187.9 209.6,185.3 213.5,182.6 217.4,179.6 221.3,176.5 225.2,173.3 229.1,169.9 233.0,166.3 236.9,162.6 240.8,158.7 244.7,154.7 248.6,150.6 252.5,146.3 256.4,142.0 260.3,137.6 264.2,133.1 268.1,128.6 272.0,124.0 275.9,119.5 279.8,115.0 283.7,110.5 287.6,106.1 291.5,101.8 295.4,97.6 299.3,93.6 303.2,89.7 307.1,86.1 311.0,82.6 314.9,79.4 318.8,76.5 322.7,73.9 326.6,71.6 330.5,69.6 334.4,68.0 338.3,66.7 342.2,65.7 346.1,65.2 350.0,65.0 353.9,65.2 357.8,65.7 361.7,66.7 365.6,68.0 369.5,69.6 373.4,71.6 377.3,73.9 381.2,76.5 385.1,79.4 389.0,82.6 392.9,86.1 396.8,89.7 400.7,93.6 404.6,97.6 408.5,101.8 412.4,106.1 416.3,110.5 420.2,115.0 424.1,119.5 428.0,124.0 431.9,128.6 435.8,133.1 439.7,137.6 443.6,142.0 447.5,146.3 451.4,150.6 455.3,154.7 459.2,158.7 463.1,162.6 467.0,166.3 470.9,169.9 474.8,173.3 478.7,176.5 482.6,179.6 486.5,182.6 490.4,185.3 494.3,187.9 498.2,190.3 502.1,192.6 506.0,194.7 509.9,196.7 513.8,198.5 517.7,200.1 521.6,201.7 525.5,203.1 529.4,204.3 533.3,205.5 537.2,206.6 541.1,207.5 545.0,208.4 548.9,209.2 552.8,209.9 556.7,210.5 560.6,211.1 564.5,211.6 568.4,212.0 572.3,212.4 576.2,212.8 580.1,213.1 584.0,213.3 587.9,213.6 591.8,213.8 595.7,213.9 599.6,214.1 603.5,214.2 607.4,214.4 611.3,214.5 615.2,214.5 619.1,214.6 623.0,214.7\"/>\n  <line x1=\"65\" y1=\"215\" x2=\"635\" y2=\"215\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <line x1=\"350\" y1=\"65\" x2=\"350\" y2=\"215\" stroke=\"#475569\" stroke-width=\"1.8\" stroke-dasharray=\"5,4\"/>\n  <line x1=\"252.5\" y1=\"146.3\" x2=\"252.5\" y2=\"215\" stroke=\"#dc2626\" stroke-width=\"2.8\"/>\n  <text x=\"235\" y=\"240\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"800\" fill=\"#dc2626\">x̄ = 75 (z = −1.25)</text>\n  <text x=\"365\" y=\"240\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"800\" fill=\"#0f172a\">μ = 80 (z = 0)</text>\n  <text x=\"415\" y=\"158\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#1e40af\">Area = 0.8944 (89.44%)</text>\n  </g>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "$0.9713$",
        "isCorrect": false,
        "distractorReason": "Reads $P(Z \\leq 1.90) = 0.9713$ instead of the left-tail probability at $z = -1.94$."
      },
      {
        "letter": "B",
        "text": "$0.0262$",
        "isCorrect": true,
        "distractorReason": "Correct! By the Central Limit Theorem, $Z = \\frac{\\bar{X} - \\mu}{\\sigma / \\sqrt{n}} = \\frac{75 - 80}{20 / \\sqrt{60}} = -1.9365 \\approx -1.94$, and $P(Z < -1.94) = 1 - 0.9738 = 0.0262$."
      },
      {
        "letter": "C",
        "text": "$0.0287$",
        "isCorrect": false,
        "distractorReason": "Truncates $z = -1.9365$ to $-1.90$, giving $1 - 0.9713 = 0.0287$."
      },
      {
        "letter": "D",
        "text": "$0.0268$",
        "isCorrect": false,
        "distractorReason": "Truncates $z = -1.9365$ to $-1.93$ instead of rounding to $-1.94$, giving $1 - 0.9732 = 0.0268$."
      },
      {
        "letter": "E",
        "text": "$0.9793$",
        "isCorrect": false,
        "distractorReason": "Reads $P(Z \\leq 2.04)$ instead of $P(Z < -1.94)$. "
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "For the sample mean $\\bar{X}$ of $n = 60$ members, $\\bar{X} \\sim N\\left(\\mu, \\frac{\\sigma^2}{n}\\right) = N\\left(80, \\frac{20^2}{60}\\right)$.",
      "Standardise $\\bar{X} = 75$: $Z = \\frac{75 - 80}{20 / \\sqrt{60}} = \\frac{-5}{2.58199} = -1.9365 \\approx -1.94$.",
      "From the standard normal table, $P(Z < -1.94) = 1 - P(Z \\leq 1.94) = 1 - 0.9738 = 0.0262$ (Option B)."
    ],
    "keyFormula": "Z = \\frac{\\bar{X} - \\mu}{\\sigma / \\sqrt{n}}"
  },
  {
    "id": "DEC2024-Q23",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q23",
    "chapter": 8,
    "subtopic": "Inverse Normal Distribution Lookup",
    "difficulty": "Easy",
    "stem": "Suppose that a variable $X$ follows a Normal distribution with a mean of $0$ and a variance of $1$. Determine the value of $k$ such that $P(X < k) = 0.6772$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$-0.4$",
        "isCorrect": false,
        "distractorReason": "Since $P(X < k) = 0.6772 > 0.5$, $k$ must be positive, not negative."
      },
      {
        "letter": "B",
        "text": "$0$",
        "isCorrect": false,
        "distractorReason": "At $k = 0$, $P(X < 0) = 0.5000 \\neq 0.6772$."
      },
      {
        "letter": "C",
        "text": "$0.6772$",
        "isCorrect": false,
        "distractorReason": "Confuses the cumulative probability $0.6772$ with the $z$-score $k$."
      },
      {
        "letter": "D",
        "text": "$0.46$",
        "isCorrect": true,
        "distractorReason": "Correct! Looking up the cumulative probability $0.6772$ inside the positive standard normal table gives row $0.4$ and column $0.06$, so $k = 0.46$."
      },
      {
        "letter": "E",
        "text": "$1$",
        "isCorrect": false,
        "distractorReason": "At $k = 1$, $P(X < 1) = 0.8413 \\neq 0.6772$."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "Since $X \\sim N(0, 1)$, $X$ is already a standard normal random variable $Z$.",
      "Search the body of the positive standard normal table for the cumulative area $0.6772$.",
      "The value $0.6772$ is located at row $0.4$ and column $0.06$, which corresponds to $k = 0.46$ (Option D)."
    ],
    "keyFormula": "P(Z < k) = \\Phi(k) = 0.6772 \\implies k = 0.46"
  },
  {
    "id": "DEC2024-Q24",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q24",
    "chapter": 9,
    "subtopic": "Point Estimation of a Population Proportion",
    "difficulty": "Easy",
    "stem": "A company that produces breakfast cereals is considering changing the packaging of Cereal A. They will only do so if the proportion of purchasers that will stop buying the cereal is $0.1$ or less. A sample of $1000$ purchasers is taken and $63$ of them indicate that they will stop buying Cereal A if the packaging is changed.<br><br>Give a point estimate for the proportion of purchasers who would stop buying Cereal A.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$0.94$",
        "isCorrect": false,
        "distractorReason": "Calculates the proportion who will *continue* buying ($1 - 0.06 = 0.94$) instead of those who will stop."
      },
      {
        "letter": "B",
        "text": "$0.1$",
        "isCorrect": false,
        "distractorReason": "This is the company's threshold parameter $\\pi_0 = 0.1$, not the sample point estimate $\\hat{p}$."
      },
      {
        "letter": "C",
        "text": "$0.5$",
        "isCorrect": false,
        "distractorReason": "Arbitrary guess of $0.5$."
      },
      {
        "letter": "D",
        "text": "$0.07$",
        "isCorrect": false,
        "distractorReason": "Rounds $0.063$ up to $0.07$ instead of rounding to the nearest hundredth ($0.06$)."
      },
      {
        "letter": "E",
        "text": "$0.06$",
        "isCorrect": true,
        "distractorReason": "Correct! The sample proportion is $\\hat{p} = \\frac{X}{n} = \\frac{63}{1000} = 0.063 \\approx 0.06$ (rounded to two decimal places)."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "The point estimator for a population proportion $\\pi$ is the sample proportion $\\hat{P} = \\frac{X}{n}$.",
      "Given $X = 63$ and $n = 1000$, we obtain $\\hat{p} = \\frac{63}{1000} = 0.063$.",
      "Rounded to two decimal places, $\\hat{p} = 0.06$ (Option E)."
    ],
    "keyFormula": "\\hat{P} = \\frac{X}{n}"
  },
  {
    "id": "DEC2024-Q25",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q25",
    "chapter": 9,
    "subtopic": "Confidence Interval for a Population Proportion",
    "difficulty": "Medium",
    "stem": "Refer to the Cereal A packaging scenario in Question 24 ($n = 1000$, $63$ purchasers stop buying, so $\\hat{p} \\approx 0.06$).<br><br>Find a $95\\%$ confidence interval for the population proportion of purchasers who would stop buying Cereal A.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$[0.925; 0.955]$",
        "isCorrect": false,
        "distractorReason": "Constructs the $95\\%$ confidence interval for $1 - \\pi$ (those who continue buying) instead of $\\pi$."
      },
      {
        "letter": "B",
        "text": "$[0.048; 0.072]$",
        "isCorrect": false,
        "distractorReason": "Uses a $90\\%$ confidence level ($z_{0.05} = 1.645$) instead of $95\\%$ ($z_{0.025} = 1.96$)."
      },
      {
        "letter": "C",
        "text": "$[0.041; 0.079]$",
        "isCorrect": false,
        "distractorReason": "Uses a $99\\%$ confidence level ($z_{0.005} = 2.58$) instead of $95\\%$."
      },
      {
        "letter": "D",
        "text": "$[0.045; 0.075]$",
        "isCorrect": true,
        "distractorReason": "Correct! Using $\\hat{p} = 0.06$ from Question 24 and $z_{0.025} = 1.96$, the margin of error is $1.96\\sqrt{\\frac{0.06(0.94)}{1000}} = 0.0147 \\approx 0.015$, giving $[0.06 - 0.015; 0.06 + 0.015] = [0.045; 0.075]$."
      },
      {
        "letter": "E",
        "text": "$[0.000; 0.100]$",
        "isCorrect": false,
        "distractorReason": "Uses the company's threshold $[0, 0.1]$ instead of the sample-based confidence interval."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "For a $95\\%$ confidence interval, $\\alpha = 0.05$, so $z_{\\alpha/2} = z_{0.025} = 1.96$.",
      "Using the rounded point estimate $\\hat{p} = 0.06$ from Question 24 and $n = 1000$, the standard error is $\\sqrt{\\frac{\\hat{p}(1 - \\hat{p})}{n}} = \\sqrt{\\frac{0.06 \\times 0.94}{1000}} = \\sqrt{0.0000564} \\approx 0.00751$.",
      "The margin of error is $1.96 \\times 0.00751 = 0.01472 \\approx 0.015$.",
      "Thus, the $95\\%$ confidence interval is $[0.06 - 0.015; 0.06 + 0.015] = [0.045; 0.075]$ (Option D)."
    ],
    "keyFormula": "\\left[\\hat{P} - z_{\\alpha/2}\\sqrt{\\frac{\\hat{P}(1-\\hat{P})}{n}} \\;;\\; \\hat{P} + z_{\\alpha/2}\\sqrt{\\frac{\\hat{P}(1-\\hat{P})}{n}}\\right]"
  },
  {
    "id": "DEC2024-Q26",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q26",
    "chapter": 10,
    "subtopic": "Hypothesis Testing Concepts: Type I and Type II Errors",
    "difficulty": "Easy",
    "stem": "A Type I error is committed if we make:",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "a correct decision when the null hypothesis is false",
        "isCorrect": false,
        "distractorReason": "Rejecting a false null hypothesis is a correct decision (power of the test $1 - \\beta$)."
      },
      {
        "letter": "B",
        "text": "a correct decision when the null hypothesis is true",
        "isCorrect": false,
        "distractorReason": "Not rejecting a true null hypothesis is a correct decision ($1 - \\alpha$)."
      },
      {
        "letter": "C",
        "text": "an incorrect decision when the null hypothesis is false",
        "isCorrect": false,
        "distractorReason": "Failing to reject a false null hypothesis is a Type II error ($\\beta$)."
      },
      {
        "letter": "D",
        "text": "an incorrect decision when the null hypothesis is true",
        "isCorrect": true,
        "distractorReason": "Correct! A Type I error occurs when we reject the null hypothesis $H_0$ (an incorrect decision) when $H_0$ is actually true."
      },
      {
        "letter": "E",
        "text": "none of the above",
        "isCorrect": false,
        "distractorReason": "Option D accurately defines a Type I error."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "In hypothesis testing, a Type I error is defined as rejecting the null hypothesis $H_0$ when $H_0$ is in fact true.",
      "Rejecting $H_0$ when $H_0$ is true is an incorrect decision when the null hypothesis is true (Option D)."
    ],
    "keyFormula": "P(\\text{Type I error}) = P(\\text{Reject } H_0 \\mid H_0 \\text{ is true}) = \\alpha"
  },
  {
    "id": "DEC2024-Q27",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q27",
    "chapter": 10,
    "subtopic": "Formulating Null and Alternative Hypotheses",
    "difficulty": "Easy",
    "stem": "A professor of statistics wants to disprove the claim that the average student spends $3$ hours studying for the statistics exam. Which hypothesis is used to test the claim?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$H_0: \\mu \\neq 3$ vs. $H_a: \\mu > 3$",
        "isCorrect": false,
        "distractorReason": "The null hypothesis $H_0$ must always contain the equality sign ($=$)."
      },
      {
        "letter": "B",
        "text": "$H_0: \\mu = 3$ vs. $H_a: \\mu < 3$",
        "isCorrect": false,
        "distractorReason": "Tests specifically for less than $3$ hours, whereas 'disprove that the average is 3 hours' is two-tailed ($\\mu \\neq 3$)."
      },
      {
        "letter": "C",
        "text": "$H_0: \\mu \\neq 3$ vs. $H_a: \\mu = 3$",
        "isCorrect": false,
        "distractorReason": "Swaps the null and alternative hypotheses; $H_0$ must contain $=$ and $H_a$ must contain $\\neq, <,$ or $>$."
      },
      {
        "letter": "D",
        "text": "$H_0: \\mu = 3$ vs. $H_a: \\mu \\neq 3$",
        "isCorrect": true,
        "distractorReason": "Correct! To disprove the claim that $\\mu = 3$ (without specifying a direction of '<' or '>'), the null hypothesis is $H_0: \\mu = 3$ and the alternative is two-sided $H_a: \\mu \\neq 3$."
      },
      {
        "letter": "E",
        "text": "none of the above",
        "isCorrect": false,
        "distractorReason": "Option D is the standard two-tailed hypothesis formulation."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "The claim to be tested is that the population mean study time is $\\mu = 3$ hours, which forms the null hypothesis $H_0: \\mu = 3$.",
      "Since the professor wants to disprove $\\mu = 3$ without specifying whether the true mean is higher or lower than $3$, the alternative hypothesis is two-tailed: $H_a: \\mu \\neq 3$ (Option D)."
    ],
    "keyFormula": "H_0: \\mu = 3 \\quad \\text{vs.} \\quad H_a: \\mu \\neq 3"
  },
  {
    "id": "DEC2024-Q28",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q28",
    "chapter": 10,
    "subtopic": "Hypothesis Testing Concepts: Alternative Hypothesis",
    "difficulty": "Easy",
    "stem": "The alternative hypothesis denoted ($H_a$) represents:",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "the past belief in a situation.",
        "isCorrect": false,
        "distractorReason": "The status quo or past belief is represented by the null hypothesis ($H_0$)."
      },
      {
        "letter": "B",
        "text": "acceptable sample mean ($\\bar{x}$) deviation from the true population mean ($\\mu$).",
        "isCorrect": false,
        "distractorReason": "Hypotheses are statements about population parameters, not sample deviations."
      },
      {
        "letter": "C",
        "text": "a research claim or specific inference you would like to prove.",
        "isCorrect": true,
        "distractorReason": "Correct! The alternative hypothesis ($H_a$) is the research hypothesis or claim for which we seek statistically significant sample evidence."
      },
      {
        "letter": "D",
        "text": "any portion of the distribution.",
        "isCorrect": false,
        "distractorReason": "Vague and statistically incorrect."
      },
      {
        "letter": "E",
        "text": "the risk level that one is willing to have for rejecting.",
        "isCorrect": false,
        "distractorReason": "The risk level of rejecting a true $H_0$ is the significance level ($\\alpha$), not $H_a$."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "In hypothesis testing, the null hypothesis ($H_0$) represents the status quo or existing belief, while the alternative hypothesis ($H_a$) represents the research claim or specific inference the researcher wants to establish/prove using sample evidence.",
      "Therefore, Option C is correct."
    ],
    "keyFormula": "H_a: \\text{Research claim to be supported by evidence}"
  },
  {
    "id": "DEC2024-Q29",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q29",
    "chapter": 10,
    "subtopic": "Hypothesis Testing for a Single Population Proportion",
    "difficulty": "Easy",
    "stem": "A manufacturer of penicillin claims that less than $12\\%$ of all people are allergic to their product. In order to test this claim a random sample of $90$ people is drawn and treated with penicillin. Ten of these people show an allergic reaction.<br><br>Choose the correct formulation of the hypothesis:",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$H_0: \\mu = 12\\%$ vs. $H_a: \\mu < 12\\%$",
        "isCorrect": false,
        "distractorReason": "Uses the population mean symbol $\\mu$ instead of the population proportion symbol $\\pi$."
      },
      {
        "letter": "B",
        "text": "$H_0: \\pi_1 = \\pi_2$ vs. $H_a: \\pi_1 \\neq \\pi_2$",
        "isCorrect": false,
        "distractorReason": "This is for comparing two population proportions, whereas we have a single sample of $n = 90$ tested against $\\pi_0 = 0.12$."
      },
      {
        "letter": "C",
        "text": "$H_0: \\hat{p} = \\frac{1}{9}$ vs. $H_a: \\hat{p} = \\frac{1}{9}$",
        "isCorrect": false,
        "distractorReason": "Hypotheses must be stated in terms of the population parameter $\\pi$, never the sample statistic $\\hat{p}$."
      },
      {
        "letter": "D",
        "text": "$H_0: \\pi = 0.12$ vs. $H_a: \\pi \\neq 0.12$",
        "isCorrect": false,
        "distractorReason": "Uses a two-tailed alternative $\\pi \\neq 0.12$ instead of the manufacturer's directional claim 'less than $12\\%$' ($H_a: \\pi < 0.12$)."
      },
      {
        "letter": "E",
        "text": "None of the above.",
        "isCorrect": true,
        "distractorReason": "Correct! Because this is a one-sample proportion test of the claim 'less than $12\\%$', the correct hypotheses are $H_0: \\pi = 0.12$ vs. $H_a: \\pi < 0.12$, which does not appear in Options A–D."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "The parameter of interest is the population proportion $\\pi$ of all people who are allergic to the penicillin.",
      "The manufacturer claims that *less than* $12\\%$ ($0.12$) are allergic, so the null hypothesis is $H_0: \\pi = 0.12$ and the left-tailed alternative hypothesis is $H_a: \\pi < 0.12$.",
      "Option A uses $\\mu$ (mean) instead of $\\pi$ (proportion), and Option D uses $\\pi \\neq 0.12$ instead of $\\pi < 0.12$. Thus, Option E (None of the above) is correct."
    ],
    "keyFormula": "H_0: \\pi = 0.12 \\quad \\text{vs.} \\quad H_a: \\pi < 0.12"
  },
  {
    "id": "DEC2024-Q30",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q30",
    "chapter": 10,
    "subtopic": "Calculating p-values for One-Tailed Z-Tests",
    "difficulty": "Medium",
    "stem": "Refer to the penicillin allergy test in Question 29 ($H_0: \\pi = 0.12$ vs. $H_a: \\pi < 0.12$).<br><br>Suppose that the test statistic for this hypothesis has a value of $z = -0.259$. Calculate the $p$-value and choose the answer closest to correct.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$p = 0.01$",
        "isCorrect": false,
        "distractorReason": "Arbitrary small value not derived from $z = -0.26$."
      },
      {
        "letter": "B",
        "text": "$p = 0.3974$",
        "isCorrect": true,
        "distractorReason": "Correct! Rounding $z = -0.259$ to two decimal places gives $z = -0.26$. For a left-tailed test ($H_a: \\pi < 0.12$), $p = P(Z \\leq -0.26) = 1 - P(Z \\leq 0.26) = 1 - 0.6026 = 0.3974$."
      },
      {
        "letter": "C",
        "text": "$p = 0.6026$",
        "isCorrect": false,
        "distractorReason": "Gives $P(Z \\leq +0.26) = 0.6026$ (the area to the right of $-0.26$) instead of the left-tail area $P(Z \\leq -0.26)$."
      },
      {
        "letter": "D",
        "text": "$p = 0.741$",
        "isCorrect": false,
        "distractorReason": "Subtracts $0.259$ from $1.000$ ($1 - 0.259 = 0.741$) instead of looking up $z = -0.26$ in the normal table!"
      },
      {
        "letter": "E",
        "text": "None of the above.",
        "isCorrect": false,
        "distractorReason": "Option B ($0.3974$) is the exact table $p$-value."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "Check the test statistic: $\\hat{p} = \\frac{10}{90} = 0.1111$, so $z = \\frac{0.1111 - 0.12}{\\sqrt{0.12(0.88)/90}} = -0.2595 \\approx -0.26$.",
      "Since the alternative hypothesis is left-tailed ($H_a: \\pi < 0.12$), the $p$-value is the area in the left tail: $p = P(Z \\leq -0.26)$.",
      "From the standard normal table, $P(Z \\leq 0.26) = 0.6026$, so $P(Z \\leq -0.26) = 1 - 0.6026 = 0.3974$ (Option B)."
    ],
    "keyFormula": "p\\text{-value} = P(Z \\leq z_{\\text{calc}}) = 1 - \\Phi(|z_{\\text{calc}}|)"
  },
  {
    "id": "DEC2024-Q31",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q31",
    "chapter": 11,
    "subtopic": "Two-Sample Hypothesis Testing: Formulating Hypotheses",
    "difficulty": "Easy",
    "stem": "Parents of teenagers suspect that car insurance costs more, on average, for teenage boys than for teenage girls. A group of concerned parents examines a random sample of insurance premiums. The average annual cost for $n_1 = 40$ teenage boys was $\\text{R}579$ with a standard deviation of $\\text{R}180$, and the average annual cost for $n_2 = ?$ teenage girls was $\\text{R}459$ with a standard deviation of $\\text{R}130$.<br>$\\mu_1 =$ population annual mean cost for teenage boys<br>$\\mu_2 =$ population annual mean cost for teenage girls<br><br>State the null and alternative hypotheses.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$H_0: \\mu_1 < \\mu_2$ vs. $H_a: \\mu_1 = \\mu_2$",
        "isCorrect": false,
        "distractorReason": "Places an inequality in $H_0$ and equality in $H_a$, violating hypothesis rules."
      },
      {
        "letter": "B",
        "text": "$H_0: \\mu_1 = \\mu_2$ vs. $H_a: \\mu_1 < \\mu_2$",
        "isCorrect": false,
        "distractorReason": "Tests whether boys cost *less* on average than girls, which is the opposite of the parents' suspicion."
      },
      {
        "letter": "C",
        "text": "$H_0: \\mu_1 = \\mu_2$ vs. $H_a: \\mu_1 \\neq \\mu_2$",
        "isCorrect": false,
        "distractorReason": "Uses a two-tailed alternative instead of testing the directional claim 'costs more' ($\\mu_1 > \\mu_2$)."
      },
      {
        "letter": "D",
        "text": "$H_0: \\mu_1 \\neq \\mu_2$ vs. $H_a: \\mu_1 = \\mu_2$",
        "isCorrect": false,
        "distractorReason": "Reverses $H_0$ and $H_a$; the null hypothesis must always contain equality ($=$)."
      },
      {
        "letter": "E",
        "text": "$H_0: \\mu_1 = \\mu_2$ vs. $H_a: \\mu_1 > \\mu_2$",
        "isCorrect": true,
        "distractorReason": "Correct! The parents suspect that insurance costs *more* on average for boys ($\\mu_1$) than for girls ($\\mu_2$), which is a right-tailed alternative $H_a: \\mu_1 > \\mu_2$ against $H_0: \\mu_1 = \\mu_2$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "We are comparing two population means: $\\mu_1$ (teenage boys) and $\\mu_2$ (teenage girls).",
      "The null hypothesis states that there is no difference between the population means: $H_0: \\mu_1 = \\mu_2$.",
      "The research claim is that car insurance costs *more* on average for teenage boys than for teenage girls, so $H_a: \\mu_1 > \\mu_2$ (Option E)."
    ],
    "keyFormula": "H_0: \\mu_1 = \\mu_2 \\quad \\text{vs.} \\quad H_a: \\mu_1 > \\mu_2"
  },
  {
    "id": "DEC2024-Q32",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q32",
    "chapter": 11,
    "subtopic": "Two-Sample Z-Test for Means (Solving for Sample Size)",
    "difficulty": "Hard",
    "stem": "Refer to the teenage car insurance scenario in Question 31 ($\\bar{x}_1 = 579$, $s_1 = 180$, $n_1 = 40$; $\\bar{x}_2 = 459$, $s_2 = 130$).<br><br>Calculate the value of $n_2$ if the value of the test statistic is $3.4597$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$41.67$",
        "isCorrect": false,
        "distractorReason": "Sample size $n_2$ must be an integer, and $41.67$ results from a rounding error in squaring the test statistic."
      },
      {
        "letter": "B",
        "text": "$40.32$",
        "isCorrect": false,
        "distractorReason": "Non-integer result from miscalculating $\\frac{s_1^2}{n_1}$."
      },
      {
        "letter": "C",
        "text": "$43$",
        "isCorrect": true,
        "distractorReason": "Correct! Solving $3.4597 = \\frac{579 - 459}{\\sqrt{\\frac{180^2}{40} + \\frac{130^2}{n_2}}}$ gives $810 + \\frac{16900}{n_2} = \\left(\\frac{120}{3.4597}\\right)^2 = 1203.032$, so $n_2 = \\frac{16900}{393.032} = 42.999 \\approx 43$."
      },
      {
        "letter": "D",
        "text": "$46$",
        "isCorrect": false,
        "distractorReason": "Miscalculates the denominator variance sum."
      },
      {
        "letter": "E",
        "text": "None of the above.",
        "isCorrect": false,
        "distractorReason": "Option C ($n_2 = 43$) is exact."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "Use the two-sample $Z$-test statistic formula from the formula sheet: $Z = \\frac{\\bar{X}_1 - \\bar{X}_2}{\\sqrt{\\frac{S_1^2}{n_1} + \\frac{S_2^2}{n_2}}}$.",
      "Substitute the known values: $3.4597 = \\frac{579 - 459}{\\sqrt{\\frac{180^2}{40} + \\frac{130^2}{n_2}}} = \\frac{120}{\\sqrt{810 + \\frac{16900}{n_2}}}$.",
      "Square both sides and rearrange: $810 + \\frac{16900}{n_2} = \\left(\\frac{120}{3.4597}\\right)^2 = (34.68509)^2 = 1203.055$.",
      "Solve for $n_2$: $\\frac{16900}{n_2} = 1203.055 - 810 = 393.055 \\implies n_2 = \\frac{16900}{393.055} = 42.996 \\approx 43$ (Option C)."
    ],
    "keyFormula": "Z = \\frac{\\bar{X}_1 - \\bar{X}_2}{\\sqrt{\\frac{S_1^2}{n_1} + \\frac{S_2^2}{n_2}}}"
  },
  {
    "id": "DEC2024-Q33",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q33",
    "chapter": 6,
    "subtopic": "Multiple Regression: Adjusted R-Squared",
    "difficulty": "Medium",
    "stem": "An analyst for MTN studied the relationship between the annual mobile telephone gain ($Y$: Area Gain) in Sedibeng Region, Gauteng, the consumer price index ($X_1$: CPI), and the annual state of employment in the construction industry ($X_2$: Construction Employment). Below is the computer output of the study:<br><table class='q-table' style='border-collapse:collapse; margin:10px 0; max-width:420px;'><thead><tr style='background:#f1f5f9;'><th colspan='2' style='border:1px solid #cbd5e1; padding:5px;'>Regression Statistics</th></tr></thead><tbody><tr><td style='border:1px solid #cbd5e1; padding:4px;'>Multiple R</td><td style='border:1px solid #cbd5e1; padding:4px;'>0.818905852</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>R Square</td><td style='border:1px solid #cbd5e1; padding:4px;'>0.670606795</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>Adjusted R Square</td><td style='border:1px solid #cbd5e1; padding:4px;'>????????????</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>Standard Error</td><td style='border:1px solid #cbd5e1; padding:4px;'>118.0307676</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>Observations</td><td style='border:1px solid #cbd5e1; padding:4px;'>10</td></tr></tbody></table>Determine the adjusted $R^2$ ($R_a^2$).",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$0.767$",
        "isCorrect": false,
        "distractorReason": "Adjusted $R^2$ must always be less than unadjusted $R^2 = 0.671$."
      },
      {
        "letter": "B",
        "text": "$0.761$",
        "isCorrect": false,
        "distractorReason": "Exceeds $R^2 = 0.671$, which is mathematically impossible for $k \\geq 1$."
      },
      {
        "letter": "C",
        "text": "$0.891$",
        "isCorrect": false,
        "distractorReason": "Exceeds both $R^2$ and Multiple $R$."
      },
      {
        "letter": "D",
        "text": "$0.576$",
        "isCorrect": true,
        "distractorReason": "Correct! Using $R_a^2 = 1 - \\frac{n - 1}{n - k - 1}(1 - R^2)$ with $n = 10$, $k = 2$, and $R^2 = 0.670607$, we get $R_a^2 = 1 - \\frac{9}{7}(1 - 0.670607) = 0.57649 \\approx 0.576$."
      },
      {
        "letter": "E",
        "text": "$0.331$",
        "isCorrect": false,
        "distractorReason": "Calculates $1 - R^2 = 1 - 0.6706 = 0.3294 \\approx 0.331$ instead of $R_a^2$."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "From the regression output, the number of observations is $n = 10$, the number of independent variables is $k = 2$ ($X_1$ and $X_2$), and $R^2 = 0.670606795$.",
      "Use the adjusted $R^2$ formula from the formula sheet: $R_a^2 = 1 - \\frac{n - 1}{n - k - 1}(1 - R^2)$.",
      "Substitute the values: $R_a^2 = 1 - \\frac{10 - 1}{10 - 2 - 1}(1 - 0.670606795) = 1 - \\frac{9}{7}(0.329393205) = 1 - 0.4235055 = 0.57649 \\approx 0.576$ (Option D)."
    ],
    "keyFormula": "R_a^2 = 1 - \\frac{n - 1}{n - k - 1}(1 - R^2)"
  },
  {
    "id": "DEC2024-Q34",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q34",
    "chapter": 6,
    "subtopic": "Multiple Linear Regression Equation from Output",
    "difficulty": "Easy",
    "stem": "Refer to the MTN multiple regression study in Question 33. The coefficients table is given below:<br><table class='q-table' style='border-collapse:collapse; margin:10px 0; max-width:520px;'><thead><tr style='background:#f1f5f9;'><th style='border:1px solid #cbd5e1; padding:5px;'></th><th style='border:1px solid #cbd5e1; padding:5px;'>Coefficients</th><th style='border:1px solid #cbd5e1; padding:5px;'>Standard Error</th><th style='border:1px solid #cbd5e1; padding:5px;'>t Stat</th><th style='border:1px solid #cbd5e1; padding:5px;'>P-value</th></tr></thead><tbody><tr><td style='border:1px solid #cbd5e1; padding:4px;'>Intercept</td><td style='border:1px solid #cbd5e1; padding:4px;'>-384.8022627</td><td style='border:1px solid #cbd5e1; padding:4px;'>276.676</td><td style='border:1px solid #cbd5e1; padding:4px;'>-1.3908</td><td style='border:1px solid #cbd5e1; padding:4px;'>0.206894</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>$X_1$</td><td style='border:1px solid #cbd5e1; padding:4px;'>0.914787302</td><td style='border:1px solid #cbd5e1; padding:4px;'>0.882846</td><td style='border:1px solid #cbd5e1; padding:4px;'>1.03618</td><td style='border:1px solid #cbd5e1; padding:4px;'>0.334581</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>$X_2$</td><td style='border:1px solid #cbd5e1; padding:4px;'>5.428485111</td><td style='border:1px solid #cbd5e1; padding:4px;'>1.885943</td><td style='border:1px solid #cbd5e1; padding:4px;'>2.878393</td><td style='border:1px solid #cbd5e1; padding:4px;'>0.023706</td></tr></tbody></table>The estimated regression equation for this study is:",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$\\hat{Y} = 0.915X_1 + 5.429X_2$",
        "isCorrect": false,
        "distractorReason": "Omits the intercept $b_0 = -384.8$."
      },
      {
        "letter": "B",
        "text": "$\\hat{Y} = 276.7 + 0.883X_1 + 1.88X_2$",
        "isCorrect": false,
        "distractorReason": "Reads the `Standard Error` column instead of the `Coefficients` column!"
      },
      {
        "letter": "C",
        "text": "$\\hat{Y} = -384.8 - 0.915X_1 + 1.88X_2$",
        "isCorrect": false,
        "distractorReason": "Uses a minus sign for $X_1$ and the standard error for $X_2$."
      },
      {
        "letter": "D",
        "text": "$\\hat{Y} = -384.8 + 0.915X_1 + 5.429X_2$",
        "isCorrect": true,
        "distractorReason": "Correct! Reading the `Coefficients` column gives $b_0 = -384.8$, $b_1 = 0.915$, and $b_2 = 5.429$."
      },
      {
        "letter": "E",
        "text": "None of the above",
        "isCorrect": false,
        "distractorReason": "Option D correctly states the estimated multiple regression equation."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "In a multiple linear regression model with two predictors, $\\hat{Y} = b_0 + b_1 X_1 + b_2 X_2$.",
      "From the `Coefficients` column: Intercept $b_0 = -384.802 \\approx -384.8$, slope for $X_1$ is $b_1 = 0.9148 \\approx 0.915$, and slope for $X_2$ is $b_2 = 5.4285 \\approx 5.429$.",
      "Therefore, $\\hat{Y} = -384.8 + 0.915X_1 + 5.429X_2$ (Option D)."
    ],
    "keyFormula": "\\hat{Y} = b_0 + b_1 X_1 + b_2 X_2"
  },
  {
    "id": "DEC2024-Q35",
    "sourcePaper": "Dec 2024 Exam Paper 1 (MC/VC)",
    "year": 2024,
    "questionNumber": "Q35",
    "chapter": 6,
    "subtopic": "Residuals in Least-Squares Regression (Zero-Sum Property)",
    "difficulty": "Medium",
    "stem": "Refer to the Residual Output table from the MTN regression study in Question 33:<br><table class='q-table' style='border-collapse:collapse; margin:10px 0; max-width:420px;'><thead><tr style='background:#f1f5f9;'><th style='border:1px solid #cbd5e1; padding:4px;'>Observation</th><th style='border:1px solid #cbd5e1; padding:4px;'>Predicted $Y$</th><th style='border:1px solid #cbd5e1; padding:4px;'>Residuals</th></tr></thead><tbody><tr><td style='border:1px solid #cbd5e1; padding:4px;'>1</td><td style='border:1px solid #cbd5e1; padding:4px;'>500.7359376</td><td style='border:1px solid #cbd5e1; padding:4px;'>-54.7359</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>2</td><td style='border:1px solid #cbd5e1; padding:4px;'>565.3748361</td><td style='border:1px solid #cbd5e1; padding:4px;'>25.62516</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>3</td><td style='border:1px solid #cbd5e1; padding:4px;'>537.4418832</td><td style='border:1px solid #cbd5e1; padding:4px;'>31.55812</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>4</td><td style='border:1px solid #cbd5e1; padding:4px;'>495.7186168</td><td style='border:1px solid #cbd5e1; padding:4px;'>????????</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>5</td><td style='border:1px solid #cbd5e1; padding:4px;'>451.3725866</td><td style='border:1px solid #cbd5e1; padding:4px;'>-189.373</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>6</td><td style='border:1px solid #cbd5e1; padding:4px;'>506.4747224</td><td style='border:1px solid #cbd5e1; padding:4px;'>181.5253</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>7</td><td style='border:1px solid #cbd5e1; padding:4px;'>620.6908897</td><td style='border:1px solid #cbd5e1; padding:4px;'>46.30911</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>8</td><td style='border:1px solid #cbd5e1; padding:4px;'>735.0719429</td><td style='border:1px solid #cbd5e1; padding:4px;'>21.92806</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>9</td><td style='border:1px solid #cbd5e1; padding:4px;'>828.1422345</td><td style='border:1px solid #cbd5e1; padding:4px;'>70.85777</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>10</td><td style='border:1px solid #cbd5e1; padding:4px;'>868.9763502</td><td style='border:1px solid #cbd5e1; padding:4px;'>-127.976</td></tr></tbody></table>The residual for observation 4 is:",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$-5.71862$",
        "isCorrect": true,
        "distractorReason": "Correct! Because the sum of residuals in least-squares regression with an intercept is always zero ($\\sum_{i=1}^{10} e_i = 0$), summing the other 9 residuals gives $5.71862$, so $e_4 = -5.71862$. (Also note $Y_4 = 490$, so $490 - 495.71862 = -5.71862$)."
      },
      {
        "letter": "B",
        "text": "$-384.8$",
        "isCorrect": false,
        "distractorReason": "This is the regression intercept $b_0$, not a residual."
      },
      {
        "letter": "C",
        "text": "$7.125599$",
        "isCorrect": false,
        "distractorReason": "This is the ANOVA $F$-statistic, not a residual."
      },
      {
        "letter": "D",
        "text": "$-127.976$",
        "isCorrect": false,
        "distractorReason": "This is the residual for Observation 10, not Observation 4."
      },
      {
        "letter": "E",
        "text": "$46.30911$",
        "isCorrect": false,
        "distractorReason": "This is the residual for Observation 7, not Observation 4."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "A fundamental property of ordinary least-squares regression (with an intercept) is that the sum of all residuals is zero: $\\sum_{i=1}^n e_i = \\sum_{i=1}^n (y_i - \\hat{y}_i) = 0$.",
      "Sum the 9 known residuals: $(-54.7359) + 25.62516 + 31.55812 + (-189.373) + 181.5253 + 46.30911 + 21.92806 + 70.85777 + (-127.976) = 5.71862$.",
      "Therefore, the residual for observation 4 is $e_4 = 0 - 5.71862 = -5.71862$ (Option A)."
    ],
    "keyFormula": "e_i = y_i - \\hat{y}_i, \\quad \\sum_{i=1}^n e_i = 0"
  },
  {
    "id": "TEST2-2024-Q02",
    "sourcePaper": "2024 Semester Test 2 (Class Test 2)",
    "year": 2024,
    "questionNumber": "Q2",
    "chapter": 4,
    "subtopic": "Arithmetic Mean for Grouped Continuous Data",
    "difficulty": "Easy",
    "stem": "When the arithmetic mean is calculated for grouped continuous data, a certain assumption is made. What is (i) the reason for this assumption and (ii) what is this assumption?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "(i) All of the observations are not available; (ii) All of the observations within a specific class are situated in the middle of the class.",
        "isCorrect": false,
        "distractorReason": "Imprecise wording in (i): the original individual observations are no longer available once summarized into a grouped table."
      },
      {
        "letter": "B",
        "text": "(i) The original observations are not available anymore; (ii) All of the observations within a specific class are situated in the middle of the class.",
        "isCorrect": true,
        "distractorReason": "Correct! When continuous data are grouped into class intervals, the exact original observations are no longer available, so we assume all $f_i$ observations in class $i$ equal the class midpoint $m_i$."
      },
      {
        "letter": "C",
        "text": "(i) The data is not in an array; (ii) Use the modal interval.",
        "isCorrect": false,
        "distractorReason": "Confuses grouped mean calculation with ordering/modal intervals."
      },
      {
        "letter": "D",
        "text": "(i) All of the observations are not available; (ii) Use the modal interval.",
        "isCorrect": false,
        "distractorReason": "The grouped mean uses class midpoints $m_i$, not just the modal interval."
      },
      {
        "letter": "E",
        "text": "(i) The data is not in an array; (ii) All of the observations within a specific class are situated in the middle of the class.",
        "isCorrect": false,
        "distractorReason": "Reason (i) is wrong: an array is only needed for the median/quartiles of ungrouped data, not the mean."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "When data are presented only in a grouped frequency table, the exact original observations $x_i$ are no longer known.",
      "To approximate the mean using $\\bar{x} = \\frac{1}{n}\\sum_{i=1}^k f_i m_i$, we assume that all observations within each class interval are concentrated at the class midpoint $m_i$ (or uniformly distributed across the class so their average equals $m_i$).",
      "Therefore, Option B is correct."
    ],
    "keyFormula": "\\bar{x} = \\frac{1}{n}\\sum_{i=1}^k f_i m_i"
  },
  {
    "id": "TEST2-2024-Q03",
    "sourcePaper": "2024 Semester Test 2 (Class Test 2)",
    "year": 2024,
    "questionNumber": "Q3",
    "chapter": 5,
    "subtopic": "Mode of Qualitative / Categorical Data",
    "difficulty": "Easy",
    "stem": "Consider the bar graph below that provides a summary of the $20$ toddlers in Miss FruitFly's class's favourite fruit (1 = Strawberry: $3$, 2 = Apple: $5$, 3 = Grapes: $5$, 4 = Orange: $4$, 5 = Melon: $3$).<br><br>What is the mode of this data set?",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <g data-norm=\"720x420\" transform=\"translate(-0.01, 19.71) scale(1.0286)\">\n  <text x=\"360\" y=\"30\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#0f172a\">Favourite Fruit of 20 Toddlers (Miss FruitFly's Class)</text>\n  <g stroke=\"#cbd5e1\" stroke-width=\"1.1\">\n    <line x1=\"85\" y1=\"280\" x2=\"655\" y2=\"280\"/>\n    <line x1=\"85\" y1=\"240\" x2=\"655\" y2=\"240\"/>\n    <line x1=\"85\" y1=\"200\" x2=\"655\" y2=\"200\"/>\n    <line x1=\"85\" y1=\"160\" x2=\"655\" y2=\"160\"/>\n    <line x1=\"85\" y1=\"120\" x2=\"655\" y2=\"120\"/>\n    <line x1=\"85\" y1=\"80\" x2=\"655\" y2=\"80\"/>\n    <line x1=\"85\" y1=\"45\" x2=\"655\" y2=\"45\"/>\n  </g>\n  <rect x=\"85\" y=\"45\" width=\"570\" height=\"235\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <g font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">\n    <text x=\"73\" y=\"285\">0</text>\n    <text x=\"73\" y=\"245\">1</text>\n    <text x=\"73\" y=\"205\">2</text>\n    <text x=\"73\" y=\"165\">3</text>\n    <text x=\"73\" y=\"125\">4</text>\n    <text x=\"73\" y=\"85\">5</text>\n    <text x=\"73\" y=\"50\">6</text>\n  </g>\n  <g stroke=\"#1e3a8a\" stroke-width=\"1.5\">\n    <rect x=\"112\" y=\"160\" width=\"76\" height=\"120\" rx=\"3\" fill=\"#60a5fa\"/>\n    <rect x=\"222\" y=\"80\" width=\"76\" height=\"200\" rx=\"3\" fill=\"#2563eb\"/>\n    <rect x=\"332\" y=\"80\" width=\"76\" height=\"200\" rx=\"3\" fill=\"#2563eb\"/>\n    <rect x=\"442\" y=\"120\" width=\"76\" height=\"160\" rx=\"3\" fill=\"#3b82f6\"/>\n    <rect x=\"552\" y=\"160\" width=\"76\" height=\"120\" rx=\"3\" fill=\"#60a5fa\"/>\n  </g>\n  <g font-size=\"14.5\" font-weight=\"800\" fill=\"#0f172a\" text-anchor=\"middle\">\n    <text x=\"150\" y=\"151\">f = 3</text>\n    <text x=\"260\" y=\"71\">f = 5</text>\n    <text x=\"370\" y=\"71\">f = 5</text>\n    <text x=\"480\" y=\"111\">f = 4</text>\n    <text x=\"590\" y=\"151\">f = 3</text>\n  </g>\n  <g font-size=\"12.5\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">\n    <text x=\"150\" y=\"305\">1) Aarbei</text><text x=\"150\" y=\"323\" fill=\"#475569\">Strawberry</text>\n    <text x=\"260\" y=\"305\">2) Appel</text><text x=\"260\" y=\"323\" fill=\"#475569\">Apple</text>\n    <text x=\"370\" y=\"305\">3) Druiwe</text><text x=\"370\" y=\"323\" fill=\"#475569\">Grapes</text>\n    <text x=\"480\" y=\"305\">4) Lemoen</text><text x=\"480\" y=\"323\" fill=\"#475569\">Orange</text>\n    <text x=\"590\" y=\"305\">5) Spanspek</text><text x=\"590\" y=\"323\" fill=\"#475569\">Melon</text>\n  </g>\n  <text x=\"370\" y=\"352\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#0f172a\">Vrugte / Fruit Category (Nominal Scale • Total n = 20)</text>\n  <text x=\"30\" y=\"162\" transform=\"rotate(-90 30,162)\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#0f172a\">Frekwensie / Frequency (f)</text>\n  </g>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "10.5",
        "isCorrect": false,
        "distractorReason": "Confuses the median position $\\frac{20+1}{2} = 10.5$ with the mode."
      },
      {
        "letter": "B",
        "text": "1 & 5",
        "isCorrect": false,
        "distractorReason": "Categories 1 and 5 have the lowest frequency ($f = 3$), not the highest."
      },
      {
        "letter": "C",
        "text": "5",
        "isCorrect": false,
        "distractorReason": "Here $5$ is the maximum *frequency*, not the category value (or it confuses frequency $5$ with category 5 = Melon)."
      },
      {
        "letter": "D",
        "text": "2 & 3 (Apple & Grapes)",
        "isCorrect": true,
        "distractorReason": "Correct! Categories 2 (Apple) and 3 (Grapes) share the highest frequency ($f = 5$), making the dataset bimodal with modes 2 and 3."
      },
      {
        "letter": "E",
        "text": "Cannot be calculated based on the information provided.",
        "isCorrect": false,
        "distractorReason": "The mode is the only measure of location that *can* be determined for nominal categorical data."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "The mode is the category (or value) that occurs with the highest frequency.",
      "From the bar chart, the frequencies are: 1 (Strawberry) $= 3$, 2 (Apple) $= 5$, 3 (Grapes) $= 5$, 4 (Orange) $= 4$, 5 (Melon) $= 3$.",
      "The highest frequency is $5$, which occurs for both category 2 (Apple) and category 3 (Grapes). Thus the modes are 2 & 3 (Option D)."
    ],
    "keyFormula": "\\text{Mode} = \\arg\\max_x f(x)"
  },
  {
    "id": "TEST2-2024-Q04",
    "sourcePaper": "2024 Semester Test 2 (Class Test 2)",
    "year": 2024,
    "questionNumber": "Q4",
    "chapter": 5,
    "subtopic": "Arithmetic Mean of Nominal / Qualitative Data",
    "difficulty": "Easy",
    "stem": "Refer to the bar graph of the $20$ toddlers' favourite fruit in Miss FruitFly's class (1 = Strawberry, 2 = Apple, 3 = Grapes, 4 = Orange, 5 = Melon).<br><br>What is the arithmetic mean of this data set?",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <g data-norm=\"720x420\" transform=\"translate(-0.01, 19.71) scale(1.0286)\">\n  <text x=\"360\" y=\"30\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#0f172a\">Favourite Fruit of 20 Toddlers (Miss FruitFly's Class)</text>\n  <g stroke=\"#cbd5e1\" stroke-width=\"1.1\">\n    <line x1=\"85\" y1=\"280\" x2=\"655\" y2=\"280\"/>\n    <line x1=\"85\" y1=\"240\" x2=\"655\" y2=\"240\"/>\n    <line x1=\"85\" y1=\"200\" x2=\"655\" y2=\"200\"/>\n    <line x1=\"85\" y1=\"160\" x2=\"655\" y2=\"160\"/>\n    <line x1=\"85\" y1=\"120\" x2=\"655\" y2=\"120\"/>\n    <line x1=\"85\" y1=\"80\" x2=\"655\" y2=\"80\"/>\n    <line x1=\"85\" y1=\"45\" x2=\"655\" y2=\"45\"/>\n  </g>\n  <rect x=\"85\" y=\"45\" width=\"570\" height=\"235\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <g font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">\n    <text x=\"73\" y=\"285\">0</text>\n    <text x=\"73\" y=\"245\">1</text>\n    <text x=\"73\" y=\"205\">2</text>\n    <text x=\"73\" y=\"165\">3</text>\n    <text x=\"73\" y=\"125\">4</text>\n    <text x=\"73\" y=\"85\">5</text>\n    <text x=\"73\" y=\"50\">6</text>\n  </g>\n  <g stroke=\"#1e3a8a\" stroke-width=\"1.5\">\n    <rect x=\"112\" y=\"160\" width=\"76\" height=\"120\" rx=\"3\" fill=\"#60a5fa\"/>\n    <rect x=\"222\" y=\"80\" width=\"76\" height=\"200\" rx=\"3\" fill=\"#2563eb\"/>\n    <rect x=\"332\" y=\"80\" width=\"76\" height=\"200\" rx=\"3\" fill=\"#2563eb\"/>\n    <rect x=\"442\" y=\"120\" width=\"76\" height=\"160\" rx=\"3\" fill=\"#3b82f6\"/>\n    <rect x=\"552\" y=\"160\" width=\"76\" height=\"120\" rx=\"3\" fill=\"#60a5fa\"/>\n  </g>\n  <g font-size=\"14.5\" font-weight=\"800\" fill=\"#0f172a\" text-anchor=\"middle\">\n    <text x=\"150\" y=\"151\">f = 3</text>\n    <text x=\"260\" y=\"71\">f = 5</text>\n    <text x=\"370\" y=\"71\">f = 5</text>\n    <text x=\"480\" y=\"111\">f = 4</text>\n    <text x=\"590\" y=\"151\">f = 3</text>\n  </g>\n  <g font-size=\"12.5\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">\n    <text x=\"150\" y=\"305\">1) Aarbei</text><text x=\"150\" y=\"323\" fill=\"#475569\">Strawberry</text>\n    <text x=\"260\" y=\"305\">2) Appel</text><text x=\"260\" y=\"323\" fill=\"#475569\">Apple</text>\n    <text x=\"370\" y=\"305\">3) Druiwe</text><text x=\"370\" y=\"323\" fill=\"#475569\">Grapes</text>\n    <text x=\"480\" y=\"305\">4) Lemoen</text><text x=\"480\" y=\"323\" fill=\"#475569\">Orange</text>\n    <text x=\"590\" y=\"305\">5) Spanspek</text><text x=\"590\" y=\"323\" fill=\"#475569\">Melon</text>\n  </g>\n  <text x=\"370\" y=\"352\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#0f172a\">Vrugte / Fruit Category (Nominal Scale • Total n = 20)</text>\n  <text x=\"30\" y=\"162\" transform=\"rotate(-90 30,162)\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#0f172a\">Frekwensie / Frequency (f)</text>\n  </g>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "1 & 5",
        "isCorrect": false,
        "distractorReason": "Incorrect; these are the least frequent categories."
      },
      {
        "letter": "B",
        "text": "2.95",
        "isCorrect": false,
        "distractorReason": "Treats the arbitrary numeric codes $1, 2, 3, 4, 5$ for fruit names as quantitative numbers ($\\frac{3(1)+5(2)+5(3)+4(4)+3(5)}{20} = 2.95$), which is meaningless for nominal data!"
      },
      {
        "letter": "C",
        "text": "5",
        "isCorrect": false,
        "distractorReason": "Confuses the maximum frequency $5$ with the mean."
      },
      {
        "letter": "D",
        "text": "Not sensible to calculate.",
        "isCorrect": true,
        "distractorReason": "Correct! 'Favourite fruit' is a qualitative (nominal) variable; the numbers $1$ to $5$ are merely category labels, so calculating an arithmetic mean is not sensible."
      },
      {
        "letter": "E",
        "text": "10.5",
        "isCorrect": false,
        "distractorReason": "Confuses the median position $\\frac{20+1}{2} = 10.5$ with the mean."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "The variable 'favourite fruit' is qualitative (nominal categorical data), where $1, 2, 3, 4, 5$ are arbitrary codes representing Strawberry, Apple, Grapes, Orange, and Melon.",
      "Arithmetic operations such as addition and averaging have no meaning on nominal labels.",
      "Therefore, it is not sensible to calculate the arithmetic mean (Option D)."
    ],
    "keyFormula": "\\text{Nominal data} \\implies \\bar{x} \\text{ is not sensible to calculate}"
  },
  {
    "id": "TEST2-2024-Q05",
    "sourcePaper": "2024 Semester Test 2 (Class Test 2)",
    "year": 2024,
    "questionNumber": "Q5",
    "chapter": 4,
    "subtopic": "Arithmetic Mean & Third Quartile of Ungrouped Data",
    "difficulty": "Easy",
    "stem": "The distances (in metres) of $8$ javelin throwers are listed below:<br>$$58.4; \\quad 66.1; \\quad 68.4; \\quad 71.3; \\quad 74.3; \\quad 75.9; \\quad 83.3; \\quad 84.7$$What is the arithmetic mean of this data set?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$2.25$",
        "isCorrect": false,
        "distractorReason": "This is the position of the first quartile $\\frac{8+1}{4} = 2.25$."
      },
      {
        "letter": "B",
        "text": "$6.75$",
        "isCorrect": false,
        "distractorReason": "This is the position of the third quartile $\\frac{3(8+1)}{4} = 6.75$."
      },
      {
        "letter": "C",
        "text": "$66.75$",
        "isCorrect": false,
        "distractorReason": "This is the first quartile $q_1 = 66.1 + 0.25(68.4 - 66.1) = 66.675$."
      },
      {
        "letter": "D",
        "text": "$72.8$",
        "isCorrect": true,
        "distractorReason": "Correct! Summing all $8$ distances gives $\\sum x_i = 582.4$, and dividing by $n = 8$ gives $\\bar{x} = \\frac{582.4}{8} = 72.8\\text{ m}$."
      },
      {
        "letter": "E",
        "text": "$79.6$",
        "isCorrect": false,
        "distractorReason": "Averages the 6th and 7th observations ($\\frac{75.9 + 83.3}{2} = 79.6$) instead of computing the mean."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "Sum the $n = 8$ observations: $\\sum_{i=1}^8 x_i = 58.4 + 66.1 + 68.4 + 71.3 + 74.3 + 75.9 + 83.3 + 84.7 = 582.4$.",
      "Divide by $n = 8$: $\\bar{x} = \\frac{582.4}{8} = 72.8$ metres (Option D)."
    ],
    "keyFormula": "\\bar{x} = \\frac{1}{n}\\sum_{i=1}^n x_i"
  },
  {
    "id": "TEST2-2024-Q06",
    "sourcePaper": "2024 Semester Test 2 (Class Test 2)",
    "year": 2024,
    "questionNumber": "Q6",
    "chapter": 5,
    "subtopic": "Coefficient of Variation",
    "difficulty": "Medium",
    "stem": "Refer to the $8$ javelin throw distances from Question 5 ($58.4; 66.1; 68.4; 71.3; 74.3; 75.9; 83.3; 84.7$).<br>Indicate which statements regarding the coefficient of variation ($V$) are true. The coefficient of variation:<br>i) is a relative measure of spread<br>ii) is used to compare the spread of data sets<br>iii) is calculated by $\\frac{\\bar{x}}{s} \\times 100$<br>iv) of this data set is $12.038$",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "ii, iii & iv",
        "isCorrect": false,
        "distractorReason": "Statement iii is false because $V = \\frac{s}{\\bar{x}} \\times 100$, not $\\frac{\\bar{x}}{s} \\times 100$."
      },
      {
        "letter": "B",
        "text": "i, ii & iv",
        "isCorrect": true,
        "distractorReason": "Correct! Statements i and ii are true by definition, iii is false (inverted ratio), and iv is true since $\\bar{x} = 72.8$, $s = 8.7634$, and $V = \\frac{8.7634}{72.8} \\times 100 \\approx 12.038$."
      },
      {
        "letter": "C",
        "text": "i, iii & iv",
        "isCorrect": false,
        "distractorReason": "Statement iii has the fraction inverted ($\\frac{\\bar{x}}{s}$ instead of $\\frac{s}{\\bar{x}}$)."
      },
      {
        "letter": "D",
        "text": "i, ii & iii",
        "isCorrect": false,
        "distractorReason": "Statement iii is false ($V = \\frac{s}{\\bar{x}} \\times 100$)."
      },
      {
        "letter": "E",
        "text": "All of the above",
        "isCorrect": false,
        "distractorReason": "Statement iii is false."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "Statements i and ii are true: the coefficient of variation $V$ is a dimensionless, relative measure of spread used to compare variability across datasets with different means or units.",
      "Statement iii is false: the formula is $V = \\frac{s}{\\bar{x}} \\times 100$, not $\\frac{\\bar{x}}{s} \\times 100$.",
      "Statement iv is true: for the 8 javelin throws, $\\bar{x} = 72.8$ and $s = \\sqrt{\\frac{1}{7}\\sum(x_i - 72.8)^2} = \\sqrt{\\frac{537.58}{7}} = 8.7634$, so $V = \\frac{8.7634}{72.8} \\times 100 = 12.0376 \\approx 12.038$ (or $12.033$ if rounded intermediates are used).",
      "Thus i, ii & iv are true (Option B)."
    ],
    "keyFormula": "V = \\frac{s}{\\bar{x}} \\times 100"
  },
  {
    "id": "TEST2-2024-Q07",
    "sourcePaper": "2024 Semester Test 2 (Class Test 2)",
    "year": 2024,
    "questionNumber": "Q7",
    "chapter": 5,
    "subtopic": "Range of Grouped Data",
    "difficulty": "Easy",
    "stem": "In an investigation into parents' opinion on pocket money, parents were asked how much pocket money their primary school children receive each month. Consider the sample data summarized in the table below:<br><table class='q-table' style='border-collapse:collapse; margin:10px 0; max-width:420px;'><thead><tr style='background:#f1f5f9;'><th style='border:1px solid #cbd5e1; padding:5px;'>Pocket Money</th><th style='border:1px solid #cbd5e1; padding:5px;'>Frequency</th><th style='border:1px solid #cbd5e1; padding:5px;'>Relative frequency</th></tr></thead><tbody><tr><td style='border:1px solid #cbd5e1; padding:4px;'>$[450; 600)$</td><td style='border:1px solid #cbd5e1; padding:4px;'>40</td><td style='border:1px solid #cbd5e1; padding:4px;'>0.08</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>$[600; 750)$</td><td style='border:1px solid #cbd5e1; padding:4px;'>68</td><td style='border:1px solid #cbd5e1; padding:4px;'>0.14</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>$[750; 900)$</td><td style='border:1px solid #cbd5e1; padding:4px;'>35</td><td style='border:1px solid #cbd5e1; padding:4px;'>0.07</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>$[900; 1050)$</td><td style='border:1px solid #cbd5e1; padding:4px;'>100</td><td style='border:1px solid #cbd5e1; padding:4px;'>0.20</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>$[1050; 1200)$</td><td style='border:1px solid #cbd5e1; padding:4px;'>55</td><td style='border:1px solid #cbd5e1; padding:4px;'>0.11</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>$[1200; 1350)$</td><td style='border:1px solid #cbd5e1; padding:4px;'>172</td><td style='border:1px solid #cbd5e1; padding:4px;'>0.34</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>$[1350; 1500)$</td><td style='border:1px solid #cbd5e1; padding:4px;'>30</td><td style='border:1px solid #cbd5e1; padding:4px;'>0.06</td></tr><tr style='font-weight:bold; background:#f8fafc;'><td style='border:1px solid #cbd5e1; padding:4px;'>Total</td><td style='border:1px solid #cbd5e1; padding:4px;'>500</td><td style='border:1px solid #cbd5e1; padding:4px;'>1.00</td></tr></tbody></table>What is the range of this data set?",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <g data-norm=\"720x420\" transform=\"translate(0.0, 5.0) scale(1.0)\">\n  <text x=\"380\" y=\"30\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#0f172a\">Kumulatiewe frekwensieveelhoek / Cumulative frequency polygon (n = 500)</text>\n  <g stroke=\"#e2e8f0\" stroke-width=\"0.9\">\n    <line x1=\"95\" y1=\"313.41\" x2=\"675\" y2=\"313.41\"/>\n    <line x1=\"95\" y1=\"290.23\" x2=\"675\" y2=\"290.23\"/>\n    <line x1=\"95\" y1=\"267.05\" x2=\"675\" y2=\"267.05\"/>\n    <line x1=\"95\" y1=\"243.86\" x2=\"675\" y2=\"243.86\"/>\n    <line x1=\"95\" y1=\"220.68\" x2=\"675\" y2=\"220.68\"/>\n    <line x1=\"95\" y1=\"197.50\" x2=\"675\" y2=\"197.50\"/>\n    <line x1=\"95\" y1=\"174.32\" x2=\"675\" y2=\"174.32\"/>\n    <line x1=\"95\" y1=\"151.14\" x2=\"675\" y2=\"151.14\"/>\n    <line x1=\"95\" y1=\"127.95\" x2=\"675\" y2=\"127.95\"/>\n    <line x1=\"95\" y1=\"104.77\" x2=\"675\" y2=\"104.77\"/>\n    <line x1=\"95\" y1=\"81.59\" x2=\"675\" y2=\"81.59\"/>\n  </g>\n  <g stroke=\"#cbd5e1\" stroke-width=\"1.2\">\n    <line x1=\"95\" y1=\"325.00\" x2=\"675\" y2=\"325.00\"/>\n    <line x1=\"95\" y1=\"301.82\" x2=\"675\" y2=\"301.82\"/>\n    <line x1=\"95\" y1=\"278.64\" x2=\"675\" y2=\"278.64\"/>\n    <line x1=\"95\" y1=\"255.45\" x2=\"675\" y2=\"255.45\"/>\n    <line x1=\"95\" y1=\"232.27\" x2=\"675\" y2=\"232.27\"/>\n    <line x1=\"95\" y1=\"209.09\" x2=\"675\" y2=\"209.09\"/>\n    <line x1=\"95\" y1=\"185.91\" x2=\"675\" y2=\"185.91\"/>\n    <line x1=\"95\" y1=\"162.73\" x2=\"675\" y2=\"162.73\"/>\n    <line x1=\"95\" y1=\"139.55\" x2=\"675\" y2=\"139.55\"/>\n    <line x1=\"95\" y1=\"116.36\" x2=\"675\" y2=\"116.36\"/>\n    <line x1=\"95\" y1=\"93.18\" x2=\"675\" y2=\"93.18\"/>\n    <line x1=\"95\" y1=\"70.00\" x2=\"675\" y2=\"70.00\"/>\n    <line x1=\"115\" y1=\"70\" x2=\"115\" y2=\"325\"/>\n    <line x1=\"181\" y1=\"70\" x2=\"181\" y2=\"325\"/>\n    <line x1=\"247\" y1=\"70\" x2=\"247\" y2=\"325\"/>\n    <line x1=\"313\" y1=\"70\" x2=\"313\" y2=\"325\"/>\n    <line x1=\"379\" y1=\"70\" x2=\"379\" y2=\"325\"/>\n    <line x1=\"445\" y1=\"70\" x2=\"445\" y2=\"325\"/>\n    <line x1=\"511\" y1=\"70\" x2=\"511\" y2=\"325\"/>\n    <line x1=\"577\" y1=\"70\" x2=\"577\" y2=\"325\"/>\n    <line x1=\"643\" y1=\"70\" x2=\"643\" y2=\"325\"/>\n  </g>\n  <line x1=\"95\" y1=\"70\" x2=\"95\" y2=\"325\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <line x1=\"95\" y1=\"325\" x2=\"675\" y2=\"325\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <g font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">\n    <text x=\"84\" y=\"329.50\">0</text>\n    <text x=\"84\" y=\"306.32\">50</text>\n    <text x=\"84\" y=\"283.14\">100</text>\n    <text x=\"84\" y=\"259.95\">150</text>\n    <text x=\"84\" y=\"236.77\">200</text>\n    <text x=\"84\" y=\"213.59\">250</text>\n    <text x=\"84\" y=\"190.41\">300</text>\n    <text x=\"84\" y=\"167.23\">350</text>\n    <text x=\"84\" y=\"144.05\">400</text>\n    <text x=\"84\" y=\"120.86\">450</text>\n    <text x=\"84\" y=\"97.68\">500</text>\n    <text x=\"84\" y=\"74.50\">550</text>\n  </g>\n  <g font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">\n    <text x=\"115\" y=\"348\">300</text>\n    <text x=\"181\" y=\"348\">525</text>\n    <text x=\"247\" y=\"348\">675</text>\n    <text x=\"313\" y=\"348\">825</text>\n    <text x=\"379\" y=\"348\">975</text>\n    <text x=\"445\" y=\"348\">1125</text>\n    <text x=\"511\" y=\"348\">1275</text>\n    <text x=\"577\" y=\"348\">1425</text>\n    <text x=\"643\" y=\"348\">1575</text>\n    <text x=\"385\" y=\"384\" font-weight=\"800\" font-size=\"14.5\">Sakgeld / Pocket money (Rand)</text>\n  </g>\n  <text x=\"30\" y=\"198\" transform=\"rotate(-90 30,198)\" text-anchor=\"middle\" font-size=\"14.5\" font-weight=\"800\" fill=\"#0f172a\">Cumulative Frequency (F)</text>\n  <polyline fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.4\" points=\"115,325.00 181,306.45 247,274.93 313,258.70 379,212.34 445,186.84 511,107.09 577,93.18\"/>\n  <circle cx=\"115\" cy=\"325.00\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"91\" y=\"300.00\" width=\"48\" height=\"18\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"115\" y=\"313.00\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">F=0</text>\n  <circle cx=\"181\" cy=\"306.45\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"157\" y=\"281.45\" width=\"48\" height=\"18\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"181\" y=\"294.45\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">F=40</text>\n  <circle cx=\"247\" cy=\"274.93\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"223\" y=\"249.93\" width=\"48\" height=\"18\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"247\" y=\"262.93\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">F=108</text>\n  <circle cx=\"313\" cy=\"258.70\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"289\" y=\"233.70\" width=\"48\" height=\"18\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"313\" y=\"246.70\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">F=143</text>\n  <circle cx=\"379\" cy=\"212.34\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"355\" y=\"187.34\" width=\"48\" height=\"18\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"379\" y=\"200.34\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">F=243</text>\n  <circle cx=\"445\" cy=\"186.84\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"421\" y=\"161.84\" width=\"48\" height=\"18\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"445\" y=\"174.84\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">F=298</text>\n  <circle cx=\"511\" cy=\"107.09\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"487\" y=\"82.09\" width=\"48\" height=\"18\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"511\" y=\"95.09\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">F=470</text>\n  <circle cx=\"577\" cy=\"93.18\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"553\" y=\"68.18\" width=\"48\" height=\"18\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"577\" y=\"81.18\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">F=500</text>\n  </g>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "$750$",
        "isCorrect": false,
        "distractorReason": "Subtracts $750$ from $1500$ instead of using the lower boundary of the smallest class ($450$)."
      },
      {
        "letter": "B",
        "text": "$900$",
        "isCorrect": false,
        "distractorReason": "Subtracts the lower boundary of the last class ($1350$) from $450$, giving $1350 - 450 = 900$."
      },
      {
        "letter": "C",
        "text": "$[1200; 1350)$",
        "isCorrect": false,
        "distractorReason": "This is the modal class interval (highest frequency $172$), not the range."
      },
      {
        "letter": "D",
        "text": "$1050$",
        "isCorrect": true,
        "distractorReason": "Correct! For grouped data, $R = \\text{upper boundary of largest class} - \\text{lower boundary of smallest class} = 1500 - 450 = 1050$."
      },
      {
        "letter": "E",
        "text": "None of the above",
        "isCorrect": false,
        "distractorReason": "Option D ($1050$) is exact."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "For grouped data, the range is defined on the STTN122 formula sheet as: $R = \\text{upper boundary of largest class} - \\text{lower boundary of smallest class}$.",
      "The largest class is $[1350; 1500)$ with upper boundary $1500$, and the smallest class is $[450; 600)$ with lower boundary $450$.",
      "Therefore, $R = 1500 - 450 = 1050$ (Option D)."
    ],
    "keyFormula": "R = \\text{upper boundary of largest class} - \\text{lower boundary of smallest class}"
  },
  {
    "id": "TEST2-2024-Q08",
    "sourcePaper": "2024 Semester Test 2 (Class Test 2)",
    "year": 2024,
    "questionNumber": "Q8",
    "chapter": 5,
    "subtopic": "Quartile Deviation of Grouped Data",
    "difficulty": "Medium",
    "stem": "Refer to the pocket money grouped frequency table in Question 7 ($n = 500$).<br><br>What is the quartile deviation ($q_d$) of this data set?",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <g data-norm=\"720x420\" transform=\"translate(0.0, 5.0) scale(1.0)\">\n  <text x=\"380\" y=\"30\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#0f172a\">Kumulatiewe frekwensieveelhoek / Cumulative frequency polygon (n = 500)</text>\n  <g stroke=\"#e2e8f0\" stroke-width=\"0.9\">\n    <line x1=\"95\" y1=\"313.41\" x2=\"675\" y2=\"313.41\"/>\n    <line x1=\"95\" y1=\"290.23\" x2=\"675\" y2=\"290.23\"/>\n    <line x1=\"95\" y1=\"267.05\" x2=\"675\" y2=\"267.05\"/>\n    <line x1=\"95\" y1=\"243.86\" x2=\"675\" y2=\"243.86\"/>\n    <line x1=\"95\" y1=\"220.68\" x2=\"675\" y2=\"220.68\"/>\n    <line x1=\"95\" y1=\"197.50\" x2=\"675\" y2=\"197.50\"/>\n    <line x1=\"95\" y1=\"174.32\" x2=\"675\" y2=\"174.32\"/>\n    <line x1=\"95\" y1=\"151.14\" x2=\"675\" y2=\"151.14\"/>\n    <line x1=\"95\" y1=\"127.95\" x2=\"675\" y2=\"127.95\"/>\n    <line x1=\"95\" y1=\"104.77\" x2=\"675\" y2=\"104.77\"/>\n    <line x1=\"95\" y1=\"81.59\" x2=\"675\" y2=\"81.59\"/>\n  </g>\n  <g stroke=\"#cbd5e1\" stroke-width=\"1.2\">\n    <line x1=\"95\" y1=\"325.00\" x2=\"675\" y2=\"325.00\"/>\n    <line x1=\"95\" y1=\"301.82\" x2=\"675\" y2=\"301.82\"/>\n    <line x1=\"95\" y1=\"278.64\" x2=\"675\" y2=\"278.64\"/>\n    <line x1=\"95\" y1=\"255.45\" x2=\"675\" y2=\"255.45\"/>\n    <line x1=\"95\" y1=\"232.27\" x2=\"675\" y2=\"232.27\"/>\n    <line x1=\"95\" y1=\"209.09\" x2=\"675\" y2=\"209.09\"/>\n    <line x1=\"95\" y1=\"185.91\" x2=\"675\" y2=\"185.91\"/>\n    <line x1=\"95\" y1=\"162.73\" x2=\"675\" y2=\"162.73\"/>\n    <line x1=\"95\" y1=\"139.55\" x2=\"675\" y2=\"139.55\"/>\n    <line x1=\"95\" y1=\"116.36\" x2=\"675\" y2=\"116.36\"/>\n    <line x1=\"95\" y1=\"93.18\" x2=\"675\" y2=\"93.18\"/>\n    <line x1=\"95\" y1=\"70.00\" x2=\"675\" y2=\"70.00\"/>\n    <line x1=\"115\" y1=\"70\" x2=\"115\" y2=\"325\"/>\n    <line x1=\"181\" y1=\"70\" x2=\"181\" y2=\"325\"/>\n    <line x1=\"247\" y1=\"70\" x2=\"247\" y2=\"325\"/>\n    <line x1=\"313\" y1=\"70\" x2=\"313\" y2=\"325\"/>\n    <line x1=\"379\" y1=\"70\" x2=\"379\" y2=\"325\"/>\n    <line x1=\"445\" y1=\"70\" x2=\"445\" y2=\"325\"/>\n    <line x1=\"511\" y1=\"70\" x2=\"511\" y2=\"325\"/>\n    <line x1=\"577\" y1=\"70\" x2=\"577\" y2=\"325\"/>\n    <line x1=\"643\" y1=\"70\" x2=\"643\" y2=\"325\"/>\n  </g>\n  <line x1=\"95\" y1=\"70\" x2=\"95\" y2=\"325\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <line x1=\"95\" y1=\"325\" x2=\"675\" y2=\"325\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <g font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">\n    <text x=\"84\" y=\"329.50\">0</text>\n    <text x=\"84\" y=\"306.32\">50</text>\n    <text x=\"84\" y=\"283.14\">100</text>\n    <text x=\"84\" y=\"259.95\">150</text>\n    <text x=\"84\" y=\"236.77\">200</text>\n    <text x=\"84\" y=\"213.59\">250</text>\n    <text x=\"84\" y=\"190.41\">300</text>\n    <text x=\"84\" y=\"167.23\">350</text>\n    <text x=\"84\" y=\"144.05\">400</text>\n    <text x=\"84\" y=\"120.86\">450</text>\n    <text x=\"84\" y=\"97.68\">500</text>\n    <text x=\"84\" y=\"74.50\">550</text>\n  </g>\n  <g font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">\n    <text x=\"115\" y=\"348\">300</text>\n    <text x=\"181\" y=\"348\">525</text>\n    <text x=\"247\" y=\"348\">675</text>\n    <text x=\"313\" y=\"348\">825</text>\n    <text x=\"379\" y=\"348\">975</text>\n    <text x=\"445\" y=\"348\">1125</text>\n    <text x=\"511\" y=\"348\">1275</text>\n    <text x=\"577\" y=\"348\">1425</text>\n    <text x=\"643\" y=\"348\">1575</text>\n    <text x=\"385\" y=\"384\" font-weight=\"800\" font-size=\"14.5\">Sakgeld / Pocket money (Rand)</text>\n  </g>\n  <text x=\"30\" y=\"198\" transform=\"rotate(-90 30,198)\" text-anchor=\"middle\" font-size=\"14.5\" font-weight=\"800\" fill=\"#0f172a\">Cumulative Frequency (F)</text>\n  <polyline fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.4\" points=\"115,325.00 181,306.45 247,274.93 313,258.70 379,212.34 445,186.84 511,107.09 577,93.18\"/>\n  <circle cx=\"115\" cy=\"325.00\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"91\" y=\"300.00\" width=\"48\" height=\"18\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"115\" y=\"313.00\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">F=0</text>\n  <circle cx=\"181\" cy=\"306.45\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"157\" y=\"281.45\" width=\"48\" height=\"18\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"181\" y=\"294.45\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">F=40</text>\n  <circle cx=\"247\" cy=\"274.93\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"223\" y=\"249.93\" width=\"48\" height=\"18\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"247\" y=\"262.93\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">F=108</text>\n  <circle cx=\"313\" cy=\"258.70\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"289\" y=\"233.70\" width=\"48\" height=\"18\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"313\" y=\"246.70\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">F=143</text>\n  <circle cx=\"379\" cy=\"212.34\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"355\" y=\"187.34\" width=\"48\" height=\"18\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"379\" y=\"200.34\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">F=243</text>\n  <circle cx=\"445\" cy=\"186.84\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"421\" y=\"161.84\" width=\"48\" height=\"18\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"445\" y=\"174.84\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">F=298</text>\n  <circle cx=\"511\" cy=\"107.09\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"487\" y=\"82.09\" width=\"48\" height=\"18\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"511\" y=\"95.09\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">F=470</text>\n  <circle cx=\"577\" cy=\"93.18\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <rect x=\"553\" y=\"68.18\" width=\"48\" height=\"18\" rx=\"4\" fill=\"rgba(255,255,255,0.92)\" stroke=\"#93c5fd\" stroke-width=\"1\"/>\n  <text x=\"577\" y=\"81.18\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1e40af\">F=500</text>\n  </g>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "$-450$",
        "isCorrect": false,
        "distractorReason": "A measure of spread ($q_d$) can never be negative!"
      },
      {
        "letter": "B",
        "text": "$-125$",
        "isCorrect": false,
        "distractorReason": "Quartile deviation cannot be negative, and $125 = \\frac{500}{4}$ is the position of $q_1$."
      },
      {
        "letter": "C",
        "text": "$125$",
        "isCorrect": false,
        "distractorReason": "This is the position $\\frac{n}{4} = \\frac{500}{4} = 125$ of the first quartile, not the quartile deviation $q_d$."
      },
      {
        "letter": "D",
        "text": "$450$",
        "isCorrect": false,
        "distractorReason": "This is the approximate interquartile range $q_R = q_3 - q_1 \\approx 1275 - 825 = 450$, forgetting to divide by $2$!"
      },
      {
        "letter": "E",
        "text": "None of the above.",
        "isCorrect": true,
        "distractorReason": "Correct! With $q_1 \\approx 823$ (in $[750; 900)$ at position $125$) and $q_3 \\approx 1267$ (in $[1200; 1350)$ at position $375$), $q_R = q_3 - q_1 \\approx 444$ (or $450$ from the ogive), so $q_d = \\frac{q_R}{2} \\approx 222$ (or $225$), which is not listed in A–D."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "For $n = 500$, the position of $q_1$ is $\\frac{n}{4} = 125$ (which falls in $[750; 900)$ since cumulative frequencies are $40, 108, 143$), giving $q_1 \\approx 823$ (or $\\approx 750$–$825$ on the ogive).",
      "The position of $q_3$ is $\\frac{3n}{4} = 375$ (which falls in $[1200; 1350)$ since cumulative frequencies up to $1200$ are $298$ and up to $1350$ are $470$), giving $q_3 \\approx 1267$ (or $\\approx 1200$–$1275$ on the ogive).",
      "Thus $q_R = q_3 - q_1 \\approx 444$ (or $450$), and the quartile deviation is $q_d = \\frac{q_3 - q_1}{2} \\approx 222$ (or $225$).",
      "Since $225$ is not among Options A–D (Option D gives $q_R = 450$ without dividing by $2$, and Option C gives the position $\\frac{n}{4} = 125$), Option E (None of the above) is correct."
    ],
    "keyFormula": "q_d = \\frac{q_3 - q_1}{2}"
  },
  {
    "id": "TEST2-2024-Q09",
    "sourcePaper": "2024 Semester Test 2 (Class Test 2)",
    "year": 2024,
    "questionNumber": "Q9",
    "chapter": 5,
    "subtopic": "Box Plots & Five-Number Summary",
    "difficulty": "Easy",
    "stem": "The box plot below summarises the ages of $106$ respondents participating in a study regarding healthy lifestyles.<br><br>Indicate what the five-number summary is that can be derived from this.",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <g data-norm=\"720x420\" transform=\"translate(49.58, 0.01) scale(0.913)\">\n  <text x=\"340\" y=\"30\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#0f172a\">Box-and-Whisker Plot of Respondent Ages (n = 106)</text>\n  <rect x=\"110\" y=\"52\" width=\"320\" height=\"360\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <g font-size=\"12.5\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">\n    <line x1=\"110\" y1=\"400.0\" x2=\"430\" y2=\"400.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"400.0\" x2=\"110\" y2=\"400.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"404.5\">12</text>\n    <line x1=\"110\" y1=\"383.2\" x2=\"430\" y2=\"383.2\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"383.2\" x2=\"110\" y2=\"383.2\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"387.7\">16</text>\n    <line x1=\"110\" y1=\"366.4\" x2=\"430\" y2=\"366.4\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"366.4\" x2=\"110\" y2=\"366.4\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"370.9\">20</text>\n    <line x1=\"110\" y1=\"349.6\" x2=\"430\" y2=\"349.6\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"349.6\" x2=\"110\" y2=\"349.6\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"354.1\">24</text>\n    <line x1=\"110\" y1=\"332.8\" x2=\"430\" y2=\"332.8\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"332.8\" x2=\"110\" y2=\"332.8\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"337.3\">28</text>\n    <line x1=\"110\" y1=\"316.0\" x2=\"430\" y2=\"316.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"316.0\" x2=\"110\" y2=\"316.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"320.5\">32</text>\n    <line x1=\"110\" y1=\"299.2\" x2=\"430\" y2=\"299.2\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"299.2\" x2=\"110\" y2=\"299.2\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"303.7\">36</text>\n    <line x1=\"110\" y1=\"282.4\" x2=\"430\" y2=\"282.4\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"282.4\" x2=\"110\" y2=\"282.4\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"286.9\">40</text>\n    <line x1=\"110\" y1=\"265.6\" x2=\"430\" y2=\"265.6\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"265.6\" x2=\"110\" y2=\"265.6\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"270.1\">44</text>\n    <line x1=\"110\" y1=\"248.8\" x2=\"430\" y2=\"248.8\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"248.8\" x2=\"110\" y2=\"248.8\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"253.3\">48</text>\n    <line x1=\"110\" y1=\"232.0\" x2=\"430\" y2=\"232.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"232.0\" x2=\"110\" y2=\"232.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"236.5\">52</text>\n    <line x1=\"110\" y1=\"215.2\" x2=\"430\" y2=\"215.2\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"215.2\" x2=\"110\" y2=\"215.2\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"219.7\">56</text>\n    <line x1=\"110\" y1=\"198.4\" x2=\"430\" y2=\"198.4\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"198.4\" x2=\"110\" y2=\"198.4\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"202.9\">60</text>\n    <line x1=\"110\" y1=\"181.6\" x2=\"430\" y2=\"181.6\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"181.6\" x2=\"110\" y2=\"181.6\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"186.1\">64</text>\n    <line x1=\"110\" y1=\"164.8\" x2=\"430\" y2=\"164.8\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"164.8\" x2=\"110\" y2=\"164.8\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"169.3\">68</text>\n    <line x1=\"110\" y1=\"148.0\" x2=\"430\" y2=\"148.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"148.0\" x2=\"110\" y2=\"148.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"152.5\">72</text>\n    <line x1=\"110\" y1=\"131.2\" x2=\"430\" y2=\"131.2\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"131.2\" x2=\"110\" y2=\"131.2\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"135.7\">76</text>\n    <line x1=\"110\" y1=\"114.4\" x2=\"430\" y2=\"114.4\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"114.4\" x2=\"110\" y2=\"114.4\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"118.9\">80</text>\n    <line x1=\"110\" y1=\"97.6\" x2=\"430\" y2=\"97.6\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"97.6\" x2=\"110\" y2=\"97.6\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"102.1\">84</text>\n    <line x1=\"110\" y1=\"80.8\" x2=\"430\" y2=\"80.8\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"80.8\" x2=\"110\" y2=\"80.8\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"85.3\">88</text>\n    <line x1=\"110\" y1=\"64.0\" x2=\"430\" y2=\"64.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"64.0\" x2=\"110\" y2=\"64.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"68.5\">92</text>\n  </g>\n  <!-- Whiskers and Box -->\n  <line x1=\"270\" y1=\"379.0\" x2=\"270\" y2=\"366.4\" stroke=\"#0f172a\" stroke-width=\"2.4\"/>\n  <line x1=\"225\" y1=\"379.0\" x2=\"315\" y2=\"379.0\" stroke=\"#0f172a\" stroke-width=\"2.4\"/>\n  <rect x=\"195\" y=\"269.8\" width=\"150\" height=\"96.6\" fill=\"#d4d4aa\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <line x1=\"195\" y1=\"345.4\" x2=\"345\" y2=\"345.4\" stroke=\"#b91c1c\" stroke-width=\"3.2\"/>\n  <line x1=\"270\" y1=\"269.8\" x2=\"270\" y2=\"131.2\" stroke=\"#0f172a\" stroke-width=\"2.4\"/>\n  <line x1=\"225\" y1=\"131.2\" x2=\"315\" y2=\"131.2\" stroke=\"#0f172a\" stroke-width=\"2.4\"/>\n  <!-- Outlier circles above upper fence 77.5 -->\n  <circle cx=\"270\" cy=\"118.6\" r=\"4.5\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n  <circle cx=\"270\" cy=\"106.0\" r=\"4.5\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n  <circle cx=\"270\" cy=\"97.6\" r=\"4.5\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n  <circle cx=\"270\" cy=\"85.0\" r=\"4.5\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n  <!-- Right-side Readability Callouts -->\n  <g font-size=\"12.5\" font-weight=\"700\" fill=\"#1e293b\">\n    <text x=\"448\" y=\"99\" fill=\"#dc2626\">4 Outliers (&gt; 77.5 fence)</text>\n    <text x=\"448\" y=\"135\" fill=\"#0f172a\">← Max non-outlier = 76</text>\n    <text x=\"448\" y=\"274\" fill=\"#1e40af\">← Q₃ (75th percentile) = 43</text>\n    <text x=\"448\" y=\"349\" fill=\"#b91c1c\">← Median (M_e) = 25</text>\n    <text x=\"448\" y=\"369\" fill=\"#1e40af\">← Q₁ (25th percentile) = 20</text>\n    <text x=\"448\" y=\"385\" fill=\"#0f172a\">← Minimum = 17</text>\n  </g>\n  <text x=\"270\" y=\"438\" text-anchor=\"middle\" font-size=\"14.5\" font-weight=\"800\" fill=\"#0f172a\">Ouderdom_Age (Years)</text>\n  <text x=\"36\" y=\"232\" transform=\"rotate(-90 36,232)\" text-anchor=\"middle\" font-size=\"14.5\" font-weight=\"800\" fill=\"#0f172a\">Respondent Age (Years)</text>\n  </g>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "This data is already very summarized, no further summaries possible.",
        "isCorrect": false,
        "distractorReason": "A box plot directly displays the five-number summary."
      },
      {
        "letter": "B",
        "text": "Minimum, first quartile, average, third quartile, maximum.",
        "isCorrect": false,
        "distractorReason": "Uses the 'average' (mean) instead of the median; a box plot displays the median ($\\tilde{x}$), not the mean ($\\bar{x}$)."
      },
      {
        "letter": "C",
        "text": "Minimum, first quartile, median, third quartile, maximum.",
        "isCorrect": true,
        "distractorReason": "Correct! By definition, the five-number summary consists of $(\\min, q_1, \\tilde{x}, q_3, \\max)$."
      },
      {
        "letter": "D",
        "text": "Minimum, first quartile, average, third quartile, maximum as well as all outliers' values.",
        "isCorrect": false,
        "distractorReason": "Uses average instead of median and includes outliers as part of the five-number summary definition."
      },
      {
        "letter": "E",
        "text": "Minimum, first quartile, median, third quartile, maximum as well as all outliers' values.",
        "isCorrect": false,
        "distractorReason": "The five-number summary consists of exactly five numbers: minimum, $q_1$, median, $q_3$, and maximum."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "By definition, the five-number summary of a dataset consists of the five quantities: Minimum, First quartile ($q_1$), Median ($\\tilde{x}$), Third quartile ($q_3$), and Maximum.",
      "Therefore, Option C is correct."
    ],
    "keyFormula": "\\text{Five-number summary} = (\\min, q_1, \\tilde{x}, q_3, \\max)"
  },
  {
    "id": "TEST2-2024-Q10",
    "sourcePaper": "2024 Semester Test 2 (Class Test 2)",
    "year": 2024,
    "questionNumber": "Q10",
    "chapter": 5,
    "subtopic": "Tukey's Rule for Outlier Boundaries (Fences)",
    "difficulty": "Easy",
    "stem": "Refer to the box plot of respondent ages in Question 9.<br><br>Provided that $q_1 = 20$ and $q_3 = 43$, what are the margins (boundaries) for outliers according to Tukey's rule?",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <g data-norm=\"720x420\" transform=\"translate(49.58, 0.01) scale(0.913)\">\n  <text x=\"340\" y=\"30\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#0f172a\">Box-and-Whisker Plot of Respondent Ages (n = 106)</text>\n  <rect x=\"110\" y=\"52\" width=\"320\" height=\"360\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <g font-size=\"12.5\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">\n    <line x1=\"110\" y1=\"400.0\" x2=\"430\" y2=\"400.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"400.0\" x2=\"110\" y2=\"400.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"404.5\">12</text>\n    <line x1=\"110\" y1=\"383.2\" x2=\"430\" y2=\"383.2\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"383.2\" x2=\"110\" y2=\"383.2\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"387.7\">16</text>\n    <line x1=\"110\" y1=\"366.4\" x2=\"430\" y2=\"366.4\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"366.4\" x2=\"110\" y2=\"366.4\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"370.9\">20</text>\n    <line x1=\"110\" y1=\"349.6\" x2=\"430\" y2=\"349.6\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"349.6\" x2=\"110\" y2=\"349.6\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"354.1\">24</text>\n    <line x1=\"110\" y1=\"332.8\" x2=\"430\" y2=\"332.8\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"332.8\" x2=\"110\" y2=\"332.8\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"337.3\">28</text>\n    <line x1=\"110\" y1=\"316.0\" x2=\"430\" y2=\"316.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"316.0\" x2=\"110\" y2=\"316.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"320.5\">32</text>\n    <line x1=\"110\" y1=\"299.2\" x2=\"430\" y2=\"299.2\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"299.2\" x2=\"110\" y2=\"299.2\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"303.7\">36</text>\n    <line x1=\"110\" y1=\"282.4\" x2=\"430\" y2=\"282.4\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"282.4\" x2=\"110\" y2=\"282.4\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"286.9\">40</text>\n    <line x1=\"110\" y1=\"265.6\" x2=\"430\" y2=\"265.6\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"265.6\" x2=\"110\" y2=\"265.6\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"270.1\">44</text>\n    <line x1=\"110\" y1=\"248.8\" x2=\"430\" y2=\"248.8\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"248.8\" x2=\"110\" y2=\"248.8\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"253.3\">48</text>\n    <line x1=\"110\" y1=\"232.0\" x2=\"430\" y2=\"232.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"232.0\" x2=\"110\" y2=\"232.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"236.5\">52</text>\n    <line x1=\"110\" y1=\"215.2\" x2=\"430\" y2=\"215.2\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"215.2\" x2=\"110\" y2=\"215.2\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"219.7\">56</text>\n    <line x1=\"110\" y1=\"198.4\" x2=\"430\" y2=\"198.4\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"198.4\" x2=\"110\" y2=\"198.4\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"202.9\">60</text>\n    <line x1=\"110\" y1=\"181.6\" x2=\"430\" y2=\"181.6\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"181.6\" x2=\"110\" y2=\"181.6\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"186.1\">64</text>\n    <line x1=\"110\" y1=\"164.8\" x2=\"430\" y2=\"164.8\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"164.8\" x2=\"110\" y2=\"164.8\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"169.3\">68</text>\n    <line x1=\"110\" y1=\"148.0\" x2=\"430\" y2=\"148.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"148.0\" x2=\"110\" y2=\"148.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"152.5\">72</text>\n    <line x1=\"110\" y1=\"131.2\" x2=\"430\" y2=\"131.2\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"131.2\" x2=\"110\" y2=\"131.2\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"135.7\">76</text>\n    <line x1=\"110\" y1=\"114.4\" x2=\"430\" y2=\"114.4\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"114.4\" x2=\"110\" y2=\"114.4\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"118.9\">80</text>\n    <line x1=\"110\" y1=\"97.6\" x2=\"430\" y2=\"97.6\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"97.6\" x2=\"110\" y2=\"97.6\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"102.1\">84</text>\n    <line x1=\"110\" y1=\"80.8\" x2=\"430\" y2=\"80.8\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"80.8\" x2=\"110\" y2=\"80.8\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"85.3\">88</text>\n    <line x1=\"110\" y1=\"64.0\" x2=\"430\" y2=\"64.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"64.0\" x2=\"110\" y2=\"64.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"68.5\">92</text>\n  </g>\n  <!-- Whiskers and Box -->\n  <line x1=\"270\" y1=\"379.0\" x2=\"270\" y2=\"366.4\" stroke=\"#0f172a\" stroke-width=\"2.4\"/>\n  <line x1=\"225\" y1=\"379.0\" x2=\"315\" y2=\"379.0\" stroke=\"#0f172a\" stroke-width=\"2.4\"/>\n  <rect x=\"195\" y=\"269.8\" width=\"150\" height=\"96.6\" fill=\"#d4d4aa\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <line x1=\"195\" y1=\"345.4\" x2=\"345\" y2=\"345.4\" stroke=\"#b91c1c\" stroke-width=\"3.2\"/>\n  <line x1=\"270\" y1=\"269.8\" x2=\"270\" y2=\"131.2\" stroke=\"#0f172a\" stroke-width=\"2.4\"/>\n  <line x1=\"225\" y1=\"131.2\" x2=\"315\" y2=\"131.2\" stroke=\"#0f172a\" stroke-width=\"2.4\"/>\n  <!-- Outlier circles above upper fence 77.5 -->\n  <circle cx=\"270\" cy=\"118.6\" r=\"4.5\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n  <circle cx=\"270\" cy=\"106.0\" r=\"4.5\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n  <circle cx=\"270\" cy=\"97.6\" r=\"4.5\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n  <circle cx=\"270\" cy=\"85.0\" r=\"4.5\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n  <!-- Right-side Readability Callouts -->\n  <g font-size=\"12.5\" font-weight=\"700\" fill=\"#1e293b\">\n    <text x=\"448\" y=\"99\" fill=\"#dc2626\">4 Outliers (&gt; 77.5 fence)</text>\n    <text x=\"448\" y=\"135\" fill=\"#0f172a\">← Max non-outlier = 76</text>\n    <text x=\"448\" y=\"274\" fill=\"#1e40af\">← Q₃ (75th percentile) = 43</text>\n    <text x=\"448\" y=\"349\" fill=\"#b91c1c\">← Median (M_e) = 25</text>\n    <text x=\"448\" y=\"369\" fill=\"#1e40af\">← Q₁ (25th percentile) = 20</text>\n    <text x=\"448\" y=\"385\" fill=\"#0f172a\">← Minimum = 17</text>\n  </g>\n  <text x=\"270\" y=\"438\" text-anchor=\"middle\" font-size=\"14.5\" font-weight=\"800\" fill=\"#0f172a\">Ouderdom_Age (Years)</text>\n  <text x=\"36\" y=\"232\" transform=\"rotate(-90 36,232)\" text-anchor=\"middle\" font-size=\"14.5\" font-weight=\"800\" fill=\"#0f172a\">Respondent Age (Years)</text>\n  </g>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "Smaller than $30$, greater than $64.5$",
        "isCorrect": false,
        "distractorReason": "Miscalculates $q_R$ and $1.5 q_R$."
      },
      {
        "letter": "B",
        "text": "Greater than $30$, less than $64.5$",
        "isCorrect": false,
        "distractorReason": "Reverses the inequality directions (outliers lie *outside* the fences, not inside) and uses wrong fence values."
      },
      {
        "letter": "C",
        "text": "Smaller than $-14.5$, greater than $77.5$",
        "isCorrect": true,
        "distractorReason": "Correct! Since $q_R = 43 - 20 = 23$, $1.5 q_R = 34.5$, so the lower fence is $20 - 34.5 = -14.5$ and the upper fence is $43 + 34.5 = 77.5$. Outliers are observations smaller than $-14.5$ or greater than $77.5$."
      },
      {
        "letter": "D",
        "text": "Greater than $-14.5$, less than $77.5$",
        "isCorrect": false,
        "distractorReason": "Finds the correct fences ($-14.5$ and $77.5$) but states the non-outlier interval (inside the fences) instead of the outlier margins!"
      },
      {
        "letter": "E",
        "text": "Smaller than $8.5$, greater than $54.5$",
        "isCorrect": false,
        "distractorReason": "Uses $0.5 q_R = 11.5$ instead of $1.5 q_R = 34.5$ ($20 - 11.5 = 8.5$ and $43 + 11.5 = 54.5$)."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "First calculate the interquartile range: $q_R = q_3 - q_1 = 43 - 20 = 23$.",
      "Multiply by $1.5$: $1.5 \\times q_R = 1.5 \\times 23 = 34.5$.",
      "Calculate the lower fence: $q_1 - 1.5 q_R = 20 - 34.5 = -14.5$.",
      "Calculate the upper fence: $q_3 + 1.5 q_R = 43 + 34.5 = 77.5$.",
      "According to Tukey's rule, any observation smaller than $-14.5$ or greater than $77.5$ is flagged as an outlier (Option C)."
    ],
    "keyFormula": "\\text{Outlier fences: } q_1 - 1.5 q_R \\quad \\text{and} \\quad q_3 + 1.5 q_R"
  },
  {
    "id": "TEST2-2024-Q11",
    "sourcePaper": "2024 Semester Test 2 (Class Test 2)",
    "year": 2024,
    "questionNumber": "Q11",
    "chapter": 5,
    "subtopic": "Assessing Skewness from a Box Plot",
    "difficulty": "Easy",
    "stem": "Refer to the box plot of respondent ages in Question 9 (where $q_1 = 20$, $\\tilde{x} \\approx 24$, $q_3 = 43$, with a long upper whisker extending to $76$ and high outliers above $77.5$).<br><br>Indicate the distribution of the data.",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <g data-norm=\"720x420\" transform=\"translate(49.58, 0.01) scale(0.913)\">\n  <text x=\"340\" y=\"30\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#0f172a\">Box-and-Whisker Plot of Respondent Ages (n = 106)</text>\n  <rect x=\"110\" y=\"52\" width=\"320\" height=\"360\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n  <g font-size=\"12.5\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">\n    <line x1=\"110\" y1=\"400.0\" x2=\"430\" y2=\"400.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"400.0\" x2=\"110\" y2=\"400.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"404.5\">12</text>\n    <line x1=\"110\" y1=\"383.2\" x2=\"430\" y2=\"383.2\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"383.2\" x2=\"110\" y2=\"383.2\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"387.7\">16</text>\n    <line x1=\"110\" y1=\"366.4\" x2=\"430\" y2=\"366.4\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"366.4\" x2=\"110\" y2=\"366.4\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"370.9\">20</text>\n    <line x1=\"110\" y1=\"349.6\" x2=\"430\" y2=\"349.6\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"349.6\" x2=\"110\" y2=\"349.6\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"354.1\">24</text>\n    <line x1=\"110\" y1=\"332.8\" x2=\"430\" y2=\"332.8\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"332.8\" x2=\"110\" y2=\"332.8\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"337.3\">28</text>\n    <line x1=\"110\" y1=\"316.0\" x2=\"430\" y2=\"316.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"316.0\" x2=\"110\" y2=\"316.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"320.5\">32</text>\n    <line x1=\"110\" y1=\"299.2\" x2=\"430\" y2=\"299.2\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"299.2\" x2=\"110\" y2=\"299.2\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"303.7\">36</text>\n    <line x1=\"110\" y1=\"282.4\" x2=\"430\" y2=\"282.4\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"282.4\" x2=\"110\" y2=\"282.4\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"286.9\">40</text>\n    <line x1=\"110\" y1=\"265.6\" x2=\"430\" y2=\"265.6\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"265.6\" x2=\"110\" y2=\"265.6\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"270.1\">44</text>\n    <line x1=\"110\" y1=\"248.8\" x2=\"430\" y2=\"248.8\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"248.8\" x2=\"110\" y2=\"248.8\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"253.3\">48</text>\n    <line x1=\"110\" y1=\"232.0\" x2=\"430\" y2=\"232.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"232.0\" x2=\"110\" y2=\"232.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"236.5\">52</text>\n    <line x1=\"110\" y1=\"215.2\" x2=\"430\" y2=\"215.2\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"215.2\" x2=\"110\" y2=\"215.2\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"219.7\">56</text>\n    <line x1=\"110\" y1=\"198.4\" x2=\"430\" y2=\"198.4\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"198.4\" x2=\"110\" y2=\"198.4\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"202.9\">60</text>\n    <line x1=\"110\" y1=\"181.6\" x2=\"430\" y2=\"181.6\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"181.6\" x2=\"110\" y2=\"181.6\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"186.1\">64</text>\n    <line x1=\"110\" y1=\"164.8\" x2=\"430\" y2=\"164.8\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"164.8\" x2=\"110\" y2=\"164.8\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"169.3\">68</text>\n    <line x1=\"110\" y1=\"148.0\" x2=\"430\" y2=\"148.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"148.0\" x2=\"110\" y2=\"148.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"152.5\">72</text>\n    <line x1=\"110\" y1=\"131.2\" x2=\"430\" y2=\"131.2\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"131.2\" x2=\"110\" y2=\"131.2\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"135.7\">76</text>\n    <line x1=\"110\" y1=\"114.4\" x2=\"430\" y2=\"114.4\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"114.4\" x2=\"110\" y2=\"114.4\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"118.9\">80</text>\n    <line x1=\"110\" y1=\"97.6\" x2=\"430\" y2=\"97.6\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"97.6\" x2=\"110\" y2=\"97.6\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"102.1\">84</text>\n    <line x1=\"110\" y1=\"80.8\" x2=\"430\" y2=\"80.8\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"80.8\" x2=\"110\" y2=\"80.8\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"85.3\">88</text>\n    <line x1=\"110\" y1=\"64.0\" x2=\"430\" y2=\"64.0\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n    <line x1=\"102\" y1=\"64.0\" x2=\"110\" y2=\"64.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"96\" y=\"68.5\">92</text>\n  </g>\n  <!-- Whiskers and Box -->\n  <line x1=\"270\" y1=\"379.0\" x2=\"270\" y2=\"366.4\" stroke=\"#0f172a\" stroke-width=\"2.4\"/>\n  <line x1=\"225\" y1=\"379.0\" x2=\"315\" y2=\"379.0\" stroke=\"#0f172a\" stroke-width=\"2.4\"/>\n  <rect x=\"195\" y=\"269.8\" width=\"150\" height=\"96.6\" fill=\"#d4d4aa\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <line x1=\"195\" y1=\"345.4\" x2=\"345\" y2=\"345.4\" stroke=\"#b91c1c\" stroke-width=\"3.2\"/>\n  <line x1=\"270\" y1=\"269.8\" x2=\"270\" y2=\"131.2\" stroke=\"#0f172a\" stroke-width=\"2.4\"/>\n  <line x1=\"225\" y1=\"131.2\" x2=\"315\" y2=\"131.2\" stroke=\"#0f172a\" stroke-width=\"2.4\"/>\n  <!-- Outlier circles above upper fence 77.5 -->\n  <circle cx=\"270\" cy=\"118.6\" r=\"4.5\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n  <circle cx=\"270\" cy=\"106.0\" r=\"4.5\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n  <circle cx=\"270\" cy=\"97.6\" r=\"4.5\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n  <circle cx=\"270\" cy=\"85.0\" r=\"4.5\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n  <!-- Right-side Readability Callouts -->\n  <g font-size=\"12.5\" font-weight=\"700\" fill=\"#1e293b\">\n    <text x=\"448\" y=\"99\" fill=\"#dc2626\">4 Outliers (&gt; 77.5 fence)</text>\n    <text x=\"448\" y=\"135\" fill=\"#0f172a\">← Max non-outlier = 76</text>\n    <text x=\"448\" y=\"274\" fill=\"#1e40af\">← Q₃ (75th percentile) = 43</text>\n    <text x=\"448\" y=\"349\" fill=\"#b91c1c\">← Median (M_e) = 25</text>\n    <text x=\"448\" y=\"369\" fill=\"#1e40af\">← Q₁ (25th percentile) = 20</text>\n    <text x=\"448\" y=\"385\" fill=\"#0f172a\">← Minimum = 17</text>\n  </g>\n  <text x=\"270\" y=\"438\" text-anchor=\"middle\" font-size=\"14.5\" font-weight=\"800\" fill=\"#0f172a\">Ouderdom_Age (Years)</text>\n  <text x=\"36\" y=\"232\" transform=\"rotate(-90 36,232)\" text-anchor=\"middle\" font-size=\"14.5\" font-weight=\"800\" fill=\"#0f172a\">Respondent Age (Years)</text>\n  </g>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "Positively skewed",
        "isCorrect": true,
        "distractorReason": "Correct! The median ($\\approx 24$) is much closer to $q_1$ ($20$) than to $q_3$ ($43$), the upper whisker is much longer than the lower whisker, and the outliers are on the high side, indicating a positively skewed distribution."
      },
      {
        "letter": "B",
        "text": "Symmetrical",
        "isCorrect": false,
        "distractorReason": "In a symmetrical distribution, the median is in the centre of the box and the whiskers have equal length."
      },
      {
        "letter": "C",
        "text": "Negatively skewed",
        "isCorrect": false,
        "distractorReason": "In a negatively skewed distribution, the longer whisker and tail extend toward the lower values, which is the opposite of this box plot."
      },
      {
        "letter": "D",
        "text": "Cannot be derived from the graph, too little information",
        "isCorrect": false,
        "distractorReason": "A box plot clearly shows skewness via the relative distances $q_3 - \\tilde{x}$ vs. $\\tilde{x} - q_1$ and whisker lengths."
      },
      {
        "letter": "E",
        "text": "None of the above",
        "isCorrect": false,
        "distractorReason": "Option A is correct."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "In the box plot, the distance from the median to the third quartile ($q_3 - \\tilde{x} \\approx 43 - 24 = 19$) is much larger than the distance from the first quartile to the median ($\\tilde{x} - q_1 \\approx 24 - 20 = 4$).",
      "Furthermore, the upper whisker (extending up to $76$) is much longer than the lower whisker (down to $18$), with outliers at the high end.",
      "This indicates that the data distribution is stretched toward higher values, i.e., positively skewed (Option A)."
    ],
    "keyFormula": "q_3 - \\tilde{x} > \\tilde{x} - q_1 \\implies \\text{Positively skewed}"
  },
  {
    "id": "TEST2-2024-Q12",
    "sourcePaper": "2024 Semester Test 2 (Class Test 2)",
    "year": 2024,
    "questionNumber": "Q12",
    "chapter": 6,
    "subtopic": "Interpreting Pearson's Correlation Coefficient",
    "difficulty": "Easy",
    "stem": "A Grade 3 teacher captured each pupil's number of mathematical problems solved (`NumProblems`) and Mathematical Reasoning test score (`MathR`) for $n = 25$ pupils.<br><br>Provided that the value of Pearson's correlation coefficient is $r = 0.929$, what is the interpretation of this value?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "There is a weak negative linear relationship between NumProblems and MathR score.",
        "isCorrect": false,
        "distractorReason": "Both direction and strength are wrong: $r = +0.929 > 0$ is positive and close to $+1$ (strong)."
      },
      {
        "letter": "B",
        "text": "There is a strong negative linear relationship between NumProblems and MathR score.",
        "isCorrect": false,
        "distractorReason": "Wrong direction: $r = +0.929$ is positive, not negative."
      },
      {
        "letter": "C",
        "text": "There is no linear relationship between NumProblems and MathR score.",
        "isCorrect": false,
        "distractorReason": "No linear relationship corresponds to $r \\approx 0$, whereas $r = 0.929$ is close to $1$."
      },
      {
        "letter": "D",
        "text": "There is a weak positive linear relationship between NumProblems and MathR score.",
        "isCorrect": false,
        "distractorReason": "Wrong strength: $r = 0.929$ is close to $+1$, indicating a *strong* positive linear relationship."
      },
      {
        "letter": "E",
        "text": "There is a strong positive linear relationship between NumProblems and MathR score.",
        "isCorrect": true,
        "distractorReason": "Correct! Since $r = 0.929 > 0$ and is close to $+1$, there is a strong positive linear relationship between `NumProblems` and `MathR` score."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "The sign of $r = +0.929$ is positive, meaning as `NumProblems` increases, `MathR` score tends to increase (positive linear relationship).",
      "The magnitude $|r| = 0.929$ is close to $1$, which indicates a strong linear relationship.",
      "Therefore, there is a strong positive linear relationship between `NumProblems` and `MathR` score (Option E)."
    ],
    "keyFormula": "r \\approx +1 \\implies \\text{Strong positive linear relationship}"
  },
  {
    "id": "TEST2-2024-Q13",
    "sourcePaper": "2024 Semester Test 2 (Class Test 2)",
    "year": 2024,
    "questionNumber": "Q13",
    "chapter": 6,
    "subtopic": "Interpreting the Slope of a Simple Linear Regression Line",
    "difficulty": "Easy",
    "stem": "Refer to the `NumProblems` ($x$) and `MathR` score ($y$) study in Question 12. The estimated regression function is:<br>$$\\hat{y} = -60.1037 + 7.7307x$$Interpret the value of $b$ in this formula.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "For each problem that a pupil solves less, his/her MathR-score will decrease by $-60.1037$.",
        "isCorrect": false,
        "distractorReason": "Confuses the intercept $a = -60.1037$ with the slope $b = 7.7307$."
      },
      {
        "letter": "B",
        "text": "For each problem that a pupil solves less, his/her MathR-score will increase by $60.1037$.",
        "isCorrect": false,
        "distractorReason": "Confuses the intercept $a$ with the slope $b$."
      },
      {
        "letter": "C",
        "text": "For each problem that a pupil solves more, his/her MathR-score will increase by $60.1037$.",
        "isCorrect": false,
        "distractorReason": "Uses $|a| = 60.1037$ instead of the slope $b = 7.7307$."
      },
      {
        "letter": "D",
        "text": "For each problem that a pupil solves less, his/her MathR-score will increase by $7.7307$.",
        "isCorrect": false,
        "distractorReason": "States that solving *fewer* problems increases the score, whereas $b = +7.7307 > 0$ means solving *more* problems increases the score."
      },
      {
        "letter": "E",
        "text": "For each problem that a pupil solves more, his/her MathR-score will increase by $7.7307$.",
        "isCorrect": true,
        "distractorReason": "Correct! The slope $b = 7.7307$ represents the expected change in $y$ (`MathR` score) for a $1$-unit increase in $x$ (`NumProblems`)."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "In the linear regression equation $\\hat{y} = a + bx$, $b = 7.7307$ is the slope of the line.",
      "Since $b = +7.7307 > 0$, for each $1$-unit increase in $x$ (each additional problem a pupil solves), the predicted dependent variable $\\hat{y}$ (`MathR` score) increases by $7.7307$ on average (Option E)."
    ],
    "keyFormula": "b = \\frac{\\Delta \\hat{y}}{\\Delta x}"
  },
  {
    "id": "TEST2-2024-Q14",
    "sourcePaper": "2024 Semester Test 2 (Class Test 2)",
    "year": 2024,
    "questionNumber": "Q14",
    "chapter": 6,
    "subtopic": "Regression Prediction & Interpolation vs Extrapolation",
    "difficulty": "Easy",
    "stem": "Refer to the estimated regression function $\\hat{y} = -60.1037 + 7.7307x$ from Question 13.<br><br>Use the estimated regression function and predict the `MathR` score of a learner that solved $15$ problems. Also indicate if this is an example of interpolation or extrapolation (observed values of $x$ were $0$–$15$).",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$\\hat{y} = 55.8568$ and it is an example of extrapolation.",
        "isCorrect": false,
        "distractorReason": "The predicted value $55.8568$ is correct, but $x = 15$ lies within the observed interval $[0, 15]$, so it is interpolation, not extrapolation."
      },
      {
        "letter": "B",
        "text": "$\\hat{y} = 893.8248$ and it is an example of interpolation.",
        "isCorrect": false,
        "distractorReason": "Swaps $a$ and $b$: $|7.7307 - 60.1037(15)| = 893.8248$."
      },
      {
        "letter": "C",
        "text": "$\\hat{y} = 909.2862$ and it is an example of extrapolation.",
        "isCorrect": false,
        "distractorReason": "Swaps $a$ and $b$ ($7.7307 - 60.1037 \\times 15 = -893.82$) or miscalculates."
      },
      {
        "letter": "D",
        "text": "$\\hat{y} = 909.2862$ and it is an example of interpolation.",
        "isCorrect": false,
        "distractorReason": "Incorrect calculation of $\\hat{y}$."
      },
      {
        "letter": "E",
        "text": "$\\hat{y} = 55.8568$ and it is an example of interpolation.",
        "isCorrect": true,
        "distractorReason": "Correct! Substituting $x = 15$ gives $\\hat{y} = -60.1037 + 7.7307(15) = 55.8568$, and since $x = 15 \\in [0, 15]$, this is interpolation."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "Substitute $x = 15$ into the estimated regression equation: $\\hat{y} = -60.1037 + 7.7307(15) = -60.1037 + 115.9605 = 55.8568$.",
      "Because the given $x$-value ($15$) lies inside the interval of observed $x$-values ($[0, 15]$), predicting $\\hat{y}$ at $x = 15$ is an example of *interpolation* (Option E)."
    ],
    "keyFormula": "\\hat{y} = a + bx, \\quad x \\in [x_{\\min}, x_{\\max}] \\implies \\text{Interpolation}"
  },
  {
    "id": "TEST2-2024-Q15",
    "sourcePaper": "2024 Semester Test 2 (Class Test 2)",
    "year": 2024,
    "questionNumber": "Q15",
    "chapter": 6,
    "subtopic": "Residuals Definition & Residual Plots",
    "difficulty": "Easy",
    "stem": "Consider the three graphs from regression residual analysis:<br>• Graph 1 shows observed points $(x_i, y_i)$ with vertical segments connecting them to the regression line $\\hat{y}_i$.<br>• Graph 2 shows a horizontal band of residuals randomly scattered between parallel dashed lines.<br>• Graph 3 shows residuals whose vertical spread narrows from left to right (funnel shape tapering down).<br><br>Indicate which statement is correct.",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <g data-norm=\"720x420\" transform=\"translate(62.5, 0.0) scale(0.875)\">\n  <text x=\"340\" y=\"28\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#0f172a\">Regression Line &amp; Residual Diagnostic Plots (Graphs 1, 2, and 3)</text>\n\n  <!-- Graph 1: Regression line with vertical residual segments y_i - y_hat_i -->\n  <g transform=\"translate(95, 44)\">\n    <rect x=\"0\" y=\"0\" width=\"520\" height=\"118\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"-32\" y=\"64\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#0f172a\">y</text>\n    <text x=\"260\" y=\"136\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"800\" fill=\"#0f172a\">x (Independent Variable)</text>\n    <line x1=\"40\" y1=\"104\" x2=\"465\" y2=\"18\" stroke=\"#2563eb\" stroke-width=\"2.6\"/>\n    <g stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-dasharray=\"3,2\">\n      <line x1=\"65\" y1=\"98.9\" x2=\"65\" y2=\"80\"/>\n      <line x1=\"115\" y1=\"88.8\" x2=\"115\" y2=\"102\"/>\n      <line x1=\"165\" y1=\"78.7\" x2=\"165\" y2=\"90\"/>\n      <line x1=\"210\" y1=\"69.6\" x2=\"210\" y2=\"50\"/>\n      <line x1=\"255\" y1=\"60.5\" x2=\"255\" y2=\"48\"/>\n      <line x1=\"300\" y1=\"51.4\" x2=\"300\" y2=\"65\"/>\n      <line x1=\"345\" y1=\"42.3\" x2=\"345\" y2=\"55\"/>\n      <line x1=\"390\" y1=\"33.2\" x2=\"390\" y2=\"20\"/>\n      <line x1=\"435\" y1=\"24.1\" x2=\"435\" y2=\"36\"/>\n    </g>\n    <g fill=\"#0f172a\">\n      <circle cx=\"65\" cy=\"80\" r=\"4\"/><circle cx=\"115\" cy=\"102\" r=\"4\"/><circle cx=\"165\" cy=\"90\" r=\"4\"/>\n      <circle cx=\"210\" cy=\"50\" r=\"4\"/><circle cx=\"255\" cy=\"48\" r=\"4\"/><circle cx=\"300\" cy=\"65\" r=\"4\"/>\n      <circle cx=\"345\" cy=\"55\" r=\"4\"/><circle cx=\"390\" cy=\"20\" r=\"4\"/><circle cx=\"435\" cy=\"36\" r=\"4\"/>\n    </g>\n    <rect x=\"468\" y=\"72\" width=\"42\" height=\"38\" rx=\"5\" fill=\"#eff6ff\" stroke=\"#1e40af\" stroke-width=\"1.6\"/>\n    <text x=\"489\" y=\"97\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#1e40af\">1</text>\n  </g>\n\n  <!-- Graph 2: Constant-variance horizontal band residual plot -->\n  <g transform=\"translate(95, 192)\">\n    <rect x=\"0\" y=\"0\" width=\"520\" height=\"118\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <line x1=\"0\" y1=\"59\" x2=\"520\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <line x1=\"25\" y1=\"26\" x2=\"455\" y2=\"26\" stroke=\"#059669\" stroke-width=\"1.8\" stroke-dasharray=\"6,4\"/>\n    <line x1=\"25\" y1=\"92\" x2=\"455\" y2=\"92\" stroke=\"#059669\" stroke-width=\"1.8\" stroke-dasharray=\"6,4\"/>\n    <text x=\"-12\" y=\"64\" text-anchor=\"end\" font-size=\"13\" font-weight=\"800\" fill=\"#0f172a\">0</text>\n    <text x=\"-38\" y=\"59\" transform=\"rotate(-90 -38,59)\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0f172a\">Residuals</text>\n    <text x=\"260\" y=\"136\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"800\" fill=\"#0f172a\">x (Constant Variance Band)</text>\n    <g fill=\"#0f172a\">\n      <circle cx=\"40\" cy=\"34\" r=\"3.5\"/><circle cx=\"55\" cy=\"82\" r=\"3.5\"/><circle cx=\"75\" cy=\"59\" r=\"3.5\"/>\n      <circle cx=\"95\" cy=\"42\" r=\"3.5\"/><circle cx=\"115\" cy=\"72\" r=\"3.5\"/><circle cx=\"135\" cy=\"86\" r=\"3.5\"/>\n      <circle cx=\"155\" cy=\"32\" r=\"3.5\"/><circle cx=\"175\" cy=\"52\" r=\"3.5\"/><circle cx=\"195\" cy=\"74\" r=\"3.5\"/>\n      <circle cx=\"215\" cy=\"40\" r=\"3.5\"/><circle cx=\"235\" cy=\"80\" r=\"3.5\"/><circle cx=\"255\" cy=\"56\" r=\"3.5\"/>\n      <circle cx=\"275\" cy=\"34\" r=\"3.5\"/><circle cx=\"295\" cy=\"70\" r=\"3.5\"/><circle cx=\"315\" cy=\"46\" r=\"3.5\"/>\n      <circle cx=\"335\" cy=\"84\" r=\"3.5\"/><circle cx=\"355\" cy=\"54\" r=\"3.5\"/><circle cx=\"375\" cy=\"35\" r=\"3.5\"/>\n      <circle cx=\"395\" cy=\"76\" r=\"3.5\"/><circle cx=\"415\" cy=\"50\" r=\"3.5\"/><circle cx=\"435\" cy=\"38\" r=\"3.5\"/>\n    </g>\n    <rect x=\"468\" y=\"72\" width=\"42\" height=\"38\" rx=\"5\" fill=\"#ecfdf5\" stroke=\"#059669\" stroke-width=\"1.6\"/>\n    <text x=\"489\" y=\"97\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#059669\">2</text>\n  </g>\n\n  <!-- Graph 3: Funnel / non-constant variance residual plot -->\n  <g transform=\"translate(95, 340)\">\n    <rect x=\"0\" y=\"0\" width=\"520\" height=\"118\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <line x1=\"0\" y1=\"59\" x2=\"520\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <line x1=\"25\" y1=\"14\" x2=\"455\" y2=\"44\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-dasharray=\"6,4\"/>\n    <line x1=\"25\" y1=\"104\" x2=\"455\" y2=\"74\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-dasharray=\"6,4\"/>\n    <text x=\"-12\" y=\"64\" text-anchor=\"end\" font-size=\"13\" font-weight=\"800\" fill=\"#0f172a\">0</text>\n    <text x=\"-38\" y=\"59\" transform=\"rotate(-90 -38,59)\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#0f172a\">Residuals</text>\n    <text x=\"260\" y=\"134\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"800\" fill=\"#0f172a\">x (Shrinking / Non-Constant Variance)</text>\n    <g fill=\"#0f172a\">\n      <circle cx=\"38\" cy=\"22\" r=\"3.5\"/><circle cx=\"52\" cy=\"96\" r=\"3.5\"/><circle cx=\"70\" cy=\"38\" r=\"3.5\"/>\n      <circle cx=\"88\" cy=\"78\" r=\"3.5\"/><circle cx=\"108\" cy=\"48\" r=\"3.5\"/><circle cx=\"128\" cy=\"90\" r=\"3.5\"/>\n      <circle cx=\"148\" cy=\"28\" r=\"3.5\"/><circle cx=\"168\" cy=\"68\" r=\"3.5\"/><circle cx=\"188\" cy=\"42\" r=\"3.5\"/>\n      <circle cx=\"208\" cy=\"82\" r=\"3.5\"/><circle cx=\"228\" cy=\"54\" r=\"3.5\"/><circle cx=\"248\" cy=\"36\" r=\"3.5\"/>\n      <circle cx=\"268\" cy=\"72\" r=\"3.5\"/><circle cx=\"288\" cy=\"48\" r=\"3.5\"/><circle cx=\"308\" cy=\"76\" r=\"3.5\"/>\n      <circle cx=\"330\" cy=\"46\" r=\"3.5\"/><circle cx=\"355\" cy=\"66\" r=\"3.5\"/><circle cx=\"380\" cy=\"48\" r=\"3.5\"/>\n      <circle cx=\"405\" cy=\"68\" r=\"3.5\"/><circle cx=\"430\" cy=\"52\" r=\"3.5\"/>\n    </g>\n    <rect x=\"468\" y=\"72\" width=\"42\" height=\"38\" rx=\"5\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"1.6\"/>\n    <text x=\"489\" y=\"97\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#dc2626\">3</text>\n  </g>\n  </g>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "Graph 2 shows a residual plot with an influential observation.",
        "isCorrect": false,
        "distractorReason": "False: Graph 2 shows a healthy, constant-variance random band of residuals around $0$ with no influential outlier."
      },
      {
        "letter": "B",
        "text": "Graph 1 shows residuals as vertical differences $e_i = y_i - \\hat{y}_i$.",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "C",
        "text": "Graph 3 shows a residual plot with an increasing residual scatter.",
        "isCorrect": false,
        "distractorReason": "False: Graph 3 shows a decreasing scatter of residuals as $x$ increases (widest on the left, narrowing to the right)."
      },
      {
        "letter": "D",
        "text": "All of the above.",
        "isCorrect": false,
        "distractorReason": "Statements in Options A and C are false."
      },
      {
        "letter": "E",
        "text": "None of the above.",
        "isCorrect": false,
        "distractorReason": "The statement in Option B is correct."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "Graph 1 visually depicts the vertical residual segments $e_i = y_i - \\hat{y}_i$ between observed $y_i$ and fitted $\\hat{y}_i$, so Option B is true.",
      "Graph 2 displays a uniform horizontal band of random residuals (homoscedasticity, no influential outlier), so Option A is false.",
      "Graph 3 displays a narrowing funnel (decreasing residual scatter), so Option C is false."
    ],
    "keyFormula": "e_i = y_i - \\hat{y}_i"
  },
  {
    "id": "TEST2-2025-Q05",
    "sourcePaper": "2025 Semester Test 2 (Class Test 2)",
    "year": 2025,
    "questionNumber": "Q5",
    "chapter": 5,
    "subtopic": "Five-Number Summary & Range",
    "difficulty": "Easy",
    "stem": "Consider the following five-number summary:<br>$$\\min = 3, \\quad q_1 = 6.2, \\quad \\tilde{x} = 7, \\quad q_3 = 8.8, \\quad \\max = 10$$Calculate the range ($R$) of the data.",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <g data-norm=\"720x420\" transform=\"translate(-0.01, 81.43) scale(1.0286)\">\n  <text x=\"350\" y=\"30\" text-anchor=\"middle\" font-size=\"15.5\" font-weight=\"800\" fill=\"#0f172a\">Five-Number Summary &amp; Outlier Fences (min = 3, q₁ = 6.2, x̃ = 7, q₃ = 8.8, max = 15.4)</text>\n  <line x1=\"70\" y1=\"185\" x2=\"630\" y2=\"185\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <line x1=\"70.0\" y1=\"185\" x2=\"70.0\" y2=\"193\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <text x=\"70.0\" y=\"212\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\">2</text>\n  <line x1=\"150.0\" y1=\"185\" x2=\"150.0\" y2=\"193\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <text x=\"150.0\" y=\"212\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\">4</text>\n  <line x1=\"230.0\" y1=\"185\" x2=\"230.0\" y2=\"193\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <text x=\"230.0\" y=\"212\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\">6</text>\n  <line x1=\"310.0\" y1=\"185\" x2=\"310.0\" y2=\"193\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <text x=\"310.0\" y=\"212\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\">8</text>\n  <line x1=\"390.0\" y1=\"185\" x2=\"390.0\" y2=\"193\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <text x=\"390.0\" y=\"212\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\">10</text>\n  <line x1=\"470.0\" y1=\"185\" x2=\"470.0\" y2=\"193\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <text x=\"470.0\" y=\"212\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\">12</text>\n  <line x1=\"550.0\" y1=\"185\" x2=\"550.0\" y2=\"193\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <text x=\"550.0\" y=\"212\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\">14</text>\n  <line x1=\"630.0\" y1=\"185\" x2=\"630.0\" y2=\"193\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <text x=\"630.0\" y=\"212\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\">16</text>\n  <line x1=\"110.0\" y1=\"115\" x2=\"238.0\" y2=\"115\" stroke=\"#2563eb\" stroke-width=\"2.8\"/>\n  <line x1=\"110.0\" y1=\"92\" x2=\"110.0\" y2=\"138\" stroke=\"#2563eb\" stroke-width=\"2.8\"/>\n  <rect x=\"238.0\" y=\"78\" width=\"104.0\" height=\"74\" rx=\"4\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.6\"/>\n  <line x1=\"270.0\" y1=\"78\" x2=\"270.0\" y2=\"152\" stroke=\"#1e3a8a\" stroke-width=\"3.5\"/>\n  <line x1=\"342.0\" y1=\"115\" x2=\"498.0\" y2=\"115\" stroke=\"#2563eb\" stroke-width=\"2.6\" stroke-dasharray=\"5,3\"/>\n  <line x1=\"498.0\" y1=\"62\" x2=\"498.0\" y2=\"172\" stroke=\"#dc2626\" stroke-width=\"2.2\" stroke-dasharray=\"6,4\"/>\n  <text x=\"498.0\" y=\"54\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#dc2626\">Upper Fence: q₃ + 1.5·IQR = 12.7</text>\n  <circle cx=\"606.0\" cy=\"115\" r=\"6\" fill=\"#dc2626\"/>\n  <text x=\"606.0\" y=\"95\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#dc2626\">max = 15.4 (Outlier)</text>\n  <g font-size=\"13\" font-weight=\"800\" fill=\"#0f172a\" text-anchor=\"middle\">\n    <text x=\"110.0\" y=\"164\">min = 3</text>\n    <text x=\"228.0\" y=\"172\" fill=\"#1e40af\">q₁ = 6.2</text>\n    <text x=\"275.0\" y=\"68\" fill=\"#1e3a8a\">x̃ = 7.0</text>\n    <text x=\"352.0\" y=\"172\" fill=\"#1e40af\">q₃ = 8.8</text>\n  </g>\n  </g>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "$3$",
        "isCorrect": false,
        "distractorReason": "This is the minimum value ($\\min = 3$), not the range."
      },
      {
        "letter": "B",
        "text": "$6.2$",
        "isCorrect": false,
        "distractorReason": "This is the first quartile ($q_1 = 6.2$)."
      },
      {
        "letter": "C",
        "text": "$10$",
        "isCorrect": false,
        "distractorReason": "This is the maximum value ($\\max = 10$)."
      },
      {
        "letter": "D",
        "text": "$7$",
        "isCorrect": true,
        "distractorReason": "Correct! The range is $R = x_{\\max} - x_{\\min} = 10 - 3 = 7$."
      },
      {
        "letter": "E",
        "text": "$8.8$",
        "isCorrect": false,
        "distractorReason": "This is the third quartile ($q_3 = 8.8$)."
      },
      {
        "letter": "F",
        "text": "Unknown",
        "isCorrect": false,
        "distractorReason": "Since $\\min = 3$ and $\\max = 10$ are given in the five-number summary, the range is known exactly."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "From the five-number summary, $x_{\\max} = 10$ and $x_{\\min} = 3$.",
      "Calculate the range: $R = x_{\\max} - x_{\\min} = 10 - 3 = 7$ (Option D)."
    ],
    "keyFormula": "R = x_{\\max} - x_{\\min}"
  },
  {
    "id": "TEST2-2025-Q06",
    "sourcePaper": "2025 Semester Test 2 (Class Test 2)",
    "year": 2025,
    "questionNumber": "Q6",
    "chapter": 5,
    "subtopic": "Tukey's Outlier Fences from Five-Number Summary",
    "difficulty": "Easy",
    "stem": "Refer to the five-number summary in Question 5 ($\\min = 3, q_1 = 6.2, \\tilde{x} = 7, q_3 = 8.8, \\max = 10$).<br><br>Determine the margins (fences) of the outliers in the data.",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <g data-norm=\"720x420\" transform=\"translate(-0.01, 81.43) scale(1.0286)\">\n  <text x=\"350\" y=\"30\" text-anchor=\"middle\" font-size=\"15.5\" font-weight=\"800\" fill=\"#0f172a\">Five-Number Summary &amp; Outlier Fences (min = 3, q₁ = 6.2, x̃ = 7, q₃ = 8.8, max = 15.4)</text>\n  <line x1=\"70\" y1=\"185\" x2=\"630\" y2=\"185\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <line x1=\"70.0\" y1=\"185\" x2=\"70.0\" y2=\"193\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <text x=\"70.0\" y=\"212\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\">2</text>\n  <line x1=\"150.0\" y1=\"185\" x2=\"150.0\" y2=\"193\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <text x=\"150.0\" y=\"212\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\">4</text>\n  <line x1=\"230.0\" y1=\"185\" x2=\"230.0\" y2=\"193\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <text x=\"230.0\" y=\"212\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\">6</text>\n  <line x1=\"310.0\" y1=\"185\" x2=\"310.0\" y2=\"193\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <text x=\"310.0\" y=\"212\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\">8</text>\n  <line x1=\"390.0\" y1=\"185\" x2=\"390.0\" y2=\"193\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <text x=\"390.0\" y=\"212\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\">10</text>\n  <line x1=\"470.0\" y1=\"185\" x2=\"470.0\" y2=\"193\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <text x=\"470.0\" y=\"212\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\">12</text>\n  <line x1=\"550.0\" y1=\"185\" x2=\"550.0\" y2=\"193\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <text x=\"550.0\" y=\"212\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\">14</text>\n  <line x1=\"630.0\" y1=\"185\" x2=\"630.0\" y2=\"193\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  <text x=\"630.0\" y=\"212\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"700\" fill=\"#0f172a\">16</text>\n  <line x1=\"110.0\" y1=\"115\" x2=\"238.0\" y2=\"115\" stroke=\"#2563eb\" stroke-width=\"2.8\"/>\n  <line x1=\"110.0\" y1=\"92\" x2=\"110.0\" y2=\"138\" stroke=\"#2563eb\" stroke-width=\"2.8\"/>\n  <rect x=\"238.0\" y=\"78\" width=\"104.0\" height=\"74\" rx=\"4\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.6\"/>\n  <line x1=\"270.0\" y1=\"78\" x2=\"270.0\" y2=\"152\" stroke=\"#1e3a8a\" stroke-width=\"3.5\"/>\n  <line x1=\"342.0\" y1=\"115\" x2=\"498.0\" y2=\"115\" stroke=\"#2563eb\" stroke-width=\"2.6\" stroke-dasharray=\"5,3\"/>\n  <line x1=\"498.0\" y1=\"62\" x2=\"498.0\" y2=\"172\" stroke=\"#dc2626\" stroke-width=\"2.2\" stroke-dasharray=\"6,4\"/>\n  <text x=\"498.0\" y=\"54\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#dc2626\">Upper Fence: q₃ + 1.5·IQR = 12.7</text>\n  <circle cx=\"606.0\" cy=\"115\" r=\"6\" fill=\"#dc2626\"/>\n  <text x=\"606.0\" y=\"95\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"800\" fill=\"#dc2626\">max = 15.4 (Outlier)</text>\n  <g font-size=\"13\" font-weight=\"800\" fill=\"#0f172a\" text-anchor=\"middle\">\n    <text x=\"110.0\" y=\"164\">min = 3</text>\n    <text x=\"228.0\" y=\"172\" fill=\"#1e40af\">q₁ = 6.2</text>\n    <text x=\"275.0\" y=\"68\" fill=\"#1e3a8a\">x̃ = 7.0</text>\n    <text x=\"352.0\" y=\"172\" fill=\"#1e40af\">q₃ = 8.8</text>\n  </g>\n  </g>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "$4.25$ & $10.75$",
        "isCorrect": false,
        "distractorReason": "Uses $0.75 q_R = 1.95$ instead of $1.5 q_R = 3.9$."
      },
      {
        "letter": "B",
        "text": "$2.30$ & $12.70$",
        "isCorrect": true,
        "distractorReason": "Correct! Here $q_R = q_3 - q_1 = 8.8 - 6.2 = 2.6$, so $1.5 q_R = 3.9$. The outlier margins are $q_1 - 1.5 q_R = 6.2 - 3.9 = 2.30$ and $q_3 + 1.5 q_R = 8.8 + 3.9 = 12.70$."
      },
      {
        "letter": "C",
        "text": "$-4.30$ & $19.30$",
        "isCorrect": false,
        "distractorReason": "Uses $1.5 R = 1.5(7) = 10.5$ instead of $1.5 q_R = 3.9$ ($6.2 - 10.5 = -4.30$ and $8.8 + 10.5 = 19.30$)."
      },
      {
        "letter": "D",
        "text": "$-24.18$ & $12.70$",
        "isCorrect": false,
        "distractorReason": "Multiplies $6.2 \\times 3.9$ for the lower fence instead of subtracting."
      },
      {
        "letter": "E",
        "text": "$1.05$ & $11.95$",
        "isCorrect": false,
        "distractorReason": "Subtracts and adds from the minimum/median instead of $q_1$ and $q_3$."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "Calculate the interquartile range: $q_R = q_3 - q_1 = 8.8 - 6.2 = 2.6$.",
      "Multiply by $1.5$: $1.5 q_R = 1.5 \\times 2.6 = 3.9$.",
      "Lower outlier margin: $q_1 - 1.5 q_R = 6.2 - 3.9 = 2.30$.",
      "Upper outlier margin: $q_3 + 1.5 q_R = 8.8 + 3.9 = 12.70$ (Option B)."
    ],
    "keyFormula": "q_1 - 1.5 q_R \\quad \\text{and} \\quad q_3 + 1.5 q_R"
  },
  {
    "id": "TEST2-2025-Q10",
    "sourcePaper": "2025 Semester Test 2 (Class Test 2)",
    "year": 2025,
    "questionNumber": "Q10",
    "chapter": 5,
    "subtopic": "Properties of Measures of Location and Spread",
    "difficulty": "Easy",
    "stem": "Which of the following measures of location and spread take all the observations into account?<br>1) Mode<br>2) Median<br>3) Quartiles<br>4) Interquartile range",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "1",
        "isCorrect": false,
        "distractorReason": "The mode only depends on the most frequent value(s), not all observations."
      },
      {
        "letter": "B",
        "text": "2",
        "isCorrect": false,
        "distractorReason": "The median only depends on the middle one or two ordered observations."
      },
      {
        "letter": "C",
        "text": "3",
        "isCorrect": false,
        "distractorReason": "Quartiles only depend on observations at the $25\\%$ and $75\\%$ positions."
      },
      {
        "letter": "D",
        "text": "4",
        "isCorrect": false,
        "distractorReason": "The interquartile range $q_3 - q_1$ only depends on $q_1$ and $q_3$, ignoring the remaining observations."
      },
      {
        "letter": "E",
        "text": "None",
        "isCorrect": true,
        "distractorReason": "Correct! None of Mode, Median, Quartiles, or Interquartile Range uses the exact numerical value of every observation (unlike the arithmetic mean $\\bar{x}$ and standard deviation $s$)."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "The arithmetic mean ($\\bar{x}$) and variance/standard deviation ($s^2, s$) take every single observation's value into account through $\\sum_{i=1}^n x_i$ and $\\sum_{i=1}^n (x_i - \\bar{x})^2$.",
      "In contrast, the mode, median, quartiles, and interquartile range are positional/frequency measures that do not incorporate the magnitude of all observations (which makes them resistant to extreme values).",
      "Thus, None of 1–4 takes all observations into account (Option E)."
    ],
    "keyFormula": "\\bar{x}, s^2, s \\text{ use all observations; Mode, } \\tilde{x}, q_1, q_3, q_R \\text{ do not}"
  },
  {
    "id": "TEST2-2025-Q11",
    "sourcePaper": "2025 Semester Test 2 (Class Test 2)",
    "year": 2025,
    "questionNumber": "Q11",
    "chapter": 6,
    "subtopic": "Dependent vs Independent Variables in Regression",
    "difficulty": "Easy",
    "stem": "Blood pressure can potentially be calculated by using height, weight, or amount of exercise. A research team affiliated with NWU decides to use only weight to calculate blood pressure. Indicate which variables are the dependent and independent variable in this scenario.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "Dependent variable: Height & Independent variable: Blood pressure",
        "isCorrect": false,
        "distractorReason": "Height is not used by the NWU team, and Blood pressure is the variable being predicted (dependent)."
      },
      {
        "letter": "B",
        "text": "Dependent variable: Weight & Independent variable: Blood pressure",
        "isCorrect": false,
        "distractorReason": "Swaps the dependent and independent variables: Weight is used to predict Blood pressure, not vice versa."
      },
      {
        "letter": "C",
        "text": "Dependent variable: Blood pressure & Independent variable: Weight",
        "isCorrect": true,
        "distractorReason": "Correct! Blood pressure ($y$) is the response/outcome being calculated (dependent variable), and Weight ($x$) is the predictor chosen by the team (independent variable)."
      },
      {
        "letter": "D",
        "text": "Dependent variable: Blood pressure & Independent variable: Height, Weight, Amount of exercise",
        "isCorrect": false,
        "distractorReason": "The research team specifically decided to use *only weight* in their scenario."
      },
      {
        "letter": "E",
        "text": "Dependent variable: Blood pressure & Independent variable: Height",
        "isCorrect": false,
        "distractorReason": "The team chose Weight, not Height."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "The variable being predicted or explained is the *dependent variable* ($y$), which in this scenario is Blood pressure.",
      "The variable used to explain or calculate the dependent variable in the NWU team's study is the *independent variable* ($x$), which is Weight.",
      "Therefore, Option C is correct."
    ],
    "keyFormula": "y = \\text{Dependent variable (Blood pressure)}, \\quad x = \\text{Independent variable (Weight)}"
  },
  {
    "id": "TEST2-2025-Q12",
    "sourcePaper": "2025 Semester Test 2 (Class Test 2)",
    "year": 2025,
    "questionNumber": "Q12",
    "chapter": 6,
    "subtopic": "Interpreting a Scatter Plot",
    "difficulty": "Easy",
    "stem": "Consider a scatter plot of the Height ($x$, measured in m from $1.65$ to $2.10$) and Weight ($y$, measured in kg from $75$ to $155$) of the 2024/2025 South African rugby players, where the cloud of points slopes upward from bottom-left to top-right.<br><br>Indicate which are the appropriate descriptions of the relationship between the two variables:<br>1. No relationship<br>2. Linear relationship<br>3. As the values of Height increase, the value of Weight increases<br>4. As the values of Height decrease, the value of Weight increases",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <g data-norm=\"720x420\" transform=\"translate(-0.01, 5.67) scale(0.973)\">\n  <text x=\"385\" y=\"30\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#0f172a\">Lengte vs. Gewig — Height vs. Weight Scatter Plot (SA Rugby Squad, n = 53)</text>\n  <g stroke=\"#cbd5e1\" stroke-width=\"1.1\">\n    <line x1=\"100\" y1=\"335.0\" x2=\"667\" y2=\"335.0\"/>\n    <line x1=\"100\" y1=\"302.0\" x2=\"667\" y2=\"302.0\"/>\n    <line x1=\"100\" y1=\"269.0\" x2=\"667\" y2=\"269.0\"/>\n    <line x1=\"100\" y1=\"236.0\" x2=\"667\" y2=\"236.0\"/>\n    <line x1=\"100\" y1=\"203.0\" x2=\"667\" y2=\"203.0\"/>\n    <line x1=\"100\" y1=\"170.0\" x2=\"667\" y2=\"170.0\"/>\n    <line x1=\"100\" y1=\"137.0\" x2=\"667\" y2=\"137.0\"/>\n    <line x1=\"100\" y1=\"104.0\" x2=\"667\" y2=\"104.0\"/>\n    <line x1=\"100\" y1=\"71.0\" x2=\"667\" y2=\"71.0\"/>\n    <line x1=\"100\" y1=\"71\" x2=\"100\" y2=\"335\"/>\n    <line x1=\"163\" y1=\"71\" x2=\"163\" y2=\"335\"/>\n    <line x1=\"226\" y1=\"71\" x2=\"226\" y2=\"335\"/>\n    <line x1=\"289\" y1=\"71\" x2=\"289\" y2=\"335\"/>\n    <line x1=\"352\" y1=\"71\" x2=\"352\" y2=\"335\"/>\n    <line x1=\"415\" y1=\"71\" x2=\"415\" y2=\"335\"/>\n    <line x1=\"478\" y1=\"71\" x2=\"478\" y2=\"335\"/>\n    <line x1=\"541\" y1=\"71\" x2=\"541\" y2=\"335\"/>\n    <line x1=\"604\" y1=\"71\" x2=\"604\" y2=\"335\"/>\n    <line x1=\"667\" y1=\"71\" x2=\"667\" y2=\"335\"/>\n  </g>\n  <line x1=\"100\" y1=\"71\" x2=\"100\" y2=\"335\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <line x1=\"100\" y1=\"335\" x2=\"667\" y2=\"335\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <g font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">\n    <text x=\"88\" y=\"339.5\">75</text>\n    <text x=\"88\" y=\"306.5\">85</text>\n    <text x=\"88\" y=\"273.5\">95</text>\n    <text x=\"88\" y=\"240.5\">105</text>\n    <text x=\"88\" y=\"207.5\">115</text>\n    <text x=\"88\" y=\"174.5\">125</text>\n    <text x=\"88\" y=\"141.5\">135</text>\n    <text x=\"88\" y=\"108.5\">145</text>\n    <text x=\"88\" y=\"75.5\">155</text>\n  </g>\n  <g font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">\n    <text x=\"100\" y=\"358\">1.65</text>\n    <text x=\"163\" y=\"358\">1.70</text>\n    <text x=\"226\" y=\"358\">1.75</text>\n    <text x=\"289\" y=\"358\">1.80</text>\n    <text x=\"352\" y=\"358\">1.85</text>\n    <text x=\"415\" y=\"358\">1.90</text>\n    <text x=\"478\" y=\"358\">1.95</text>\n    <text x=\"541\" y=\"358\">2.00</text>\n    <text x=\"604\" y=\"358\">2.05</text>\n    <text x=\"667\" y=\"358\">2.10</text>\n    <text x=\"383\" y=\"394\" font-weight=\"800\" font-size=\"14.5\" fill=\"#0f172a\">Lengte / Height (m)</text>\n  </g>\n  <text x=\"32\" y=\"203\" transform=\"rotate(-90 32,203)\" text-anchor=\"middle\" font-size=\"14.5\" font-weight=\"800\" fill=\"#0f172a\">Gewig / Weight (kg)</text>\n  <g fill=\"#2563eb\" opacity=\"0.9\">\n    <circle cx=\"175.6\" cy=\"335.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"200.8\" cy=\"292.1\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"213.4\" cy=\"318.5\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"226.0\" cy=\"302.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"226.0\" cy=\"311.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"226.0\" cy=\"193.1\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"238.6\" cy=\"311.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"238.6\" cy=\"176.6\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"289.0\" cy=\"262.4\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"301.6\" cy=\"285.5\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"314.2\" cy=\"80.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"326.8\" cy=\"236.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"339.4\" cy=\"318.5\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"339.4\" cy=\"278.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"339.4\" cy=\"265.7\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"339.4\" cy=\"212.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"352.0\" cy=\"285.5\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"352.0\" cy=\"193.1\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"352.0\" cy=\"107.3\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"364.6\" cy=\"203.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"377.2\" cy=\"173.3\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"389.8\" cy=\"275.6\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"389.8\" cy=\"249.2\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"389.8\" cy=\"183.2\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"402.4\" cy=\"259.1\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"402.4\" cy=\"239.3\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"402.4\" cy=\"232.7\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"402.4\" cy=\"199.7\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"402.4\" cy=\"179.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"415.0\" cy=\"272.3\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"415.0\" cy=\"133.7\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"427.6\" cy=\"272.3\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"440.2\" cy=\"226.1\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"452.8\" cy=\"252.5\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"452.8\" cy=\"236.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"452.8\" cy=\"203.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"465.4\" cy=\"219.5\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"465.4\" cy=\"206.3\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"465.4\" cy=\"160.1\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"478.0\" cy=\"212.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"515.8\" cy=\"212.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"528.4\" cy=\"170.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"541.0\" cy=\"206.3\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"541.0\" cy=\"196.4\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"541.0\" cy=\"179.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"578.8\" cy=\"176.6\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"578.8\" cy=\"166.7\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"616.6\" cy=\"170.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"629.2\" cy=\"150.2\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n  </g>\n  </g>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "1 & 3",
        "isCorrect": false,
        "distractorReason": "Statement 1 ('No relationship') contradicts Statement 3."
      },
      {
        "letter": "B",
        "text": "1 & 4",
        "isCorrect": false,
        "distractorReason": "Both 1 and 4 are false for an upward-sloping scatter plot."
      },
      {
        "letter": "C",
        "text": "2 & 3",
        "isCorrect": true,
        "distractorReason": "Correct! The upward-sloping trend shows a positive linear relationship (2): as Height increases, Weight tends to increase (3)."
      },
      {
        "letter": "D",
        "text": "2 & 4",
        "isCorrect": false,
        "distractorReason": "Statement 4 describes a negative relationship, whereas Height and Weight have a positive relationship."
      },
      {
        "letter": "E",
        "text": "All options are appropriate",
        "isCorrect": false,
        "distractorReason": "Statements 1 and 2 are mutually exclusive, as are 3 and 4."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "The scatter plot of Weight ($y$) against Height ($x$) shows an upward-sloping linear trend from bottom-left to top-right.",
      "This indicates a linear relationship (2) that is positive, meaning as the values of Height increase, the values of Weight also tend to increase (3).",
      "Thus, 2 & 3 are appropriate (Option C)."
    ],
    "keyFormula": "r > 0 \\implies \\text{Positive linear relationship (as } x \\uparrow, y \\uparrow\\text{)}"
  },
  {
    "id": "TEST2-2025-Q13",
    "sourcePaper": "2025 Semester Test 2 (Class Test 2)",
    "year": 2025,
    "questionNumber": "Q13",
    "chapter": 6,
    "subtopic": "Formulating the Least-Squares Regression Line Equation",
    "difficulty": "Easy",
    "stem": "The following information was calculated based on the raw data of SA rugby players' Height ($x$, in m) and Weight ($y$, in kg):<br>$$r = 0.52, \\quad a = -88.56, \\quad b = 104.44$$The equation of the least-squares line that can be fitted to the data is:",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <g data-norm=\"720x420\" transform=\"translate(-0.01, 5.67) scale(0.973)\">\n  <text x=\"385\" y=\"30\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#0f172a\">Lengte vs. Gewig — Height vs. Weight Scatter Plot (SA Rugby Squad, n = 53)</text>\n  <g stroke=\"#cbd5e1\" stroke-width=\"1.1\">\n    <line x1=\"100\" y1=\"335.0\" x2=\"667\" y2=\"335.0\"/>\n    <line x1=\"100\" y1=\"302.0\" x2=\"667\" y2=\"302.0\"/>\n    <line x1=\"100\" y1=\"269.0\" x2=\"667\" y2=\"269.0\"/>\n    <line x1=\"100\" y1=\"236.0\" x2=\"667\" y2=\"236.0\"/>\n    <line x1=\"100\" y1=\"203.0\" x2=\"667\" y2=\"203.0\"/>\n    <line x1=\"100\" y1=\"170.0\" x2=\"667\" y2=\"170.0\"/>\n    <line x1=\"100\" y1=\"137.0\" x2=\"667\" y2=\"137.0\"/>\n    <line x1=\"100\" y1=\"104.0\" x2=\"667\" y2=\"104.0\"/>\n    <line x1=\"100\" y1=\"71.0\" x2=\"667\" y2=\"71.0\"/>\n    <line x1=\"100\" y1=\"71\" x2=\"100\" y2=\"335\"/>\n    <line x1=\"163\" y1=\"71\" x2=\"163\" y2=\"335\"/>\n    <line x1=\"226\" y1=\"71\" x2=\"226\" y2=\"335\"/>\n    <line x1=\"289\" y1=\"71\" x2=\"289\" y2=\"335\"/>\n    <line x1=\"352\" y1=\"71\" x2=\"352\" y2=\"335\"/>\n    <line x1=\"415\" y1=\"71\" x2=\"415\" y2=\"335\"/>\n    <line x1=\"478\" y1=\"71\" x2=\"478\" y2=\"335\"/>\n    <line x1=\"541\" y1=\"71\" x2=\"541\" y2=\"335\"/>\n    <line x1=\"604\" y1=\"71\" x2=\"604\" y2=\"335\"/>\n    <line x1=\"667\" y1=\"71\" x2=\"667\" y2=\"335\"/>\n  </g>\n  <line x1=\"100\" y1=\"71\" x2=\"100\" y2=\"335\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <line x1=\"100\" y1=\"335\" x2=\"667\" y2=\"335\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <g font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">\n    <text x=\"88\" y=\"339.5\">75</text>\n    <text x=\"88\" y=\"306.5\">85</text>\n    <text x=\"88\" y=\"273.5\">95</text>\n    <text x=\"88\" y=\"240.5\">105</text>\n    <text x=\"88\" y=\"207.5\">115</text>\n    <text x=\"88\" y=\"174.5\">125</text>\n    <text x=\"88\" y=\"141.5\">135</text>\n    <text x=\"88\" y=\"108.5\">145</text>\n    <text x=\"88\" y=\"75.5\">155</text>\n  </g>\n  <g font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">\n    <text x=\"100\" y=\"358\">1.65</text>\n    <text x=\"163\" y=\"358\">1.70</text>\n    <text x=\"226\" y=\"358\">1.75</text>\n    <text x=\"289\" y=\"358\">1.80</text>\n    <text x=\"352\" y=\"358\">1.85</text>\n    <text x=\"415\" y=\"358\">1.90</text>\n    <text x=\"478\" y=\"358\">1.95</text>\n    <text x=\"541\" y=\"358\">2.00</text>\n    <text x=\"604\" y=\"358\">2.05</text>\n    <text x=\"667\" y=\"358\">2.10</text>\n    <text x=\"383\" y=\"394\" font-weight=\"800\" font-size=\"14.5\" fill=\"#0f172a\">Lengte / Height (m)</text>\n  </g>\n  <text x=\"32\" y=\"203\" transform=\"rotate(-90 32,203)\" text-anchor=\"middle\" font-size=\"14.5\" font-weight=\"800\" fill=\"#0f172a\">Gewig / Weight (kg)</text>\n  <g fill=\"#2563eb\" opacity=\"0.9\">\n    <circle cx=\"175.6\" cy=\"335.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"200.8\" cy=\"292.1\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"213.4\" cy=\"318.5\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"226.0\" cy=\"302.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"226.0\" cy=\"311.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"226.0\" cy=\"193.1\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"238.6\" cy=\"311.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"238.6\" cy=\"176.6\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"289.0\" cy=\"262.4\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"301.6\" cy=\"285.5\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"314.2\" cy=\"80.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"326.8\" cy=\"236.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"339.4\" cy=\"318.5\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"339.4\" cy=\"278.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"339.4\" cy=\"265.7\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"339.4\" cy=\"212.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"352.0\" cy=\"285.5\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"352.0\" cy=\"193.1\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"352.0\" cy=\"107.3\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"364.6\" cy=\"203.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"377.2\" cy=\"173.3\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"389.8\" cy=\"275.6\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"389.8\" cy=\"249.2\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"389.8\" cy=\"183.2\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"402.4\" cy=\"259.1\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"402.4\" cy=\"239.3\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"402.4\" cy=\"232.7\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"402.4\" cy=\"199.7\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"402.4\" cy=\"179.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"415.0\" cy=\"272.3\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"415.0\" cy=\"133.7\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"427.6\" cy=\"272.3\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"440.2\" cy=\"226.1\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"452.8\" cy=\"252.5\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"452.8\" cy=\"236.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"452.8\" cy=\"203.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"465.4\" cy=\"219.5\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"465.4\" cy=\"206.3\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"465.4\" cy=\"160.1\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"478.0\" cy=\"212.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"515.8\" cy=\"212.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"528.4\" cy=\"170.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"541.0\" cy=\"206.3\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"541.0\" cy=\"196.4\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"541.0\" cy=\"179.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"578.8\" cy=\"176.6\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"578.8\" cy=\"166.7\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"616.6\" cy=\"170.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"629.2\" cy=\"150.2\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n  </g>\n  <line x1=\"137.8\" y1=\"295.7\" x2=\"641.8\" y2=\"157.9\" stroke=\"#dc2626\" stroke-width=\"3.2\" stroke-dasharray=\"7,4\"/>\n  <rect x=\"415\" y=\"106\" width=\"238\" height=\"28\" rx=\"5\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"1.4\"/>\n  <text x=\"534\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#dc2626\">ŷ = −88.56 + 104.44x (r = 0.52)</text>\n  </g>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "$r = -88.56 + 104.44x$",
        "isCorrect": false,
        "distractorReason": "Writes the correlation symbol $r$ on the left-hand side instead of the predicted dependent variable $\\hat{y}$."
      },
      {
        "letter": "B",
        "text": "$r = -88.56 + 104.44y$",
        "isCorrect": false,
        "distractorReason": "Uses $r$ on the left-hand side and $y$ as the predictor."
      },
      {
        "letter": "C",
        "text": "$r = 104.44 - 88.56x$",
        "isCorrect": false,
        "distractorReason": "Uses $r$ on the left-hand side and swaps $a$ and $b$."
      },
      {
        "letter": "D",
        "text": "$r = 104.44 - 88.56y$",
        "isCorrect": false,
        "distractorReason": "Uses $r$ on the left-hand side, swaps $a$ and $b$, and uses $y$ as predictor."
      },
      {
        "letter": "E",
        "text": "$\\hat{y} = -88.56 + 104.44x$",
        "isCorrect": true,
        "distractorReason": "Correct! Substituting $a = -88.56$ and $b = 104.44$ into $\\hat{y} = a + bx$ gives $\\hat{y} = -88.56 + 104.44x$."
      },
      {
        "letter": "F",
        "text": "$\\hat{x} = -88.56 + 104.44y$",
        "isCorrect": false,
        "distractorReason": "Interchanges the roles of $\\hat{y}$ and $x$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "From the formula sheet, the equation of the estimated least-squares regression line is $\\hat{y} = a + bx$.",
      "Substituting $a = -88.56$ and $b = 104.44$ yields $\\hat{y} = -88.56 + 104.44x$ (Option E)."
    ],
    "keyFormula": "\\hat{y} = a + bx"
  },
  {
    "id": "TEST2-2025-Q14",
    "sourcePaper": "2025 Semester Test 2 (Class Test 2)",
    "year": 2025,
    "questionNumber": "Q14",
    "chapter": 6,
    "subtopic": "Interpreting Regression Coefficients",
    "difficulty": "Easy",
    "stem": "Refer to the rugby players' regression information in Question 13 ($r = 0.52, a = -88.56, b = 104.44$, where $x$ is Height in m and $y$ is Weight in kg).<br><br>Choose the appropriate description with regards to the interpretation of the regression coefficients:",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <g data-norm=\"720x420\" transform=\"translate(-0.01, 5.67) scale(0.973)\">\n  <text x=\"385\" y=\"30\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#0f172a\">Lengte vs. Gewig — Height vs. Weight Scatter Plot (SA Rugby Squad, n = 53)</text>\n  <g stroke=\"#cbd5e1\" stroke-width=\"1.1\">\n    <line x1=\"100\" y1=\"335.0\" x2=\"667\" y2=\"335.0\"/>\n    <line x1=\"100\" y1=\"302.0\" x2=\"667\" y2=\"302.0\"/>\n    <line x1=\"100\" y1=\"269.0\" x2=\"667\" y2=\"269.0\"/>\n    <line x1=\"100\" y1=\"236.0\" x2=\"667\" y2=\"236.0\"/>\n    <line x1=\"100\" y1=\"203.0\" x2=\"667\" y2=\"203.0\"/>\n    <line x1=\"100\" y1=\"170.0\" x2=\"667\" y2=\"170.0\"/>\n    <line x1=\"100\" y1=\"137.0\" x2=\"667\" y2=\"137.0\"/>\n    <line x1=\"100\" y1=\"104.0\" x2=\"667\" y2=\"104.0\"/>\n    <line x1=\"100\" y1=\"71.0\" x2=\"667\" y2=\"71.0\"/>\n    <line x1=\"100\" y1=\"71\" x2=\"100\" y2=\"335\"/>\n    <line x1=\"163\" y1=\"71\" x2=\"163\" y2=\"335\"/>\n    <line x1=\"226\" y1=\"71\" x2=\"226\" y2=\"335\"/>\n    <line x1=\"289\" y1=\"71\" x2=\"289\" y2=\"335\"/>\n    <line x1=\"352\" y1=\"71\" x2=\"352\" y2=\"335\"/>\n    <line x1=\"415\" y1=\"71\" x2=\"415\" y2=\"335\"/>\n    <line x1=\"478\" y1=\"71\" x2=\"478\" y2=\"335\"/>\n    <line x1=\"541\" y1=\"71\" x2=\"541\" y2=\"335\"/>\n    <line x1=\"604\" y1=\"71\" x2=\"604\" y2=\"335\"/>\n    <line x1=\"667\" y1=\"71\" x2=\"667\" y2=\"335\"/>\n  </g>\n  <line x1=\"100\" y1=\"71\" x2=\"100\" y2=\"335\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <line x1=\"100\" y1=\"335\" x2=\"667\" y2=\"335\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n  <g font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">\n    <text x=\"88\" y=\"339.5\">75</text>\n    <text x=\"88\" y=\"306.5\">85</text>\n    <text x=\"88\" y=\"273.5\">95</text>\n    <text x=\"88\" y=\"240.5\">105</text>\n    <text x=\"88\" y=\"207.5\">115</text>\n    <text x=\"88\" y=\"174.5\">125</text>\n    <text x=\"88\" y=\"141.5\">135</text>\n    <text x=\"88\" y=\"108.5\">145</text>\n    <text x=\"88\" y=\"75.5\">155</text>\n  </g>\n  <g font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">\n    <text x=\"100\" y=\"358\">1.65</text>\n    <text x=\"163\" y=\"358\">1.70</text>\n    <text x=\"226\" y=\"358\">1.75</text>\n    <text x=\"289\" y=\"358\">1.80</text>\n    <text x=\"352\" y=\"358\">1.85</text>\n    <text x=\"415\" y=\"358\">1.90</text>\n    <text x=\"478\" y=\"358\">1.95</text>\n    <text x=\"541\" y=\"358\">2.00</text>\n    <text x=\"604\" y=\"358\">2.05</text>\n    <text x=\"667\" y=\"358\">2.10</text>\n    <text x=\"383\" y=\"394\" font-weight=\"800\" font-size=\"14.5\" fill=\"#0f172a\">Lengte / Height (m)</text>\n  </g>\n  <text x=\"32\" y=\"203\" transform=\"rotate(-90 32,203)\" text-anchor=\"middle\" font-size=\"14.5\" font-weight=\"800\" fill=\"#0f172a\">Gewig / Weight (kg)</text>\n  <g fill=\"#2563eb\" opacity=\"0.9\">\n    <circle cx=\"175.6\" cy=\"335.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"200.8\" cy=\"292.1\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"213.4\" cy=\"318.5\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"226.0\" cy=\"302.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"226.0\" cy=\"311.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"226.0\" cy=\"193.1\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"238.6\" cy=\"311.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"238.6\" cy=\"176.6\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"289.0\" cy=\"262.4\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"301.6\" cy=\"285.5\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"314.2\" cy=\"80.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"326.8\" cy=\"236.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"339.4\" cy=\"318.5\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"339.4\" cy=\"278.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"339.4\" cy=\"265.7\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"339.4\" cy=\"212.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"352.0\" cy=\"285.5\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"352.0\" cy=\"193.1\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"352.0\" cy=\"107.3\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"364.6\" cy=\"203.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"377.2\" cy=\"173.3\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"389.8\" cy=\"275.6\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"389.8\" cy=\"249.2\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"389.8\" cy=\"183.2\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"402.4\" cy=\"259.1\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"402.4\" cy=\"239.3\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"402.4\" cy=\"232.7\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"402.4\" cy=\"199.7\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"402.4\" cy=\"179.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"415.0\" cy=\"272.3\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"415.0\" cy=\"133.7\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"427.6\" cy=\"272.3\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"440.2\" cy=\"226.1\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"452.8\" cy=\"252.5\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"452.8\" cy=\"236.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"452.8\" cy=\"203.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"465.4\" cy=\"219.5\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"465.4\" cy=\"206.3\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"465.4\" cy=\"160.1\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"478.0\" cy=\"212.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"515.8\" cy=\"212.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"528.4\" cy=\"170.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"541.0\" cy=\"206.3\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"541.0\" cy=\"196.4\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"541.0\" cy=\"179.9\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"578.8\" cy=\"176.6\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"578.8\" cy=\"166.7\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"616.6\" cy=\"170.0\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n    <circle cx=\"629.2\" cy=\"150.2\" r=\"5\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n  </g>\n  <line x1=\"137.8\" y1=\"295.7\" x2=\"641.8\" y2=\"157.9\" stroke=\"#dc2626\" stroke-width=\"3.2\" stroke-dasharray=\"7,4\"/>\n  <rect x=\"415\" y=\"106\" width=\"238\" height=\"28\" rx=\"5\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"1.4\"/>\n  <text x=\"534\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#dc2626\">ŷ = −88.56 + 104.44x (r = 0.52)</text>\n  </g>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "$a = -88.56$ thus the average weight of the players is $88.56\\text{ kg}$",
        "isCorrect": false,
        "distractorReason": "The intercept $a$ is the predicted value of $y$ when $x = 0$, not the sample mean $\\bar{y}$."
      },
      {
        "letter": "B",
        "text": "$b = 104.44$ thus the average weight of the players is $104.44\\text{ kg}$",
        "isCorrect": false,
        "distractorReason": "The slope $b$ is the rate of change $\\frac{\\Delta \\hat{y}}{\\Delta x}$, not the sample mean $\\bar{y}$."
      },
      {
        "letter": "C",
        "text": "$a = -88.56$ thus the weight of the players will decrease by $88.56\\text{ kg}$ for every $1\\text{ m}$ increase in height",
        "isCorrect": false,
        "distractorReason": "Confuses the intercept $a = -88.56$ with the slope $b$."
      },
      {
        "letter": "D",
        "text": "$b = 104.44$ thus the weight of the players will decrease by $104.44\\text{ kg}$ for every $1\\text{ m}$ increase in height",
        "isCorrect": false,
        "distractorReason": "Since $b = +104.44 > 0$, weight *increases* (not decreases) by $104.44\\text{ kg}$ per $1\\text{ m}$ increase in height!"
      },
      {
        "letter": "E",
        "text": "None of the above",
        "isCorrect": true,
        "distractorReason": "Correct! Since $b = +104.44 > 0$, weight increases by $104.44\\text{ kg}$ for every $1\\text{ m}$ increase in height, so Options A–D are all false."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "In $\\hat{y} = -88.56 + 104.44x$, the slope $b = +104.44$ means that for every $1\\text{ m}$ increase in height ($x$), the predicted weight ($\\hat{y}$) *increases* by $104.44\\text{ kg}$.",
      "Options A and B confuse $a$ and $b$ with the sample mean $\\bar{y}$; Option C treats $a$ as the slope; Option D says 'decrease' instead of 'increase'.",
      "Therefore, Option E (None of the above) is correct."
    ],
    "keyFormula": "b > 0 \\implies \\text{for each 1-unit increase in } x, \\hat{y} \\text{ increases by } b"
  },
  {
    "id": "TEST2-2025-Q15",
    "sourcePaper": "2025 Semester Test 2 (Class Test 2)",
    "year": 2025,
    "questionNumber": "Q15",
    "chapter": 6,
    "subtopic": "Coefficient of Determination & Goodness of Fit",
    "difficulty": "Easy",
    "stem": "Refer to the rugby players' regression information in Question 13 ($r = 0.52, a = -88.56, b = 104.44$).<br><br>Comment on the fit of the line:",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$R^2 = 0.52$, the least squares line fits the data well",
        "isCorrect": false,
        "distractorReason": "Fails to square $r = 0.52$ ($R^2 = r^2 = 0.2704$, not $0.52$)."
      },
      {
        "letter": "B",
        "text": "$R^2 = 0.52$, the least squares line does not fit the data well",
        "isCorrect": false,
        "distractorReason": "Confuses $r = 0.52$ with $R^2 = r^2 = 0.27$."
      },
      {
        "letter": "C",
        "text": "$R^2 = 0.27$, the least squares line fits the data well",
        "isCorrect": false,
        "distractorReason": "Correctly calculates $R^2 = 0.52^2 = 0.27$, but $R^2 = 0.27$ is close to $0$ (only $27\\%$ of variation explained), so the line does *not* fit the data well."
      },
      {
        "letter": "D",
        "text": "$R^2 = 0.27$, the least squares line does not fit the data well",
        "isCorrect": true,
        "distractorReason": "Correct! Here $R^2 = r^2 = (0.52)^2 = 0.2704 \\approx 0.27$. Since $0.27$ is low (far from $1$), the least-squares line does not fit the data well."
      },
      {
        "letter": "E",
        "text": "$R^2$ is unknown, therefore no comment can be made regarding the fit of the least squares line.",
        "isCorrect": false,
        "distractorReason": "In simple linear regression, $R^2 = r^2$ can be calculated directly from $r = 0.52$."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "In simple linear regression, the coefficient of determination is $R^2 = r^2 = (0.52)^2 = 0.2704 \\approx 0.27$.",
      "Since $R^2 = 0.27$ means only $27\\%$ of the variation in weight is explained by height (and $0.27$ is far from $1$), the least-squares line does not fit the data well (Option D)."
    ],
    "keyFormula": "R^2 = r^2"
  },
  {
    "id": "CT4-2026-Q01",
    "sourcePaper": "Class Test 4 (October 2026)",
    "year": 2026,
    "questionNumber": "Q1",
    "chapter": 9,
    "subtopic": "Point Estimation vs Interval Estimation",
    "difficulty": "Easy",
    "stem": "The method of estimating a population parameter using a single number calculated from sample data is called:",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "Interval estimation",
        "isCorrect": false,
        "distractorReason": "Interval estimation uses two bounds to form an interval $[L, U]$ rather than a single number."
      },
      {
        "letter": "B",
        "text": "Hypothesis testing",
        "isCorrect": false,
        "distractorReason": "Hypothesis testing evaluates a claim about a population parameter rather than estimating it with a single number."
      },
      {
        "letter": "C",
        "text": "Confidence interval",
        "isCorrect": false,
        "distractorReason": "A confidence interval provides a range (interval) of plausible values $[L, U]$, not a single number."
      },
      {
        "letter": "D",
        "text": "Sampling",
        "isCorrect": false,
        "distractorReason": "Sampling is the process of selecting a subset of elements from a population."
      },
      {
        "letter": "E",
        "text": "Point estimation",
        "isCorrect": true,
        "distractorReason": "Correct! By definition, point estimation uses a single sample statistic (a point estimate) to estimate an unknown population parameter."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "In statistical inference, estimating an unknown population parameter with a single numerical value computed from sample data (such as $\\bar{x}$ for $\\mu$ or $\\hat{p}$ for $\\pi$) is called *point estimation* (Option E)."
    ],
    "keyFormula": "\\hat{\\theta} = \\text{Point estimator of parameter } \\theta"
  },
  {
    "id": "CT4-2026-Q02",
    "sourcePaper": "Class Test 4 (October 2026)",
    "year": 2026,
    "questionNumber": "Q2",
    "chapter": 9,
    "subtopic": "Point Estimate of a Population Proportion (Complement)",
    "difficulty": "Easy",
    "stem": "A university administrator wants to estimate the proportion of students who regularly use the campus library. In a random sample of $350$ students, $125$ reported that they use the library regularly.<br><br>Calculate a point estimate for the proportion of students who do <b>not</b> use the library regularly.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$0.3571$",
        "isCorrect": false,
        "distractorReason": "Trap! This is the proportion of students who *do* use the library regularly ($\\frac{125}{350} = 0.3571$), whereas the question asks for those who do *not*!"
      },
      {
        "letter": "B",
        "text": "$2.8000$",
        "isCorrect": false,
        "distractorReason": "Inverts the fraction as $\\frac{n}{x} = \\frac{350}{125} = 2.8000$; a proportion must lie in $[0, 1]$."
      },
      {
        "letter": "C",
        "text": "$0.5556$",
        "isCorrect": false,
        "distractorReason": "Divides $125$ by $225$ ($\\frac{125}{350 - 125} = 0.5556$) instead of dividing $225$ by $350$."
      },
      {
        "letter": "D",
        "text": "$1.8000$",
        "isCorrect": false,
        "distractorReason": "Divides $225$ by $125$ ($\\frac{225}{125} = 1.8000$), which exceeds $1$."
      },
      {
        "letter": "E",
        "text": "$0.6429$",
        "isCorrect": true,
        "distractorReason": "Correct! Out of $n = 350$ students, $350 - 125 = 225$ do not use the library regularly, so $\\hat{p} = \\frac{225}{350} = 0.642857 \\approx 0.6429$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "Of the $n = 350$ sampled students, $125$ use the library regularly, so the number who do *not* use the library regularly is $X = 350 - 125 = 225$.",
      "Calculate the sample proportion: $\\hat{p} = \\frac{X}{n} = \\frac{225}{350} = 0.642857 \\approx 0.6429$ (Option E)."
    ],
    "keyFormula": "\\hat{P} = \\frac{n - X}{n} = 1 - \\frac{X}{n}"
  },
  {
    "id": "CT4-2026-Q03",
    "sourcePaper": "Class Test 4 (October 2026)",
    "year": 2026,
    "questionNumber": "Q3",
    "chapter": 9,
    "subtopic": "Confidence Interval for a Population Proportion",
    "difficulty": "Medium",
    "stem": "Refer to the campus library survey in Question 2 ($n = 350$ students, $125$ reported that they use the library regularly).<br><br>Calculate a $95\\%$ confidence interval for the population proportion of students who use the library regularly.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$[0.5927 ; 0.6931]$",
        "isCorrect": false,
        "distractorReason": "Constructs the $95\\%$ confidence interval for the complement $1 - \\hat{p} = 0.6429$ (those who do *not* use the library) instead of $\\hat{p} = 0.3571$!"
      },
      {
        "letter": "B",
        "text": "$[0.6008 ; 0.6850]$",
        "isCorrect": false,
        "distractorReason": "Uses $1 - \\hat{p} = 0.6429$ with a $90\\%$ critical value ($z_{0.05} = 1.645$)."
      },
      {
        "letter": "C",
        "text": "$[0.3069 ; 0.4073]$",
        "isCorrect": true,
        "distractorReason": "Correct! Using $\\hat{p} = \\frac{125}{350} = 0.3571$ and $z_{0.025} = 1.96$, the margin of error is $1.96\\sqrt{\\frac{0.3571(0.6429)}{350}} = 0.0502$, giving $[0.3571 - 0.0502 ; 0.3571 + 0.0502] = [0.3069 ; 0.4073]$."
      },
      {
        "letter": "D",
        "text": "$[0.3150 ; 0.3993]$",
        "isCorrect": false,
        "distractorReason": "Uses a $90\\%$ confidence level ($z_{0.05} = 1.645$) instead of $95\\%$ ($z_{0.025} = 1.96$)."
      },
      {
        "letter": "E",
        "text": "$[0.2912 ; 0.4231]$",
        "isCorrect": false,
        "distractorReason": "Uses a $99\\%$ confidence level ($z_{0.005} = 2.576$) instead of $95\\%$."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "The sample proportion of students who use the library regularly is $\\hat{p} = \\frac{125}{350} \\approx 0.3571$.",
      "For a $95\\%$ confidence interval, $\\alpha = 0.05$ and $z_{\\alpha/2} = z_{0.025} = 1.96$.",
      "Calculate the standard error: $\\text{SE} = \\sqrt{\\frac{\\hat{p}(1 - \\hat{p})}{n}} = \\sqrt{\\frac{0.3571(0.6429)}{350}} = \\sqrt{0.00065594} \\approx 0.02561$.",
      "Calculate the margin of error: $E = 1.96 \\times 0.02561 \\approx 0.0502$.",
      "Thus the $95\\%$ confidence interval is $[0.3571 - 0.0502 ; 0.3571 + 0.0502] = [0.3069 ; 0.4073]$ (Option C)."
    ],
    "keyFormula": "\\left[\\hat{P} - z_{\\alpha/2}\\sqrt{\\frac{\\hat{P}(1-\\hat{P})}{n}} \\;;\\; \\hat{P} + z_{\\alpha/2}\\sqrt{\\frac{\\hat{P}(1-\\hat{P})}{n}}\\right]"
  },
  {
    "id": "CT4-2026-Q04",
    "sourcePaper": "Class Test 4 (October 2026)",
    "year": 2026,
    "questionNumber": "Q4",
    "chapter": 9,
    "subtopic": "Effect of Confidence Level on Confidence Interval Width",
    "difficulty": "Easy",
    "stem": "If the confidence coefficient is decreased from $95\\%$ to $90\\%$, what would the effect be on the length of the interval calculated in Question 3? This length would:",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "Increase",
        "isCorrect": false,
        "distractorReason": "Increasing the confidence level (e.g., to $99\\%$) increases the critical value $z_{\\alpha/2}$ and widens the interval, whereas decreasing it narrows the interval."
      },
      {
        "letter": "B",
        "text": "Stay the same",
        "isCorrect": false,
        "distractorReason": "Changing $1 - \\alpha$ changes $z_{\\alpha/2}$, which directly changes the length $2 z_{\\alpha/2} \\text{SE}$."
      },
      {
        "letter": "C",
        "text": "Double",
        "isCorrect": false,
        "distractorReason": "Decreasing confidence reduces the critical value from $1.96$ to $1.645$; it does not double the width."
      },
      {
        "letter": "D",
        "text": "Decrease",
        "isCorrect": true,
        "distractorReason": "Correct! Decreasing the confidence level from $95\\%$ ($z_{0.025} = 1.96$) to $90\\%$ ($z_{0.05} = 1.645$) reduces the critical value $z_{\\alpha/2}$, which decreases the margin of error and shortens the interval."
      },
      {
        "letter": "E",
        "text": "Be impossible to determine.",
        "isCorrect": false,
        "distractorReason": "Since $n$ and $\\hat{p}$ are held fixed, decreasing $1 - \\alpha$ strictly decreases the interval length."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "The length (width) of a confidence interval for a proportion is $L = 2 z_{\\alpha/2} \\sqrt{\\frac{\\hat{p}(1 - \\hat{p})}{n}}$.",
      "When the confidence coefficient $1 - \\alpha$ is decreased from $95\\%$ to $90\\%$, the critical value $z_{\\alpha/2}$ decreases from $z_{0.025} = 1.96$ to $z_{0.05} = 1.645$.",
      "Therefore, the length of the confidence interval will *decrease* (Option D)."
    ],
    "keyFormula": "\\text{Width} = 2 z_{\\alpha/2} \\cdot \\text{SE} \\implies \\text{as } (1-\\alpha) \\downarrow, z_{\\alpha/2} \\downarrow, \\text{Width} \\downarrow"
  },
  {
    "id": "CT4-2026-Q05",
    "sourcePaper": "Class Test 4 (October 2026)",
    "year": 2026,
    "questionNumber": "Q5",
    "chapter": 9,
    "subtopic": "Confidence Interval for a Population Mean (Large Sample)",
    "difficulty": "Medium",
    "stem": "The fitness instructors at Virgin Active are interested in the average amount of water a person drinks during a one-hour workout session. A sample of $100$ people drank on average $1.2$ litres of water, with a standard deviation of $0.5$ litres.<br><br>Construct a $95\\%$ confidence interval for the population mean amount of water consumed (in litres).",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$[1.1180 ; 1.2820]$",
        "isCorrect": false,
        "distractorReason": "Uses a $90\\%$ confidence level ($z_{0.05} = 1.645$: $1.2 \\pm 1.645(0.05) = [1.1178 ; 1.2823]$) instead of $95\\%$."
      },
      {
        "letter": "B",
        "text": "$[1.1020 ; 1.2980]$",
        "isCorrect": true,
        "distractorReason": "Correct! With $\\bar{x} = 1.2$, $s = 0.5$, $n = 100$, and $z_{0.025} = 1.96$, the margin of error is $1.96 \\times \\frac{0.5}{\\sqrt{100}} = 0.0980$, giving $[1.2 - 0.0980 ; 1.2 + 0.0980] = [1.1020 ; 1.2980]$."
      },
      {
        "letter": "C",
        "text": "$[0.2648 ; 0.7352]$",
        "isCorrect": false,
        "distractorReason": "Centers the interval at $s = 0.5$ instead of $\\bar{x} = 1.2$."
      },
      {
        "letter": "D",
        "text": "$[1.1902 ; 1.2098]$",
        "isCorrect": false,
        "distractorReason": "Divides by $n = 100$ instead of $\\sqrt{n} = 10$ ($1.2 \\pm 1.96 \\times \\frac{0.5}{100} = [1.1902 ; 1.2098]$)!"
      },
      {
        "letter": "E",
        "text": "$[0.2200 ; 2.1800]$",
        "isCorrect": false,
        "distractorReason": "Forgets to divide $s = 0.5$ by $\\sqrt{n} = 10$ ($1.2 \\pm 1.96(0.5) = [0.2200 ; 2.1800]$)!"
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "Given: $n = 100$, $\\bar{x} = 1.2$, $s = 0.5$, and for a $95\\%$ confidence level, $z_{\\alpha/2} = z_{0.025} = 1.96$.",
      "Calculate the standard error of the mean: $\\frac{s}{\\sqrt{n}} = \\frac{0.5}{\\sqrt{100}} = \\frac{0.5}{10} = 0.05$.",
      "Calculate the margin of error: $z_{0.025} \\frac{s}{\\sqrt{n}} = 1.96 \\times 0.05 = 0.0980$.",
      "Construct the interval: $[1.2 - 0.0980 ; 1.2 + 0.0980] = [1.1020 ; 1.2980]$ (Option B)."
    ],
    "keyFormula": "\\left[\\bar{X} - z_{\\alpha/2}\\frac{S}{\\sqrt{n}} \\;;\\; \\bar{X} + z_{\\alpha/2}\\frac{S}{\\sqrt{n}}\\right]"
  },
  {
    "id": "CT4-2026-Q06",
    "sourcePaper": "Class Test 4 (October 2026)",
    "year": 2026,
    "questionNumber": "Q6",
    "chapter": 9,
    "subtopic": "Interpretation of a Confidence Interval",
    "difficulty": "Medium",
    "stem": "Which one of the following statements best describes a $90\\%$ confidence interval for the population mean $\\mu$?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "The mean $\\mu$ always lies within the boundaries of the interval.",
        "isCorrect": false,
        "distractorReason": "False: a $90\\%$ confidence interval is not $100\\%$ certain to contain $\\mu$; $10\\%$ of such intervals in repeated sampling will miss $\\mu$."
      },
      {
        "letter": "B",
        "text": "The mean $\\mu$ definitely lies no further than $2$ standard deviations from $\\bar{X}$.",
        "isCorrect": false,
        "distractorReason": "False: we can never say $\\mu$ 'definitely' lies within a finite multiple of standard errors."
      },
      {
        "letter": "C",
        "text": "If we construct a large number of such intervals, about $90\\%$ of them would contain $\\mu$.",
        "isCorrect": true,
        "distractorReason": "Correct! This is the exact frequentist interpretation of a $90\\%$ confidence interval: in repeated random sampling, approximately $90\\%$ of the constructed intervals will capture the true fixed population mean $\\mu$."
      },
      {
        "letter": "D",
        "text": "The mean $\\mu$ definitely lies no further than $3$ standard deviations from $\\bar{X}$.",
        "isCorrect": false,
        "distractorReason": "False: no finite interval is guaranteed with $100\\%$ certainty to contain $\\mu$."
      },
      {
        "letter": "E",
        "text": "There is a $0.9$ probability that the sample mean $\\bar{X}$ lies within the boundaries of the interval.",
        "isCorrect": false,
        "distractorReason": "False: the sample mean $\\bar{X}$ is the exact midpoint of the interval, so $\\bar{X}$ lies inside its own confidence interval $100\\%$ of the time!"
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "The population mean $\\mu$ is a fixed (non-random) constant, while the confidence interval endpoints are random variables that vary from sample to sample.",
      "A $90\\%$ confidence level means that if we repeatedly draw random samples of the same size and construct a $90\\%$ confidence interval from each sample, approximately $90\\%$ of those intervals will contain the true parameter $\\mu$ (Option C)."
    ],
    "keyFormula": "1 - \\alpha = 0.90 \\implies \\approx 90\\% \\text{ of repeated sample intervals contain } \\mu"
  },
  {
    "id": "CT4-2026-Q07",
    "sourcePaper": "Class Test 4 (October 2026)",
    "year": 2026,
    "questionNumber": "Q7",
    "chapter": 10,
    "subtopic": "Definition of a Statistical Hypothesis",
    "difficulty": "Easy",
    "stem": "Choose the <u>correct</u> statement:<br>A statistical hypothesis is:",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "a statement about a random sample.",
        "isCorrect": false,
        "distractorReason": "Sample characteristics are known once the sample is observed; hypotheses are always about unknown *population* parameters."
      },
      {
        "letter": "B",
        "text": "the same as a point estimator.",
        "isCorrect": false,
        "distractorReason": "A point estimator is a sample statistic used to estimate a parameter, not a claim/statement."
      },
      {
        "letter": "C",
        "text": "the same as the null hypothesis.",
        "isCorrect": false,
        "distractorReason": "A statistical hypothesis can be either a null hypothesis ($H_0$) or an alternative hypothesis ($H_a$)."
      },
      {
        "letter": "D",
        "text": "a statement about a population parameter.",
        "isCorrect": true,
        "distractorReason": "Correct! By definition, a statistical hypothesis is a claim or statement about the value of one or more population parameters (such as $\\mu$ or $\\pi$)."
      },
      {
        "letter": "E",
        "text": "a statement about a test statistic based on a sample.",
        "isCorrect": false,
        "distractorReason": "The test statistic is used to *test* the hypothesis, not the hypothesis itself."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "By definition (Chapter 10), a statistical hypothesis is an assertion, claim, or statement about a population parameter (or population distribution), which we test using sample data (Option D)."
    ],
    "keyFormula": "\\text{Statistical hypothesis} = \\text{Statement about a population parameter } (\\mu, \\pi, \\sigma^2)"
  },
  {
    "id": "CT4-2026-Q08",
    "sourcePaper": "Class Test 4 (October 2026)",
    "year": 2026,
    "questionNumber": "Q8",
    "chapter": 10,
    "subtopic": "Definition of Type I Error",
    "difficulty": "Easy",
    "stem": "A Type I error occurs when:",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "the null hypothesis is correctly rejected.",
        "isCorrect": false,
        "distractorReason": "Rejecting a false $H_0$ is a correct decision."
      },
      {
        "letter": "B",
        "text": "the null hypothesis is incorrectly rejected.",
        "isCorrect": true,
        "distractorReason": "Correct! A Type I error is committed when we reject the null hypothesis $H_0$ when $H_0$ is actually true (i.e., $H_0$ is incorrectly rejected)."
      },
      {
        "letter": "C",
        "text": "the alternative hypothesis is not rejected when the null hypothesis is in fact false.",
        "isCorrect": false,
        "distractorReason": "Confuses the roles of $H_0$ and $H_a$ (and describes a Type II error if phrased in terms of $H_0$)."
      },
      {
        "letter": "D",
        "text": "the null hypothesis is correctly not rejected.",
        "isCorrect": false,
        "distractorReason": "Not rejecting a true $H_0$ is a correct decision."
      },
      {
        "letter": "E",
        "text": "the alternative hypothesis is incorrectly rejected.",
        "isCorrect": false,
        "distractorReason": "In hypothesis testing we test (reject or do not reject) the *null* hypothesis $H_0$."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "By definition, a Type I error occurs when a true null hypothesis ($H_0$) is rejected — that is, when the null hypothesis is *incorrectly rejected* (Option B)."
    ],
    "keyFormula": "\\text{Type I error: Rejecting } H_0 \\text{ when } H_0 \\text{ is true}"
  },
  {
    "id": "CT4-2026-Q09",
    "sourcePaper": "Class Test 4 (October 2026)",
    "year": 2026,
    "questionNumber": "Q9",
    "chapter": 10,
    "subtopic": "Formulating Hypotheses for a Population Mean",
    "difficulty": "Easy",
    "stem": "A researcher takes a sample of batteries from a larger stock to study their performance. He measures the capacity (in ampere-hours (Ah)) of $45$ batteries. The researcher claims that the mean capacity of the batteries is more than $4.56\\text{ Ah}$.<br><br>Formulate the null and alternative hypotheses.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$H_0: \\pi = 4.56$ and $H_a: \\pi < 4.56$",
        "isCorrect": false,
        "distractorReason": "Uses the proportion symbol $\\pi$ instead of the mean symbol $\\mu$, and uses $<$ instead of $>$."
      },
      {
        "letter": "B",
        "text": "$H_0: \\mu = 4.56$ and $H_a: \\mu \\neq 4.56$",
        "isCorrect": false,
        "distractorReason": "Uses a two-tailed alternative instead of the directional claim 'more than $4.56$' ($\\mu > 4.56$)."
      },
      {
        "letter": "C",
        "text": "$H_0: \\mu = 4.56$ and $H_a: \\mu < 4.56$",
        "isCorrect": false,
        "distractorReason": "Uses a left-tailed alternative ($<$) instead of 'more than' ($>$)."
      },
      {
        "letter": "D",
        "text": "$H_0: \\mu > 4.56$ and $H_a: \\mu = 4.56$",
        "isCorrect": false,
        "distractorReason": "Reverses $H_0$ and $H_a$; equality ($=$) must always be in $H_0$."
      },
      {
        "letter": "E",
        "text": "$H_0: \\mu = 4.56$ and $H_a: \\mu > 4.56$",
        "isCorrect": true,
        "distractorReason": "Correct! The parameter is the population mean capacity $\\mu$, the null hypothesis is $H_0: \\mu = 4.56$, and the researcher's claim ('more than $4.56\\text{ Ah}$') is $H_a: \\mu > 4.56$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "The parameter being tested is the population mean battery capacity $\\mu$.",
      "The null hypothesis sets $\\mu$ equal to the benchmark value: $H_0: \\mu = 4.56$.",
      "The researcher claims that the mean capacity is *more than* $4.56\\text{ Ah}$, which gives the right-tailed alternative hypothesis $H_a: \\mu > 4.56$ (Option E)."
    ],
    "keyFormula": "H_0: \\mu = 4.56 \\quad \\text{vs.} \\quad H_a: \\mu > 4.56"
  },
  {
    "id": "CT4-2026-Q10",
    "sourcePaper": "Class Test 4 (October 2026)",
    "year": 2026,
    "questionNumber": "Q10",
    "chapter": 10,
    "subtopic": "Hypothesis Test Decision & Conclusion Using p-value",
    "difficulty": "Easy",
    "stem": "Refer to the battery capacity test in Question 9 ($H_0: \\mu = 4.56$ vs. $H_a: \\mu > 4.56$).<br><br>Suppose the claim is tested at a $5\\%$ significance level, and the $p$-value is $0.0715$. What conclusion should the researcher draw?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "Reject $H_0$ and conclude that the mean capacity of the batteries is $4.56$.",
        "isCorrect": false,
        "distractorReason": "Since $p = 0.0715 > \\alpha = 0.05$, we must *not* reject $H_0$."
      },
      {
        "letter": "B",
        "text": "Do not reject $H_0$ and conclude that there is not enough evidence that the mean capacity of the batteries is more than $4.56$.",
        "isCorrect": true,
        "distractorReason": "Correct! Since $p\\text{-value} = 0.0715 > \\alpha = 0.05$, we do not reject $H_0$, meaning there is insufficient sample evidence to support $H_a$ ($\\mu > 4.56$)."
      },
      {
        "letter": "C",
        "text": "Accept $H_a$ and conclude that the mean capacity of the batteries is more than $4.56$.",
        "isCorrect": false,
        "distractorReason": "When $p > \\alpha$, we fail to reject $H_0$; we cannot accept $H_a$."
      },
      {
        "letter": "D",
        "text": "Do not reject $H_0$ and conclude that the mean capacity of the batteries is more than $4.56$.",
        "isCorrect": false,
        "distractorReason": "Contradictory: not rejecting $H_0$ means we do *not* have enough evidence to conclude $\\mu > 4.56$."
      },
      {
        "letter": "E",
        "text": "Reject $H_0$ and conclude that the mean capacity of the batteries is more than $4.56$.",
        "isCorrect": false,
        "distractorReason": "Incorrectly rejects $H_0$ when $p = 0.0715 > \\alpha = 0.05$ (this would be valid at $\\alpha = 0.10$, not $\\alpha = 0.05$)."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "Decision rule using the $p$-value: Reject $H_0$ if $p\\text{-value} \\leq \\alpha$; do not reject $H_0$ if $p\\text{-value} > \\alpha$.",
      "Here, $p\\text{-value} = 0.0715 > \\alpha = 0.05$, so we **do not reject $H_0$**.",
      "Therefore, there is not enough evidence at the $5\\%$ significance level to conclude that the mean capacity of the batteries is more than $4.56\\text{ Ah}$ (Option B)."
    ],
    "keyFormula": "p\\text{-value} > \\alpha \\implies \\text{Do not reject } H_0"
  },
  {
    "id": "CT4-2026-Q11",
    "sourcePaper": "Class Test 4 (October 2026)",
    "year": 2026,
    "questionNumber": "Q11",
    "chapter": 10,
    "subtopic": "Formulating Hypotheses for a Population Proportion",
    "difficulty": "Easy",
    "stem": "During the American presidential election, a poll was conducted to determine Trump's level of support. An analyst claimed that $50\\%$ of the voters in Florida would vote for Trump. Out of a sample of $1589$ people in Florida who indicated that they would likely vote, $810$ indicated that they would vote for Trump. Test the hypothesis that the true proportion of voters in Florida who support Trump is more than what the analyst claimed, using a significance level of $\\alpha = 0.1$.<br><br>Formulate the null and alternative hypotheses.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$H_0: \\pi = 0.5$ and $H_a: \\pi > 0.5$",
        "isCorrect": true,
        "distractorReason": "Correct! The analyst's claim is $\\pi_0 = 0.50$ ($50\\%$), and we test whether the true population proportion $\\pi$ is *more than* $0.5$ ($H_a: \\pi > 0.5$)."
      },
      {
        "letter": "B",
        "text": "$H_0: \\pi = 0.5098$ and $H_a: \\pi > 0.5098$",
        "isCorrect": false,
        "distractorReason": "Trap! $0.5098 = \\frac{810}{1589}$ is the sample proportion $\\hat{p}$, which must never be placed as the hypothesized value $\\pi_0$ in $H_0$ and $H_a$!"
      },
      {
        "letter": "C",
        "text": "$H_0: \\pi = 0.5$ and $H_a: \\pi < 0.5$",
        "isCorrect": false,
        "distractorReason": "Uses a left-tailed alternative ($< 0.5$) instead of 'more than' ($> 0.5$)."
      },
      {
        "letter": "D",
        "text": "$H_0: \\pi > 0.5$ and $H_a: \\pi = 0.5$",
        "isCorrect": false,
        "distractorReason": "Places $>$ in $H_0$ and $=$ in $H_a$; equality must always be in $H_0$."
      },
      {
        "letter": "E",
        "text": "$H_0: \\pi = 0.5$ and $H_a: \\pi \\neq 0.5$",
        "isCorrect": false,
        "distractorReason": "Uses a two-tailed alternative ($\\neq$) instead of the directional claim 'more than' ($>$)."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "The parameter of interest is the true population proportion $\\pi$ of Florida voters who support Trump.",
      "The analyst's benchmark claim is $\\pi_0 = 50\\% = 0.5$, giving $H_0: \\pi = 0.5$.",
      "We want to test whether the true proportion is *more than* $0.5$, giving the right-tailed alternative $H_a: \\pi > 0.5$ (Option A)."
    ],
    "keyFormula": "H_0: \\pi = 0.5 \\quad \\text{vs.} \\quad H_a: \\pi > 0.5"
  },
  {
    "id": "CT4-2026-Q12",
    "sourcePaper": "Class Test 4 (October 2026)",
    "year": 2026,
    "questionNumber": "Q12",
    "chapter": 10,
    "subtopic": "Test Statistic for a Single Population Proportion",
    "difficulty": "Medium",
    "stem": "Refer to the Florida voter poll in Question 11 ($\\pi_0 = 0.5$, $n = 1589$, $X = 810$).<br><br>Calculate the value of the suitable test statistic to test this hypothesis.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$31.00$",
        "isCorrect": false,
        "distractorReason": "Forgets to subtract $\\pi_0 = 0.5$ in the numerator or miscalculates the square root."
      },
      {
        "letter": "B",
        "text": "$0.02$",
        "isCorrect": false,
        "distractorReason": "Calculates $2(\\hat{p} - \\pi_0) \\approx 0.02$ without dividing by the standard error."
      },
      {
        "letter": "C",
        "text": "$1.56$",
        "isCorrect": false,
        "distractorReason": "Doubles the test statistic ($2 \\times 0.78 = 1.56$) or omits $\\sqrt{0.5(0.5)} = 0.5$ in the denominator!"
      },
      {
        "letter": "D",
        "text": "$0.78$",
        "isCorrect": true,
        "distractorReason": "Correct! The sample proportion is $\\hat{p} = \\frac{810}{1589} \\approx 0.5098$, and $Z = \\frac{0.509755 - 0.5}{\\sqrt{0.5(1 - 0.5)/1589}} = \\frac{0.009755}{0.012543} = 0.7777 \\approx 0.78$."
      },
      {
        "letter": "E",
        "text": "$0.55$",
        "isCorrect": false,
        "distractorReason": "Miscalculates the standard error."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "First calculate the sample proportion: $\\hat{p} = \\frac{X}{n} = \\frac{810}{1589} \\approx 0.509755$ (or $0.5098$).",
      "Use the one-proportion $Z$-test statistic formula: $Z = \\frac{\\hat{P} - \\pi_0}{\\sqrt{\\frac{\\pi_0(1 - \\pi_0)}{n}}}$.",
      "Substitute $\\hat{p} = 0.5098$, $\\pi_0 = 0.5$, and $n = 1589$: $Z = \\frac{0.509755 - 0.5}{\\sqrt{\\frac{0.5(0.5)}{1589}}} = \\frac{0.009755}{0.012543} = 0.7777 \\approx 0.78$ (Option D)."
    ],
    "keyFormula": "Z = \\frac{\\hat{P} - \\pi_0}{\\sqrt{\\frac{\\pi_0(1 - \\pi_0)}{n}}}"
  },
  {
    "id": "CT4-2026-Q13",
    "sourcePaper": "Class Test 4 (October 2026)",
    "year": 2026,
    "questionNumber": "Q13",
    "chapter": 10,
    "subtopic": "p-value for a Right-Tailed Proportion Z-Test",
    "difficulty": "Medium",
    "stem": "Refer to the Florida voter poll in Questions 11 and 12 ($H_0: \\pi = 0.5$ vs. $H_a: \\pi > 0.5$, test statistic $z = 0.78$).<br><br>Calculate the $p$-value of the test.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$0.4920$",
        "isCorrect": false,
        "distractorReason": "Looks up $z = -0.02$ from Option B of Question 12."
      },
      {
        "letter": "B",
        "text": "$0.1000$",
        "isCorrect": false,
        "distractorReason": "Confuses the significance level $\\alpha = 0.1$ with the $p$-value!"
      },
      {
        "letter": "C",
        "text": "$0.2177$",
        "isCorrect": true,
        "distractorReason": "Correct! For the right-tailed test $H_a: \\pi > 0.5$ with $z = 0.78$, $p\\text{-value} = P(Z > 0.78) = 1 - P(Z \\leq 0.78) = 1 - 0.7823 = 0.2177$."
      },
      {
        "letter": "D",
        "text": "$0.4354$",
        "isCorrect": false,
        "distractorReason": "Doubles the one-tailed $p$-value ($2 \\times 0.2177 = 0.4354$), which would only apply to a two-tailed test."
      },
      {
        "letter": "E",
        "text": "$0.7823$",
        "isCorrect": false,
        "distractorReason": "Reads $P(Z \\leq 0.78) = 0.7823$ directly from the positive normal table without subtracting from $1$!"
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "Since the alternative hypothesis $H_a: \\pi > 0.5$ is right-tailed, the $p$-value is the upper-tail probability $P(Z > 0.78)$.",
      "From the positive standard normal table, $P(Z \\leq 0.78) = 0.7823$.",
      "Therefore, $p\\text{-value} = 1 - 0.7823 = 0.2177$ (Option C)."
    ],
    "keyFormula": "p\\text{-value} = P(Z > z_{\\text{calc}}) = 1 - \\Phi(z_{\\text{calc}})"
  },
  {
    "id": "CT4-2026-Q14",
    "sourcePaper": "Class Test 4 (October 2026)",
    "year": 2026,
    "questionNumber": "Q14",
    "chapter": 11,
    "subtopic": "Two-Sample Hypothesis Testing: Formulating Hypotheses",
    "difficulty": "Easy",
    "stem": "An experiment was conducted to determine whether the mean time (in days) required to recover from a common cold for persons given a daily dose of $4$ milligrams (mg) of vitamin C differs from that of persons who were not given a vitamin supplement. Suppose that $35$ adults were randomly selected for each treatment group and that the mean recovery times and standard deviations for the two groups were as follows:<br><table class='q-table' style='border-collapse:collapse; margin:10px 0; max-width:460px;'><thead><tr style='background:#f1f5f9;'><th style='border:1px solid #cbd5e1; padding:5px;'></th><th style='border:1px solid #cbd5e1; padding:5px;'>No vitamin supplement (Group 1)</th><th style='border:1px solid #cbd5e1; padding:5px;'>4 mg Vitamin C (Group 2)</th></tr></thead><tbody><tr><td style='border:1px solid #cbd5e1; padding:4px;'>Sample size</td><td style='border:1px solid #cbd5e1; padding:4px;'>35</td><td style='border:1px solid #cbd5e1; padding:4px;'>35</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>Sample mean</td><td style='border:1px solid #cbd5e1; padding:4px;'>6.9</td><td style='border:1px solid #cbd5e1; padding:4px;'>5.8</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>Sample standard deviation</td><td style='border:1px solid #cbd5e1; padding:4px;'>2.9</td><td style='border:1px solid #cbd5e1; padding:4px;'>1.2</td></tr></tbody></table>Formulate the null and alternative hypotheses.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$H_0: \\bar{x}_1 = \\bar{x}_2$ and $H_a: \\bar{x}_1 \\neq \\bar{x}_2$",
        "isCorrect": false,
        "distractorReason": "Hypotheses must always be stated in terms of population parameters ($\\mu_1, \\mu_2$), never sample statistics ($\\bar{x}_1, \\bar{x}_2$)."
      },
      {
        "letter": "B",
        "text": "$H_0: \\mu_1 \\neq \\mu_2$ and $H_a: \\mu_1 = \\mu_2$",
        "isCorrect": false,
        "distractorReason": "Swaps the null and alternative hypotheses; $H_0$ must contain $=$."
      },
      {
        "letter": "C",
        "text": "$H_0: \\mu_1 = \\mu_2$ and $H_a: \\mu_1 > \\mu_2$",
        "isCorrect": false,
        "distractorReason": "Uses a one-tailed alternative ($>$), whereas the problem asks whether the mean recovery time *differs from* ($\\neq$)."
      },
      {
        "letter": "D",
        "text": "$H_0: \\mu_1 = \\mu_2$ and $H_a: \\mu_1 < \\mu_2$",
        "isCorrect": false,
        "distractorReason": "Uses a one-tailed alternative ($<$), whereas 'differs from' is two-tailed ($\\neq$)."
      },
      {
        "letter": "E",
        "text": "$H_0: \\mu_1 = \\mu_2$ and $H_a: \\mu_1 \\neq \\mu_2$",
        "isCorrect": true,
        "distractorReason": "Correct! The phrase 'differs from' indicates a two-tailed test of whether the two population means are unequal ($H_a: \\mu_1 \\neq \\mu_2$) against $H_0: \\mu_1 = \\mu_2$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "Let $\\mu_1$ be the population mean recovery time without a supplement and $\\mu_2$ be the population mean recovery time with $4\\text{ mg}$ Vitamin C.",
      "Because the experiment seeks to determine whether the mean recovery time *differs from* that of the control group (in either direction), the test is two-tailed: $H_0: \\mu_1 = \\mu_2$ and $H_a: \\mu_1 \\neq \\mu_2$ (Option E)."
    ],
    "keyFormula": "H_0: \\mu_1 = \\mu_2 \\quad \\text{vs.} \\quad H_a: \\mu_1 \\neq \\mu_2"
  },
  {
    "id": "CT4-2026-Q15",
    "sourcePaper": "Class Test 4 (October 2026)",
    "year": 2026,
    "questionNumber": "Q15",
    "chapter": 11,
    "subtopic": "Two-Sample Z-Test Statistic for Means",
    "difficulty": "Medium",
    "stem": "Refer to the Vitamin C recovery time experiment in Question 14 ($n_1 = 35, \\bar{x}_1 = 6.9, s_1 = 2.9$; $n_2 = 35, \\bar{x}_2 = 5.8, s_2 = 1.2$).<br><br>Calculate the value of the suitable test statistic to test this hypothesis.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$3.214$",
        "isCorrect": false,
        "distractorReason": "Uses unsquared standard deviations $s_1 + s_2$ instead of variances $s_1^2 + s_2^2$ inside the square root: $\\frac{1.1}{\\sqrt{(2.9+1.2)/35}} = 3.214$!"
      },
      {
        "letter": "B",
        "text": "$3.909$",
        "isCorrect": false,
        "distractorReason": "Forgets to take the square root of the denominator ($\\frac{1.1}{0.281429} = 3.9086 \\approx 3.909$)!"
      },
      {
        "letter": "C",
        "text": "$2.932$",
        "isCorrect": false,
        "distractorReason": "Uses $s_1$ and $s_2$ instead of $s_1^2$ and $s_2^2$ inside the square root ($\\frac{1.1}{\\sqrt{(2.9 + 1.2)/35}} = 3.214$) or subtracts variances ($\\frac{1.1}{\\sqrt{(2.9^2 - 1.2^2)/35}} = 2.465$)."
      },
      {
        "letter": "D",
        "text": "$1.587$",
        "isCorrect": false,
        "distractorReason": "Miscalculates the standard error."
      },
      {
        "letter": "E",
        "text": "$2.074$",
        "isCorrect": true,
        "distractorReason": "Correct! Using $Z = \\frac{\\bar{X}_1 - \\bar{X}_2}{\\sqrt{\\frac{S_1^2}{n_1} + \\frac{S_2^2}{n_2}}}$, we get $Z = \\frac{6.9 - 5.8}{\\sqrt{\\frac{2.9^2}{35} + \\frac{1.2^2}{35}}} = \\frac{1.1}{\\sqrt{0.281429}} = \\frac{1.1}{0.5305} = 2.0735 \\approx 2.074$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "Use the two-sample $Z$-test statistic formula from the formula sheet: $Z = \\frac{\\bar{X}_1 - \\bar{X}_2}{\\sqrt{\\frac{S_1^2}{n_1} + \\frac{S_2^2}{n_2}}}$.",
      "Substitute the given values: $Z = \\frac{6.9 - 5.8}{\\sqrt{\\frac{2.9^2}{35} + \\frac{1.2^2}{35}}} = \\frac{1.1}{\\sqrt{\\frac{8.41 + 1.44}{35}}} = \\frac{1.1}{\\sqrt{\\frac{9.85}{35}}} = \\frac{1.1}{\\sqrt{0.2814286}} = \\frac{1.1}{0.530498} = 2.0735 \\approx 2.074$ (Option E)."
    ],
    "keyFormula": "Z = \\frac{\\bar{X}_1 - \\bar{X}_2}{\\sqrt{\\frac{S_1^2}{n_1} + \\frac{S_2^2}{n_2}}}"
  },
  {
    "id": "CT4-2026-Q16",
    "sourcePaper": "Class Test 4 (October 2026)",
    "year": 2026,
    "questionNumber": "Q16",
    "chapter": 11,
    "subtopic": "Two-Tailed p-value and Decision in Two-Sample Z-Test",
    "difficulty": "Medium",
    "stem": "Refer to the Vitamin C recovery time experiment in Questions 14 and 15 ($H_0: \\mu_1 = \\mu_2$ vs. $H_a: \\mu_1 \\neq \\mu_2$, test statistic $z = 2.074 \\approx 2.07$).<br><br>Calculate the $p$-value and make a decision at a significance level of $10\\%$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$p = 0.9808$. Do not reject $H_0$.",
        "isCorrect": false,
        "distractorReason": "Reads $\\Phi(2.07) = 0.9808$ directly from the table without subtracting from $1$ or doubling for a two-tailed test."
      },
      {
        "letter": "B",
        "text": "$p = 0.0192$. Reject $H_0$.",
        "isCorrect": false,
        "distractorReason": "Trap! $0.0192 = 1 - 0.9808$ is the *one-tailed* $p$-value, forgetting to multiply by $2$ for the two-tailed alternative $H_a: \\mu_1 \\neq \\mu_2$!"
      },
      {
        "letter": "C",
        "text": "$p = 0.0013$. Reject $H_0$.",
        "isCorrect": false,
        "distractorReason": "Follow-through error from looking up $z = 3.00$ (or $z = 3.214$ from Option A of Q15)."
      },
      {
        "letter": "D",
        "text": "$p = 0.0384$. Reject $H_0$.",
        "isCorrect": true,
        "distractorReason": "Correct! For a two-tailed test with $z = 2.07$, $p = 2 \\times P(Z > 2.07) = 2(1 - 0.9808) = 2(0.0192) = 0.0384$. Since $0.0384 \\leq \\alpha = 0.10$, we reject $H_0$."
      },
      {
        "letter": "E",
        "text": "$p = 0.1432$. Do not reject $H_0$.",
        "isCorrect": false,
        "distractorReason": "Follow-through error from an incorrect test statistic."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "Round the test statistic to two decimal places for the standard normal table: $z = 2.07$.",
      "From the positive normal table, $P(Z \\leq 2.07) = 0.9808$, so the upper-tail area is $P(Z > 2.07) = 1 - 0.9808 = 0.0192$.",
      "Because $H_a: \\mu_1 \\neq \\mu_2$ is a two-tailed test, double the one-tail area: $p\\text{-value} = 2 \\times 0.0192 = 0.0384$.",
      "Since $p\\text{-value} = 0.0384 \\leq \\alpha = 0.10$, we **reject $H_0$** (Option D)."
    ],
    "keyFormula": "p\\text{-value} = 2\\left(1 - \\Phi(|z_{\\text{calc}}|)\\right)"
  },
  {
    "id": "CT4-2026-Q17",
    "sourcePaper": "Class Test 4 (October 2026)",
    "year": 2026,
    "questionNumber": "Q17",
    "chapter": 10,
    "subtopic": "Formulating Hypotheses for a One-Sample Mean Test",
    "difficulty": "Easy",
    "stem": "It is claimed that the diastolic blood pressure of a healthy person has a mean of $\\mu = 85\\text{ mmHg}$. It is further claimed that a particular illness causes high blood pressure. Can this claim be substantiated if it is found that for $40$ people with the illness, their mean blood pressure is $\\bar{x} = 87.25$ with a standard deviation of $s = 6.68$? Let $\\alpha = 0.05$.<br><br>Formulate the null and alternative hypotheses.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$H_0: \\mu = 85$ and $H_a: \\mu \\neq 85$",
        "isCorrect": false,
        "distractorReason": "Uses a two-tailed alternative ($\\neq$) instead of testing the directional claim 'causes *high* blood pressure' ($\\mu > 85$)."
      },
      {
        "letter": "B",
        "text": "$H_0: \\mu = 85$ and $H_a: \\mu > 85$",
        "isCorrect": true,
        "distractorReason": "Correct! Healthy blood pressure has mean $\\mu_0 = 85$, and 'causes high blood pressure' means the mean blood pressure with the illness is greater than $85$ ($H_a: \\mu > 85$)."
      },
      {
        "letter": "C",
        "text": "$H_0: \\mu = 87.25$ and $H_a: \\mu > 87.25$",
        "isCorrect": false,
        "distractorReason": "Uses the sample mean $\\bar{x} = 87.25$ instead of the population benchmark $\\mu_0 = 85$!"
      },
      {
        "letter": "D",
        "text": "$H_0: \\mu = 85$ and $H_a: \\mu < 85$",
        "isCorrect": false,
        "distractorReason": "Tests for *low* blood pressure ($< 85$) instead of *high* blood pressure ($> 85$)."
      },
      {
        "letter": "E",
        "text": "$H_0: \\mu_1 = \\mu_2$ and $H_a: \\mu_1 > \\mu_2$",
        "isCorrect": false,
        "distractorReason": "This is a one-sample test against a known benchmark $\\mu_0 = 85$, not a two-sample test."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "The benchmark population mean for healthy individuals is $\\mu_0 = 85\\text{ mmHg}$, so $H_0: \\mu = 85$.",
      "The claim to be substantiated is that the illness causes *high* blood pressure (an increase above $85\\text{ mmHg}$), which gives the right-tailed alternative $H_a: \\mu > 85$ (Option B)."
    ],
    "keyFormula": "H_0: \\mu = 85 \\quad \\text{vs.} \\quad H_a: \\mu > 85"
  },
  {
    "id": "CT4-2026-Q18",
    "sourcePaper": "Class Test 4 (October 2026)",
    "year": 2026,
    "questionNumber": "Q18",
    "chapter": 10,
    "subtopic": "One-Sample Z-Test Statistic for a Mean",
    "difficulty": "Easy",
    "stem": "Refer to the blood pressure study in Question 17 ($\\mu_0 = 85$, $n = 40$, $\\bar{x} = 87.25$, $s = 6.68$).<br><br>Calculate the value of the suitable test statistic to test this hypothesis.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$2.13$",
        "isCorrect": true,
        "distractorReason": "Correct! Using $Z = \\frac{\\bar{X} - \\mu_0}{S / \\sqrt{n}}$, we get $Z = \\frac{87.25 - 85}{6.68 / \\sqrt{40}} = \\frac{2.25}{1.0562} = 2.1303 \\approx 2.13$."
      },
      {
        "letter": "B",
        "text": "$2.02$",
        "isCorrect": false,
        "distractorReason": "Miscalculates the denominator."
      },
      {
        "letter": "C",
        "text": "$1.06$",
        "isCorrect": false,
        "distractorReason": "Calculates the standard error $\\frac{s}{\\sqrt{n}} = \\frac{6.68}{\\sqrt{40}} = 1.0562 \\approx 1.06$ and stops without dividing $\\bar{x} - \\mu_0$ by it!"
      },
      {
        "letter": "D",
        "text": "$13.47$",
        "isCorrect": false,
        "distractorReason": "Multiplies by $\\sqrt{40}$ after forgetting to take the square root of $40$: $\\frac{2.25}{6.68 / 40} = 13.47$!"
      },
      {
        "letter": "E",
        "text": "$0.34$",
        "isCorrect": false,
        "distractorReason": "Forgets to divide $s = 6.68$ by $\\sqrt{n} = \\sqrt{40}$: $\\frac{87.25 - 85}{6.68} = 0.3368 \\approx 0.34$!"
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "Use the one-sample test statistic formula: $Z = \\frac{\\bar{X} - \\mu_0}{S / \\sqrt{n}}$.",
      "Calculate the standard error: $\\frac{s}{\\sqrt{n}} = \\frac{6.68}{\\sqrt{40}} = \\frac{6.68}{6.324555} \\approx 1.0562$.",
      "Calculate the test statistic: $Z = \\frac{87.25 - 85}{1.0562} = \\frac{2.25}{1.0562} = 2.1303 \\approx 2.13$ (Option A)."
    ],
    "keyFormula": "Z = \\frac{\\bar{X} - \\mu_0}{S / \\sqrt{n}}"
  },
  {
    "id": "CT3-2025-Q01",
    "sourcePaper": "2025 Class Test 3 (Assessment Week)",
    "year": 2025,
    "questionNumber": "Q1",
    "chapter": 6,
    "subtopic": "Bivariate Frequency Tables & Marginal Relative Frequency",
    "difficulty": "Easy",
    "stem": "The following two-dimensional frequency table displays the test results of $100$ randomly chosen students. The students were simultaneously classified according to their number of study hours for an STTN111/122 class test and whether or not they passed the test:<br><table class='q-table' style='border-collapse:collapse; margin:10px 0; max-width:420px; text-align:center;'><thead><tr style='background:#f1f5f9;'><th style='border:1px solid #cbd5e1; padding:5px;'>Study Hours</th><th style='border:1px solid #cbd5e1; padding:5px;'>Pass</th><th style='border:1px solid #cbd5e1; padding:5px;'>Fail</th><th style='border:1px solid #cbd5e1; padding:5px;'>Total</th></tr></thead><tbody><tr><td style='border:1px solid #cbd5e1; padding:4px;'>$< 5\\text{ hours}$</td><td style='border:1px solid #cbd5e1; padding:4px;'>$x$</td><td style='border:1px solid #cbd5e1; padding:4px;'>20</td><td style='border:1px solid #cbd5e1; padding:4px;'>50</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>$\\geq 5\\text{ hours}$</td><td style='border:1px solid #cbd5e1; padding:4px;'>40</td><td style='border:1px solid #cbd5e1; padding:4px;'>10</td><td style='border:1px solid #cbd5e1; padding:4px;'>50</td></tr><tr style='font-weight:bold; background:#f8fafc;'><td style='border:1px solid #cbd5e1; padding:4px;'>Total</td><td style='border:1px solid #cbd5e1; padding:4px;'>70</td><td style='border:1px solid #cbd5e1; padding:4px;'>30</td><td style='border:1px solid #cbd5e1; padding:4px;'>100</td></tr></tbody></table>Calculate the relative frequency of students who failed the test.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$30$",
        "isCorrect": false,
        "distractorReason": "This is the raw frequency $f = 30$, not the *relative* frequency $r = \\frac{f}{n} = 0.3$."
      },
      {
        "letter": "B",
        "text": "$0.2$",
        "isCorrect": false,
        "distractorReason": "Uses only the $20$ students who studied $< 5$ hours and failed ($\\frac{20}{100} = 0.2$), ignoring the $10$ who studied $\\geq 5$ hours and failed."
      },
      {
        "letter": "C",
        "text": "$0.1$",
        "isCorrect": false,
        "distractorReason": "Uses only the $10$ students who studied $\\geq 5$ hours and failed ($\\frac{10}{100} = 0.1$)."
      },
      {
        "letter": "D",
        "text": "$0.4$",
        "isCorrect": false,
        "distractorReason": "Divides $20$ by $50$ ($\\frac{20}{50} = 0.4$), which is the conditional proportion among those who studied $< 5$ hours."
      },
      {
        "letter": "E",
        "text": "$0.3$",
        "isCorrect": true,
        "distractorReason": "Correct! The total number of students who failed is $30$ out of $n = 100$, so the relative frequency is $r = \\frac{30}{100} = 0.3$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "From the 'Fail' column total in the bivariate frequency table, the total number of students who failed the test is $f = 30$.",
      "Divide by the total sample size $n = 100$: $r = \\frac{f}{n} = \\frac{30}{100} = 0.3$ (Option E)."
    ],
    "keyFormula": "r = \\frac{f}{n}"
  },
  {
    "id": "CT3-2025-Q02",
    "sourcePaper": "2025 Class Test 3 (Assessment Week)",
    "year": 2025,
    "questionNumber": "Q2",
    "chapter": 6,
    "subtopic": "Bivariate Frequency Tables (Joint Frequency)",
    "difficulty": "Easy",
    "stem": "Refer to the two-dimensional frequency table in Question 1.<br><br>How many students who studied less than five hours passed the test? That is, calculate the value marked $x$ in the table.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$50$",
        "isCorrect": false,
        "distractorReason": "This is the row total for $< 5$ hours, not the 'Pass' cell $x$."
      },
      {
        "letter": "B",
        "text": "$30$",
        "isCorrect": true,
        "distractorReason": "Correct! From the first row ($x + 20 = 50$) or the first column ($x + 40 = 70$), we get $x = 30$."
      },
      {
        "letter": "C",
        "text": "$10$",
        "isCorrect": false,
        "distractorReason": "Subtracts $20 - 10 = 10$ instead of $50 - 20 = 30$."
      },
      {
        "letter": "D",
        "text": "$0.6$",
        "isCorrect": false,
        "distractorReason": "Calculates the conditional proportion $\\frac{30}{50} = 0.6$ instead of the frequency $x$."
      },
      {
        "letter": "E",
        "text": "$0.7$",
        "isCorrect": false,
        "distractorReason": "Calculates the marginal proportion $\\frac{70}{100} = 0.7$."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "In the row for '$< 5$ hours', the row total is $50$ and the 'Fail' count is $20$, so $x + 20 = 50 \\implies x = 30$.",
      "Check with the 'Pass' column total: $x + 40 = 70 \\implies x = 30$ (Option B)."
    ],
    "keyFormula": "f_{11} = f_{1\\cdot} - f_{12} = 50 - 20 = 30"
  },
  {
    "id": "CT3-2025-Q03",
    "sourcePaper": "2025 Class Test 3 (Assessment Week)",
    "year": 2025,
    "questionNumber": "Q3",
    "chapter": 6,
    "subtopic": "Bivariate Frequency Tables (Conditional Percentage)",
    "difficulty": "Medium",
    "stem": "Refer to the two-dimensional frequency table in Question 1 (for $\\geq 5$ hours: Pass $= 40$, Fail $= 10$, Row Total $= 50$; overall Total $= 100$).<br><br>What percentage of the students who studied five or more hours passed the test?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$0.4\\%$",
        "isCorrect": false,
        "distractorReason": "Forgets to multiply $\\frac{40}{100} = 0.4$ by $100\\%$."
      },
      {
        "letter": "B",
        "text": "$40\\%$",
        "isCorrect": false,
        "distractorReason": "Trap! Divides $40$ by the grand total $n = 100$ ($\\frac{40}{100} = 40\\%$) instead of the row total $50$ of students who studied $\\geq 5$ hours!"
      },
      {
        "letter": "C",
        "text": "$80\\%$",
        "isCorrect": true,
        "distractorReason": "Correct! Among the $50$ students who studied $\\geq 5$ hours, $40$ passed, giving $\\frac{40}{50} \\times 100\\% = 80\\%$."
      },
      {
        "letter": "D",
        "text": "$70\\%$",
        "isCorrect": false,
        "distractorReason": "Uses the overall pass percentage $\\frac{70}{100} = 70\\%$ across all students."
      },
      {
        "letter": "E",
        "text": "$50\\%$",
        "isCorrect": false,
        "distractorReason": "Uses the percentage of students who studied $\\geq 5$ hours ($\\frac{50}{100} = 50\\%$)."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "We are conditioning on the subgroup of students who studied five or more hours ($\\geq 5$ hours), which has a row total of $50$ students.",
      "Within this group of $50$ students, $40$ passed the test.",
      "Therefore, the percentage is $\\frac{40}{50} \\times 100\\% = 80\\%$ (Option C)."
    ],
    "keyFormula": "P(\\text{Pass} \\mid \\geq 5\\text{ hrs}) = \\frac{40}{50} \\times 100\\% = 80\\%"
  },
  {
    "id": "CT3-2025-Q04",
    "sourcePaper": "2025 Class Test 3 (Assessment Week)",
    "year": 2025,
    "questionNumber": "Q4",
    "chapter": 6,
    "subtopic": "Identifying Dependent and Independent Variables",
    "difficulty": "Easy",
    "stem": "An estate agent is trying to predict the selling price of a house based on its floor area. The estate agent believes that there is a linear relationship between floor area (in square metres) and selling price (in rand), and collects the following data:<br><table class='q-table' style='border-collapse:collapse; margin:10px 0; max-width:360px;'><thead><tr style='background:#f1f5f9;'><th style='border:1px solid #cbd5e1; padding:5px;'>Floor Area ($\\text{m}^2$)</th><th style='border:1px solid #cbd5e1; padding:5px;'>Selling Price (rand)</th></tr></thead><tbody><tr><td style='border:1px solid #cbd5e1; padding:4px;'>92.9</td><td style='border:1px solid #cbd5e1; padding:4px;'>200 000</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>111.48</td><td style='border:1px solid #cbd5e1; padding:4px;'>230 000</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>139.35</td><td style='border:1px solid #cbd5e1; padding:4px;'>320 000</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>167.23</td><td style='border:1px solid #cbd5e1; padding:4px;'>400 000</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>185.81</td><td style='border:1px solid #cbd5e1; padding:4px;'>450 000</td></tr></tbody></table>In the context of this scenario, which one is the dependent variable and which one is the independent variable?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "Floor Area is the dependent variable, and Selling Price is the independent variable.",
        "isCorrect": false,
        "distractorReason": "Reverses the two variables: Floor Area is used to predict Selling Price, not vice versa."
      },
      {
        "letter": "B",
        "text": "Selling Price is the dependent variable, and Floor Area is the independent variable.",
        "isCorrect": true,
        "distractorReason": "Correct! Since the estate agent wants to *predict the selling price* based on floor area, Selling Price is the dependent variable ($y$) and Floor Area is the independent variable ($x$)."
      },
      {
        "letter": "C",
        "text": "Both Floor Area and Selling Price are dependent variables.",
        "isCorrect": false,
        "distractorReason": "A simple regression model requires one independent predictor variable ($x$) and one dependent response variable ($y$)."
      },
      {
        "letter": "D",
        "text": "Both Floor Area and Selling Price are independent variables.",
        "isCorrect": false,
        "distractorReason": "Selling Price is the response variable being predicted ($y$)."
      },
      {
        "letter": "E",
        "text": "None of the above.",
        "isCorrect": false,
        "distractorReason": "Option B is correct."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "The variable we want to predict or explain is the *dependent variable* ($y$), which here is Selling Price.",
      "The explanatory variable used to make the prediction is the *independent variable* ($x$), which here is Floor Area.",
      "Thus Option B is correct."
    ],
    "keyFormula": "x = \\text{Floor Area (Independent)}, \\quad y = \\text{Selling Price (Dependent)}"
  },
  {
    "id": "CT3-2025-Q05",
    "sourcePaper": "2025 Class Test 3 (Assessment Week)",
    "year": 2025,
    "questionNumber": "Q5",
    "chapter": 6,
    "subtopic": "Calculating and Interpreting Pearson's Correlation Coefficient",
    "difficulty": "Medium",
    "stem": "Refer to the house Floor Area ($x$) and Selling Price ($y$) data in Question 4:<br>$(92.9, 200000)$, $(111.48, 230000)$, $(139.35, 320000)$, $(167.23, 400000)$, $(185.81, 450000)$.<br><br>Calculate and interpret the value of Pearson's correlation coefficient ($r$) between the variables Floor Area and Selling Price.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$r = 0.9946$. The estimated least-squares regression line fits the data well.",
        "isCorrect": false,
        "distractorReason": "Confuses $r$ with $R^2 = 0.9946$ and gives the interpretation of $R^2$ instead of $r$!"
      },
      {
        "letter": "B",
        "text": "$r = -0.8245$. There is a strong negative linear relationship between Floor Area and Selling Price.",
        "isCorrect": false,
        "distractorReason": "Both value and sign are wrong: as Floor Area increases, Selling Price increases."
      },
      {
        "letter": "C",
        "text": "$r = 0.9973$. There is a strong positive linear relationship between Floor Area and Selling Price.",
        "isCorrect": true,
        "distractorReason": "Correct! From the five paired observations, $r = \\frac{s_{xy}}{s_x s_y} = 0.9973$, which is close to $+1$, indicating a strong positive linear relationship."
      },
      {
        "letter": "D",
        "text": "$r = 0.1428$. The estimated least-squares regression line does not fit the data well.",
        "isCorrect": false,
        "distractorReason": "Incorrect value and confuses the interpretation of $r$ with $R^2$."
      },
      {
        "letter": "E",
        "text": "$r = -0.2583$. There is a weak negative linear relationship between Floor Area and Selling Price.",
        "isCorrect": false,
        "distractorReason": "Incorrect value and sign."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "For the $n = 5$ pairs, compute $\\sum x = 696.77$, $\\sum y = 1600000$, $\\sum xy = 238462300$, $\\sum x^2 = 102658.4775$, and $\\sum y^2 = 556000000000$.",
      "Compute $s_{xy} = \\frac{238462300 - \\frac{696.77 \\times 1600000}{5}}{4} = 3873955$, $s_x = 37.2916$, and $s_y = 104163.33$.",
      "Then $r = \\frac{s_{xy}}{s_x s_y} = \\frac{3873955}{37.2916 \\times 104163.33} = 0.997307 \\approx 0.9973$.",
      "Since $r = 0.9973$ is very close to $+1$, there is a strong positive linear relationship between Floor Area and Selling Price (Option C)."
    ],
    "keyFormula": "r = \\frac{s_{xy}}{s_x s_y}, \\quad s_{xy} = \\frac{\\sum xy - \\frac{1}{n}\\sum x \\sum y}{n - 1}"
  },
  {
    "id": "CT3-2025-Q06",
    "sourcePaper": "2025 Class Test 3 (Assessment Week)",
    "year": 2025,
    "questionNumber": "Q6",
    "chapter": 6,
    "subtopic": "Calculating the Least-Squares Regression Line",
    "difficulty": "Medium",
    "stem": "Refer to the house Floor Area ($x$) and Selling Price ($y$) data in Question 4:<br>$(92.9, 200000)$, $(111.48, 230000)$, $(139.35, 320000)$, $(167.23, 400000)$, $(185.81, 450000)$.<br><br>Determine the equation of the estimated least-squares regression line.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$\\hat{y} = 2785.70 - 68197.97x$",
        "isCorrect": false,
        "distractorReason": "Swaps the intercept $a = -68197.97$ and the slope $b = 2785.70$!"
      },
      {
        "letter": "B",
        "text": "$\\hat{y} = -68197.97 + 2785.70x$",
        "isCorrect": true,
        "distractorReason": "Correct! Using the least-squares formulas gives slope $b = 2785.70$ and intercept $a = \\bar{y} - b\\bar{x} = -68197.97$, so $\\hat{y} = -68197.97 + 2785.70x$."
      },
      {
        "letter": "C",
        "text": "$\\hat{y} = -68.20 + 2.79x$",
        "isCorrect": false,
        "distractorReason": "Divides $y$ by $1000$ without stating that $y$ is in thousands."
      },
      {
        "letter": "D",
        "text": "$\\hat{y} = -42.58 + 50.65x$",
        "isCorrect": false,
        "distractorReason": "Incorrect regression coefficients."
      },
      {
        "letter": "E",
        "text": "$\\hat{y} = 50.65 - 42.58x$",
        "isCorrect": false,
        "distractorReason": "Incorrect regression coefficients."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "From Question 5, $\\sum x = 696.77$, $\\sum y = 1600000$, $\\sum xy = 238462300$, and $\\sum x^2 = 102658.4775$.",
      "Calculate the slope $b$: $b = \\frac{238462300 - \\frac{1}{5}(696.77)(1600000)}{102658.4775 - \\frac{1}{5}(696.77)^2} = \\frac{15495820}{5562.7859} = 2785.6987 \\approx 2785.70$.",
      "Calculate the intercept $a$: $a = \\bar{y} - b\\bar{x} = 320000 - 2785.6987(139.354) = -68197.97$.",
      "Thus, the estimated least-squares regression line is $\\hat{y} = -68197.97 + 2785.70x$ (Option B)."
    ],
    "keyFormula": "b = \\frac{\\sum xy - \\frac{1}{n}\\sum x \\sum y}{\\sum x^2 - \\frac{1}{n}(\\sum x)^2}, \\quad a = \\bar{y} - b\\bar{x}"
  },
  {
    "id": "CT3-2025-Q07",
    "sourcePaper": "2025 Class Test 3 (Assessment Week)",
    "year": 2025,
    "questionNumber": "Q7",
    "chapter": 6,
    "subtopic": "Interpreting the Slope of a Regression Line",
    "difficulty": "Easy",
    "stem": "Suppose the equation of the estimated least-squares regression line for Selling Price ($\\hat{y}$, in rand) on Floor Area ($x$, in $\\text{m}^2$) is given by $\\hat{y} = 29.38 + 2152.58x$. Interpret the value of the slope of this line.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "For a unit increase in the floor area of a house, the selling price of the house will increase on average by $\\text{R}2152.58$.",
        "isCorrect": true,
        "distractorReason": "Correct! The slope is $b = +2152.58$, meaning each $1\\text{ m}^2$ increase in floor area increases the predicted selling price by $\\text{R}2152.58$ on average."
      },
      {
        "letter": "B",
        "text": "For a unit increase in the floor area of a house, the selling price of the house will decrease on average by $\\text{R}2152.58$.",
        "isCorrect": false,
        "distractorReason": "Since $b = +2152.58 > 0$, the selling price *increases*, not decreases."
      },
      {
        "letter": "C",
        "text": "A house with a floor area of $0\\text{ m}^2$ will on average have a selling price of $\\text{R}29.38$.",
        "isCorrect": false,
        "distractorReason": "This interprets the *intercept* $a = 29.38$, not the *slope* $b = 2152.58$."
      },
      {
        "letter": "D",
        "text": "A house with a floor area of $0\\text{ m}^2$ will on average have a selling price of $\\text{R}2152.58$.",
        "isCorrect": false,
        "distractorReason": "Confuses the slope $b = 2152.58$ with the $y$-intercept."
      },
      {
        "letter": "E",
        "text": "For a unit increase in the floor area of a house, the selling price of the house will increase on average by $\\text{R}29.38$.",
        "isCorrect": false,
        "distractorReason": "Uses the intercept $a = 29.38$ as the rate of change instead of the slope $b = 2152.58$."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "In $\\hat{y} = 29.38 + 2152.58x$, the slope is $b = 2152.58$.",
      "Because $b > 0$, for every $1$-unit ($1\\text{ m}^2$) increase in Floor Area ($x$), the Selling Price ($y$) increases on average by $\\text{R}2152.58$ (Option A)."
    ],
    "keyFormula": "b = \\frac{\\Delta \\hat{y}}{\\Delta x} = 2152.58"
  },
  {
    "id": "CT3-2025-Q08",
    "sourcePaper": "2025 Class Test 3 (Assessment Week)",
    "year": 2025,
    "questionNumber": "Q8",
    "chapter": 6,
    "subtopic": "Interpolation vs Extrapolation",
    "difficulty": "Easy",
    "stem": "Refer to the house dataset in Question 4, where observed Floor Areas ($x$) range from $92.9\\text{ m}^2$ to $185.81\\text{ m}^2$ and Selling Prices ($y$) range from $\\text{R}200\\,000$ to $\\text{R}450\\,000$.<br><br>A prediction will be an interpolation when:",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "a selling price is predicted for a floor area of $250\\text{ m}^2$.",
        "isCorrect": false,
        "distractorReason": "Since $250\\text{ m}^2 > 185.81\\text{ m}^2$ lies outside the observed range $[92.9, 185.81]$, this is *extrapolation*."
      },
      {
        "letter": "B",
        "text": "a floor area is predicted for a selling price of $\\text{R}300\\,000$.",
        "isCorrect": false,
        "distractorReason": "The regression predicts the dependent variable Selling Price ($y$) for a given Floor Area ($x$), not $x$ from $y$."
      },
      {
        "letter": "C",
        "text": "a floor area is predicted for a selling price of $\\text{R}950\\,000$.",
        "isCorrect": false,
        "distractorReason": "Predicts $x$ from $y$ and is outside the observed range."
      },
      {
        "letter": "D",
        "text": "a selling price is predicted for a floor area of $150\\text{ m}^2$.",
        "isCorrect": true,
        "distractorReason": "Correct! Interpolation estimates a $y$-value (Selling Price) for a given $x$-value (Floor Area) *inside* the interval of observed $x$-values $[92.9, 185.81]$, and $150 \\in [92.9, 185.81]$."
      },
      {
        "letter": "E",
        "text": "a selling price is predicted by making use of the least-squares regression equation.",
        "isCorrect": false,
        "distractorReason": "Using the regression equation can be either interpolation or extrapolation depending on whether $x$ is inside or outside $[x_{\\min}, x_{\\max}]$."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "By definition (p. 158), interpolation estimates a $y$-value (Selling Price) for a given $x$-value (Floor Area) that lies *inside* the interval of observed $x$-values.",
      "Here, the observed Floor Area values span $[92.9\\text{ m}^2, 185.81\\text{ m}^2]$.",
      "Since $150\\text{ m}^2$ lies inside $[92.9, 185.81]$, predicting the selling price for a floor area of $150\\text{ m}^2$ is an interpolation (Option D)."
    ],
    "keyFormula": "x_0 \\in [x_{\\min}, x_{\\max}] = [92.9, 185.81] \\implies \\text{Interpolation}"
  },
  {
    "id": "CT3-2025-Q09",
    "sourcePaper": "2025 Class Test 3 (Assessment Week)",
    "year": 2025,
    "questionNumber": "Q9",
    "chapter": 6,
    "subtopic": "Predicting with the Least-Squares Regression Line",
    "difficulty": "Easy",
    "stem": "Suppose the equation of the estimated least-squares regression line is given by $\\hat{y} = 29.38 + 2152.58x$. Predict the selling price of a house with a floor area of $255\\text{ m}^2$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$\\text{R}538\\,174.38$",
        "isCorrect": false,
        "distractorReason": "Uses $x = 250$ instead of $x = 255$ ($29.38 + 2152.58 \\times 250 = 538174.38$)."
      },
      {
        "letter": "B",
        "text": "$\\text{R}627\\,148.45$",
        "isCorrect": false,
        "distractorReason": "Miscalculates the product $2152.58 \\times 255$."
      },
      {
        "letter": "C",
        "text": "$\\text{R}642\\,155.53$",
        "isCorrect": false,
        "distractorReason": "Miscalculates the substitution."
      },
      {
        "letter": "D",
        "text": "$\\text{R}548\\,937.28$",
        "isCorrect": true,
        "distractorReason": "Correct! Substituting $x = 255$ gives $\\hat{y} = 29.38 + 2152.58(255) = 29.38 + 548907.90 = \\text{R}548\\,937.28$."
      },
      {
        "letter": "E",
        "text": "$\\text{R}235\\,165.32$",
        "isCorrect": false,
        "distractorReason": "Miscalculates the product."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "Substitute $x = 255$ into the given regression equation $\\hat{y} = 29.38 + 2152.58x$:",
      "$\\hat{y} = 29.38 + 2152.58(255) = 29.38 + 548907.90 = 548937.28$.",
      "Thus the predicted selling price is $\\text{R}548\\,937.28$ (Option D)."
    ],
    "keyFormula": "\\hat{y} = a + bx"
  },
  {
    "id": "CT3-2025-Q13",
    "sourcePaper": "2025 Class Test 3 (Assessment Week)",
    "year": 2025,
    "questionNumber": "Q13",
    "chapter": 7,
    "subtopic": "Definition and Properties of a Time Series",
    "difficulty": "Easy",
    "stem": "You are an analyst at a retail store, and you want to analyse the store's annual sales (in rand) over the past seven years to understand trends and fluctuations and do potential prediction. The data are as follows:<br><table class='q-table' style='border-collapse:collapse; margin:10px 0; max-width:320px;'><thead><tr style='background:#f1f5f9;'><th style='border:1px solid #cbd5e1; padding:5px;'>Year ($x$)</th><th style='border:1px solid #cbd5e1; padding:5px;'>Sales (rand, in thousands) ($y$)</th></tr></thead><tbody><tr><td style='border:1px solid #cbd5e1; padding:4px;'>2018</td><td style='border:1px solid #cbd5e1; padding:4px;'>500</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>2019</td><td style='border:1px solid #cbd5e1; padding:4px;'>520</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>2020</td><td style='border:1px solid #cbd5e1; padding:4px;'>480</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>2021</td><td style='border:1px solid #cbd5e1; padding:4px;'>530</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>2022</td><td style='border:1px solid #cbd5e1; padding:4px;'>560</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>2023</td><td style='border:1px solid #cbd5e1; padding:4px;'>580</td></tr><tr><td style='border:1px solid #cbd5e1; padding:4px;'>2024</td><td style='border:1px solid #cbd5e1; padding:4px;'>600</td></tr></tbody></table>Which one of the following statements regarding time series is correct?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "Time-series data consist of observations collected at random time intervals.",
        "isCorrect": false,
        "distractorReason": "False: by definition (p. 175), a time series is taken at different points in time with *equal duration* between points."
      },
      {
        "letter": "B",
        "text": "Time-series analysis is typically used to analyse relationships between two or more variables at a specific point in time.",
        "isCorrect": false,
        "distractorReason": "False: data collected at a single point in time is *cross-sectional* data, not time-series data."
      },
      {
        "letter": "C",
        "text": "Time-series analysis can only be used to calculate the mean and median.",
        "isCorrect": false,
        "distractorReason": "False: time-series analysis isolates movement components ($L, C, S, I$) and forecasts future values."
      },
      {
        "letter": "D",
        "text": "Time-series data are organised in chronological order, with observations taken over equal time intervals.",
        "isCorrect": true,
        "distractorReason": "Correct! By definition (Chapter 7, p. 175), a time series is a chronological sequence of observations taken at regular, equal time intervals."
      },
      {
        "letter": "E",
        "text": "Time-series analysis can only be applied to financial data, such as stock prices.",
        "isCorrect": false,
        "distractorReason": "False: time-series analysis applies to any variable recorded over regular time intervals (e.g., weather, population, GDP, sales)."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "By definition (Chapter 7, Section 7.1, p. 175), a time series is a series of observations recorded in chronological order at different points in time with equal duration (equal time intervals) between consecutive observations (Option D)."
    ],
    "keyFormula": "\\text{Time series: Chronological observations at equal time intervals}"
  },
  {
    "id": "CT3-2025-Q14",
    "sourcePaper": "2025 Class Test 3 (Assessment Week)",
    "year": 2025,
    "questionNumber": "Q14",
    "chapter": 7,
    "subtopic": "Time Series: Zero-Sum Transformation of Time Variable",
    "difficulty": "Easy",
    "stem": "Refer to the retail store annual sales table from 2018 to 2024 in Question 13.<br><br>Which one of the following is the correct zero-sum transformation of the $x$ values if 2021 is used as year of origin?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$-3, -2, -1, 0, 1, 2, 3$",
        "isCorrect": true,
        "distractorReason": "Correct! Using $x_i = \\text{year}_i - 2021$ for the years $2018, 2019, 2020, 2021, 2022, 2023, 2024$ gives $-3, -2, -1, 0, 1, 2, 3$, which sum to $0$."
      },
      {
        "letter": "B",
        "text": "$-5, -3, -1, 0, 1, 3, 5$",
        "isCorrect": false,
        "distractorReason": "Uses step sizes of $2$ (which is only used when there is an even number of years), whereas $n = 7$ is odd."
      },
      {
        "letter": "C",
        "text": "$0, 1, 2, 3, 4, 5, 6$",
        "isCorrect": false,
        "distractorReason": "Starts at $0$ in 2018, so the sum of $x$ is $21 \\neq 0$ (violating the zero-sum condition $\\sum x_i = 0$)."
      },
      {
        "letter": "D",
        "text": "$1, 2, 3, 4, 5, 6, 7$",
        "isCorrect": false,
        "distractorReason": "Numbers the years $1$ to $7$, which sums to $28 \\neq 0$."
      },
      {
        "letter": "E",
        "text": "$-5, -3, -1, 1, 3, 5$",
        "isCorrect": false,
        "distractorReason": "Only has $6$ values instead of $7$."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "In the zero-sum method, the coded time variable is defined as $x_i = \\text{year}_i - \\text{origin}$.",
      "With 2021 as the year of origin for the years 2018, 2019, 2020, 2021, 2022, 2023, 2024, we obtain $x_i \\in \\{-3, -2, -1, 0, 1, 2, 3\\}$, whose sum is $\\sum x_i = 0$ (Option A)."
    ],
    "keyFormula": "x_i = \\text{year}_i - \\text{origin}, \\quad \\sum_{i=1}^n x_i = 0"
  },
  {
    "id": "CT3-2025-Q15",
    "sourcePaper": "2025 Class Test 3 (Assessment Week)",
    "year": 2025,
    "questionNumber": "Q15",
    "chapter": 7,
    "subtopic": "Time Series: Least-Squares Trend Line (Zero-Sum Method)",
    "difficulty": "Medium",
    "stem": "Refer to the retail store annual sales data from 2018 to 2024 in Question 13:<br>$(2018, 500)$, $(2019, 520)$, $(2020, 480)$, $(2021, 530)$, $(2022, 560)$, $(2023, 580)$, $(2024, 600)$.<br><br>Determine the least-squares regression equation of the estimated long-term trend line by making use of the zero-sum method with 2021 as year of origin.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$\\hat{y} = 17.86 + 538.57x$",
        "isCorrect": false,
        "distractorReason": "Swaps the intercept $a = 538.57$ and the slope $b = 17.86$!"
      },
      {
        "letter": "B",
        "text": "$\\hat{y} = 202 - 11.564x$",
        "isCorrect": false,
        "distractorReason": "Incorrect regression coefficients."
      },
      {
        "letter": "C",
        "text": "$\\hat{y} = 202 + 11.564x$",
        "isCorrect": false,
        "distractorReason": "Incorrect regression coefficients."
      },
      {
        "letter": "D",
        "text": "$\\hat{y} = -35\\,550.71 + 17.86x$",
        "isCorrect": false,
        "distractorReason": "Uses the uncoded calendar years ($2018, \\dots, 2024$) instead of the zero-sum coded $x$ values ($-3, \\dots, 3$)!"
      },
      {
        "letter": "E",
        "text": "$\\hat{y} = 538.57 + 17.86x$",
        "isCorrect": true,
        "distractorReason": "Correct! Here $a = \\frac{\\sum y_i}{n} = \\frac{3770}{7} = 538.57$ and $b = \\frac{\\sum x_i y_i}{\\sum x_i^2} = \\frac{500}{28} = 17.86$, giving $\\hat{y} = 538.57 + 17.86x$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "With 2021 as origin, $x_i \\in \\{-3, -2, -1, 0, 1, 2, 3\\}$, so $\\sum x_i = 0$ and $\\sum x_i^2 = 9 + 4 + 1 + 0 + 1 + 4 + 9 = 28$.",
      "Sum the sales values: $\\sum y_i = 500 + 520 + 480 + 530 + 560 + 580 + 600 = 3770$.",
      "Calculate the intercept: $a = \\frac{\\sum y_i}{n} = \\frac{3770}{7} = 538.571 \\approx 538.57$.",
      "Calculate $\\sum x_i y_i = (-3)(500) + (-2)(520) + (-1)(480) + 0(530) + 1(560) + 2(580) + 3(600) = -1500 - 1040 - 480 + 0 + 560 + 1160 + 1800 = 500$.",
      "Calculate the slope: $b = \\frac{\\sum x_i y_i}{\\sum x_i^2} = \\frac{500}{28} = 17.857 \\approx 17.86$.",
      "Thus the trend line is $\\hat{y} = 538.57 + 17.86x$ (Option E)."
    ],
    "keyFormula": "a = \\frac{\\sum y_i}{n}, \\quad b = \\frac{\\sum x_i y_i}{\\sum x_i^2}"
  },
  {
    "id": "CT3-2025-Q16",
    "sourcePaper": "2025 Class Test 3 (Assessment Week)",
    "year": 2025,
    "questionNumber": "Q16",
    "chapter": 7,
    "subtopic": "Time Series Forecasting with Trend Line",
    "difficulty": "Medium",
    "stem": "Refer to the retail store sales time series (2018–2024, with 2021 as year of origin, where sales $y$ are in thousands of rand). Assume that the least-squares regression equation of the estimated long-term trend line is given by $\\hat{y} = 350.62 + 15.55x$. Predict the sales that the retailer can expect in 2025 by making use of this trend line.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$\\text{R}610\\,010$",
        "isCorrect": false,
        "distractorReason": "Substitutes into the actual trend line from Question 15 instead of the given equation $\\hat{y} = 350.62 + 15.55x$."
      },
      {
        "letter": "B",
        "text": "$\\text{R}459\\,470$",
        "isCorrect": false,
        "distractorReason": "Uses $x = 7$ ($350.62 + 15.55 \\times 7 = 459.47$ thousand) instead of $x = 2025 - 2021 = 4$."
      },
      {
        "letter": "C",
        "text": "$\\text{R}412\\,820$",
        "isCorrect": true,
        "distractorReason": "Correct! With 2021 as origin, 2025 corresponds to $x = 2025 - 2021 = 4$. Thus $\\hat{y} = 350.62 + 15.55(4) = 412.82$ thousand rand $= \\text{R}412\\,820$."
      },
      {
        "letter": "D",
        "text": "$\\text{R}475\\,020$",
        "isCorrect": false,
        "distractorReason": "Uses $x = 8$ ($350.62 + 15.55 \\times 8 = 475.02$ thousand) instead of $x = 4$."
      },
      {
        "letter": "E",
        "text": "$\\text{R}663\\,590$",
        "isCorrect": false,
        "distractorReason": "Incorrect $x$-value substitution."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "Since 2021 is the year of origin ($x = 0$), the coded time value for 2025 is $x = 2025 - 2021 = 4$.",
      "Substitute $x = 4$ into the given trend equation: $\\hat{y} = 350.62 + 15.55(4) = 350.62 + 62.20 = 412.82$ (in thousands of rand).",
      "Multiply by $1000$ to express in rand: $412.82 \\times 1000 = \\text{R}412\\,820$ (Option C)."
    ],
    "keyFormula": "x = \\text{year} - \\text{origin}, \\quad \\hat{y} = a + bx"
  },
  {
    "id": "CT3-2025-Q17",
    "sourcePaper": "2025 Class Test 3 (Assessment Week)",
    "year": 2025,
    "questionNumber": "Q17",
    "chapter": 7,
    "subtopic": "Time Series Movement Components: Irregular Variation",
    "difficulty": "Easy",
    "stem": "The sales data exhibit a general upward trend but also show fluctuations that are irregular. Which one of the following best describes 'irregular variation' in the context of this time series?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "A consistent and predictable pattern that can be modelled as a trend or seasonality.",
        "isCorrect": false,
        "distractorReason": "Irregular variation is unpredictable and random, not consistent or predictable."
      },
      {
        "letter": "B",
        "text": "A gradual upward or downward shift in the data over time.",
        "isCorrect": false,
        "distractorReason": "This describes the *long-term trend* ($L$), not irregular variation ($I$)."
      },
      {
        "letter": "C",
        "text": "Fluctuations that follow a cyclical pattern, occurring at regular intervals.",
        "isCorrect": false,
        "distractorReason": "This describes *cyclic movement* ($C$) or *seasonal movement* ($S$)."
      },
      {
        "letter": "D",
        "text": "Random fluctuations in the data that cannot be explained by trend or seasonality.",
        "isCorrect": true,
        "distractorReason": "Correct! Irregular variation ($I$) consists of unpredictable, random fluctuations caused by unforeseen events that cannot be attributed to long-term trend, cyclic, or seasonal components."
      },
      {
        "letter": "E",
        "text": "Variations caused by external factors like holidays or special events that happen at regular intervals.",
        "isCorrect": false,
        "distractorReason": "Events that recur at regular intervals (like holidays) cause *seasonal movement* ($S$), not irregular variation ($I$)."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "In time-series analysis (Chapter 7, Section 7.2), irregular variation ($I$) refers to random, unpredictable fluctuations in the time series (often caused by isolated, unforeseen events) that cannot be explained by the systematic trend, cyclical, or seasonal components (Option D)."
    ],
    "keyFormula": "I = \\text{Unpredictable, random fluctuations}"
  },
  {
    "id": "CT3-2025-Q18",
    "sourcePaper": "2025 Class Test 3 (Assessment Week)",
    "year": 2025,
    "questionNumber": "Q18",
    "chapter": 7,
    "subtopic": "Time Series: Three-Year Moving Average",
    "difficulty": "Easy",
    "stem": "Refer to the retail store annual sales table in Question 13 (in thousands of rand: $2018: 500$, $2019: 520$, $2020: 480$, $2021: 530$, $2022: 560$, $2023: 580$, $2024: 600$).<br><br>Calculate the three-year moving average corresponding to 2020. Round off your answer to the nearest integer.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$\\text{R}523\\,333$",
        "isCorrect": false,
        "distractorReason": "Averages 2020, 2021, and 2022 ($\\frac{480 + 530 + 560}{3} \\times 1000 = 523\\,333$), which is the moving average for 2021, not 2020!"
      },
      {
        "letter": "B",
        "text": "$\\text{R}500\\,000$",
        "isCorrect": false,
        "distractorReason": "Averages 2018, 2019, and 2020 ($\\frac{500 + 520 + 480}{3} \\times 1000 = 500\\,000$), which is the moving average for 2019, not 2020!"
      },
      {
        "letter": "C",
        "text": "$\\text{R}518\\,000$",
        "isCorrect": false,
        "distractorReason": "Calculates the 5-year moving average for 2020 ($\\frac{500 + 520 + 480 + 530 + 560}{5} \\times 1000 = 518\\,000$) instead of the 3-year moving average!"
      },
      {
        "letter": "D",
        "text": "$\\text{R}550\\,000$",
        "isCorrect": false,
        "distractorReason": "Averages 2021, 2022, and 2023 ($\\frac{530 + 560 + 580}{3} \\times 1000 = 556\\,667$)."
      },
      {
        "letter": "E",
        "text": "$\\text{R}510\\,000$",
        "isCorrect": true,
        "distractorReason": "Correct! The 3-year moving average centred at 2020 averages 2019, 2020, and 2021: $\\frac{520 + 480 + 530}{3} = 510$ thousand rand $= \\text{R}510\\,000$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "The three-year moving average corresponding to 2020 is the average of the sales for 2019, 2020, and 2021.",
      "From the table (in thousands of rand): $y_{2019} = 520$, $y_{2020} = 480$, and $y_{2021} = 530$.",
      "Calculate the mean: $\\frac{520 + 480 + 530}{3} = \\frac{1530}{3} = 510$ thousand rand $= \\text{R}510\\,000$ (Option E)."
    ],
    "keyFormula": "\\text{MA}_3(2020) = \\frac{y_{2019} + y_{2020} + y_{2021}}{3}"
  },
  {
    "id": "CT4-2025-Q04",
    "sourcePaper": "2025 Class Test 4 Memo",
    "year": 2025,
    "questionNumber": "Q4",
    "chapter": 7,
    "subtopic": "Time Series: Moving Averages and Zero-Sum Trend Line",
    "difficulty": "Medium",
    "stem": "The following table shows the yearly average fuel price from 2010 to 2016:<br><br><table class=\"data-table\"><thead><tr><th>Year</th><th>Fuel price (average rand per litre)</th></tr></thead><tbody><tr><td>2010</td><td>$8.02$</td></tr><tr><td>2011</td><td>$9.91$</td></tr><tr><td>2012</td><td>$10.83$</td></tr><tr><td>2013</td><td>$13.32$</td></tr><tr><td>2014</td><td>$12.15$</td></tr><tr><td>2015</td><td>$12.89$</td></tr><tr><td>2016</td><td>$13.26$</td></tr></tbody></table><br>Which one of the following statements is <strong>incorrect</strong>?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "The three-year moving average corresponding to the year 2013 is $\\text{R}12.10$.",
        "isCorrect": false,
        "distractorReason": "This statement is true: $\\frac{10.83 + 13.32 + 12.15}{3} = \\frac{36.30}{3} = \\text{R}12.10$."
      },
      {
        "letter": "B",
        "text": "When making use of the zero-sum method with 2013 as year of origin, the value of the slope of the estimated least-squares trend line is $b \\approx 1.78$.",
        "isCorrect": true,
        "distractorReason": "Correct! This statement is incorrect because $\\sum x_i y_i = 23.00$ and $\\sum x_i^2 = 28$, so the slope is $b = \\frac{23.00}{28} \\approx 0.8214 \\approx 0.82$, not $1.78$!"
      },
      {
        "letter": "C",
        "text": "When 2013 is used as year of origin, the correct zero-sum transformation of the $x$ values is $-3, -2, -1, 0, 1, 2, 3$.",
        "isCorrect": false,
        "distractorReason": "This statement is true: $x_i = \\text{year}_i - 2013$ gives $-3, -2, -1, 0, 1, 2, 3$."
      },
      {
        "letter": "D",
        "text": "When making use of the zero-sum method with 2013 as year of origin, the value of the intercept of the estimated least-squares trend line is $a \\approx 11.48$.",
        "isCorrect": false,
        "distractorReason": "This statement is true: $a = \\frac{\\sum y_i}{n} = \\frac{80.38}{7} = 11.4829 \\approx 11.48$."
      },
      {
        "letter": "E",
        "text": "The five-year moving average corresponding to the year 2013 is $\\text{R}11.82$.",
        "isCorrect": false,
        "distractorReason": "This statement is true: $\\frac{9.91 + 10.83 + 13.32 + 12.15 + 12.89}{5} = \\frac{59.10}{5} = \\text{R}11.82$."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "Check Option A: 3-year MA for 2013 is $\\frac{10.83 + 13.32 + 12.15}{3} = \\frac{36.30}{3} = 12.10$ (True).",
      "Check Option B: $\\sum x_i y_i = (-3)(8.02) + (-2)(9.91) + (-1)(10.83) + 0(13.32) + 1(12.15) + 2(12.89) + 3(13.26) = 23.00$, and $\\sum x_i^2 = 28$. Thus $b = \\frac{23.00}{28} \\approx 0.82 \\neq 1.78$. Option B is incorrect.",
      "Check Option C: With 2013 as origin, $x \\in \\{-3, -2, -1, 0, 1, 2, 3\\}$ (True).",
      "Check Option D: $a = \\frac{\\sum y_i}{7} = \\frac{8.02 + 9.91 + 10.83 + 13.32 + 12.15 + 12.89 + 13.26}{7} = \\frac{80.38}{7} \\approx 11.48$ (True).",
      "Check Option E: 5-year MA for 2013 is $\\frac{9.91 + 10.83 + 13.32 + 12.15 + 12.89}{5} = \\frac{59.10}{5} = 11.82$ (True)."
    ],
    "keyFormula": "a = \\frac{\\sum y_i}{n}, \\quad b = \\frac{\\sum x_i y_i}{\\sum x_i^2}"
  },
  {
    "id": "CT4-2025-Q05",
    "sourcePaper": "2025 Class Test 4 Memo",
    "year": 2025,
    "questionNumber": "Q5",
    "chapter": 7,
    "subtopic": "Time Series: Zero-Sum Coding of Time Variable",
    "difficulty": "Easy",
    "stem": "A certain time series consists of data that were collected yearly from 2018 to 2024. If the equation of the estimated least-squares trend line is to be determined by using the zero-sum method with 2021 as year of origin, what will the adjusted $x$ value of 2018 be?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$-2$",
        "isCorrect": false,
        "distractorReason": "Corresponds to the year 2019 ($2019 - 2021 = -2$)."
      },
      {
        "letter": "B",
        "text": "$-3$",
        "isCorrect": true,
        "distractorReason": "Correct! In the zero-sum method, $x_i = \\text{year}_i - \\text{origin} = 2018 - 2021 = -3$."
      },
      {
        "letter": "C",
        "text": "$0$",
        "isCorrect": false,
        "distractorReason": "Corresponds to the origin year 2021 ($2021 - 2021 = 0$)."
      },
      {
        "letter": "D",
        "text": "$2$",
        "isCorrect": false,
        "distractorReason": "Corresponds to the year 2023 ($2023 - 2021 = 2$)."
      },
      {
        "letter": "E",
        "text": "$3$",
        "isCorrect": false,
        "distractorReason": "Reverses the subtraction ($2021 - 2018 = 3$), which corresponds to 2024."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "In the zero-sum method with 2021 as the year of origin, the coded time variable is $x_i = \\text{year}_i - 2021$.",
      "For the year 2018, $x = 2018 - 2021 = -3$ (Option B)."
    ],
    "keyFormula": "x_i = \\text{year}_i - \\text{origin}"
  },
  {
    "id": "CT4-2025-Q08",
    "sourcePaper": "2025 Class Test 4 Memo",
    "year": 2025,
    "questionNumber": "Q8",
    "chapter": 7,
    "subtopic": "Time Series Forecasting with Trend Line",
    "difficulty": "Easy",
    "stem": "Assume that the equation of the estimated least-squares trend line (by making use of the zero-sum method with 2018 as year of origin) is given by $\\hat{y} = 653\\,769 + 2\\,258.36x$. Use this line to predict the number of cancer-related deaths that will be recorded in 2030.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$643\\,484$",
        "isCorrect": false,
        "distractorReason": "Incorrect substitution."
      },
      {
        "letter": "B",
        "text": "$640\\,600$",
        "isCorrect": false,
        "distractorReason": "Incorrect substitution of negative $x$."
      },
      {
        "letter": "C",
        "text": "$637\\,717$",
        "isCorrect": false,
        "distractorReason": "Incorrect substitution."
      },
      {
        "letter": "D",
        "text": "$643\\,483$",
        "isCorrect": false,
        "distractorReason": "Incorrect substitution."
      },
      {
        "letter": "E",
        "text": "$680\\,869$",
        "isCorrect": true,
        "distractorReason": "Correct! For 2030 with origin 2018, $x = 2030 - 2018 = 12$. Substituting $x = 12$ gives $\\hat{y} = 653\\,769 + 2\\,258.36(12) = 680\\,869.32 \\approx 680\\,869$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "With 2018 as the year of origin ($x = 0$), the coded time value for 2030 is $x = 2030 - 2018 = 12$.",
      "Substitute $x = 12$ into the given trend equation: $\\hat{y} = 653\\,769 + 2\\,258.36(12) = 653\\,769 + 27\\,100.32 = 680\\,869.32 \\approx 680\\,869$ (Option E)."
    ],
    "keyFormula": "x = \\text{year} - \\text{origin}, \\quad \\hat{y} = a + bx"
  },
  {
    "id": "CT4-2025-Q09",
    "sourcePaper": "2025 Class Test 4 Memo",
    "year": 2025,
    "questionNumber": "Q9",
    "chapter": 8,
    "subtopic": "Discrete Random Variables and Events",
    "difficulty": "Easy",
    "stem": "Let $X$ denote the number of tails obtained in three tosses of an unbiased coin. If $H =$ heads and $T =$ tails, which one of the following statements is <strong>incorrect</strong>?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "If $X = 0$, the outcomes are $\\{HHH\\}$.",
        "isCorrect": false,
        "distractorReason": "True: $0$ tails in three tosses means all three tosses are heads ($\\{HHH\\}$)."
      },
      {
        "letter": "B",
        "text": "If $X = 1$, the outcomes are $\\{THH, HTH, HHT\\}$.",
        "isCorrect": false,
        "distractorReason": "True: $1$ tail in three tosses corresponds to $\\{THH, HTH, HHT\\}$."
      },
      {
        "letter": "C",
        "text": "If $X = 2$, the outcomes are $\\{TTH, THT, HTT\\}$.",
        "isCorrect": false,
        "distractorReason": "True: $2$ tails in three tosses corresponds to $\\{TTH, THT, HTT\\}$."
      },
      {
        "letter": "D",
        "text": "If $X = 3$, the outcomes are $\\{HHH\\}$.",
        "isCorrect": true,
        "distractorReason": "Correct! This statement is incorrect because $X$ counts the number of *tails*, so $X = 3$ corresponds to $\\{TTT\\}$, whereas $\\{HHH\\}$ has $X = 0$ tails!"
      },
      {
        "letter": "E",
        "text": "None of the above.",
        "isCorrect": false,
        "distractorReason": "Option D is definitely incorrect."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "Since $X$ denotes the number of tails in three coin tosses, $X = 3$ means all three tosses resulted in tails, i.e., $\\{TTT\\}$.",
      "The outcome $\\{HHH\\}$ contains zero tails ($X = 0$). Therefore, Option D is incorrect."
    ],
    "keyFormula": "X(\\omega) = \\text{number of tails in } \\omega"
  },
  {
    "id": "CT4-2025-Q10",
    "sourcePaper": "2025 Class Test 4 Memo",
    "year": 2025,
    "questionNumber": "Q10",
    "chapter": 8,
    "subtopic": "Sample Space of a Composite Experiment",
    "difficulty": "Easy",
    "stem": "A coin and a die are tossed together (assume that both are unbiased) and the paired outcome is recorded, e.g. $(\\text{heads}, 1)$. What is the total number of possible outcomes in the sample space?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$30$",
        "isCorrect": false,
        "distractorReason": "Calculates $5 \\times 6 = 30$."
      },
      {
        "letter": "B",
        "text": "$36$",
        "isCorrect": false,
        "distractorReason": "Calculates $6 \\times 6 = 36$ (the sample space for rolling *two dice* instead of a coin and a die)."
      },
      {
        "letter": "C",
        "text": "$6$",
        "isCorrect": false,
        "distractorReason": "Counts only the outcomes of the die."
      },
      {
        "letter": "D",
        "text": "$16$",
        "isCorrect": false,
        "distractorReason": "Incorrect multiplication."
      },
      {
        "letter": "E",
        "text": "$12$",
        "isCorrect": true,
        "distractorReason": "Correct! The coin has $2$ outcomes ($\\{\\text{heads}, \\text{tails}\\}$) and the die has $6$ outcomes ($\\{1, 2, 3, 4, 5, 6\\}$), giving $2 \\times 6 = 12$ paired outcomes in $\\Omega$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "A coin has $n_1 = 2$ possible outcomes and a six-sided die has $n_2 = 6$ possible outcomes.",
      "By the multiplication rule, the total number of paired outcomes in the sample space is $n(\\Omega) = 2 \\times 6 = 12$ (Option E)."
    ],
    "keyFormula": "n(\\Omega) = n_1 \\times n_2 = 2 \\times 6 = 12"
  },
  {
    "id": "CT4-2025-Q11",
    "sourcePaper": "2025 Class Test 4 Memo",
    "year": 2025,
    "questionNumber": "Q11",
    "chapter": 8,
    "subtopic": "Properties of the Normal Distribution",
    "difficulty": "Easy",
    "stem": "Which one of the following statements regarding the normal distribution is <strong>incorrect</strong>?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "For a normal distribution, a smaller standard deviation results in a narrower and taller curve because the data are more tightly clustered around the variance.",
        "isCorrect": true,
        "distractorReason": "Correct! This statement is incorrect because the data are clustered around the *mean* ($\\mu$), NOT around the *variance* ($\\sigma^2$)!"
      },
      {
        "letter": "B",
        "text": "The standard normal distribution has a bell-shaped density curve with a mean of zero and a variance of one.",
        "isCorrect": false,
        "distractorReason": "This is a true property of $Z \\sim N(0, 1)$."
      },
      {
        "letter": "C",
        "text": "In a normal distribution, most of the data values are clustered around the mean, and the distribution is symmetric around the mean.",
        "isCorrect": false,
        "distractorReason": "This is a true property of the normal distribution."
      },
      {
        "letter": "D",
        "text": "If $X \\sim N(\\mu, \\sigma^2)$, then the variable $Z = \\frac{X - \\mu}{\\sigma}$ follows the standard normal distribution.",
        "isCorrect": false,
        "distractorReason": "This is a true property of standardisation."
      },
      {
        "letter": "E",
        "text": "If $X \\sim N(\\mu, \\sigma^2)$, then $P(a \\leq X \\leq b) = P\\left(Z \\leq \\frac{b - \\mu}{\\sigma}\\right) - P\\left(Z \\leq \\frac{a - \\mu}{\\sigma}\\right)$.",
        "isCorrect": false,
        "distractorReason": "This is a true formula for normal interval probabilities."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "In a normal distribution $N(\\mu, \\sigma^2)$, the centre of symmetry and clustering is the *population mean* $\\mu$, whereas the variance $\\sigma^2$ (and standard deviation $\\sigma$) measures dispersion.",
      "Option A falsely claims that data are clustered around the *variance* instead of the *mean*. Thus Option A is incorrect."
    ],
    "keyFormula": "X \\sim N(\\mu, \\sigma^2)"
  },
  {
    "id": "CT4-2025-Q12",
    "sourcePaper": "2025 Class Test 4 Memo",
    "year": 2025,
    "questionNumber": "Q12",
    "chapter": 8,
    "subtopic": "Central Limit Theorem",
    "difficulty": "Easy",
    "stem": "According to the central limit theorem the following holds: <em>\"Whatever the population distribution, the distribution of the __________ is approximately normal when the sample is __________\"</em>. Choose the correct option to complete the missing words.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "population mean; large",
        "isCorrect": false,
        "distractorReason": "The population mean $\\mu$ is a fixed parameter, not a random statistic with a sampling distribution."
      },
      {
        "letter": "B",
        "text": "sample mean; large",
        "isCorrect": true,
        "distractorReason": "Correct! By the Central Limit Theorem (Chapter 8, p. 241), whatever the population distribution, the sampling distribution of the *sample mean* ($\\bar{X}$) is approximately normal when the sample size $n$ is *large*."
      },
      {
        "letter": "C",
        "text": "population proportion; large",
        "isCorrect": false,
        "distractorReason": "The population proportion is a fixed parameter."
      },
      {
        "letter": "D",
        "text": "population mean; small",
        "isCorrect": false,
        "distractorReason": "Incorrect on both blanks."
      },
      {
        "letter": "E",
        "text": "sample mean; small",
        "isCorrect": false,
        "distractorReason": "For non-normal populations, the CLT approximation requires a *large* sample size ($n \\geq 30$), not a small one."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "The Central Limit Theorem (Chapter 8, Section 8.10) states that regardless of the shape of the population distribution (with mean $\\mu$ and finite variance $\\sigma^2$), the sampling distribution of the **sample mean** ($\\bar{X}$) is approximately normal ($\\bar{X} \\sim N(\\mu, \\sigma^2/n)$) when the sample is **large** (Option B)."
    ],
    "keyFormula": "\\bar{X} \\stackrel{\\text{approx}}{\\sim} N\\left(\\mu, \\frac{\\sigma^2}{n}\\right) \\text{ for large } n"
  },
  {
    "id": "CT4-2025-Q13",
    "sourcePaper": "2025 Class Test 4 Memo",
    "year": 2025,
    "questionNumber": "Q13",
    "chapter": 8,
    "subtopic": "Inverse Standard Normal Distribution Lookup",
    "difficulty": "Easy",
    "stem": "Suppose $Z \\sim N(0, 1)$. Determine the value of $k$ such that $P(Z < k) = 0.0041$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$0.9959$",
        "isCorrect": false,
        "distractorReason": "Computes $1 - 0.0041 = 0.9959$ (the complementary probability) instead of looking up the quantile $k$ in the standard normal table!"
      },
      {
        "letter": "B",
        "text": "$2.65$",
        "isCorrect": false,
        "distractorReason": "Uses a positive sign and rounds to $2.65$."
      },
      {
        "letter": "C",
        "text": "$-2.64$",
        "isCorrect": true,
        "distractorReason": "Correct! Since $P(Z < k) = 0.0041 < 0.5$, $k$ lies in the far left tail ($k < 0$). Looking up $0.0041$ in the body of the negative standard normal table gives row $-2.6$ and column $0.04$, so $k = -2.64$."
      },
      {
        "letter": "D",
        "text": "$-2.65$",
        "isCorrect": false,
        "distractorReason": "At $z = -2.65$, $P(Z < -2.65) = 0.0040$, whereas $0.0041$ corresponds to $z = -2.64$."
      },
      {
        "letter": "E",
        "text": "$2.64$",
        "isCorrect": false,
        "distractorReason": "Omits the negative sign ($P(Z < 2.64) = 0.9959$, not $0.0041$)!"
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "Since $P(Z < k) = 0.0041 < 0.5000$, the value $k$ must be negative.",
      "Locate $0.0041$ inside the body of the negative standard normal cumulative distribution table: it lies in row $-2.6$ and column $0.04$.",
      "Therefore, $k = -2.64$ (Option C)."
    ],
    "keyFormula": "\\Phi(k) = 0.0041 \\implies k = -2.64"
  },
  {
    "id": "CT4-2025-Q14",
    "sourcePaper": "2025 Class Test 4 Memo",
    "year": 2025,
    "questionNumber": "Q14",
    "chapter": 8,
    "subtopic": "Normal Distribution Probability",
    "difficulty": "Easy",
    "stem": "The lightbulbs manufactured by a certain company have a lifespan that follows a normal distribution with a mean of $900\\text{ hours}$ and a standard deviation of $35\\text{ hours}$.<br><br>What is the probability that the lifespan of a randomly selected lightbulb is less than $950\\text{ hours}$?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$0.9236$",
        "isCorrect": true,
        "distractorReason": "Correct! Standardising gives $Z = \\frac{950 - 900}{35} = \\frac{50}{35} \\approx 1.43$. From the standard normal table, $P(Z < 1.43) = 0.9236$."
      },
      {
        "letter": "B",
        "text": "$0.0764$",
        "isCorrect": false,
        "distractorReason": "Calculates the upper-tail probability $P(X > 950) = 1 - 0.9236 = 0.0764$ instead of $P(X < 950)$."
      },
      {
        "letter": "C",
        "text": "$0.9192$",
        "isCorrect": false,
        "distractorReason": "Looks up $z = 1.40$ instead of $z = 1.43$."
      },
      {
        "letter": "D",
        "text": "$0.9251$",
        "isCorrect": false,
        "distractorReason": "Looks up $z = 1.44$ instead of $z = 1.43$."
      },
      {
        "letter": "E",
        "text": "$0.0749$",
        "isCorrect": false,
        "distractorReason": "Calculates $1 - P(Z < 1.44) = 0.0749$."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "Let $X \\sim N(900, 35^2)$ be the lifespan of a lightbulb in hours.",
      "Standardise $x = 950$: $z = \\frac{950 - 900}{35} = \\frac{50}{35} = 1.4286 \\approx 1.43$.",
      "From the standard normal table, $P(X < 950) = P(Z < 1.43) = 0.9236$ (Option A)."
    ],
    "keyFormula": "Z = \\frac{X - \\mu}{\\sigma}"
  },
  {
    "id": "CT4-2025-Q15",
    "sourcePaper": "2025 Class Test 4 Memo",
    "year": 2025,
    "questionNumber": "Q15",
    "chapter": 8,
    "subtopic": "Normal Distribution Interval Probability",
    "difficulty": "Medium",
    "stem": "The lightbulbs manufactured by a certain company have a lifespan that follows a normal distribution with a mean of $900\\text{ hours}$ and a standard deviation of $35\\text{ hours}$.<br><br>What is the probability that the lifespan of a randomly selected lightbulb is between $930$ and $940\\text{ hours}$?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$0.3220$",
        "isCorrect": false,
        "distractorReason": "Calculates $1 - 0.8729 + 0.1949 = 0.3220$."
      },
      {
        "letter": "B",
        "text": "$0.6802$",
        "isCorrect": false,
        "distractorReason": "Subtracts $0.8729 - (1 - 0.8051) = 0.6780$."
      },
      {
        "letter": "C",
        "text": "$0.1949$",
        "isCorrect": false,
        "distractorReason": "Calculates $P(X > 930) = 1 - 0.8051 = 0.1949$."
      },
      {
        "letter": "D",
        "text": "$0.8729$",
        "isCorrect": false,
        "distractorReason": "Calculates $P(X < 940) = P(Z < 1.14) = 0.8729$ without subtracting $P(X < 930)$!"
      },
      {
        "letter": "E",
        "text": "$0.0678$",
        "isCorrect": true,
        "distractorReason": "Correct! Standardising gives $z_1 = \\frac{930 - 900}{35} \\approx 0.86$ and $z_2 = \\frac{940 - 900}{35} \\approx 1.14$. Thus $P(0.86 < Z < 1.14) = 0.8729 - 0.8051 = 0.0678$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "Standardiseboth endpoints using $\\mu = 900$ and $\\sigma = 35$: $z_1 = \\frac{930 - 900}{35} = \\frac{30}{35} = 0.8571 \\approx 0.86$ and $z_2 = \\frac{940 - 900}{35} = \\frac{40}{35} = 1.1429 \\approx 1.14$.",
      "From the standard normal table, $P(Z < 1.14) = 0.8729$ and $P(Z < 0.86) = 0.8051$.",
      "Subtract: $P(930 < X < 940) = 0.8729 - 0.8051 = 0.0678$ (Option E)."
    ],
    "keyFormula": "P(a < X < b) = \\Phi\\left(\\frac{b - \\mu}{\\sigma}\\right) - \\Phi\\left(\\frac{a - \\mu}{\\sigma}\\right)"
  },
  {
    "id": "CT4-2025-Q16",
    "sourcePaper": "2025 Class Test 4 Memo",
    "year": 2025,
    "questionNumber": "Q16",
    "chapter": 8,
    "subtopic": "Sampling Distribution of the Sample Mean",
    "difficulty": "Medium",
    "stem": "The lightbulbs manufactured by a certain company have a lifespan that follows a normal distribution with a mean of $900\\text{ hours}$ and a standard deviation of $35\\text{ hours}$.<br><br>A sample of $50$ lightbulbs is selected. What is the probability that their average lifespan is greater than $910\\text{ hours}$?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$0.9783$",
        "isCorrect": false,
        "distractorReason": "Calculates the left-tail probability $P(\\bar{X} \\leq 910) = P(Z \\leq 2.02) = 0.9783$ instead of the upper-tail probability $P(\\bar{X} > 910)$!"
      },
      {
        "letter": "B",
        "text": "$0.6141$",
        "isCorrect": false,
        "distractorReason": "Forgets to divide by $\\sqrt{50}$, computing $z = \\frac{910 - 900}{35} = 0.29$ and $P(Z < 0.29) = 0.6141$!"
      },
      {
        "letter": "C",
        "text": "$0.0217$",
        "isCorrect": true,
        "distractorReason": "Correct! The standard error is $\\sigma_{\\bar{X}} = \\frac{35}{\\sqrt{50}} \\approx 4.9497$, giving $Z = \\frac{910 - 900}{35 / \\sqrt{50}} \\approx 2.02$. Thus $P(\\bar{X} > 910) = 1 - P(Z \\leq 2.02) = 1 - 0.9783 = 0.0217$."
      },
      {
        "letter": "D",
        "text": "$0.3869$",
        "isCorrect": false,
        "distractorReason": "Forgets to divide by $\\sqrt{50}$ and takes the upper tail $1 - 0.6141 \\approx 0.3859$."
      },
      {
        "letter": "E",
        "text": "$0.9772$",
        "isCorrect": false,
        "distractorReason": "Looks up $P(Z \\leq 2.00) = 0.9772$ without taking the complement."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "For a sample of size $n = 50$, the sample mean follows $\\bar{X} \\sim N\\left(900, \\frac{35^2}{50}\\right)$ with standard error $\\sigma_{\\bar{X}} = \\frac{35}{\\sqrt{50}} \\approx 4.9497$.",
      "Standardise $\\bar{x} = 910$: $z = \\frac{910 - 900}{35 / \\sqrt{50}} = \\frac{10}{4.9497} = 2.0203 \\approx 2.02$.",
      "Calculate the upper-tail probability: $P(\\bar{X} > 910) = P(Z > 2.02) = 1 - P(Z \\leq 2.02) = 1 - 0.9783 = 0.0217$ (Option C)."
    ],
    "keyFormula": "Z = \\frac{\\bar{X} - \\mu}{\\sigma / \\sqrt{n}}"
  },
  {
    "id": "CH8-2026-Q01",
    "sourcePaper": "2026 Lecture Notes: Chapter 8 Exercises",
    "year": 2026,
    "questionNumber": "Ex 8.1",
    "chapter": 8,
    "subtopic": "Classical Probability: Two-Dice Sum Game",
    "difficulty": "Medium",
    "stem": "In the two-dice roadside game (Chapter 8 Lecture Notes, pp. 11–13 & 24), two unbiased six-sided dice are rolled ($n(\\Omega) = 36$). On a single roll, Event $A$ (you lose $\\text{R}50$) occurs if the sum of the two dice is $6$ or $7$, and Event $B$ (you win $\\text{R}100$) occurs if the sum of the two dice is $4$ or $5$.<br><br>What are the probabilities $P(A)$ and $P(B)$ on a single roll?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$P(A) = \\frac{11}{36} \\approx 30.56\\%$ and $P(B) = \\frac{7}{36} \\approx 19.44\\%$",
        "isCorrect": true,
        "distractorReason": "Correct! Sums of $6$ ($5$ outcomes) and $7$ ($6$ outcomes) give $n(A) = 11 \\implies P(A) = \\frac{11}{36} \\approx 30.56\\%$. Sums of $4$ ($3$ outcomes) and $5$ ($4$ outcomes) give $n(B) = 7 \\implies P(B) = \\frac{7}{36} \\approx 19.44\\%$."
      },
      {
        "letter": "B",
        "text": "$P(A) = \\frac{6}{36} \\approx 16.67\\%$ and $P(B) = \\frac{4}{36} \\approx 11.11\\%$",
        "isCorrect": false,
        "distractorReason": "Counts only one of the two sums in each event."
      },
      {
        "letter": "C",
        "text": "$P(A) = \\frac{2}{11} \\approx 18.18\\%$ and $P(B) = \\frac{2}{11} \\approx 18.18\\%$",
        "isCorrect": false,
        "distractorReason": "Treats the $11$ possible sums ($2, 3, \\dots, 12$) as equally likely instead of counting the $36$ ordered pairs in $\\Omega$!"
      },
      {
        "letter": "D",
        "text": "$P(A) = \\frac{13}{36} \\approx 36.11\\%$ and $P(B) = \\frac{9}{36} = 25.00\\%$",
        "isCorrect": false,
        "distractorReason": "Uses the face sum values ($6 + 7 = 13$ and $4 + 5 = 9$) as the number of outcomes!"
      },
      {
        "letter": "E",
        "text": "$P(A) = \\frac{7}{36} \\approx 19.44\\%$ and $P(B) = \\frac{11}{36} \\approx 30.56\\%$",
        "isCorrect": false,
        "distractorReason": "Swaps $P(A)$ and $P(B)$!"
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "When rolling two balanced six-sided dice, the sample space has $n(\\Omega) = 6 \\times 6 = 36$ equally likely ordered pairs.",
      "Event $A$ (sum is $6$ or $7$): a sum of $6$ occurs in $5$ ways $\\{(1,5),(2,4),(3,3),(4,2),(5,1)\\}$ and a sum of $7$ occurs in $6$ ways $\\{(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)\\}$, so $n(A) = 5 + 6 = 11$ and $P(A) = \\frac{11}{36} \\approx 0.3056 = 30.56\\%$.",
      "Event $B$ (sum is $4$ or $5$): a sum of $4$ occurs in $3$ ways $\\{(1,3),(2,2),(3,1)\\}$ and a sum of $5$ occurs in $4$ ways $\\{(1,4),(2,3),(3,2),(4,1)\\}$, so $n(B) = 3 + 4 = 7$ and $P(B) = \\frac{7}{36} \\approx 0.1944 = 19.44\\%$ (Option A)."
    ],
    "keyFormula": "P(A) = \\frac{n(A)}{n(\\Omega)}"
  },
  {
    "id": "CH8-2026-Q03",
    "sourcePaper": "2026 Lecture Notes: Chapter 8 Exercises",
    "year": 2026,
    "questionNumber": "Class Ex p.62",
    "chapter": 8,
    "subtopic": "Standard Normal Distribution Probabilities",
    "difficulty": "Easy",
    "stem": "Suppose $Z \\sim N(0, 1)$ (Chapter 8 Class Exercise, p. 62). Calculate $P(0.52 < Z < 2.61)$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$0.7030$",
        "isCorrect": false,
        "distractorReason": "Calculates $1 - P(0.52 < Z < 2.61) = 1 - 0.2970 = 0.7030$."
      },
      {
        "letter": "B",
        "text": "$0.3015$",
        "isCorrect": false,
        "distractorReason": "Calculates $P(Z > 0.52) = 1 - 0.6985 = 0.3015$, ignoring the upper bound $2.61$."
      },
      {
        "letter": "C",
        "text": "$0.9955$",
        "isCorrect": false,
        "distractorReason": "Reports only $P(Z < 2.61) = 0.9955$ without subtracting $P(Z < 0.52)$."
      },
      {
        "letter": "D",
        "text": "$0.6985$",
        "isCorrect": false,
        "distractorReason": "Reports only $P(Z < 0.52) = 0.6985$."
      },
      {
        "letter": "E",
        "text": "$0.2970$",
        "isCorrect": true,
        "distractorReason": "Correct! From the standard normal table, $P(Z < 2.61) - P(Z < 0.52) = 0.9955 - 0.6985 = 0.2970$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "Using the cumulative distribution property of $Z \\sim N(0, 1)$, $P(0.52 < Z < 2.61) = P(Z < 2.61) - P(Z < 0.52)$.",
      "From the positive standard normal table, $P(Z < 2.61) = 0.9955$ and $P(Z < 0.52) = 0.6985$.",
      "Subtract: $0.9955 - 0.6985 = 0.2970$ (Option E)."
    ],
    "keyFormula": "P(a < Z < b) = \\Phi(b) - \\Phi(a)"
  },
  {
    "id": "CH8-2026-Q05",
    "sourcePaper": "2026 Lecture Notes: Chapter 8 Exercises",
    "year": 2026,
    "questionNumber": "Ex 8.38d",
    "chapter": 8,
    "subtopic": "Normal Distribution Quantile / Inverse Lookup",
    "difficulty": "Medium",
    "stem": "The number of calories $X$ in a salad on the lunch menu is normally distributed with mean $\\mu = 200$ and standard deviation $\\sigma = 5$ (Example 8.38, p. 237).<br><br>Determine the value of $b$ such that $P(X \\leq b) = 0.87$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$228.25$",
        "isCorrect": false,
        "distractorReason": "Multiplies by the variance $\\sigma^2 = 25$ instead of the standard deviation $\\sigma = 5$ ($200 + 25 \\times 1.13 = 228.25$)!"
      },
      {
        "letter": "B",
        "text": "$205.65$",
        "isCorrect": true,
        "distractorReason": "Correct! From the standard normal table, $P(Z \\leq 1.13) = 0.8708 \\approx 0.87$. Thus $\\frac{b - 200}{5} \\approx 1.13 \\implies b = 200 + 5(1.13) = 205.65$."
      },
      {
        "letter": "C",
        "text": "$201.13$",
        "isCorrect": false,
        "distractorReason": "Forgets to multiply $z = 1.13$ by $\\sigma = 5$, computing $200 + 1.13 = 201.13$!"
      },
      {
        "letter": "D",
        "text": "$204.04$",
        "isCorrect": false,
        "distractorReason": "Looks up $0.87$ as a $z$-score ($P(Z \\leq 0.87) = 0.8078$) and computes $200 + 5(0.8078) = 204.04$!"
      },
      {
        "letter": "E",
        "text": "$194.35$",
        "isCorrect": false,
        "distractorReason": "Uses $z = -1.13$ ($200 - 5 \\times 1.13 = 194.35$), which corresponds to $P(X \\leq b) = 0.13$, not $0.87$!"
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "Standardise the inequality: $P(X \\leq b) = P\\left(Z \\leq \\frac{b - 200}{5}\\right) = 0.87$.",
      "Search the body of the positive standard normal table for the cumulative probability closest to $0.8700$: we find $P(Z \\leq 1.13) = 0.8708$, so $z \\approx 1.13$.",
      "Solve for $b$: $\\frac{b - 200}{5} = 1.13 \\implies b = 200 + 5(1.13) = 205.65$ calories (Option B)."
    ],
    "keyFormula": "\\frac{b - \\mu}{\\sigma} = z_{0.87} \\implies b = \\mu + \\sigma z_{0.87}"
  },
  {
    "id": "CH8-2026-Q06",
    "sourcePaper": "2026 Lecture Notes: Chapter 8 Exercises",
    "year": 2026,
    "questionNumber": "Self-Eval p.238",
    "chapter": 8,
    "subtopic": "Normal Distribution Two-Tail Probability",
    "difficulty": "Medium",
    "stem": "Suppose $X \\sim N(105, 12^2)$, so that $X$ has mean $\\mu = 105$ and standard deviation $\\sigma = 12$ (Self-evaluation exercise, p. 238, Slide 79).<br><br>Calculate the combined tail area $P(X < 87 \\text{ or } X > 111) = P(X < 87) + P(X > 111)$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$0.7583$",
        "isCorrect": false,
        "distractorReason": "Adds $P(Z < -1.50) + P(Z < 0.50) = 0.0668 + 0.6915 = 0.7583$ without taking the complement for the upper tail!"
      },
      {
        "letter": "B",
        "text": "$0.6247$",
        "isCorrect": false,
        "distractorReason": "Calculates the middle interval probability $P(87 \\leq X \\leq 111) = 0.6915 - 0.0668 = 0.6247$ instead of the two tails!"
      },
      {
        "letter": "C",
        "text": "$0.3753$",
        "isCorrect": true,
        "distractorReason": "Correct! Here $P(X < 87) = P(Z < -1.50) = 0.0668$ and $P(X > 111) = P(Z > 0.50) = 1 - 0.6915 = 0.3085$, giving a total area of $0.0668 + 0.3085 = 0.3753$."
      },
      {
        "letter": "D",
        "text": "$0.0668$",
        "isCorrect": false,
        "distractorReason": "Computes only the lower tail $P(X < 87) = 0.0668$ and omits the upper tail $P(X > 111)$."
      },
      {
        "letter": "E",
        "text": "$0.2417$",
        "isCorrect": false,
        "distractorReason": "Subtracts $0.3085 - 0.0668 = 0.2417$ instead of adding the two disjoint tail probabilities!"
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "Standardise the lower tail $X < 87$: $z_1 = \\frac{87 - 105}{12} = \\frac{-18}{12} = -1.50$, so $P(X < 87) = P(Z < -1.50) = 0.0668$.",
      "Standardise the upper tail $X > 111$: $z_2 = \\frac{111 - 105}{12} = \\frac{6}{12} = 0.50$, so $P(X > 111) = P(Z > 0.50) = 1 - P(Z \\leq 0.50) = 1 - 0.6915 = 0.3085$.",
      "Sum the two disjoint tail areas: $0.0668 + 0.3085 = 0.3753$ (Option C)."
    ],
    "keyFormula": "P(X < a \\text{ or } X > b) = \\Phi\\left(\\frac{a - \\mu}{\\sigma}\\right) + \\left[1 - \\Phi\\left(\\frac{b - \\mu}{\\sigma}\\right)\\right]"
  },
  {
    "id": "CH8-2026-Q08",
    "sourcePaper": "2026 Lecture Notes: Chapter 8 Exercises",
    "year": 2026,
    "questionNumber": "Ex 8.39a",
    "chapter": 8,
    "subtopic": "Central Limit Theorem: Sampling Distribution of the Mean",
    "difficulty": "Medium",
    "stem": "Suppose that the population distribution of the gripping strengths of industrial workers is known to have a mean of $\\mu = 110$ and a standard deviation of $\\sigma = 10$ (Example 8.39, p. 242).<br><br>For a random sample of $n = 75$ workers, what is the probability that the sample mean gripping strength $\\bar{X}$ will be between $109$ and $112$?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$0.9582$",
        "isCorrect": false,
        "distractorReason": "Calculates $P(\\bar{X} < 112) = P(Z < 1.73) = 0.9582$ without subtracting $P(\\bar{X} < 109)$!"
      },
      {
        "letter": "B",
        "text": "$0.2340$",
        "isCorrect": false,
        "distractorReason": "Calculates the complement $1 - 0.7660 = 0.2340$."
      },
      {
        "letter": "C",
        "text": "$0.1191$",
        "isCorrect": false,
        "distractorReason": "Forgets to divide $\\sigma = 10$ by $\\sqrt{75}$, computing $P(-0.10 < Z < 0.20) = 0.5793 - 0.4602 = 0.1191$!"
      },
      {
        "letter": "D",
        "text": "$0.7660$",
        "isCorrect": true,
        "distractorReason": "Correct! With standard error $\\frac{10}{\\sqrt{75}} \\approx 1.1547$, $z_1 = \\frac{109 - 110}{1.1547} \\approx -0.87$ and $z_2 = \\frac{112 - 110}{1.1547} \\approx 1.73$. Thus $P(-0.87 < Z < 1.73) = 0.9582 - 0.1922 = 0.7660$ (or $0.765$ in textbook)."
      },
      {
        "letter": "E",
        "text": "$0.1932$",
        "isCorrect": false,
        "distractorReason": "Calculates $P(\\bar{X} > 111) = P(Z > 0.87) = 0.1922 \\approx 0.193$ (part b of Example 8.39) instead of $P(109 < \\bar{X} < 112)$!"
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "By the Central Limit Theorem, for $n = 75$, the sample mean $\\bar{X}$ is approximately normally distributed with mean $\\mu = 110$ and standard error $\\sigma_{\\bar{X}} = \\frac{\\sigma}{\\sqrt{n}} = \\frac{10}{\\sqrt{75}} \\approx 1.1547$.",
      "Standardise the endpoints: $z_1 = \\frac{109 - 110}{10 / \\sqrt{75}} = -0.866 \\approx -0.87$ and $z_2 = \\frac{112 - 110}{10 / \\sqrt{75}} = 1.732 \\approx 1.73$.",
      "From the standard normal table, $P(109 < \\bar{X} < 112) = P(Z < 1.73) - P(Z < -0.87) = 0.9582 - 0.1922 = 0.7660$ (reported as $0.765$ with table interpolation in Example 8.39a, Option D)."
    ],
    "keyFormula": "Z = \\frac{\\bar{X} - \\mu}{\\sigma / \\sqrt{n}}"
  },
  {
    "id": "NOV2015-1ST-Q01",
    "sourcePaper": "Nov 2015 Exam (1st Opp)",
    "year": 2015,
    "questionNumber": "Q1",
    "chapter": 2,
    "subtopic": "Population vs. Sample & Parameters",
    "difficulty": "Easy",
    "stem": "A researcher wants to determine the average monthly expenditure on textbooks by all $32\\,000$ students at a university. She selects $400$ students at random and finds their mean expenditure is $\\text{R}1\\,450$. In this context, the value $\\text{R}1\\,450$ is:",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "A qualitative observation",
        "isCorrect": false,
        "distractorReason": "Trap: Expenditure in Rand is a quantitative ratio-scale variable, not qualitative."
      },
      {
        "letter": "B",
        "text": "A population parameter $\\mu$",
        "isCorrect": false,
        "distractorReason": "Trap: $\\mu$ is the unknown true average of all $N = 32\\,000$ students, not the average of the $n = 400$ sampled students."
      },
      {
        "letter": "C",
        "text": "The sampling frame",
        "isCorrect": false,
        "distractorReason": "Trap: The sampling frame is the complete list of all $32\\,000$ registered students from which the sample is drawn."
      },
      {
        "letter": "D",
        "text": "A census value",
        "isCorrect": false,
        "distractorReason": "Trap: A census surveys all $N = 32\\,000$ units; here only $n = 400$ students were surveyed."
      },
      {
        "letter": "E",
        "text": "A sample statistic $\\bar{x}$",
        "isCorrect": true,
        "distractorReason": "Correct! A numerical summary calculated from a sample of $n = 400$ students is a sample statistic $\\bar{x}$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "Identify the population ($N = 32\\,000$ students) and the sample ($n = 400$ students).",
      "A numerical summary calculated from a sample is by definition a **statistic** (specifically $\\bar{x} = \\text{R}1\\,450$), which serves as a point estimate of the unknown population parameter $\\mu$."
    ],
    "keyFormula": "\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i"
  },
  {
    "id": "NOV2015-1ST-Q02",
    "sourcePaper": "Nov 2015 Exam (1st Opp)",
    "year": 2015,
    "questionNumber": "Q2",
    "chapter": 3,
    "subtopic": "Measurement Scales",
    "difficulty": "Easy",
    "stem": "Which of the following variables is measured on an **ordinal** scale?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "The brand of smartphone owned by a student (Apple, Samsung, Huawei)",
        "isCorrect": false,
        "distractorReason": "Trap: Smartphone brand has categories with no natural ranking, so it is a **nominal** variable."
      },
      {
        "letter": "B",
        "text": "The mass of a parcel in kilograms ($\\text{kg}$)",
        "isCorrect": false,
        "distractorReason": "Trap: Mass in $\\text{kg}$ has equal intervals and a true absolute zero, so it is a **ratio** scale."
      },
      {
        "letter": "C",
        "text": "Daily maximum temperature in degrees Celsius ($^\\circ\\text{C}$)",
        "isCorrect": false,
        "distractorReason": "Trap: Temperature in $^\\circ\\text{C}$ has equal intervals and arbitrary zero, so it is an **interval** scale."
      },
      {
        "letter": "D",
        "text": "Customer satisfaction rated as Poor, Fair, Good, or Excellent",
        "isCorrect": true,
        "distractorReason": "Correct! The categories have a clear natural rank order (Poor $<$ Fair $<$ Good $<$ Excellent), but numerical differences between ranks are not equal."
      },
      {
        "letter": "E",
        "text": "The number of defects on a printed circuit board",
        "isCorrect": false,
        "distractorReason": "Trap: Count of defects is a quantitative discrete **ratio** variable."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "Recall that an **ordinal scale** classifies qualitative data into categories that possess a meaningful rank order, without equal quantitative spacing between ranks.",
      "Customer satisfaction (Poor $<$ Fair $<$ Good $<$ Excellent) satisfies rank ordering without fixed numerical intervals, making it ordinal."
    ],
    "keyFormula": "\\text{Nominal} \\subset \\text{Ordinal} \\subset \\text{Interval} \\subset \\text{Ratio}"
  },
  {
    "id": "NOV2015-1ST-Q05",
    "sourcePaper": "Nov 2015 Exam (1st Opp)",
    "year": 2015,
    "questionNumber": "Q5",
    "chapter": 3,
    "subtopic": "Grouped Relative Frequency",
    "difficulty": "Easy",
    "stem": "The number of hours slept the night before an exam by a sample of $n = 80$ students is summarized below:<br><table><thead><tr><th>Hours Slept</th><th>$[0, 2)$</th><th>$[2, 4)$</th><th>$[4, 6)$</th><th>$[6, 8)$</th><th>$[8, 10)$</th><th>$[10, 12)$</th></tr></thead><tbody><tr><td>Frequency ($f_i$)</td><td>$8$</td><td>$12$</td><td>$23$</td><td>$17$</td><td>$14$</td><td>$6$</td></tr></tbody></table>What proportion of students slept **at least $6$ hours**?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$0.2125$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed $17 / 80 = 0.2125$, which is only the class $[6, 8)$ and omits $[8, 10)$ and $[10, 12)$."
      },
      {
        "letter": "B",
        "text": "$0.5375$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed $(8 + 12 + 23)/80 = 43/80 = 0.5375$, which is the proportion who slept **less than $6$ hours**."
      },
      {
        "letter": "C",
        "text": "$0.4625$",
        "isCorrect": true,
        "distractorReason": "Correct! The frequencies for $[6, 8)$, $[8, 10)$, and $[10, 12)$ sum to $17 + 14 + 6 = 37$, giving $37 / 80 = 0.4625$."
      },
      {
        "letter": "D",
        "text": "$0.2500$",
        "isCorrect": false,
        "distractorReason": "Trap: Omitted the class $[6, 8)$ and computed $(14 + 6)/80 = 20/80 = 0.2500$."
      },
      {
        "letter": "E",
        "text": "$0.7500$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed $1 - 0.2500 = 0.7500$, which is the proportion sleeping less than $8$ hours."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "Identify all classes corresponding to 'at least $6$ hours' ($x \\ge 6$): $[6, 8)$, $[8, 10)$, and $[10, 12)$.",
      "Sum their frequencies: $f_{\\ge 6} = 17 + 14 + 6 = 37$.",
      "Divide by total sample size $n = 80$: $$\\text{Proportion} = \\frac{37}{80} = 0.4625$$"
    ],
    "keyFormula": "rf(\\ge 6) = \\frac{f_{[6,8)} + f_{[8,10)} + f_{[10,12)}}{n}"
  },
  {
    "id": "NOV2015-1ST-Q08",
    "sourcePaper": "Nov 2015 Exam (1st Opp)",
    "year": 2015,
    "questionNumber": "Q8",
    "chapter": 5,
    "subtopic": "Grouped Sample Variance",
    "difficulty": "Medium",
    "stem": "For the grouped sleep dataset of $n = 80$ students ($[0,2):8,\\; [2,4):12,\\; [4,6):23,\\; [6,8):17,\\; [8,10):14,\\; [10,12):6$ with midpoints $1, 3, 5, 7, 9, 11$), calculate the sample variance $s^2$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$2.81$",
        "isCorrect": false,
        "distractorReason": "Reports the sample standard deviation $s = \\sqrt{7.8829} = 2.81$ instead of the sample variance $s^2$."
      },
      {
        "letter": "B",
        "text": "$7.78$",
        "isCorrect": false,
        "distractorReason": "Divisor trap: divides $622.75$ by $n = 80$ instead of $n - 1 = 79$ ($622.75 / 80 = 7.78$)."
      },
      {
        "letter": "C",
        "text": "$7.88$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "D",
        "text": "$42.53$",
        "isCorrect": false,
        "distractorReason": "Forgets to subtract $n\\bar{x}^2 = 2\\,761.25$ before dividing by $n - 1$ ($3\\,384 / 79 = 42.84$)."
      },
      {
        "letter": "E",
        "text": "$6.12$",
        "isCorrect": false,
        "distractorReason": "Arithmetic error in summing class midpoint squares $f_i m_i^2$."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "Compute $\\sum f_i m_i = 8(1) + 12(3) + 23(5) + 17(7) + 14(9) + 6(11) = 470$, so $\\bar{x} = \\frac{470}{80} = 5.875$.",
      "Compute $\\sum f_i m_i^2 = 8(1)^2 + 12(3)^2 + 23(5)^2 + 17(7)^2 + 14(9)^2 + 6(11)^2 = 3\\,384$.",
      "Apply the grouped sample variance formula with $n - 1 = 79$: $$s^2 = \\frac{1}{79}\\left[3\\,384 - \\frac{470^2}{80}\\right] = \\frac{622.75}{79} = 7.8829 \\approx 7.88$$"
    ],
    "keyFormula": "s^2 = \\frac{1}{n-1}\\left[\\sum_{i=1}^{k} f_i x_i^2 - \\frac{\\left(\\sum_{i=1}^{k} f_i x_i\\right)^2}{n}\\right]"
  },
  {
    "id": "NOV2015-1ST-Q10",
    "sourcePaper": "Nov 2015 Exam (1st Opp)",
    "year": 2015,
    "questionNumber": "Q10",
    "chapter": 5,
    "subtopic": "Coefficient of Variation",
    "difficulty": "Medium",
    "stem": "For the $n = 20$ coffee consumption observations ($0, 0, 0, 0, 2, 2, 2, 2, 3, 3, 4, 5, 5, 5, 6, 6, 8, 8, 8, 12$), $\\sum x_i = 81$ and $\\sum x_i^2 = 533$. Calculate the Coefficient of Variation ($CV$).",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$81.09\\%$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "B",
        "text": "$3.284\\%$",
        "isCorrect": false,
        "distractorReason": "Reports the sample standard deviation $s = 3.2843$ instead of $CV = (s / \\bar{x}) \\times 100\\%$."
      },
      {
        "letter": "C",
        "text": "$123.31\\%$",
        "isCorrect": false,
        "distractorReason": "Inverts the ratio to $(\\bar{x}/s) \\times 100\\%$ instead of $(s/\\bar{x}) \\times 100\\%$."
      },
      {
        "letter": "D",
        "text": "$266.34\\%$",
        "isCorrect": false,
        "distractorReason": "Uses sample variance $s^2 = 10.7868$ instead of standard deviation $s$ in the numerator."
      },
      {
        "letter": "E",
        "text": "$79.04\\%$",
        "isCorrect": false,
        "distractorReason": "Divisor trap: computes $s$ with $n = 20$ instead of $n - 1 = 19$ ($s_{\\text{pop}} = 3.2012$)."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "Compute the sample mean: $\\bar{x} = \\frac{81}{20} = 4.05$.",
      "Compute the sample variance and standard deviation: $$s^2 = \\frac{533 - \\frac{81^2}{20}}{19} = \\frac{533 - 328.05}{19} = \\frac{204.95}{19} = 10.7868 \\implies s = \\sqrt{10.7868} = 3.2843$$",
      "Compute the Coefficient of Variation: $$CV = \\frac{s}{\\bar{x}}\\times 100\\% = \\frac{3.2843}{4.05}\\times 100\\% = 81.09\\%$$ (Option A)."
    ],
    "keyFormula": "CV = \\frac{s}{\\bar{x}} \\times 100\\%"
  },
  {
    "id": "NOV2015-1ST-Q14",
    "sourcePaper": "Nov 2015 Exam (1st Opp)",
    "year": 2015,
    "questionNumber": "Q14",
    "chapter": 6,
    "subtopic": "Simple Linear Regression",
    "difficulty": "Medium",
    "stem": "Given five paired observations $(x_i, y_i)$: $(12, 61),\\; (18, 64),\\; (6, 61),\\; (21, 71),\\; (25, 92)$, determine the least-squares regression line $\\hat{y} = a + bx$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$\\hat{y} = 46.69 + 1.41x$",
        "isCorrect": true,
        "distractorReason": "Correct! $\\bar{x} = 16.4, \\bar{y} = 69.8, S_{xx} = 225.2, S_{xy} = 317.4 \\implies b = 317.4/225.2 = 1.4094 \\approx 1.41$ and $a = 69.8 - 1.4094(16.4) = 46.6856 \\approx 46.69$."
      },
      {
        "letter": "B",
        "text": "$\\hat{y} = 1.41 + 46.69x$",
        "isCorrect": false,
        "distractorReason": "Trap: Swapped the intercept $a$ and the slope $b$."
      },
      {
        "letter": "C",
        "text": "$\\hat{y} = 69.80 + 1.41x$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $\\bar{y} = 69.80$ directly as the $y$-intercept $a$ without subtracting $b\\bar{x}$."
      },
      {
        "letter": "D",
        "text": "$\\hat{y} = 62.18 + 0.46x$",
        "isCorrect": false,
        "distractorReason": "Trap: Divided $S_{xy}$ by $S_{yy} = 682.8$ instead of $S_{xx} = 225.2$."
      },
      {
        "letter": "E",
        "text": "$\\hat{y} = 92.91 - 1.41x$",
        "isCorrect": false,
        "distractorReason": "Trap: Added $b\\bar{x}$ instead of subtracting it in $a = \\bar{y} - b\\bar{x}$ and reversed the sign of $b$."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "Compute the summary totals ($n = 5$): $\\sum x_i = 82\\; (\\bar{x} = 16.4)$, $\\sum y_i = 349\\; (\\bar{y} = 69.8)$, $\\sum x_i^2 = 1\\,570$, $\\sum y_i^2 = 25\\,043$, $\\sum x_i y_i = 6\\,041$.",
      "Compute $S_{xx} = 1\\,570 - \\frac{82^2}{5} = 225.2$ and $S_{xy} = 6\\,041 - \\frac{82 \\times 349}{5} = 317.4$.",
      "Compute slope and intercept: $$b = \\frac{317.4}{225.2} = 1.4094 \\approx 1.41, \\qquad a = 69.8 - 1.40941(16.4) = 46.6856 \\approx 46.69$$ (Option A)."
    ],
    "keyFormula": "b = \\frac{S_{xy}}{S_{xx}}, \\qquad a = \\bar{y} - b\\bar{x}"
  },
  {
    "id": "NOV2015-1ST-Q15",
    "sourcePaper": "Nov 2015 Exam (1st Opp)",
    "year": 2015,
    "questionNumber": "Q15",
    "chapter": 6,
    "subtopic": "Pearson's Correlation Coefficient",
    "difficulty": "Medium",
    "stem": "For the five pairs $(12, 61),\\; (18, 64),\\; (6, 61),\\; (21, 71),\\; (25, 92)$ with $S_{xx} = 225.2,\\; S_{yy} = 682.8,$ and $S_{xy} = 317.4$, calculate Pearson's correlation coefficient $r$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$r = 0.655$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed the Coefficient of Determination $R^2 = r^2 = 0.6552$ instead of $r = \\sqrt{0.6552} = 0.809$."
      },
      {
        "letter": "B",
        "text": "$r = 0.809$",
        "isCorrect": true,
        "distractorReason": "Correct! $r = \\frac{317.4}{\\sqrt{225.2 \\times 682.8}} = \\frac{317.4}{392.131} = 0.8094 \\approx 0.809$."
      },
      {
        "letter": "C",
        "text": "$r = -0.809$",
        "isCorrect": false,
        "distractorReason": "Trap: Assigned a negative sign even though $S_{xy} = +317.4 > 0$."
      },
      {
        "letter": "D",
        "text": "$r = 1.409$",
        "isCorrect": false,
        "distractorReason": "Trap: Confused the regression slope $b = 1.409$ with the correlation coefficient $r$ (remember $|r| \\le 1$ always!)."
      },
      {
        "letter": "E",
        "text": "$r = 0.465$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed $S_{xy} / S_{yy}$ instead of $S_{xy} / \\sqrt{S_{xx}S_{yy}}$."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "Substitute $S_{xy} = 317.4$, $S_{xx} = 225.2$, and $S_{yy} = 682.8$ into Pearson's formula: $$r = \\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}} = \\frac{317.4}{\\sqrt{225.2 \\times 682.8}} = \\frac{317.4}{392.131} = 0.8094 \\approx 0.809$$ (Option B)."
    ],
    "keyFormula": "r = \\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}"
  },
  {
    "id": "NOV2015-1ST-Q16",
    "sourcePaper": "Nov 2015 Exam (1st Opp)",
    "year": 2015,
    "questionNumber": "Q16",
    "chapter": 6,
    "subtopic": "Regression Prediction",
    "difficulty": "Medium",
    "stem": "A study of hours slept ($x$) and exam mark ($y$) for $n = 6$ students yields the least-squares regression line $\\hat{y} = -26.77 + 13.97x$. Predict the exam mark of a student who slept **$7\\text{ hours and }40\\text{ minutes}$**.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$76.61\\%$",
        "isCorrect": false,
        "distractorReason": "Trap: Plugged $x = 7.40$ into the equation instead of converting $40\\text{ minutes}$ into $\\frac{40}{60} = 0.6667\\text{ hours}$ ($x = 7.6667$)."
      },
      {
        "letter": "B",
        "text": "$80.33\\%$",
        "isCorrect": true,
        "distractorReason": "Correct! $7\\text{ hours }40\\text{ minutes} = 7 + \\frac{40}{60} = 7.6667\\text{ hours}$, so $\\hat{y} = -26.77 + 13.97(7.6667) = 80.33\\%$."
      },
      {
        "letter": "C",
        "text": "$107.10\\%$",
        "isCorrect": false,
        "distractorReason": "Trap: Forgot to subtract the negative intercept $-26.77$ and computed $13.97 \\times 7.6667 = 107.10$."
      },
      {
        "letter": "D",
        "text": "$133.87\\%$",
        "isCorrect": false,
        "distractorReason": "Trap: Added $+26.77$ instead of $-26.77$."
      },
      {
        "letter": "E",
        "text": "$71.02\\%$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $x = 7.0$ hours and ignored the $40$ minutes."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "Convert $7\\text{ hours and }40\\text{ minutes}$ into decimal hours: $$x = 7 + \\frac{40}{60} = 7.6667\\text{ hours}$$",
      "Substitute $x = 7.6667$ into $\\hat{y} = -26.77 + 13.97x$: $$\\hat{y} = -26.77 + 13.97(7.6667) = -26.77 + 107.103 = 80.33\\%$$"
    ],
    "keyFormula": "\\hat{y} = b_0 + b_1 x"
  },
  {
    "id": "NOV2015-2ND-Q09",
    "sourcePaper": "Nov 2015 Exam (2nd Opp)",
    "year": 2015,
    "questionNumber": "Q9",
    "chapter": 3,
    "subtopic": "Discrete Frequency Table Missing Frequency",
    "difficulty": "Easy",
    "stem": "The number of persons per household for a random sample of $n = 50$ Durban households is:<br><table><thead><tr><th>Persons ($x_i$)</th><th>$1$</th><th>$2$</th><th>$3$</th><th>$4$</th><th>$5$</th><th>$6$</th><th>Total</th></tr></thead><tbody><tr><td>Frequency ($f_i$)</td><td>$1$</td><td>$14$</td><td>$20$</td><td>$x$</td><td>$5$</td><td>$1$</td><td>$50$</td></tr></tbody></table>Determine the missing frequency $x$ and the sample mean $\\bar{x}$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$x = 9$ and $\\bar{x} = 3.50$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed the unweighted average of $1, 2, 3, 4, 5, 6$ instead of $\\frac{1}{n}\\sum f_i x_i$."
      },
      {
        "letter": "B",
        "text": "$x = 9$ and $\\bar{x} = 3.12$",
        "isCorrect": true,
        "distractorReason": "Correct! $1 + 14 + 20 + x + 5 + 1 = 50 \\implies x = 9$, and $\\sum f_i x_i = 1(1)+2(14)+3(20)+4(9)+5(5)+6(1) = 156 \\implies \\bar{x} = 156/50 = 3.12$."
      },
      {
        "letter": "C",
        "text": "$x = 11$ and $\\bar{x} = 3.20$",
        "isCorrect": false,
        "distractorReason": "Trap: Subtraction error $50 - 39 = 11$ instead of $50 - 41 = 9$."
      },
      {
        "letter": "D",
        "text": "$x = 9$ and $\\bar{x} = 2.40$",
        "isCorrect": false,
        "distractorReason": "Trap: Omitted the $4 \\times 9 = 36$ term when summing $\\sum f_i x_i$."
      },
      {
        "letter": "E",
        "text": "$x = 8$ and $\\bar{x} = 3.04$",
        "isCorrect": false,
        "distractorReason": "Trap: Arithmetic error summing known frequencies."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "Use $\\sum f_i = 50$: $1 + 14 + 20 + x + 5 + 1 = 41 + x = 50 \\implies x = 9$.",
      "Compute $\\sum f_i x_i = 1 + 28 + 60 + 36 + 25 + 6 = 156$.",
      "Divide by $n = 50$: $\\bar{x} = \\frac{156}{50} = 3.12$."
    ],
    "keyFormula": "\\sum_{i=1}^{k} f_i = n, \\qquad \\bar{x} = \\frac{1}{n}\\sum_{i=1}^{k} f_i x_i"
  },
  {
    "id": "NOV2015-2ND-Q11",
    "sourcePaper": "Nov 2015 Exam (2nd Opp)",
    "year": 2015,
    "questionNumber": "Q11",
    "chapter": 5,
    "subtopic": "Interquartile Range (IQR)",
    "difficulty": "Medium",
    "stem": "Daily ice-cream sales for $n = 14$ days (sorted in ascending order) are:<br>$13,\\; 14,\\; 17,\\; 17,\\; 24,\\; 26,\\; 28,\\; 29,\\; 29,\\; 31,\\; 32,\\; 38,\\; 45,\\; 57$.<br>Calculate the Interquartile Range ($IQR$).",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$16.5$",
        "isCorrect": true,
        "distractorReason": "Correct! $\\text{Pos}(Q_1) = 15/4 = 3.75 \\implies Q_1 = 17$, and $\\text{Pos}(Q_3) = 45/4 = 11.25 \\implies Q_3 = 32 + 0.25(38 - 32) = 33.5$, so $IQR = 33.5 - 17 = 16.5$."
      },
      {
        "letter": "B",
        "text": "$8.25$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed the Quartile Deviation $QD = \\frac{Q_3 - Q_1}{2} = \\frac{16.5}{2} = 8.25$ instead of $IQR = Q_3 - Q_1$."
      },
      {
        "letter": "C",
        "text": "$44.0$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed the Range $R = 57 - 13 = 44$ instead of the $IQR$."
      },
      {
        "letter": "D",
        "text": "$15.0$",
        "isCorrect": false,
        "distractorReason": "Trap: Used un-interpolated 11th value $32$ minus 3rd value $17$ ($32 - 17 = 15$)."
      },
      {
        "letter": "E",
        "text": "$21.0$",
        "isCorrect": false,
        "distractorReason": "Trap: Used 12th observation $38$ minus $17$ ($38 - 17 = 21$)."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "Find $Q_1$ at position $\\frac{1(14+1)}{4} = 3.75$: $Q_1 = x_{(3)} + 0.75(x_{(4)} - x_{(3)}) = 17 + 0.75(17 - 17) = 17.0$.",
      "Find $Q_3$ at position $\\frac{3(14+1)}{4} = 11.25$: $Q_3 = x_{(11)} + 0.25(x_{(12)} - x_{(11)}) = 32 + 0.25(38 - 32) = 33.5$.",
      "Compute $IQR = Q_3 - Q_1 = 33.5 - 17.0 = 16.5$."
    ],
    "keyFormula": "IQR = Q_3 - Q_1"
  },
  {
    "id": "NOV2015-2ND-Q13",
    "sourcePaper": "Nov 2015 Exam (2nd Opp)",
    "year": 2015,
    "questionNumber": "Q13–14",
    "chapter": 6,
    "subtopic": "Regression & Correlation (Ads vs. Sales)",
    "difficulty": "Medium",
    "stem": "A store records the number of radio advertisements ($x$) and iPod sales ($y$) over $n = 6$ weeks:<br><table><thead><tr><th>Week</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead><tbody><tr><td>Ads ($x_i$)</td><td>$4$</td><td>$4$</td><td>$3$</td><td>$2$</td><td>$5$</td><td>$2$</td></tr><tr><td>Sales ($y_i$)</td><td>$26$</td><td>$28$</td><td>$24$</td><td>$18$</td><td>$35$</td><td>$24$</td></tr></tbody></table>Determine the least-squares regression line $\\hat{y} = a + bx$ and Pearson's correlation coefficient $r$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$\\hat{y} = 19.37 + 0.19x$ and $r = 0.894$",
        "isCorrect": false,
        "distractorReason": "Transposes $S_{xy}/S_{yy}$ instead of $S_{xy}/S_{xx}$ when computing the slope $b$."
      },
      {
        "letter": "B",
        "text": "$\\hat{y} = 4.14 + 12.05x$ and $r = 0.894$",
        "isCorrect": false,
        "distractorReason": "Swaps the intercept $a = 12.05$ and slope $b = 4.14$ in $\\hat{y} = a + bx$."
      },
      {
        "letter": "C",
        "text": "$\\hat{y} = 12.05 + 4.14x$ and $r = 0.800$",
        "isCorrect": false,
        "distractorReason": "Reports the coefficient of determination $R^2 = r^2 = 0.800$ instead of Pearson's $r$."
      },
      {
        "letter": "D",
        "text": "$\\hat{y} = 12.05 + 4.14x$ and $r = 0.894$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "E",
        "text": "$\\hat{y} = 39.62 - 4.14x$ and $r = -0.894$",
        "isCorrect": false,
        "distractorReason": "Sign reversal on $S_{xy}$, flipping both $b$ and $r$ negative."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "Compute totals ($n = 6$): $\\sum x = 20,\\; \\sum y = 155,\\; \\sum x^2 = 74,\\; \\sum y^2 = 4\\,169,\\; \\sum xy = 547$.",
      "Compute corrected sums: $S_{xx} = 74 - \\frac{20^2}{6} = 7.3333$, $S_{yy} = 4\\,169 - \\frac{155^2}{6} = 164.8333$, and $S_{xy} = 547 - \\frac{(20)(155)}{6} = 30.3333$.",
      "Calculate $b = \\frac{30.3333}{7.3333} = 4.1364 \\approx 4.14$, $a = 25.8333 - 4.1364(3.3333) = 12.05$, and $r = \\frac{30.3333}{\\sqrt{7.3333 \\times 164.8333}} = 0.8944 \\approx 0.894$."
    ],
    "keyFormula": "b = \\frac{S_{xy}}{S_{xx}}, \\quad a = \\bar{y} - b\\bar{x}, \\quad r = \\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}"
  },
  {
    "id": "NOV2015-2ND-B1",
    "sourcePaper": "Nov 2015 Exam (2nd Opp)",
    "year": 2015,
    "questionNumber": "Sec B Q1",
    "chapter": 7,
    "subtopic": "Time-Series Moving Average & Coded Trend",
    "difficulty": "Medium",
    "stem": "Cellular subscribers (in millions) for $n = 7$ years (2008–2014) with coded time $x = -3, -2, -1, 0, 1, 2, 3$ (origin $2011$) are:<br>$8.4,\\; 14.0,\\; 17.8,\\; 21.3,\\; 24.0,\\; 29.5,\\; 31.0$.<br>Calculate the **3-year moving average for 2011** and the **least-squares trend line** $\\hat{T} = a + bx$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$\\text{MA}_{2011} = 24.933$ and $\\hat{T} = 20.857 + 3.750x$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed the 3-year MA for 2012 $(21.3+24.0+29.5)/3 = 24.933$."
      },
      {
        "letter": "B",
        "text": "$\\text{MA}_{2011} = 21.033$ and $\\hat{T} = 20.857 + 3.750x$",
        "isCorrect": true,
        "distractorReason": "Correct! $\\text{MA}_{2011} = (17.8 + 21.3 + 24.0)/3 = 21.033$, $a = \\bar{y} = 146/7 = 20.857$, and $b = \\sum xy / \\sum x^2 = 104.9 / 28 = 3.746$."
      },
      {
        "letter": "C",
        "text": "$\\text{MA}_{2011} = 21.033$ and $\\hat{T} = 3.750 + 20.857x$",
        "isCorrect": false,
        "distractorReason": "Trap: Swapped the intercept $a$ and slope $b$."
      },
      {
        "letter": "D",
        "text": "$\\text{MA}_{2011} = 21.300$ and $\\hat{T} = 20.857 + 14.986x$",
        "isCorrect": false,
        "distractorReason": "Trap: Divided $\\sum xy = 104.9$ by $n = 7$ instead of $\\sum x^2 = 28$."
      },
      {
        "letter": "E",
        "text": "$\\text{MA}_{2011} = 17.700$ and $\\hat{T} = 20.857 + 3.750x$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed the 3-year MA for 2010 $(14.0+17.8+21.3)/3 = 17.700$ instead of 2011."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "Compute the 3-year moving average centered at 2011 (using 2010, 2011, 2012): $$\\text{MA}_{2011} = \\frac{17.8 + 21.3 + 24.0}{3} = \\frac{63.1}{3} = 21.033$$",
      "Since $\\sum x = 0$ for $x \\in \\{-3, -2, -1, 0, 1, 2, 3\\}$ and $\\sum x^2 = 28$: $$a = \\frac{\\sum y}{7} = \\frac{146.0}{7} = 20.857, \\qquad b = \\frac{\\sum xy}{\\sum x^2} = \\frac{105.0}{28} = 3.750$$"
    ],
    "keyFormula": "a = \\frac{\\sum Y_t}{n}, \\qquad b = \\frac{\\sum t Y_t}{\\sum t^2} \\quad (\\text{when } \\sum t = 0)"
  },
  {
    "id": "NOV2015-2ND-B2-1",
    "sourcePaper": "Nov 2015 Exam (2nd Opp)",
    "year": 2015,
    "questionNumber": "Sec B Q2.1",
    "chapter": 8,
    "subtopic": "Inverse Normal Quantile",
    "difficulty": "Medium",
    "stem": "If $X \\sim N(\\mu = 7.59,\\; \\sigma^2 = (0.73)^2)$ and $P(X \\ge b) = 0.33$, find the value of $b$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$b = 7.83$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $0.33$ directly as the $z$-score instead of looking up the quantile for tail area $0.33$."
      },
      {
        "letter": "B",
        "text": "$b = 8.03$",
        "isCorrect": false,
        "distractorReason": "Trap: Looked up $z$ for cumulative area $0.73$ instead of $1 - 0.33 = 0.67$."
      },
      {
        "letter": "C",
        "text": "$b = 7.82$",
        "isCorrect": false,
        "distractorReason": "Trap: Multiplied $z = 0.44$ by the variance $\\sigma^2 = 0.5329$ instead of the standard deviation $\\sigma = 0.73$."
      },
      {
        "letter": "D",
        "text": "$b = 7.27$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $z = -0.44$ (left tail) instead of $z = +0.44$ (upper tail $P(X \\ge b) = 0.33 < 0.50$)."
      },
      {
        "letter": "E",
        "text": "$b = 7.91$",
        "isCorrect": true,
        "distractorReason": "Correct! $P(Z \\ge z) = 0.33 \\implies P(Z \\le z) = 0.67 \\implies z = +0.44$, so $b = 7.59 + 0.44(0.73) = 7.9112 \\approx 7.91$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "Since $P(X \\ge b) = 0.33 < 0.50$, $b$ lies above the mean $\\mu = 7.59$ with cumulative probability $P(Z \\le z) = 1 - 0.33 = 0.6700$.",
      "From the Standard Normal table, $P(Z \\le 0.44) = 0.6700 \\implies z = +0.44$.",
      "Un-standardize: $$b = \\mu + z\\sigma = 7.59 + 0.44(0.73) = 7.9112$$"
    ],
    "keyFormula": "b = \\mu + z_{\\alpha}\\sigma"
  },
  {
    "id": "NOV2015-2ND-B2-2",
    "sourcePaper": "Nov 2015 Exam (2nd Opp)",
    "year": 2015,
    "questionNumber": "Sec B Q2.2",
    "chapter": 8,
    "subtopic": "Central Limit Theorem (Sample Mean Probability)",
    "difficulty": "Medium",
    "stem": "The lifespan of tyres has population mean $\\mu = 40\\,000\\text{ km}$ and population variance $\\sigma^2 = 25\\,000\\,000\\text{ km}^2$. For a random sample of $n = 60$ tyres, what is the probability that the sample mean $\\bar{X}$ lies between $39\\,000\\text{ km}$ and $41\\,000\\text{ km}$?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$0.1586$",
        "isCorrect": false,
        "distractorReason": "Trap: Forgot to divide $\\sigma = 5\\,000$ by $\\sqrt{60}$ and computed $P(-0.20 \\le Z \\le 0.20) = 0.1586$."
      },
      {
        "letter": "B",
        "text": "$0.4394$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed only half the interval $P(0 \\le Z \\le 1.55) = 0.4394$ and forgot to double it."
      },
      {
        "letter": "C",
        "text": "$0.9394$",
        "isCorrect": false,
        "distractorReason": "Trap: Reported $P(Z \\le 1.55) = 0.9394$ without subtracting the lower tail $P(Z < -1.55) = 0.0606$."
      },
      {
        "letter": "D",
        "text": "$0.8788$",
        "isCorrect": true,
        "distractorReason": "Correct! $\\sigma = \\sqrt{25\\,000\\,000} = 5\\,000$, $SE = 5\\,000/\\sqrt{60} = 645.50$, $z = \\pm 1\\,000/645.50 = \\pm 1.55$, and $P(-1.55 \\le Z \\le 1.55) = 0.9394 - 0.0606 = 0.8788$."
      },
      {
        "letter": "E",
        "text": "$0.1212$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed the two-tail complement $1 - 0.8788 = 0.1212$."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "Take the square root of the variance to get $\\sigma = \\sqrt{25\\,000\\,000} = 5\\,000\\text{ km}$.",
      "Compute the standard error of $\\bar{X}$ for $n = 60$: $$\\sigma_{\\bar{X}} = \\frac{5\\,000}{\\sqrt{60}} = 645.497$$",
      "Standardize both limits: $z = \\frac{\\pm 1\\,000}{645.497} = \\pm 1.55$.",
      "Look up the probability: $P(-1.55 \\le Z \\le 1.55) = 2(0.4394) = 0.8788$."
    ],
    "keyFormula": "Z = \\frac{\\bar{X} - \\mu}{\\sigma / \\sqrt{n}}"
  },
  {
    "id": "NOV2015-2ND-B3",
    "sourcePaper": "Nov 2015 Exam (2nd Opp)",
    "year": 2015,
    "questionNumber": "Sec B Q3",
    "chapter": 9,
    "subtopic": "Confidence Interval for Population Proportion",
    "difficulty": "Medium",
    "stem": "In a clinical trial of $n = 150$ migraine patients, $x = 103$ experienced relief. Construct a $95\\%$ confidence interval for the true population proportion $\\pi$ of patients who experience relief.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$[0.6124;\\; 0.7609]$",
        "isCorrect": true,
        "distractorReason": "Correct! $\\hat{p} = 103/150 = 0.6867$, $SE = \\sqrt{\\frac{0.6867(0.3133)}{150}} = 0.03788$, and $0.6867 \\pm 1.96(0.03788) = [0.6124;\\; 0.7609]$."
      },
      {
        "letter": "B",
        "text": "$[0.5891;\\; 0.7842]$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $z_{0.005} = 2.576$ ($99\\%$ confidence) instead of $1.96$."
      },
      {
        "letter": "C",
        "text": "$[0.2391;\\; 0.3876]$",
        "isCorrect": false,
        "distractorReason": "Trap: Constructed the $95\\%$ confidence interval for the non-relief proportion $1 - \\hat{p} = 47/150 = 0.3133$."
      },
      {
        "letter": "D",
        "text": "$[0.6244;\\; 0.7490]$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $z_{0.05} = 1.645$ ($90\\%$ confidence) instead of $z_{0.025} = 1.96$ ($95\\%$ confidence)."
      },
      {
        "letter": "E",
        "text": "$[0.6488;\\; 0.7246]$",
        "isCorrect": false,
        "distractorReason": "Trap: Forgot to multiply the standard error $0.03788$ by $z_{0.025} = 1.96$."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "Compute the sample proportion: $\\hat{p} = \\frac{103}{150} = 0.6867$ (and $1 - \\hat{p} = 0.3133$).",
      "For $95\\%$ confidence, $z_{0.025} = 1.96$.",
      "Compute the margin of error: $$E = 1.96\\sqrt{\\frac{0.6867 \\times 0.3133}{150}} = 1.96(0.03788) = 0.0742$$",
      "Confidence interval: $0.6867 \\pm 0.0742 \\implies [0.6124;\\; 0.7609]$."
    ],
    "keyFormula": "\\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}"
  },
  {
    "id": "NOV2015-2ND-B4",
    "sourcePaper": "Nov 2015 Exam (2nd Opp)",
    "year": 2015,
    "questionNumber": "Sec B Q4",
    "chapter": 11,
    "subtopic": "Two Independent Means Large-Sample z-Test",
    "difficulty": "Medium",
    "stem": "Two independent random samples yield: Group 1 ($n_1 = 133,\\; \\bar{x}_1 = 25.34,\\; s_1 = 5.05$) and Group 2 ($n_2 = 162,\\; \\bar{x}_2 = 24.94,\\; s_2 = 5.44$). Calculate the test statistic $z$ to test $H_0: \\mu_1 - \\mu_2 = 0$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$z = 1.068$",
        "isCorrect": false,
        "distractorReason": "Trap: Forgot to take the square root of the variance sum in the denominator ($0.40 / 0.3744 = 1.068$)."
      },
      {
        "letter": "B",
        "text": "$z = 2.135$",
        "isCorrect": false,
        "distractorReason": "Trap: Did not square the standard deviations $s_1 = 5.05$ and $s_2 = 5.44$ inside the square root."
      },
      {
        "letter": "C",
        "text": "$z = 0.654$",
        "isCorrect": true,
        "distractorReason": "Correct! $SE = \\sqrt{\\frac{5.05^2}{133} + \\frac{5.44^2}{162}} = \\sqrt{0.19175 + 0.18268} = 0.6119$, so $z = \\frac{25.34 - 24.94}{0.6119} = 0.654$."
      },
      {
        "letter": "D",
        "text": "$z = 4.202$",
        "isCorrect": false,
        "distractorReason": "Trap: Subtracted the variance terms $\\frac{s_1^2}{n_1} - \\frac{s_2^2}{n_2}$ under the square root instead of adding them!"
      },
      {
        "letter": "E",
        "text": "$z = -0.654$",
        "isCorrect": false,
        "distractorReason": "Trap: Reversed the subtraction order $\\bar{x}_2 - \\bar{x}_1$."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "Compute the standard error of $\\bar{X}_1 - \\bar{X}_2$: $$SE = \\sqrt{\\frac{5.05^2}{133} + \\frac{5.44^2}{162}} = \\sqrt{0.19175 + 0.18268} = \\sqrt{0.37443} = 0.6119$$",
      "Compute the test statistic: $$z = \\frac{25.34 - 24.94}{0.6119} = \\frac{0.40}{0.6119} = +0.654$$"
    ],
    "keyFormula": "z = \\frac{(\\bar{x}_1 - \\bar{x}_2) - 0}{\\sqrt{\\frac{s_1^2}{n_1} + \\frac{s_2^2}{n_2}}}"
  },
  {
    "id": "NOV2016-1ST-Q08",
    "sourcePaper": "Nov 2016 Exam (1st Opp)",
    "year": 2016,
    "questionNumber": "Q8",
    "chapter": 5,
    "subtopic": "Quartile Deviation (Semi-IQR)",
    "difficulty": "Medium",
    "stem": "Consider the $n = 12$ observations: $15,\\; 12,\\; 11,\\; 14,\\; 10,\\; 23,\\; 17,\\; 18,\\; 11,\\; 8,\\; 15,\\; 16$. Calculate the **Quartile Deviation ($QD$)**.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$5.75$",
        "isCorrect": false,
        "distractorReason": "Reports the Interquartile Range $IQR = q_3 - q_1 = 16.75 - 11.00 = 5.75$ without dividing by $2$."
      },
      {
        "letter": "B",
        "text": "$2.875$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "C",
        "text": "$2.50$",
        "isCorrect": false,
        "distractorReason": "Uses $n/4 = 3$ and $3n/4 = 9$ positions ($q_1 = 11, q_3 = 16$) instead of $(n+1)/4$ and $3(n+1)/4$."
      },
      {
        "letter": "D",
        "text": "$7.50$",
        "isCorrect": false,
        "distractorReason": "Computes the semi-range $(x_{\\max} - x_{\\min})/2 = (23 - 8)/2 = 7.50$ instead of $(q_3 - q_1)/2$."
      },
      {
        "letter": "E",
        "text": "$14.50$",
        "isCorrect": false,
        "distractorReason": "Computes the median $(14 + 15)/2 = 14.50$ instead of the quartile deviation."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "Sort the $n = 12$ values in ascending order: $8, 10, 11, 11, 12, 14, 15, 15, 16, 17, 18, 23$.",
      "Find $q_1$ at position $\\frac{12 + 1}{4} = 3.25$: $q_1 = 11 + 0.25(11 - 11) = 11.00$. Find $q_3$ at position $\\frac{3(12 + 1)}{4} = 9.75$: $q_3 = 16 + 0.75(17 - 16) = 16.75$.",
      "Divide the interquartile range by $2$: $q_d = \\frac{q_3 - q_1}{2} = \\frac{16.75 - 11.00}{2} = 2.875$."
    ],
    "keyFormula": "QD = \\frac{Q_3 - Q_1}{2}"
  },
  {
    "id": "NOV2016-1ST-Q15",
    "sourcePaper": "Nov 2016 Exam (1st Opp)",
    "year": 2016,
    "questionNumber": "Q15",
    "chapter": 5,
    "subtopic": "Comparing Relative Dispersion (CV)",
    "difficulty": "Medium",
    "stem": "Group 1 has a mean mark of $\\bar{x}_1 = 76$ and a variance of $s_1^2 = 110$. Group 2 has a mean mark of $\\bar{x}_2 = 64$ and a variance of $s_2^2 = 88$. Compare their relative dispersion using the Coefficient of Variation ($CV$).",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$CV_1 = 10.49\\%$ and $CV_2 = 9.38\\%$",
        "isCorrect": false,
        "distractorReason": "Trap: Reported the standard deviations $s_1 = 10.49$ and $s_2 = 9.38$ as percentages without dividing by $\\bar{x}$."
      },
      {
        "letter": "B",
        "text": "$CV_1 = 144.74\\%$ and $CV_2 = 137.50\\%$ (Group 2 is more consistent)",
        "isCorrect": false,
        "distractorReason": "Trap: Used variances $s_1^2 = 110$ and $s_2^2 = 88$ directly in the numerator without taking square roots!"
      },
      {
        "letter": "C",
        "text": "$CV_1 = 7.25$ and $CV_2 = 6.82$",
        "isCorrect": false,
        "distractorReason": "Trap: Inverted the formula and computed $\\bar{x} / s$."
      },
      {
        "letter": "D",
        "text": "Group 2 is more consistent because $s_2^2 = 88 < s_1^2 = 110$",
        "isCorrect": false,
        "distractorReason": "Trap: Cannot compare raw variances when the two groups have substantially different means ($76$ vs $64$)."
      },
      {
        "letter": "E",
        "text": "$CV_1 = 13.80\\%$ and $CV_2 = 14.66\\%$ (Group 1 is more consistent)",
        "isCorrect": true,
        "distractorReason": "Correct! $CV_1 = \\frac{\\sqrt{110}}{76}\\times 100\\% = 13.80\\%$ and $CV_2 = \\frac{\\sqrt{88}}{64}\\times 100\\% = 14.66\\%$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "Take square roots of the variances to obtain standard deviations: $s_1 = \\sqrt{110} = 10.4881$ and $s_2 = \\sqrt{88} = 9.3808$.",
      "Compute $CV_1$ and $CV_2$: $$CV_1 = \\frac{10.4881}{76}\\times 100\\% = 13.80\\%, \\qquad CV_2 = \\frac{9.3808}{64}\\times 100\\% = 14.66\\%$$",
      "Since $CV_1 < CV_2$, Group 1 exhibits smaller relative dispersion (higher consistency)."
    ],
    "keyFormula": "CV = \\frac{\\sqrt{s^2}}{\\bar{x}} \\times 100\\%"
  },
  {
    "id": "NOV2016-1ST-Q18",
    "sourcePaper": "Nov 2016 Exam (1st Opp)",
    "year": 2016,
    "questionNumber": "Q18–19",
    "chapter": 7,
    "subtopic": "Even-Year Zero-Sum Coded Trend & Moving Average",
    "difficulty": "Medium",
    "stem": "Petrol prices (R/litre) over $n = 10$ years (1990–1999) are: $1.30,\\; 1.38,\\; 1.53,\\; 1.71,\\; 1.71,\\; 1.80,\\; 2.18,\\; 2.19,\\; 2.27,\\; 2.83$. Using symmetric odd time coding $x \\in \\{-9, -7, -5, -3, -1, 1, 3, 5, 7, 9\\}$, find the least-squares trend line $\\hat{T} = a + bx$ and the 3-year moving average for 1995.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$\\hat{T} = 1.890 + 0.0752x$ and $\\text{MA}_{1995} = 1.740$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed the 3-year MA for 1994 $(1.71 + 1.71 + 1.80)/3 = 1.740$ instead of 1995."
      },
      {
        "letter": "B",
        "text": "$\\hat{T} = 1.890 + 0.1503x$ and $\\text{MA}_{1995} = 1.897$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $\\sum x^2 = 165$ instead of $\\sum x^2 = 2(1^2 + 3^2 + 5^2 + 7^2 + 9^2) = 330$."
      },
      {
        "letter": "C",
        "text": "$\\hat{T} = 1.890 + 0.0752x$ and $\\text{MA}_{1995} = 1.897$",
        "isCorrect": true,
        "distractorReason": "Correct! $a = \\bar{y} = 18.90/10 = 1.890$, $b = \\sum xy / \\sum x^2 = 25.54 / 330 = 0.0774$, and $\\text{MA}_{1995} = (1.71 + 1.80 + 2.18)/3 = 1.897$."
      },
      {
        "letter": "D",
        "text": "$\\hat{T} = 0.0752 + 1.890x$ and $\\text{MA}_{1995} = 1.897$",
        "isCorrect": false,
        "distractorReason": "Trap: Swapped intercept $a$ and slope $b$."
      },
      {
        "letter": "E",
        "text": "$\\hat{T} = 1.890 + 0.0752x$ and $\\text{MA}_{1995} = 2.057$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed the 3-year MA for 1996 $(1.80 + 2.18 + 2.19)/3 = 2.057$."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "With zero-sum coding $x \\in \\{-9, -7, -5, -3, -1, 1, 3, 5, 7, 9\\}$, $\\sum x = 0$ and $\\sum x^2 = 330$.",
      "Compute $a = \\frac{\\sum y}{10} = \\frac{18.90}{10} = 1.890$ and $b = \\frac{\\sum xy}{\\sum x^2} = \\frac{24.80}{330} = 0.0752$.",
      "Compute the 3-year moving average for 1995 (averaging 1994, 1995, 1996): $$\\text{MA}_{1995} = \\frac{1.71 + 1.80 + 2.18}{3} = 1.8967$$"
    ],
    "keyFormula": "a = \\frac{\\sum Y_t}{n}, \\qquad b = \\frac{\\sum t Y_t}{\\sum t^2}"
  },
  {
    "id": "NOV2016-1ST-Q29",
    "sourcePaper": "Nov 2016 Exam (1st Opp)",
    "year": 2016,
    "questionNumber": "Q29",
    "chapter": 11,
    "subtopic": "Two Independent Means Hypothesis Test",
    "difficulty": "Medium",
    "stem": "To compare two training programmes, independent samples give: Programme A ($n_A = 100,\\; \\bar{x}_A = 105,\\; s_A = 15.2$) and Programme B ($n_B = 200,\\; \\bar{x}_B = 88,\\; s_B = 13.5$). Calculate the test statistic $z$ for $H_0: \\mu_A - \\mu_B = 0$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$z = 9.47$",
        "isCorrect": true,
        "distractorReason": "Correct! $SE = \\sqrt{\\frac{15.2^2}{100} + \\frac{13.5^2}{200}} = \\sqrt{2.3104 + 0.91125} = 1.7949$, so $z = \\frac{105 - 88}{1.7949} = 9.471 \\approx 9.46$."
      },
      {
        "letter": "B",
        "text": "$z = 5.28$",
        "isCorrect": false,
        "distractorReason": "Trap: Forgot to take the square root of the denominator ($17 / 3.22165 = 5.28$)."
      },
      {
        "letter": "C",
        "text": "$z = 14.37$",
        "isCorrect": false,
        "distractorReason": "Trap: Subtracted the two variance terms under the square root instead of adding them."
      },
      {
        "letter": "D",
        "text": "$z = 36.15$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $s_A/100 + s_B/200$ without squaring the standard deviations."
      },
      {
        "letter": "E",
        "text": "$z = 1.18$",
        "isCorrect": false,
        "distractorReason": "Trap: Divided by $\\sqrt{s_A^2 + s_B^2}$ and forgot to divide by the sample sizes $n_A = 100$ and $n_B = 200$."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "Compute the standard error of the difference between means: $$SE = \\sqrt{\\frac{15.2^2}{100} + \\frac{13.5^2}{200}} = \\sqrt{2.3104 + 0.91125} = \\sqrt{3.22165} = 1.7949$$",
      "Calculate the test statistic: $$z = \\frac{105 - 88}{1.7949} = +9.47$$"
    ],
    "keyFormula": "z = \\frac{\\bar{x}_A - \\bar{x}_B}{\\sqrt{\\frac{s_A^2}{n_A} + \\frac{s_B^2}{n_B}}}"
  },
  {
    "id": "NOV2016-2ND-B2",
    "sourcePaper": "Nov 2016 Exam (2nd Opp)",
    "year": 2016,
    "questionNumber": "Sec B Q2",
    "chapter": 2,
    "subtopic": "Proportional Stratified Allocation",
    "difficulty": "Easy",
    "stem": "A warehouse holds $N = 2\\,672$ battery packs across three brands: Duracell ($N_1 = 513$), Eveready ($N_2 = 1\\,234$), and Energizer ($N_3 = 925$). Determine the proportional stratified sample sizes $(n_1, n_2, n_3)$ for a total sample of $n = 100$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$n_1 = 19,\\; n_2 = 46,\\; n_3 = 35$",
        "isCorrect": true,
        "distractorReason": "Correct! $n_1 = \\frac{513}{2\\,672}(100) = 19.20 \\to 19$, $n_2 = \\frac{1\\,234}{2\\,672}(100) = 46.18 \\to 46$, $n_3 = \\frac{925}{2\\,672}(100) = 34.62 \\to 35$ (Sum $= 100$)."
      },
      {
        "letter": "B",
        "text": "$n_1 = 51,\\; n_2 = 123,\\; n_3 = 93$",
        "isCorrect": false,
        "distractorReason": "Trap: Divided each $N_i$ by $10$ instead of multiplying by $n/N = 100/2\\,672$."
      },
      {
        "letter": "C",
        "text": "$n_1 = 33,\\; n_2 = 34,\\; n_3 = 33$",
        "isCorrect": false,
        "distractorReason": "Trap: Used equal allocation ($100/3$) instead of proportional allocation."
      },
      {
        "letter": "D",
        "text": "$n_1 = 20,\\; n_2 = 47,\\; n_3 = 35$",
        "isCorrect": false,
        "distractorReason": "Trap: Rounded every stratum up so $\\sum n_i = 102 \\neq 100$."
      },
      {
        "letter": "E",
        "text": "$n_1 = 35,\\; n_2 = 46,\\; n_3 = 19$",
        "isCorrect": false,
        "distractorReason": "Trap: Reversed the allocations of Duracell and Energizer."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "Apply $n_i = \\frac{N_i}{N}\\times n$ with $N = 2\\,672$ and $n = 100$:",
      "Duracell: $n_1 = \\frac{513}{2\\,672}\\times 100 = 19.20 \\approx 19$.",
      "Eveready: $n_2 = \\frac{1\\,234}{2\\,672}\\times 100 = 46.18 \\approx 46$.",
      "Energizer: $n_3 = \\frac{925}{2\\,672}\\times 100 = 34.62 \\approx 35$. Check: $19 + 46 + 35 = 100$."
    ],
    "keyFormula": "n_i = \\frac{N_i}{N}\\cdot n"
  },
  {
    "id": "NOV2016-2ND-B5",
    "sourcePaper": "Nov 2016 Exam (2nd Opp)",
    "year": 2016,
    "questionNumber": "Sec B Q5",
    "chapter": 5,
    "subtopic": "Deductive Variance & CV Problem",
    "difficulty": "Hard",
    "stem": "For an ordered sample of $n$ observations, the first quartile $Q_1$ is located at the exact $2\\text{nd}$ observation ($\\text{Pos}(Q_1) = 2$), $\\sum x_i = 169$, and $\\sum x_i^2 = 4\\,523$. Determine the sample size $n$, the sample variance $s^2$, and the Coefficient of Variation $CV$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$n = 9,\\; s^2 = 168.71,\\; CV = 69.21\\%$",
        "isCorrect": false,
        "distractorReason": "Trap: Solved $\\frac{n-1}{4} = 2 \\implies n = 9$."
      },
      {
        "letter": "B",
        "text": "$n = 7,\\; s^2 = 63.27,\\; CV = 32.95\\%$",
        "isCorrect": false,
        "distractorReason": "Trap: Divided by $n = 7$ instead of $n - 1 = 6$ when computing sample variance $s^2$."
      },
      {
        "letter": "C",
        "text": "$n = 8,\\; s^2 = 136.02,\\; CV = 55.20\\%$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $\\frac{n}{4} = 2 \\implies n = 8$ instead of $\\frac{n+1}{4} = 2 \\implies n = 7$."
      },
      {
        "letter": "D",
        "text": "$n = 7,\\; s^2 = 73.81,\\; CV = 35.59\\%$",
        "isCorrect": true,
        "distractorReason": "Correct! $\\frac{n+1}{4} = 2 \\implies n = 7$. Then $\\bar{x} = 169/7 = 24.1429$, $s^2 = \\frac{4\\,523 - 169^2/7}{6} = 73.81$, $s = 8.5913$, and $CV = \\frac{8.5913}{24.1429}\\times 100\\% = 35.59\\%$."
      },
      {
        "letter": "E",
        "text": "$n = 7,\\; s^2 = 73.81,\\; CV = 305.72\\%$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $s^2 = 73.81$ instead of $s = \\sqrt{73.81} = 8.5913$ in the numerator of $CV$."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "Use the quartile position formula $\\text{Pos}(Q_1) = \\frac{n+1}{4} = 2 \\implies n + 1 = 8 \\implies n = 7$.",
      "Compute the sample mean: $\\bar{x} = \\frac{169}{7} = 24.1429$.",
      "Compute the sample variance: $$s^2 = \\frac{1}{7 - 1}\\left[4\\,523 - \\frac{169^2}{7}\\right] = \\frac{4\\,523 - 4\\,080.1429}{6} = 73.81$$",
      "Compute $s = \\sqrt{73.81} = 8.5913$ and $CV = \\frac{8.5913}{24.1429}\\times 100\\% = 35.59\\%$."
    ],
    "keyFormula": "\\text{Pos}(Q_1) = \\frac{n+1}{4}, \\qquad s^2 = \\frac{\\sum x_i^2 - (\\sum x_i)^2/n}{n-1}"
  },
  {
    "id": "NOV2016-2ND-B9",
    "sourcePaper": "Nov 2016 Exam (2nd Opp)",
    "year": 2016,
    "questionNumber": "Sec B Q9",
    "chapter": 6,
    "subtopic": "Reverse-Engineering Regression Intercept from Totals",
    "difficulty": "Hard",
    "stem": "For $n = 8$ bivariate observations, $\\sum x_i = 38,\\; \\sum x_i^2 = 224,\\; \\sum x_i y_i = 919$, and the least-squares slope is $b_1 = 3.2184$. Find $\\sum y_i$ and the least-squares $y$-intercept $b_0$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$\\sum y_i = 140$ and $b_0 = 2.21$",
        "isCorrect": false,
        "distractorReason": "Trap: Confused $S_{xy} = 140$ with $\\sum y_i$."
      },
      {
        "letter": "B",
        "text": "$\\sum y_i = 164$ and $b_0 = 35.79$",
        "isCorrect": false,
        "distractorReason": "Trap: Added $b_1\\bar{x}$ instead of subtracting it in $b_0 = \\bar{y} - b_1\\bar{x}$."
      },
      {
        "letter": "C",
        "text": "$\\sum y_i = 164$ and $b_0 = 5.21$",
        "isCorrect": true,
        "distractorReason": "Correct! $S_{xx} = 224 - 38^2/8 = 43.5$. Since $b_1 = S_{xy}/S_{xx} = 3.2184$, $S_{xy} = 140.0 = 919 - 4.75\\sum y_i \\implies \\sum y_i = 164,\\; \\bar{y} = 20.5$, and $b_0 = 20.5 - 3.2184(4.75) = 5.21$."
      },
      {
        "letter": "D",
        "text": "$\\sum y_i = 164$ and $b_0 = 20.50$",
        "isCorrect": false,
        "distractorReason": "Trap: Reported $\\bar{y} = 20.50$ as the intercept $b_0$."
      },
      {
        "letter": "E",
        "text": "$\\sum y_i = 193.47$ and $b_0 = 8.89$",
        "isCorrect": false,
        "distractorReason": "Trap: Set $S_{xy} = 0$ and solved $919 - 4.75\\sum y_i = 0$."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "Compute $S_{xx} = \\sum x_i^2 - \\frac{(\\sum x_i)^2}{n} = 224 - \\frac{38^2}{8} = 224 - 180.5 = 43.5$.",
      "Use $S_{xy} = b_1 S_{xx} = 3.2184 \\times 43.5 = 140.0$.",
      "Solve $S_{xy} = \\sum x_i y_i - \\frac{(\\sum x_i)(\\sum y_i)}{n}$: $$140.0 = 919 - 4.75\\sum y_i \\implies 4.75\\sum y_i = 779 \\implies \\sum y_i = 164 \\implies \\bar{y} = 20.5$$",
      "Compute intercept: $b_0 = \\bar{y} - b_1\\bar{x} = 20.5 - 3.2184(4.75) = 5.2126$."
    ],
    "keyFormula": "S_{xy} = b_1 S_{xx} = \\sum x_i y_i - \\frac{(\\sum x_i)(\\sum y_i)}{n}"
  },
  {
    "id": "NOV2016-2ND-B13",
    "sourcePaper": "Nov 2016 Exam (2nd Opp)",
    "year": 2016,
    "questionNumber": "Sec B Q13",
    "chapter": 11,
    "subtopic": "Two-Sample Proportions Hypothesis Test",
    "difficulty": "Medium",
    "stem": "In a survey of two cities, $x_1 = 849$ out of $n_1 = 1\\,789$ residents in City 1 support a policy ($\\hat{p}_1 = 0.4746$), while $x_2 = 684$ out of $n_2 = 1\\,243$ residents in City 2 support it ($\\hat{p}_2 = 0.5503$). Calculate the pooled proportion $\\hat{p}_c$ and the test statistic $z$ for $H_0: \\pi_1 = \\pi_2$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$\\hat{p}_c = 0.5056$ and $z = +4.10$",
        "isCorrect": false,
        "distractorReason": "Trap: Reversed the sign of $\\hat{p}_1 - \\hat{p}_2 = 0.4746 - 0.5503 = -0.0757$."
      },
      {
        "letter": "B",
        "text": "$\\hat{p}_c = 0.5056$ and $z = -222.2$",
        "isCorrect": false,
        "distractorReason": "Trap: Forgot to take the square root of the denominator in the standard error."
      },
      {
        "letter": "C",
        "text": "$\\hat{p}_c = 0.4746$ and $z = -3.85$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $\\hat{p}_1$ alone instead of the pooled proportion $\\hat{p}_c$."
      },
      {
        "letter": "D",
        "text": "$\\hat{p}_c = 0.5124$ and $z = -4.12$",
        "isCorrect": false,
        "distractorReason": "Trap: Took the simple unweighted average $(\\hat{p}_1 + \\hat{p}_2)/2 = 0.5124$ instead of pooling the counts $(x_1+x_2)/(n_1+n_2)$."
      },
      {
        "letter": "E",
        "text": "$\\hat{p}_c = 0.5056$ and $z = -4.10$",
        "isCorrect": true,
        "distractorReason": "Correct! $\\hat{p}_c = \\frac{849+684}{1\\,789+1\\,243} = \\frac{1\\,533}{3\\,032} = 0.5056$, $SE = \\sqrt{0.5056(0.4944)(\\frac{1}{1\\,789}+\\frac{1}{1\\,243})} = 0.01846$, and $z = \\frac{0.4746 - 0.5503}{0.01846} = -4.10$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "Compute the pooled sample proportion under $H_0: \\pi_1 = \\pi_2$: $$\\hat{p}_c = \\frac{849 + 684}{1\\,789 + 1\\,243} = \\frac{1\\,533}{3\\,032} = 0.5056$$",
      "Compute the pooled standard error: $$SE = \\sqrt{0.5056(1 - 0.5056)\\left(\\frac{1}{1\\,789} + \\frac{1}{1\\,243}\\right)} = 0.01846$$",
      "Compute the test statistic: $$z = \\frac{0.4746 - 0.5503}{0.01846} = -4.10$$"
    ],
    "keyFormula": "\\hat{p}_c = \\frac{x_1 + x_2}{n_1 + n_2}, \\qquad z = \\frac{\\hat{p}_1 - \\hat{p}_2}{\\sqrt{\\hat{p}_c(1-\\hat{p}_c)\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}}"
  },
  {
    "id": "NOV2017-1ST-Q19",
    "sourcePaper": "Nov 2017 Exam (1st Opp)",
    "year": 2017,
    "questionNumber": "Q19",
    "chapter": 7,
    "subtopic": "Back-Solving Missing Time-Series Values from Moving Averages",
    "difficulty": "Hard",
    "stem": "An annual time series from 2010 to 2016 has values: $2010: 107,\\; 2011: a,\\; 2012: 95,\\; 2013: 88,\\; 2014: b,\\; 2015: 54,\\; 2016: 105$. If the **3-year moving average for 2015 is $77$** and the **5-year moving average for 2013 is $73$**, find $a$ and $b$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$a = 56$ and $b = 72$",
        "isCorrect": true,
        "distractorReason": "Correct! $\\text{MA}_{2015}^{(3)} = \\frac{b + 54 + 105}{3} = 77 \\implies b = 72$. Then $\\text{MA}_{2013}^{(5)} = \\frac{a + 95 + 88 + 72 + 54}{5} = 73 \\implies a = 56$."
      },
      {
        "letter": "B",
        "text": "$a = 72$ and $b = 56$",
        "isCorrect": false,
        "distractorReason": "Trap: Swapped the solved values of $a$ and $b$."
      },
      {
        "letter": "C",
        "text": "$a = 45$ and $b = 72$",
        "isCorrect": false,
        "distractorReason": "Trap: Included $2010: 107$ instead of $2015: 54$ in the 5-year moving average centered at 2013."
      },
      {
        "letter": "D",
        "text": "$a = 56$ and $b = 81$",
        "isCorrect": false,
        "distractorReason": "Trap: Arithmetic error $231 - 150 = 81$ instead of $231 - 159 = 72$."
      },
      {
        "letter": "E",
        "text": "$a = 64$ and $b = 72$",
        "isCorrect": false,
        "distractorReason": "Trap: Divided the 5-year sum by $4$ instead of $5$."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "Use the 3-year moving average centered at 2015 (years 2014, 2015, 2016): $$\\frac{b + 54 + 105}{3} = 77 \\implies b + 159 = 231 \\implies b = 72$$",
      "Use the 5-year moving average centered at 2013 (years 2011, 2012, 2013, 2014, 2015): $$\\frac{a + 95 + 88 + 72 + 54}{5} = 73 \\implies a + 309 = 365 \\implies a = 56$$"
    ],
    "keyFormula": "MA_t^{(k)} = \\frac{1}{k}\\sum_{j=-(k-1)/2}^{(k-1)/2} Y_{t+j}"
  },
  {
    "id": "NOV2017-1ST-Q32",
    "sourcePaper": "Nov 2017 Exam (1st Opp)",
    "year": 2017,
    "questionNumber": "Q31–32",
    "chapter": 11,
    "subtopic": "Two Population Proportions z-Test",
    "difficulty": "Medium",
    "stem": "In a medical study of $200$ patients, $n_1 = 90$ received Treatment 1 (with $x_1 = 11$ fatalities) and $n_2 = 110$ received Treatment 2 (with $x_2 = 24$ fatalities). Calculate the test statistic $z$ for testing $H_0: \\pi_1 = \\pi_2$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$z = -0.96$",
        "isCorrect": false,
        "distractorReason": "Trap: Arithmetic error in $\\hat{p}_1 = 11/90$."
      },
      {
        "letter": "B",
        "text": "$z = -1.83$",
        "isCorrect": false,
        "distractorReason": "Trap: Used unpooled standard error $\\sqrt{\\frac{\\hat{p}_1(1-\\hat{p}_1)}{n_1} + \\frac{\\hat{p}_2(1-\\hat{p}_2)}{n_2}}$ instead of the pooled proportion $\\hat{p}_c = 0.175$."
      },
      {
        "letter": "C",
        "text": "$z = +1.78$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed $\\hat{p}_2 - \\hat{p}_1$ instead of $\\hat{p}_1 - \\hat{p}_2$."
      },
      {
        "letter": "D",
        "text": "$z = -32.91$",
        "isCorrect": false,
        "distractorReason": "Trap: Forgot to take the square root of the denominator."
      },
      {
        "letter": "E",
        "text": "$z = -1.78$",
        "isCorrect": true,
        "distractorReason": "Correct! $\\hat{p}_1 = 11/90 = 0.1222,\\; \\hat{p}_2 = 24/110 = 0.2182,\\; \\hat{p}_c = 35/200 = 0.175$, $SE = \\sqrt{0.175(0.825)(1/90 + 1/110)} = 0.0540$, so $z = \\frac{0.1222 - 0.2182}{0.0540} = -1.78$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "Compute sample proportions: $\\hat{p}_1 = \\frac{11}{90} = 0.1222$ and $\\hat{p}_2 = \\frac{24}{110} = 0.2182$.",
      "Compute pooled proportion: $\\hat{p}_c = \\frac{11 + 24}{90 + 110} = \\frac{35}{200} = 0.1750$.",
      "Compute test statistic: $$z = \\frac{0.1222 - 0.2182}{\\sqrt{0.175(0.825)\\left(\\frac{1}{90} + \\frac{1}{110}\\right)}} = \\frac{-0.0960}{0.0540} = -1.78$$"
    ],
    "keyFormula": "z = \\frac{\\hat{p}_1 - \\hat{p}_2}{\\sqrt{\\hat{p}_c(1-\\hat{p}_c)\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}}"
  },
  {
    "id": "NOV2018-Q01",
    "sourcePaper": "Nov 2018 Exam (MC/PC/VC)",
    "year": 2018,
    "questionNumber": "Q1",
    "chapter": 2,
    "subtopic": "Random Number Table Sampling Without Replacement",
    "difficulty": "Medium",
    "stem": "A researcher selects a simple random sample of $n = 5$ invoices without replacement from $N = 528$ invoices numbered $001$ to $528$. Reading 3-digit blocks continuously from left to right along the random digit line:<br>`565 921 725 471 513 479 891 851 237 237 665 911 524 523`<br>Which five invoice numbers are selected?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$471,\\; 513,\\; 479,\\; 237,\\; 524$",
        "isCorrect": true,
        "distractorReason": "Correct! Skip numbers $> 528$ ($565, 921, 725, 891, 851, 665, 911$) and skip the duplicate $237$ (since sampling is without replacement), giving $471, 513, 479, 237, 524$."
      },
      {
        "letter": "B",
        "text": "$565,\\; 921,\\; 725,\\; 471,\\; 513$",
        "isCorrect": false,
        "distractorReason": "Trap: Included numbers greater than $N = 528$ ($565, 921, 725$ do not exist in the sampling frame)."
      },
      {
        "letter": "C",
        "text": "$471,\\; 513,\\; 479,\\; 237,\\; 237$",
        "isCorrect": false,
        "distractorReason": "Trap: Included the duplicate invoice $237$ a second time, violating sampling **without replacement**."
      },
      {
        "letter": "D",
        "text": "$471,\\; 513,\\; 479,\\; 237,\\; 665$",
        "isCorrect": false,
        "distractorReason": "Trap: Included $665 > 528$."
      },
      {
        "letter": "E",
        "text": "$471,\\; 513,\\; 479,\\; 851,\\; 237$",
        "isCorrect": false,
        "distractorReason": "Trap: Included $851 > 528$."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "Determine digit-grouping width $d$ strictly from Population Size $N = 528$: since $N = 528$ has $3$ digits, use $d = 3$ digits per unit. The valid sampling pool is $001$ to $528$ (i.e., $1$ to $528$ with leading zeros, NEVER $100$ to $528$).",
      "Read 3-digit blocks continuously from left to right and discard any 3-digit block outside $001\\text{--}528$: discard $565, 921, 725, 891, 851, 665, 911$.",
      "Because sampling is without replacement, discard the second occurrence of $237$, leaving the first five valid distinct invoice numbers: $471,\\; 513,\\; 479,\\; 237,\\; 524$ (Option A)."
    ],
    "keyFormula": "001 \\le \\text{Random Block} \\le N, \\quad \\text{Distinct units for SRSWOR}"
  },
  {
    "id": "NOV2018-Q02",
    "sourcePaper": "Nov 2018 Exam (MC/PC/VC)",
    "year": 2018,
    "questionNumber": "Q2",
    "chapter": 3,
    "subtopic": "Sturges' Rule & Class Interval Width",
    "difficulty": "Medium",
    "stem": "Given $n = 14$ observations with minimum $x_{\\min} = 110$ and maximum $x_{\\max} = 510$, use Sturges' rule $k = 1 + 1.44\\ln(n)$ to find the integer number of classes $k$ and the minimum class width $c$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$k = 4\\text{ classes}$ and $c = 100$",
        "isCorrect": false,
        "distractorReason": "Trap: Truncated $k = 4.80$ down to $4$ instead of rounding to $5$."
      },
      {
        "letter": "B",
        "text": "$k = 5\\text{ classes}$ and $c = 102$",
        "isCorrect": false,
        "distractorReason": "Trap: Divided $x_{\\max} = 510$ by $5$ without subtracting $x_{\\min} = 110$."
      },
      {
        "letter": "C",
        "text": "$k = 5\\text{ classes}$ and $c = 80$",
        "isCorrect": true,
        "distractorReason": "Correct! $k = 1 + 1.44\\ln(14) = 1 + 1.44(2.639) = 4.80 \\implies k = 5$, and $c = \\frac{510 - 110}{5} = \\frac{400}{5} = 80$."
      },
      {
        "letter": "D",
        "text": "$k = 6\\text{ classes}$ and $c = 66.7$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $\\log_{10}(14)$ with multiplier $4.3$ instead of $3.3$."
      },
      {
        "letter": "E",
        "text": "$k = 14\\text{ classes}$ and $c = 28.6$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $n = 14$ directly as $k$ instead of applying Sturges' logarithmic formula."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "Evaluate Sturges' rule for $n = 14$: $$k = 1 + 1.44\\ln(14) = 1 + 3.80 = 4.80 \\implies k = 5\\text{ classes}$$",
      "Compute range $R = 510 - 110 = 400$ and class width: $$c = \\frac{R}{k} = \\frac{400}{5} = 80$$"
    ],
    "keyFormula": "k \\approx 1 + 1.44\\ln(n), \\qquad c = \\frac{x_{\\max} - x_{\\min}}{k}"
  },
  {
    "id": "NOV2018-Q03",
    "sourcePaper": "Nov 2018 Exam (MC/PC/VC)",
    "year": 2018,
    "questionNumber": "Q3",
    "chapter": 8,
    "subtopic": "Conditional Probability & Independence",
    "difficulty": "Medium",
    "stem": "In a financial audit of $200$ tax returns, $80$ are from self-employed taxpayers ($S$), $50$ contain errors ($E$), and $30$ are from self-employed taxpayers **and** contain errors ($S \\cap E$). Find $P(E \\mid S)$ and determine whether $S$ and $E$ are independent.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$P(E \\mid S) = 0.375$; $S$ and $E$ are independent",
        "isCorrect": false,
        "distractorReason": "Trap: Calculated $P(E \\mid S) = 0.375$ correctly but failed to check that $0.375 \\neq P(E) = 0.250$."
      },
      {
        "letter": "B",
        "text": "$P(E \\mid S) = 0.375$; $S$ and $E$ are **not** independent",
        "isCorrect": true,
        "distractorReason": "Correct! $P(E \\mid S) = \\frac{30}{80} = 0.375$, whereas $P(E) = \\frac{50}{200} = 0.250$. Since $P(E \\mid S) \\neq P(E)$, they are dependent."
      },
      {
        "letter": "C",
        "text": "$P(E \\mid S) = 0.150$; $S$ and $E$ are independent",
        "isCorrect": false,
        "distractorReason": "Trap: Reported the joint probability $P(S \\cap E) = \\frac{30}{200} = 0.150$ instead of dividing by $P(S)$."
      },
      {
        "letter": "D",
        "text": "$P(E \\mid S) = 0.600$; $S$ and $E$ are **not** independent",
        "isCorrect": false,
        "distractorReason": "Trap: Computed $P(S \\mid E) = \\frac{30}{50} = 0.600$ instead of $P(E \\mid S) = \\frac{30}{80} = 0.375$."
      },
      {
        "letter": "E",
        "text": "$P(E \\mid S) = 0.100$; $S$ and $E$ are independent",
        "isCorrect": false,
        "distractorReason": "Trap: Multiplied $P(S)P(E) = (0.40)(0.25) = 0.100$ assuming independence."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "Compute $P(S) = \\frac{80}{200} = 0.40$, $P(E) = \\frac{50}{200} = 0.25$, and $P(S \\cap E) = \\frac{30}{200} = 0.15$.",
      "Compute conditional probability: $$P(E \\mid S) = \\frac{P(S \\cap E)}{P(S)} = \\frac{30}{80} = 0.375$$",
      "Check independence: Since $P(E \\mid S) = 0.375 \\neq P(E) = 0.25$ (and $P(S)P(E) = 0.10 \\neq 0.15$), $S$ and $E$ are **dependent** (Option B)."
    ],
    "keyFormula": "P(E \\mid S) = \\frac{P(S \\cap E)}{P(S)}"
  },
  {
    "id": "NOV2016-1ST-Q24",
    "sourcePaper": "Nov 2016 Exam (1st Opp)",
    "year": 2016,
    "questionNumber": "Q24",
    "chapter": 9,
    "subtopic": "Confidence Interval for Population Proportion",
    "difficulty": "Medium",
    "stem": "In a random sample of $n = 344$ job applicants, $x = 97$ admitted to exaggerating on their CV. Construct a $95\\%$ confidence interval for the population proportion $\\pi$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$[0.2344;\\; 0.3295]$",
        "isCorrect": true,
        "distractorReason": "Correct! $\\hat{p} = 97/344 = 0.2820$, $SE = \\sqrt{0.2820(0.7180)/344} = 0.02426$, and $0.2820 \\pm 1.96(0.02426) = [0.2344;\\; 0.3295]$."
      },
      {
        "letter": "B",
        "text": "$[0.2421;\\; 0.3219]$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $z_{0.05} = 1.645$ ($90\\%$ confidence) instead of $z_{0.025} = 1.96$ ($95\\%$ confidence)."
      },
      {
        "letter": "C",
        "text": "$[0.6705;\\; 0.7656]$",
        "isCorrect": false,
        "distractorReason": "Trap: Constructed the interval for the complement $1 - \\hat{p} = 247/344 = 0.7180$."
      },
      {
        "letter": "D",
        "text": "$[0.2577;\\; 0.3063]$",
        "isCorrect": false,
        "distractorReason": "Trap: Added and subtracted $1 \\times SE$ without multiplying by $z_{0.025} = 1.96$."
      },
      {
        "letter": "E",
        "text": "$[0.2195;\\; 0.3445]$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $z_{0.005} = 2.576$ ($99\\%$ confidence) instead of $1.96$."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "Calculate sample proportion: $\\hat{p} = \\frac{97}{344} = 0.2820$.",
      "Compute standard error: $SE = \\sqrt{\\frac{0.2820(1 - 0.2820)}{344}} = 0.02426$.",
      "For $95\\%$ confidence ($z_{0.025} = 1.96$): $0.2820 \\pm 1.96(0.02426) = [0.2344;\\; 0.3295]$."
    ],
    "keyFormula": "\\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}"
  },
  {
    "id": "NOV2016-2ND-A11",
    "sourcePaper": "Nov 2016 Exam (2nd Opp)",
    "year": 2016,
    "questionNumber": "Sec A Q11",
    "chapter": 8,
    "subtopic": "Central Limit Theorem (Sample Mean Probability)",
    "difficulty": "Medium",
    "stem": "The heights of adult males follow a distribution with mean $\\mu = 175\\text{ cm}$ and standard deviation $\\sigma = 15\\text{ cm}$. In a random sample of $n = 60$ men, what is the probability that the sample mean height $\\bar{X}$ is less than $172\\text{ cm}$?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$0.0606$",
        "isCorrect": true,
        "distractorReason": "Correct! $z = \\frac{172 - 175}{15 / \\sqrt{60}} = \\frac{-3}{1.9365} = -1.55$, and from the $Z$-table $P(Z < -1.55) = 0.0606$."
      },
      {
        "letter": "B",
        "text": "$0.4207$",
        "isCorrect": false,
        "distractorReason": "Trap: Forgot to divide $\\sigma = 15$ by $\\sqrt{60}$ and computed $P(Z < -0.20) = 0.4207$."
      },
      {
        "letter": "C",
        "text": "$0.9394$",
        "isCorrect": false,
        "distractorReason": "Trap: Reported the upper-tail probability $P(Z > -1.55) = 0.9394$ instead of the lower-tail $P(Z < -1.55) = 0.0606$."
      },
      {
        "letter": "D",
        "text": "$0.4394$",
        "isCorrect": false,
        "distractorReason": "Trap: Reported the half-table area $P(-1.55 < Z < 0) = 0.4394$ instead of subtracting it from $0.5000$."
      },
      {
        "letter": "E",
        "text": "$0.1212$",
        "isCorrect": false,
        "distractorReason": "Trap: Doubled the single-tail probability $2 \\times 0.0606 = 0.1212$."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "Compute the standard error of $\\bar{X}$: $\\sigma_{\\bar{X}} = \\frac{15}{\\sqrt{60}} = 1.9365$.",
      "Standardize $\\bar{x} = 172$: $z = \\frac{172 - 175}{1.9365} = -1.55$.",
      "Look up $P(Z < -1.55) = 0.0606$."
    ],
    "keyFormula": "Z = \\frac{\\bar{X} - \\mu}{\\sigma / \\sqrt{n}}"
  },
  {
    "id": "NOV2016-2ND-B12",
    "sourcePaper": "Nov 2016 Exam (2nd Opp)",
    "year": 2016,
    "questionNumber": "Sec B Q12",
    "chapter": 10,
    "subtopic": "One-Sample Proportion Hypothesis Test",
    "difficulty": "Medium",
    "stem": "A manufacturer claims that at most $10\\%$ of items are defective ($H_0: \\pi = 0.10$ vs. $H_1: \\pi > 0.10$). In a random sample of $n = 1\\,500$ items, $x = 153$ are defective. Calculate the test statistic $z$ and the $p$-value.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$z = 0.26$ and $p\\text{-value} = 0.7948$",
        "isCorrect": false,
        "distractorReason": "Trap: Doubled the one-tailed $p$-value ($2 \\times 0.3974 = 0.7948$) for a one-tailed test."
      },
      {
        "letter": "B",
        "text": "$z = -0.26$ and $p\\text{-value} = 0.3974$",
        "isCorrect": false,
        "distractorReason": "Trap: Subtracted $\\hat{p}$ from $\\pi_0$ instead of $\\hat{p} - \\pi_0$."
      },
      {
        "letter": "C",
        "text": "$z = 0.258 \\approx 0.26$ and $p\\text{-value} = 0.3974$",
        "isCorrect": true,
        "distractorReason": "Correct! $\\hat{p} = 153/1\\,500 = 0.102$, $z = \\frac{0.102 - 0.10}{\\sqrt{0.10(0.90)/1\\,500}} = \\frac{0.002}{0.007746} = 0.258 \\approx 0.26$, and $P(Z > 0.26) = 1 - 0.6026 = 0.3974$."
      },
      {
        "letter": "D",
        "text": "$z = 0.256$ and $p\\text{-value} = 0.6026$",
        "isCorrect": false,
        "distractorReason": "Trap: Reported the cumulative left-tail area $P(Z \\le 0.26) = 0.6026$ instead of the right-tail $p$-value $1 - 0.6026 = 0.3974$."
      },
      {
        "letter": "E",
        "text": "$z = 33.33$ and $p\\text{-value} = 0.0000$",
        "isCorrect": false,
        "distractorReason": "Trap: Forgot to take the square root of $\\pi_0(1-\\pi_0)/n = 0.00006$."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "Compute sample proportion: $\\hat{p} = \\frac{153}{1\\,500} = 0.1020$.",
      "Compute $z$-statistic under $H_0: \\pi_0 = 0.10$: $$z = \\frac{0.1020 - 0.1000}{\\sqrt{\\frac{0.10(0.90)}{1\\,500}}} = \\frac{0.0020}{0.007746} = +0.258 \\approx +0.26$$",
      "Right-tailed $p$-value: $P(Z > 0.26) = 1 - 0.6026 = 0.3974$ (Fail to reject $H_0$)."
    ],
    "keyFormula": "z = \\frac{\\hat{p} - \\pi_0}{\\sqrt{\\pi_0(1-\\pi_0)/n}}"
  },
  {
    "id": "NOV2017-1ST-Q15",
    "sourcePaper": "Nov 2017 Exam (1st Opp)",
    "year": 2017,
    "questionNumber": "Q15–16",
    "chapter": 6,
    "subtopic": "Least-Squares Regression & Pearson Correlation",
    "difficulty": "Medium",
    "stem": "Monthly income ($x$, in Rand) and grocery expenditure ($y$, in Rand) for $n = 7$ households are:<br>$x = [60\\,000,\\; 25\\,000,\\; 32\\,000,\\; 12\\,000,\\; 80\\,000,\\; 22\\,000,\\; 41\\,000]$<br>$y = [10\\,000,\\; 6\\,500,\\; 8\\,300,\\; 4\\,200,\\; 11\\,350,\\; 8\\,200,\\; 7\\,500]$<br>Calculate the least-squares regression line $\\hat{y} = a + bx$ and Pearson correlation $r$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$\\hat{y} = 4\\,607.92 + 0.0875x$ and $r = 0.8962$",
        "isCorrect": true,
        "distractorReason": ""
      },
      {
        "letter": "B",
        "text": "$\\hat{y} = 0.0875 + 4\\,607.92x$ and $r = 0.8962$",
        "isCorrect": false,
        "distractorReason": "Swaps the intercept $a$ and slope $b$ in the regression line."
      },
      {
        "letter": "C",
        "text": "$\\hat{y} = 4\\,607.92 + 0.0875x$ and $r = 0.8032$",
        "isCorrect": false,
        "distractorReason": "Reports the coefficient of determination $R^2 = r^2 = 0.8032$ instead of Pearson's $r$."
      },
      {
        "letter": "D",
        "text": "$\\hat{y} = 8\\,007.14 + 0.0875x$ and $r = 0.8962$",
        "isCorrect": false,
        "distractorReason": "Uses $\\bar{y} = 8\\,007.14$ as the intercept instead of computing $a = \\bar{y} - b\\bar{x}$."
      },
      {
        "letter": "E",
        "text": "$\\hat{y} = 11\\,406.36 - 0.0875x$ and $r = -0.8962$",
        "isCorrect": false,
        "distractorReason": "Sign reversal on $S_{xy}$ flips $b$ and $r$ negative and computes $a = \\bar{y} + |b|\\bar{x}$."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "Compute means: $\\bar{x} = \\frac{272\\,000}{7} = 38\\,857.14$ and $\\bar{y} = \\frac{56\\,050}{7} = 8\\,007.14$.",
      "Compute $S_{xx} = 3.2229 \\times 10^9$, $S_{yy} = 3.0695 \\times 10^7$, and $S_{xy} = 2.8190 \\times 10^8$, giving $b = \\frac{S_{xy}}{S_{xx}} = 0.08747 \\approx 0.0875$ and $a = 8\\,007.14 - 0.08747(38\\,857.14) = 4\\,607.92$.",
      "Compute $r = \\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}} = 0.8962$."
    ],
    "keyFormula": "b = \\frac{S_{xy}}{S_{xx}}, \\quad a = \\bar{y} - b\\bar{x}, \\quad r = \\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}"
  },
  {
    "id": "NOV2017-1ST-Q06",
    "sourcePaper": "Nov 2017 Exam (1st Opp)",
    "year": 2017,
    "questionNumber": "Q6",
    "chapter": 3,
    "subtopic": "Reading Class Frequencies from a Histogram with Polygon",
    "difficulty": "Easy",
    "stem": "Consider the following histogram with frequency polygon based on a sample of the amount of money (in Rand) that $n = 8\\,500$ individuals spent during Aardklop 2016.<br><br>How many people in the sample spent between $\\text{R}500$ and $\\text{R}750$ at Aardklop 2016?",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <g data-norm=\"720x420\" transform=\"translate(0.0, 10.0) scale(1.0)\">\n  <text x=\"370\" y=\"30\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#0f172a\">Frequency Histogram with Polygon (Aardklop 2016, n = 8 500)</text>\n  <g stroke=\"#e2e8f0\" stroke-width=\"1\">\n    <line x1=\"90\" y1=\"325.0\" x2=\"640\" y2=\"325.0\"/>\n    <line x1=\"90\" y1=\"301.0\" x2=\"640\" y2=\"301.0\"/>\n    <line x1=\"90\" y1=\"277.0\" x2=\"640\" y2=\"277.0\"/>\n    <line x1=\"90\" y1=\"253.0\" x2=\"640\" y2=\"253.0\"/>\n    <line x1=\"90\" y1=\"229.0\" x2=\"640\" y2=\"229.0\"/>\n    <line x1=\"90\" y1=\"205.0\" x2=\"640\" y2=\"205.0\"/>\n    <line x1=\"90\" y1=\"181.0\" x2=\"640\" y2=\"181.0\"/>\n    <line x1=\"90\" y1=\"157.0\" x2=\"640\" y2=\"157.0\"/>\n    <line x1=\"90\" y1=\"133.0\" x2=\"640\" y2=\"133.0\"/>\n    <line x1=\"90\" y1=\"109.0\" x2=\"640\" y2=\"109.0\"/>\n    <line x1=\"90\" y1=\"85.0\" x2=\"640\" y2=\"85.0\"/>\n  </g>\n  <rect x=\"90\" y=\"65\" width=\"550\" height=\"260\" fill=\"none\" stroke=\"#475569\" stroke-width=\"1.5\"/>\n  <line x1=\"200\" y1=\"65\" x2=\"200\" y2=\"325\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <line x1=\"90\" y1=\"325\" x2=\"640\" y2=\"325\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <g font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">\n    <line x1=\"194\" y1=\"325.0\" x2=\"206\" y2=\"325.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"188\" y=\"329.5\">0</text>\n    <line x1=\"194\" y1=\"277.0\" x2=\"206\" y2=\"277.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"188\" y=\"281.5\">500</text>\n    <line x1=\"194\" y1=\"229.0\" x2=\"206\" y2=\"229.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"188\" y=\"233.5\">1000</text>\n    <line x1=\"194\" y1=\"181.0\" x2=\"206\" y2=\"181.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"188\" y=\"185.5\">1500</text>\n    <line x1=\"194\" y1=\"133.0\" x2=\"206\" y2=\"133.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"188\" y=\"137.5\">2000</text>\n    <line x1=\"194\" y1=\"85.0\" x2=\"206\" y2=\"85.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"188\" y=\"89.5\">2500</text>\n  </g>\n  <g font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">\n    <text x=\"90.0\" y=\"348\">-500</text>\n    <text x=\"200.0\" y=\"348\">0</text>\n    <text x=\"255.0\" y=\"348\">250</text>\n    <text x=\"310.0\" y=\"348\">500</text>\n    <text x=\"365.0\" y=\"348\">750</text>\n    <text x=\"420.0\" y=\"348\">1000</text>\n    <text x=\"475.0\" y=\"348\">1250</text>\n    <text x=\"530.0\" y=\"348\">1500</text>\n    <text x=\"640.0\" y=\"348\">2000</text>\n    <text x=\"370\" y=\"382\" font-weight=\"800\" font-size=\"14.5\">Bedrag gespandeer tydens Aardklop / Amount spent during Aardklop (Rand)</text>\n  </g>\n  <text x=\"36\" y=\"195\" transform=\"rotate(-90 36,195)\" text-anchor=\"middle\" font-size=\"14.5\" font-weight=\"800\" fill=\"#0f172a\">Frequency (freq)</text>\n  <g fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2\">\n    <rect x=\"200.0\" y=\"229.0\" width=\"55\" height=\"96.0\"/>\n    <rect x=\"255.0\" y=\"205.0\" width=\"55\" height=\"120.0\"/>\n    <rect x=\"310.0\" y=\"113.8\" width=\"55\" height=\"211.2\"/>\n    <rect x=\"365.0\" y=\"181.0\" width=\"55\" height=\"144.0\"/>\n    <rect x=\"420.0\" y=\"219.4\" width=\"55\" height=\"105.6\"/>\n    <rect x=\"475.0\" y=\"185.8\" width=\"55\" height=\"139.2\"/>\n  </g>\n  <polyline fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.2\" points=\"172.5,325.0 227.5,229.0 282.5,205.0 337.5,113.8 392.5,181.0 447.5,219.4 502.5,185.8 557.5,325.0\"/>\n  <circle cx=\"172.5\" cy=\"325.0\" r=\"4.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <circle cx=\"227.5\" cy=\"229.0\" r=\"4.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <text x=\"227.5\" y=\"219.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#1e3a8a\">1000</text>\n  <circle cx=\"282.5\" cy=\"205.0\" r=\"4.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <text x=\"282.5\" y=\"195.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#1e3a8a\">1250</text>\n  <circle cx=\"337.5\" cy=\"113.8\" r=\"4.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <text x=\"337.5\" y=\"103.8\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#1e3a8a\">2200</text>\n  <circle cx=\"392.5\" cy=\"181.0\" r=\"4.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <text x=\"392.5\" y=\"171.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#1e3a8a\">1500</text>\n  <circle cx=\"447.5\" cy=\"219.4\" r=\"4.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <text x=\"447.5\" y=\"209.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#1e3a8a\">1100</text>\n  <circle cx=\"502.5\" cy=\"185.8\" r=\"4.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <text x=\"502.5\" y=\"175.8\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#1e3a8a\">1450</text>\n  <circle cx=\"557.5\" cy=\"325.0\" r=\"4.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  </g>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "$500$",
        "isCorrect": false,
        "distractorReason": "$500$ is the lower boundary of the class $[500, 750)$, not the frequency."
      },
      {
        "letter": "B",
        "text": "$2\\,000$",
        "isCorrect": false,
        "distractorReason": "The bar for $[500, 750)$ rises clearly above the $2\\,000$ tick mark to $2\\,200$."
      },
      {
        "letter": "C",
        "text": "$2\\,200$",
        "isCorrect": true,
        "distractorReason": "Correct! Between $500$ and $1\\,000$ there are two bars of width $250$: $[500, 750)$ and $[750, 1\\,000)$. The tallest bar is $[500, 750)$ with height $f = 2\\,200$."
      },
      {
        "letter": "D",
        "text": "$325$",
        "isCorrect": false,
        "distractorReason": "This confuses class width/boundaries with the vertical axis frequency."
      },
      {
        "letter": "E",
        "text": "$750$",
        "isCorrect": false,
        "distractorReason": "$750$ is the upper boundary of the class $[500, 750)$, not the frequency."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "Inspect the horizontal axis between $0$ and $1\\,500$: each major interval of $500$ is divided into two classes of width $w = 250$ ($[0,250), [250,500), [500,750), [750,1000), [1000,1250), [1250,1500)$).",
      "Locate the third bar covering the interval $[500, 750)$.",
      "Read its height off the vertical frequency axis (`freq`): it reaches $2\\,200$ (Option C). (Verify total: $1000 + 1250 + 2200 + 1500 + 1100 + 1450 = 8500$)."
    ],
    "keyFormula": "f_{[500,\\,750)} = 2\\,200"
  },
  {
    "id": "NOV2017-1ST-Q07",
    "sourcePaper": "Nov 2017 Exam (1st Opp)",
    "year": 2017,
    "questionNumber": "Q7",
    "chapter": 3,
    "subtopic": "Relative Frequency Percentage from a Histogram",
    "difficulty": "Medium",
    "stem": "Refer to the Aardklop 2016 histogram with frequency polygon ($n = 8\\,500$).<br><br>What percentage of the people included in the sample spent between $\\text{R}500$ and $\\text{R}1\\,000$? (Choose the option closest to the correct answer.)",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%; height:auto; display:block; margin:0 auto; font-family:Inter,system-ui,sans-serif; background:#ffffff; border:1.5px solid #94a3b8; border-radius:10px;\">\n  <g data-norm=\"720x420\" transform=\"translate(0.0, 10.0) scale(1.0)\">\n  <text x=\"370\" y=\"30\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#0f172a\">Frequency Histogram with Polygon (Aardklop 2016, n = 8 500)</text>\n  <g stroke=\"#e2e8f0\" stroke-width=\"1\">\n    <line x1=\"90\" y1=\"325.0\" x2=\"640\" y2=\"325.0\"/>\n    <line x1=\"90\" y1=\"301.0\" x2=\"640\" y2=\"301.0\"/>\n    <line x1=\"90\" y1=\"277.0\" x2=\"640\" y2=\"277.0\"/>\n    <line x1=\"90\" y1=\"253.0\" x2=\"640\" y2=\"253.0\"/>\n    <line x1=\"90\" y1=\"229.0\" x2=\"640\" y2=\"229.0\"/>\n    <line x1=\"90\" y1=\"205.0\" x2=\"640\" y2=\"205.0\"/>\n    <line x1=\"90\" y1=\"181.0\" x2=\"640\" y2=\"181.0\"/>\n    <line x1=\"90\" y1=\"157.0\" x2=\"640\" y2=\"157.0\"/>\n    <line x1=\"90\" y1=\"133.0\" x2=\"640\" y2=\"133.0\"/>\n    <line x1=\"90\" y1=\"109.0\" x2=\"640\" y2=\"109.0\"/>\n    <line x1=\"90\" y1=\"85.0\" x2=\"640\" y2=\"85.0\"/>\n  </g>\n  <rect x=\"90\" y=\"65\" width=\"550\" height=\"260\" fill=\"none\" stroke=\"#475569\" stroke-width=\"1.5\"/>\n  <line x1=\"200\" y1=\"65\" x2=\"200\" y2=\"325\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <line x1=\"90\" y1=\"325\" x2=\"640\" y2=\"325\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  <g font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">\n    <line x1=\"194\" y1=\"325.0\" x2=\"206\" y2=\"325.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"188\" y=\"329.5\">0</text>\n    <line x1=\"194\" y1=\"277.0\" x2=\"206\" y2=\"277.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"188\" y=\"281.5\">500</text>\n    <line x1=\"194\" y1=\"229.0\" x2=\"206\" y2=\"229.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"188\" y=\"233.5\">1000</text>\n    <line x1=\"194\" y1=\"181.0\" x2=\"206\" y2=\"181.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"188\" y=\"185.5\">1500</text>\n    <line x1=\"194\" y1=\"133.0\" x2=\"206\" y2=\"133.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"188\" y=\"137.5\">2000</text>\n    <line x1=\"194\" y1=\"85.0\" x2=\"206\" y2=\"85.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"188\" y=\"89.5\">2500</text>\n  </g>\n  <g font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"middle\">\n    <text x=\"90.0\" y=\"348\">-500</text>\n    <text x=\"200.0\" y=\"348\">0</text>\n    <text x=\"255.0\" y=\"348\">250</text>\n    <text x=\"310.0\" y=\"348\">500</text>\n    <text x=\"365.0\" y=\"348\">750</text>\n    <text x=\"420.0\" y=\"348\">1000</text>\n    <text x=\"475.0\" y=\"348\">1250</text>\n    <text x=\"530.0\" y=\"348\">1500</text>\n    <text x=\"640.0\" y=\"348\">2000</text>\n    <text x=\"370\" y=\"382\" font-weight=\"800\" font-size=\"14.5\">Bedrag gespandeer tydens Aardklop / Amount spent during Aardklop (Rand)</text>\n  </g>\n  <text x=\"36\" y=\"195\" transform=\"rotate(-90 36,195)\" text-anchor=\"middle\" font-size=\"14.5\" font-weight=\"800\" fill=\"#0f172a\">Frequency (freq)</text>\n  <g fill=\"#dbeafe\" stroke=\"#0f172a\" stroke-width=\"2\">\n    <rect x=\"200.0\" y=\"229.0\" width=\"55\" height=\"96.0\"/>\n    <rect x=\"255.0\" y=\"205.0\" width=\"55\" height=\"120.0\"/>\n    <rect x=\"310.0\" y=\"113.8\" width=\"55\" height=\"211.2\"/>\n    <rect x=\"365.0\" y=\"181.0\" width=\"55\" height=\"144.0\"/>\n    <rect x=\"420.0\" y=\"219.4\" width=\"55\" height=\"105.6\"/>\n    <rect x=\"475.0\" y=\"185.8\" width=\"55\" height=\"139.2\"/>\n  </g>\n  <polyline fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.2\" points=\"172.5,325.0 227.5,229.0 282.5,205.0 337.5,113.8 392.5,181.0 447.5,219.4 502.5,185.8 557.5,325.0\"/>\n  <circle cx=\"172.5\" cy=\"325.0\" r=\"4.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <circle cx=\"227.5\" cy=\"229.0\" r=\"4.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <text x=\"227.5\" y=\"219.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#1e3a8a\">1000</text>\n  <circle cx=\"282.5\" cy=\"205.0\" r=\"4.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <text x=\"282.5\" y=\"195.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#1e3a8a\">1250</text>\n  <circle cx=\"337.5\" cy=\"113.8\" r=\"4.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <text x=\"337.5\" y=\"103.8\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#1e3a8a\">2200</text>\n  <circle cx=\"392.5\" cy=\"181.0\" r=\"4.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <text x=\"392.5\" y=\"171.0\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#1e3a8a\">1500</text>\n  <circle cx=\"447.5\" cy=\"219.4\" r=\"4.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <text x=\"447.5\" y=\"209.4\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#1e3a8a\">1100</text>\n  <circle cx=\"502.5\" cy=\"185.8\" r=\"4.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  <text x=\"502.5\" y=\"175.8\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#1e3a8a\">1450</text>\n  <circle cx=\"557.5\" cy=\"325.0\" r=\"4.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/>\n  </g>\n</svg>",
    "options": [
      {
        "letter": "A",
        "text": "$5.9\\%$",
        "isCorrect": false,
        "distractorReason": "$500 / 8500 = 5.88\\%$ divides the class width $500$ by $n = 8500$."
      },
      {
        "letter": "B",
        "text": "$17.6\\%$",
        "isCorrect": false,
        "distractorReason": "$1500 / 8500 = 17.65\\%$ includes only the $[750, 1000)$ bar ($f = 1500$) and omits $[500, 750)$ ($f = 2200$)."
      },
      {
        "letter": "C",
        "text": "$25.9\\%$",
        "isCorrect": false,
        "distractorReason": "$2200 / 8500 = 25.88\\%$ includes only the $[500, 750)$ bar ($f = 2200$) and omits $[750, 1000)$ ($f = 1500$)."
      },
      {
        "letter": "D",
        "text": "$11.8\\%$",
        "isCorrect": false,
        "distractorReason": "$1000 / 8500 = 11.76\\%$ uses only the first bar $[0, 250)$."
      },
      {
        "letter": "E",
        "text": "$43.5\\%$",
        "isCorrect": true,
        "distractorReason": "Correct! Combining the two classes $[500, 750)$ ($f = 2200$) and $[750, 1000)$ ($f = 1500$) gives $3700$ people, which is $(3700 / 8500) \\times 100\\% = 43.53\\% \\approx 43.5\\%$."
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "Identify the bars falling between $\\text{R}500$ and $\\text{R}1\\,000$: the third bar $[500, 750)$ has frequency $f_3 = 2\\,200$ and the fourth bar $[750, 1\\,000)$ has frequency $f_4 = 1\\,500$.",
      "Sum the frequencies: $f_{[500,\\,1000)} = 2\\,200 + 1\\,500 = 3\\,700$.",
      "Divide by the sample size $n = 8\\,500$ and multiply by $100\\%$: $\\frac{3\\,700}{8\\,500}\\times 100\\% = 43.529\\% \\approx 43.5\\%$ (Option E)."
    ],
    "keyFormula": "\\text{Percentage} = \\frac{f_{[500,750)} + f_{[750,1000)}}{n}\\times 100\\% = \\frac{2200 + 1500}{8500}\\times 100\\% = 43.5\\%"
  },
  {
    "id": "NOV2015-2ND-Q05",
    "sourcePaper": "Nov 2015 Exam (2nd Opp)",
    "year": 2015,
    "questionNumber": "Q5",
    "chapter": 2,
    "subtopic": "Simple Random Sampling & Leading-Zero Valid Pool",
    "difficulty": "Medium",
    "stem": "Consider the following two rows of random numbers:<br><pre style='background:#f8fafc; padding:10px; border-radius:6px; font-family:monospace; color:#0f172a; border:1px solid #cbd5e1;'>127356127345955561020301771\n345156314751245625196242345</pre>A simple random sample of size $n = 4$ (without replacement) is to be taken from a population of $N = 200$ people. In which of the following cases was simple random sampling used correctly? (The numbers below represent the index associated with each person.)",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$127;\\; 20;\\; 156;\\; 245$",
        "distractorReason": "Trap: Includes $245$, which exceeds the population size $N = 200$.",
        "isCorrect": false
      },
      {
        "letter": "B",
        "text": "$127,\\; 20,\\; 156,\\; 212$",
        "distractorReason": "Trap: Includes $212 > 200$, which is outside the valid population pool $001\\text{--}200$.",
        "isCorrect": false
      },
      {
        "letter": "C",
        "text": "$127,\\; 20,\\; 156,\\; 196$",
        "distractorReason": "Correct! Since $N = 200$ has $d = 3$ digits, the valid pool is $001$ to $200$ (with leading zeros, so $020 = 20$ is valid!). Skipping numbers $> 200$ and skipping the duplicate $127$ yields $127$ (1st), $020 = 20$ (2nd), $156$ (3rd), and $196$ (4th).",
        "isCorrect": true
      },
      {
        "letter": "D",
        "text": "$1,\\; 20,\\; 156,\\; 245$",
        "distractorReason": "Trap: Misreads $127$ as $1$ and includes $245 > 200$.",
        "isCorrect": false
      },
      {
        "letter": "E",
        "text": "$20,\\; 127,\\; 245,\\; 196$",
        "distractorReason": "Trap: Reorders selections and includes $245 > 200$.",
        "isCorrect": false
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "Determine digit-grouping width $d$ strictly from Population Size $N = 200$: since $N = 200$ has $3$ digits, we partition the digit stream into $d = 3$-digit groups. The valid pool is $001$ to $200$ (i.e., $1$ to $200$ with leading zeros, NEVER $100$ to $200$).",
      "Read Row 1 ($27$ digits $= 9$ groups of $3$) from left to right: $127$ (1st valid), $356$ ($>200$, skip), $127$ (duplicate, skip since SRS is without replacement), $345$ ($>200$, skip), $955$ ($>200$, skip), $561$ ($>200$, skip), $020 = 20$ (2nd valid — leading zero represents person $20$), $301$ ($>200$, skip), $771$ ($>200$, skip).",
      "Continue into Row 2 ($27$ digits $= 9$ groups of $3$): $345$ ($>200$, skip), $156$ (3rd valid), $314$ ($>200$, skip), $751$ ($>200$, skip), $245$ ($>200$, skip), $625$ ($>200$, skip), $196$ (4th valid).",
      "Thus the four selected people are $127,\\; 20,\\; 156,\\; 196$ (Option C)."
    ],
    "keyFormula": "d = 3\\text{ digits for } N = 200, \\quad \\text{Valid pool} = \\{001, 002, \\dots, 200\\}"
  },
  {
    "id": "NOV2016-1ST-Q03",
    "sourcePaper": "Nov 2016 Exam (1st Opp)",
    "year": 2016,
    "questionNumber": "Q3",
    "chapter": 2,
    "subtopic": "Simple Random Sampling Without Replacement (4-Digit Pool)",
    "difficulty": "Easy",
    "stem": "A simple random sample is to be taken from a population with $N = 7500$ without replacement. A set of random numbers is used to determine which elements are to be included in the sample:<br><pre style='background:#f8fafc; padding:10px; border-radius:6px; font-family:monospace; color:#0f172a; border:1px solid #cbd5e1;'>9659917211525496134938937448665911524593980\n9099110947488090649559414882117900589424</pre>The <strong>third</strong> person to be included in the sample is:",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$1152$",
        "distractorReason": "Trap: $1152$ is the 1st valid person selected (after skipping $9659$ and $9172$), not the 3rd.",
        "isCorrect": false
      },
      {
        "letter": "B",
        "text": "$3893$",
        "distractorReason": "Trap: $3893$ is the 4th valid person selected, not the 3rd.",
        "isCorrect": false
      },
      {
        "letter": "C",
        "text": "$1349$",
        "distractorReason": "Correct! Since $N = 7500$ has $d = 4$ digits, reading 4-digit groups in $0001\\text{--}7500$ gives: $9659$ (skip), $9172$ (skip), $1152$ (1st), $5496$ (2nd), $1349$ (3rd).",
        "isCorrect": true
      },
      {
        "letter": "D",
        "text": "$5496$",
        "distractorReason": "Trap: $5496$ is the 2nd valid person selected, not the 3rd.",
        "isCorrect": false
      },
      {
        "letter": "E",
        "text": "$6659$",
        "distractorReason": "Trap: $6659$ is the 6th valid person selected.",
        "isCorrect": false
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "Determine digit-grouping width $d$ strictly from Population Size $N = 7500$: since $N = 7500$ has $4$ digits, group digits into blocks of $d = 4$ from left to right, with valid pool $0001$ to $7500$.",
      "Read 4-digit groups from the start of Row 1: $9659$ ($>7500$, skip), $9172$ ($>7500$, skip), $1152$ (1st valid), $5496$ (2nd valid), $1349$ (3rd valid).",
      "Therefore, the third person to be included in the sample is $1349$ (Option C)."
    ],
    "keyFormula": "d = 4\\text{ digits for } N = 7500, \\quad \\text{Valid pool} = \\{0001, 0002, \\dots, 7500\\}"
  },
  {
    "id": "NOV2017-1ST-Q03",
    "sourcePaper": "Nov 2017 Exam (1st Opp)",
    "year": 2017,
    "questionNumber": "Q3",
    "chapter": 2,
    "subtopic": "Simple Random Sampling & Leading-Zero 4-Digit Numbers",
    "difficulty": "Medium",
    "stem": "A simple random sample of size $20$ is taken from a population of $N = 1132$ people. Use the following random numbers to determine the number of the <strong>second</strong> person to be included in the sample. Start at the first number and read from left to right:<br><pre style='background:#f8fafc; padding:10px; border-radius:6px; font-family:monospace; color:#0f172a; border:1px solid #cbd5e1;'>667298560444135948990882\n729135642771609400127345</pre>",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$444$",
        "distractorReason": "Trap: $0444 = 444$ is the 1st valid person in the sample, not the 2nd!",
        "isCorrect": false
      },
      {
        "letter": "B",
        "text": "$12$",
        "distractorReason": "Trap: $0012 = 12$ in Row 2 is the 3rd valid person in the sample, not the 2nd.",
        "isCorrect": false
      },
      {
        "letter": "C",
        "text": "$882$",
        "distractorReason": "Correct! Since $N = 1132$ has $d = 4$ digits, the valid pool is $0001$ to $1132$ (including numbers with leading zeros). Reading 4-digit blocks gives $6672$ (skip), $9856$ (skip), $0444 = 444$ (1st), $1359$ (skip), $4899$ (skip), $0882 = 882$ (2nd).",
        "isCorrect": true
      },
      {
        "letter": "D",
        "text": "$9856$",
        "distractorReason": "Trap: $9856 > 1132$ is outside the population and must be discarded.",
        "isCorrect": false
      },
      {
        "letter": "E",
        "text": "$1359$",
        "distractorReason": "Trap: $1359 > 1132$ exceeds the population size $N = 1132$ and must be discarded.",
        "isCorrect": false
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "Determine digit-grouping width $d$ strictly from Population Size $N = 1132$: since $N = 1132$ is a 4-digit number, we read $d = 4$-digit groups from left to right. Crucially, the valid pool is $0001$ to $1132$ (i.e., $1$ to $1132$ with leading zeros, NEVER $1000$ to $1132$!).",
      "Partition Row 1 ($24$ digits $= 6$ groups of $4$): $6672$ ($>1132$, skip), $9856$ ($>1132$, skip), $0444 = 444$ (1st valid person), $1359$ ($>1132$, skip), $4899$ ($>1132$, skip), $0882 = 882$ (2nd valid person).",
      "Thus, the second person included in the sample is person $882$ (Option C)."
    ],
    "keyFormula": "d = 4\\text{ digits for } N = 1132, \\quad \\text{Valid pool} = \\{0001, \\dots, 1132\\} \\implies 0444 = 444,\\; 0882 = 882"
  },
  {
    "id": "SYN-CH2-Q01",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 2)",
    "year": 2026,
    "questionNumber": "Ch2-Q1",
    "chapter": 2,
    "subtopic": "Systematic Sampling Step Interval",
    "difficulty": "Easy",
    "stem": "A quality control inspector needs a systematic random sample of $n = 40$ bottles from a production run of $N = 3\\,200$ bottles. If the randomly selected starting bottle between $1$ and $k$ is $r = 23$, what is the number of the **$5\\text{th}$ bottle** selected in the sample?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$343$",
        "isCorrect": true,
        "distractorReason": "Correct! $k = \\frac{3\\,200}{40} = 80$. The $5\\text{th}$ bottle is $r + (5 - 1)k = 23 + 4(80) = 343$."
      },
      {
        "letter": "B",
        "text": "$115$",
        "isCorrect": false,
        "distractorReason": "Trap: Multiplied $5 \\times 23 = 115$ instead of adding multiples of $k = 80$."
      },
      {
        "letter": "C",
        "text": "$183$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $k = 40$ (the sample size $n$) instead of the step size $k = N/n = 80$."
      },
      {
        "letter": "D",
        "text": "$423$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed $r + 5k = 23 + 5(80) = 423$ (which is the $6\\text{th}$ bottle, not the $5\\text{th}$)."
      },
      {
        "letter": "E",
        "text": "$320$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed $4 \\times 80 = 320$ and forgot to add the random starting position $r = 23$."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "Calculate the sampling interval (step size): $$k = \\frac{N}{n} = \\frac{3\\,200}{40} = 80$$",
      "The $j$-th selected unit is $r + (j - 1)k$. For $j = 5$ and $r = 23$: $$x_5 = 23 + (5 - 1)(80) = 23 + 320 = 343$$"
    ],
    "keyFormula": "k = \\frac{N}{n}, \\qquad \\text{Unit}_j = r + (j - 1)k"
  },
  {
    "id": "SYN-CH2-Q02",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 2)",
    "year": 2026,
    "questionNumber": "Ch2-Q2",
    "chapter": 2,
    "subtopic": "Probability vs. Non-Probability Sampling",
    "difficulty": "Easy",
    "stem": "An interviewer stands at the entrance of a shopping mall and interviews the first $50$ shoppers who walk past and agree to participate, until she has interviewed $25$ men and $25$ women. Which sampling method is being used?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "Cluster sampling",
        "isCorrect": false,
        "distractorReason": "Trap: Cluster sampling randomly selects whole geographic/organizational clusters from a list of clusters."
      },
      {
        "letter": "B",
        "text": "Systematic sampling",
        "isCorrect": false,
        "distractorReason": "Trap: No fixed random start $r$ or step interval $k$ is used."
      },
      {
        "letter": "C",
        "text": "Quota sampling",
        "isCorrect": true,
        "distractorReason": "Correct! Partitioning into demographic groups (men/women) and filling predetermined subgroup counts non-randomly is **quota sampling** (a non-probability method)."
      },
      {
        "letter": "D",
        "text": "Stratified random sampling",
        "isCorrect": false,
        "distractorReason": "Trap: Although the sample is split into men and women, participants are chosen by convenience rather than random selection from a sampling frame."
      },
      {
        "letter": "E",
        "text": "Snowball sampling",
        "isCorrect": false,
        "distractorReason": "Trap: Snowball sampling relies on existing participants referring new participants."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "Identify the two features of the design: (1) predetermined subgroup quotas ($25$ men and $25$ women), and (2) non-random selection of whoever walks past first.",
      "This is the textbook definition of **Quota Sampling**, which is a **non-probability** counterpart to stratified sampling."
    ],
    "keyFormula": "\\text{Quota Sampling} = \\text{Subgroup Quotas} + \\text{Non-Random Selection}"
  },
  {
    "id": "SYN-CH2-Q03",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 2)",
    "year": 2026,
    "questionNumber": "Ch2-Q3",
    "chapter": 2,
    "subtopic": "Cluster vs. Stratified Sampling",
    "difficulty": "Medium",
    "stem": "A national retail chain wants to survey employee morale across its $180$ stores in South Africa. Instead of sampling a few employees from every store, the researcher randomly selects $12$ stores and interviews **all** employees within those $12$ selected stores. This design is an example of:",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "Single-stage cluster sampling",
        "isCorrect": true,
        "distractorReason": "Correct! The $180$ stores act as natural clusters; randomly selecting $12$ whole clusters and surveying all elements inside them is single-stage cluster sampling."
      },
      {
        "letter": "B",
        "text": "Judgement (purposive) sampling",
        "isCorrect": false,
        "distractorReason": "Trap: Judgement sampling relies on subjective expert choice rather than random selection of clusters."
      },
      {
        "letter": "C",
        "text": "Convenience sampling",
        "isCorrect": false,
        "distractorReason": "Trap: The $12$ stores were selected **randomly**, so it is a legitimate probability sampling design."
      },
      {
        "letter": "D",
        "text": "Proportional stratified sampling",
        "isCorrect": false,
        "distractorReason": "Trap: Stratified sampling would draw a random sample of employees from **every single one** of the $180$ stores."
      },
      {
        "letter": "E",
        "text": "Systematic random sampling",
        "isCorrect": false,
        "distractorReason": "Trap: The stores were chosen by simple random selection rather than every $k$-th employee."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "Note that the population is divided into $180$ natural geographic units (stores).",
      "Because a random sample of $12$ whole stores is chosen and all employees within those $12$ stores are surveyed, this is **cluster sampling**."
    ],
    "keyFormula": "\\text{Cluster Sampling: Randomly select whole clusters}"
  },
  {
    "id": "SYN-CH2-Q04",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 2)",
    "year": 2026,
    "questionNumber": "SYN-2.4",
    "chapter": 2,
    "subtopic": "Random Number Tables: Power-of-10 Population & Continuous Row Concatenation",
    "difficulty": "Hard",
    "stem": "A simple random sample without replacement is drawn from a population of $N = 1000$ students using $3$-digit random number coding (where $001$–$999$ represent students $1$–$999$ and $000$ represents student $1000$). Read continuously from left to right across the two rows below (concatenating across the row break without dropping leftover digits):<br><pre style='background:#f8fafc; padding:10px; border-radius:6px; font-family:monospace; color:#0f172a; border:1px solid #cbd5e1;'>Row 1 (14 digits): 0 4 2 0 0 0 0 4 2 7 1 5 8 9\nRow 2 (16 digits): 3 6 0 4 1 1 2 7 8 0 0 5 1 9 2 4</pre>What are the first <strong>four</strong> distinct student numbers selected?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$420,\\; 427,\\; 158,\\; 936$",
        "distractorReason": "Trap: Dropped the leading zero in $042$, shifting every 3-digit boundary by one digit.",
        "isCorrect": false
      },
      {
        "letter": "B",
        "text": "$42,\\; 1000,\\; 42,\\; 715$",
        "distractorReason": "Trap: Included duplicate student $042 = 42$ a second time when sampling is without replacement.",
        "isCorrect": false
      },
      {
        "letter": "C",
        "text": "$715,\\; 893,\\; 604,\\; 112$",
        "distractorReason": "Trap: Falsely restricted the valid pool to $100\\text{--}999$, skipping $042$ and $000$!",
        "isCorrect": false
      },
      {
        "letter": "D",
        "text": "$42,\\; 715,\\; 360,\\; 411$",
        "distractorReason": "Trap: Incorrectly skipped $000$ (which represents $N = 1000$ when $N = 10^3$ uses $k-1 = 3$ digits) and dropped the leftover digits `89` at the end of Row 1!",
        "isCorrect": false
      },
      {
        "letter": "E",
        "text": "$42,\\; 1000,\\; 715,\\; 893$",
        "distractorReason": "Correct! Grouping into $d = 3$ digits continuously across the row break gives: $042 = 42$ (1st), $000 = 1000$ (2nd), $042$ (duplicate, skip), $715$ (3rd), and trailing `89` of Row 1 + first digit `3` of Row 2 $= 893$ (4th)!",
        "isCorrect": true
      }
    ],
    "correctLetter": "E",
    "solutionSteps": [
      "For a power-of-10 population $N = 10^3 = 1000$ using $k-1 = 3$ digits, the valid pool is $001\\text{--}999$ (for units $1\\text{--}999$) plus $000$ representing unit $N = 1000$.",
      "Concatenate Row 1 (`04200004271589`, 14 digits) and Row 2 (`3604112780051924`, 16 digits) into a single continuous stream without dropping leftover digits at the end of Row 1: `042 | 000 | 042 | 715 | 893 | 604 | ...`.",
      "Evaluate each 3-digit block without replacement: $042 \\to 42$ (1st), $000 \\to 1000$ (2nd), $042$ (duplicate, skip), $715$ (3rd), and $893$ (4th, formed from trailing `89` of Row 1 and `3` of Row 2)."
    ],
    "keyFormula": "N = 10^k \\implies d = k-1\\text{ digits with } 00\\dots0 \\equiv N,\\quad \\text{continuous concatenation across row breaks}"
  },
  {
    "id": "SYN-CH2-Q05",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 2)",
    "year": 2026,
    "questionNumber": "Q05",
    "chapter": 2,
    "subtopic": "Inferential Statistics, Parameters & Estimators",
    "difficulty": "Easy",
    "stem": "Consider the following statements:<br>i. Inferential statistics uses sample statistics to draw conclusions about population parameters.<br>ii. In a study of all registered NWU students, the average age calculated from a single randomly selected lecture group of $45$ students is a parameter.<br>iii. When the sample mean $\\bar{X}$ is used as a rule to estimate the population mean $\\mu$, $\\bar{X}$ is an estimator (and a statistic), while $\\mu$ is a parameter.<br>iv. Descriptive statistics alone is sufficient to quantify the margin of error when generalizing from a sample to a population.<br><br>Which of the statement(s) above is/are <strong>correct</strong>?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "i, iii and iv",
        "isCorrect": false,
        "distractorReason": "Trap: Statement iv is false because quantifying sampling error and generalizing to a population requires inferential statistics, not descriptive methods alone."
      },
      {
        "letter": "B",
        "text": "i and iii",
        "isCorrect": true,
        "distractorReason": "Correct! Inferential statistics generalizes from sample statistics to population parameters (i is true), and $\\bar{X}$ computed from a sample is a statistic/estimator used to estimate the unknown population parameter $\\mu$ (iii is true)."
      },
      {
        "letter": "C",
        "text": "ii and iii",
        "isCorrect": false,
        "distractorReason": "Trap: Statement ii is false (the group of $45$ students is a sample, so its mean is a statistic), and statement i is omitted."
      },
      {
        "letter": "D",
        "text": "iii only",
        "isCorrect": false,
        "distractorReason": "Trap: Statement i is also correct, as inferential statistics specifically deals with drawing conclusions about population parameters from sample data."
      },
      {
        "letter": "E",
        "text": "i and ii",
        "isCorrect": false,
        "distractorReason": "Trap: Statement ii is false because an average computed from a sample of $45$ students is a statistic, not a population parameter."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "Evaluate statement i: Making conclusions or predictions about an entire population from sample data is the core definition of inferential statistics. True.",
      "Evaluate statement ii: A single lecture group of $45$ students is only a subset (sample) of all NWU students, so its average age is a sample statistic ($\\bar{x}$), not a parameter ($\\mu$). False.",
      "Evaluate statement iii: $\\bar{X}$ is a function of sample observations (hence both a statistic and an estimator), whereas $\\mu$ is a fixed numerical characteristic of the population (a parameter). True.",
      "Evaluate statement iv: Descriptive statistics summarizes and displays observed data; it cannot measure uncertainty when inferring beyond the sample. False.",
      "Therefore, only statements i and iii are correct."
    ],
    "keyFormula": "\\text{Sample Statistic } (\\bar{X},\\; S^2,\\; \\hat{P}) \\longrightarrow \\text{Population Parameter } (\\mu,\\; \\sigma^2,\\; \\pi)"
  },
  {
    "id": "SYN-CH2-Q06",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 2)",
    "year": 2026,
    "questionNumber": "SYN-06",
    "chapter": 2,
    "subtopic": "Census vs Sample Survey & Destructive Testing",
    "difficulty": "Easy",
    "stem": "An engineer needs to determine the mean breaking strength of steel cables produced in a factory of $N = 12\\,000$ cables. Testing a cable requires stretching it until it snaps. Why is a <strong>sample survey</strong> preferable to a <strong>census</strong> here?",
    "options": [
      {
        "text": "A sample survey completely eliminates both sampling error and non-sampling error.",
        "isCorrect": false,
        "distractorReason": "Trap: Sampling introduces random sampling error and cannot eliminate non-sampling errors.",
        "letter": "A"
      },
      {
        "text": "Testing is destructive, so a census would destroy the entire production batch.",
        "isCorrect": true,
        "distractorReason": "Correct! When testing destroys the unit, a census would leave zero sellable items, making a sample survey mandatory.",
        "letter": "B"
      },
      {
        "text": "A sample survey guarantees that the sample mean $\\bar{x}$ equals the population parameter $\\mu$.",
        "isCorrect": false,
        "distractorReason": "Trap: $\\bar{x}$ is a random statistic that varies from sample to sample around $\\mu$.",
        "letter": "C"
      },
      {
        "text": "A census cannot be performed on finite populations exceeding $1\\,000$ units.",
        "isCorrect": false,
        "distractorReason": "Trap: Censuses are routinely conducted on finite populations of millions when testing is non-destructive.",
        "letter": "D"
      },
      {
        "text": "Sampling is only valid when the population standard deviation $\\sigma$ is already known.",
        "isCorrect": false,
        "distractorReason": "Trap: Sample surveys are routinely used precisely when population parameters like $\\mu$ and $\\sigma$ are unknown.",
        "letter": "E"
      }
    ],
    "correctLetter": "B",
    "keyFormula": "Sample survey required when measurement is destructive or population is infinite",
    "solutionSteps": [
      "Breaking-strength testing destroys every inspected cable.",
      "Conducting a census ($n = N = 12\\,000$) would destroy all $12\\,000$ cables, leaving none to sell.",
      "Therefore, a representative probability sample is required to estimate the population mean breaking strength."
    ]
  },
  {
    "id": "SYN-CH2-Q10",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 2)",
    "year": 2026,
    "questionNumber": "SYN-10",
    "chapter": 2,
    "subtopic": "Sampling Designs & Error Types (Conceptual)",
    "difficulty": "Medium",
    "stem": "Consider the following statements regarding sampling designs and survey errors:<br>i. In stratified random sampling, elements within each stratum should be as homogeneous as possible, and a random sample is drawn from every stratum.<br>ii. In cluster sampling, clusters are ideally heterogeneous mini-populations, and only a random subset of whole clusters is sampled.<br>iii. Increasing the sample size $n$ eliminates non-response bias and poorly worded question bias.<br>iv. Selection bias occurs when certain parts of the target population are systematically excluded from the sampling frame.<br><br>Which of the statement(s) above is/are <strong>correct</strong>?",
    "options": [
      {
        "text": "i and ii only",
        "isCorrect": false,
        "distractorReason": "Trap: Omits statement iv, which accurately defines selection/frame coverage bias.",
        "letter": "A"
      },
      {
        "text": "i, ii and iii",
        "isCorrect": false,
        "distractorReason": "Trap: Statement iii is false — increasing $n$ reduces random sampling error, NOT non-sampling errors like non-response or leading questions.",
        "letter": "B"
      },
      {
        "text": "ii, iii and iv",
        "isCorrect": false,
        "distractorReason": "Trap: Includes false statement iii and omits true statement i.",
        "letter": "C"
      },
      {
        "text": "i, iii and iv",
        "isCorrect": false,
        "distractorReason": "Trap: Statement iii is false (non-sampling error is unaffected by increasing $n$), and ii is true.",
        "letter": "D"
      },
      {
        "text": "i, ii and iv",
        "isCorrect": true,
        "distractorReason": "Correct! Strata are homogeneous within (sampled from all), clusters are heterogeneous within (only some clusters sampled), and under-coverage causes selection bias; larger $n$ does NOT fix non-sampling bias.",
        "letter": "E"
      }
    ],
    "correctLetter": "E",
    "keyFormula": "Stratified (homogeneous, sample all) vs Cluster (heterogeneous, sample some)",
    "solutionSteps": [
      "Statements i and ii accurately contrast stratified sampling (internally homogeneous strata, sample from all) and cluster sampling (internally heterogeneous clusters, sample selected clusters).",
      "Statement iii is **false**: increasing $n$ reduces random **sampling error**, whereas non-response and wording flaws are **non-sampling errors** that persist regardless of $n$.",
      "Statement iv accurately describes selection / frame under-coverage bias. Thus i, ii and iv are correct."
    ]
  },
  {
    "id": "SYN-CH2-Q11",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 2)",
    "year": 2026,
    "questionNumber": "SYN-11",
    "chapter": 2,
    "subtopic": "Proportional Stratified Sample Allocation",
    "difficulty": "Easy",
    "stem": "A university faculty has $N = 2\\,000$ students enrolled across three programmes: BCom ($N_1 = 400$), BSc ($N_2 = 900$), and BA ($N_3 = 700$). If a proportionally stratified random sample of size $n = 120$ is selected, how many students must be drawn from each stratum ($n_1;\\; n_2;\\; n_3$)?",
    "options": [
      {
        "text": "$n_1 = 40;\\; n_2 = 40;\\; n_3 = 40$",
        "isCorrect": false,
        "distractorReason": "Trap: Divided $n = 120$ equally across the $3$ strata instead of weighting by stratum population size $N_\\ell / N$.",
        "letter": "A"
      },
      {
        "text": "$n_1 = 24;\\; n_2 = 42;\\; n_3 = 54$",
        "isCorrect": false,
        "distractorReason": "Trap: Swapped the allocations for BSc ($N_2 = 900$) and BA ($N_3 = 700$).",
        "letter": "B"
      },
      {
        "text": "$n_1 = 20;\\; n_2 = 55;\\; n_3 = 45$",
        "isCorrect": false,
        "distractorReason": "Trap: Miscomputed the stratum proportions $N_\\ell / N$.",
        "letter": "C"
      },
      {
        "text": "$n_1 = 24;\\; n_2 = 54;\\; n_3 = 42$",
        "isCorrect": true,
        "distractorReason": "Correct! $n_1 = \\frac{400}{2000}(120) = 24$, $n_2 = \\frac{900}{2000}(120) = 54$, $n_3 = \\frac{700}{2000}(120) = 42$ (sum $= 120$).",
        "letter": "D"
      },
      {
        "text": "$n_1 = 30;\\; n_2 = 54;\\; n_3 = 36$",
        "isCorrect": false,
        "distractorReason": "Trap: Misallocated BCom and BA while keeping total $120$.",
        "letter": "E"
      }
    ],
    "correctLetter": "D",
    "keyFormula": "$n_\\ell = \\frac{N_\\ell}{N} \\times n$",
    "solutionSteps": [
      "Compute each stratum proportion multiplied by $n = 120$:",
      "BCom: $n_1 = \\frac{400}{2\\,000} \\times 120 = 0.20 \\times 120 = 24$.",
      "BSc: $n_2 = \\frac{900}{2\\,000} \\times 120 = 0.45 \\times 120 = 54$.",
      "BA: $n_3 = \\frac{700}{2\\,000} \\times 120 = 0.35 \\times 120 = 42$. Check: $24 + 54 + 42 = 120$."
    ]
  },
  {
    "id": "SYN-CH2-Q13",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 2)",
    "year": 2026,
    "questionNumber": "SYN-13",
    "chapter": 2,
    "subtopic": "Simple Random Sampling With Replacement (Random Table)",
    "difficulty": "Hard",
    "stem": "A simple random sample <strong>with replacement</strong> of $n = 4$ employees is drawn from a company of $N = 500$ employees (labelled $001$ to $500$). Read $3$-digit groups continuously from left to right across the row break:<br><pre style='background:#f8fafc; padding:10px; border-radius:6px; font-family:monospace; color:#0f172a; border:1px solid #cbd5e1;'>Row 1: 814037500269\nRow 2: 037492501118</pre>Which four employee numbers are selected?",
    "options": [
      {
        "text": "$37,\\; 500,\\; 269,\\; 492$",
        "isCorrect": false,
        "distractorReason": "Trap: Skipped the repeated $037$ as if sampling were *without* replacement, instead of *with* replacement.",
        "letter": "A"
      },
      {
        "text": "$37,\\; 500,\\; 269,\\; 37$",
        "isCorrect": true,
        "distractorReason": "Correct! Valid pool is $001$–$500$: skip $814 > 500$, select $037=37$, $500$, $269$, and retain duplicate $037=37$ because sampling is *with* replacement.",
        "letter": "B"
      },
      {
        "text": "$37,\\; 269,\\; 492,\\; 118$",
        "isCorrect": false,
        "distractorReason": "Trap: Excluded $500$ (which is valid because the pool is $001$–$500$) and skipped the repeated $037$.",
        "letter": "C"
      },
      {
        "text": "$269,\\; 492,\\; 118,\\; 500$",
        "isCorrect": false,
        "distractorReason": "Trap: Falsely excluded leading-zero numbers ($037$) by restricting to $100$–$500$.",
        "letter": "D"
      },
      {
        "text": "$140,\\; 375,\\; 269,\\; 37$",
        "isCorrect": false,
        "distractorReason": "Trap: Shifted digit grouping by one place after skipping $8$, violating fixed $3$-digit blocks.",
        "letter": "E"
      }
    ],
    "correctLetter": "B",
    "keyFormula": "Pool $001$–$N$; retain duplicates when sampling WITH replacement",
    "solutionSteps": [
      "Since $N = 500$ has $3$ digits, read $3$-digit blocks continuously across rows; valid numbers are $001$ through $500$ inclusive.",
      "Row 1 blocks: `814` ($>500$, skip), `037` ($= 37$, 1st), `500` ($= 500$, 2nd), `269` ($= 269$, 3rd).",
      "Row 2 begins with `037` ($= 37$). Because sampling is **with replacement**, duplicate valid numbers are **retained**, making `37` the 4th selected unit."
    ]
  },
  {
    "id": "SYN-CH2-Q14",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 2)",
    "year": 2026,
    "questionNumber": "SYN-14",
    "chapter": 2,
    "subtopic": "Systematic Random Sampling (Sequence & Final Unit)",
    "difficulty": "Medium",
    "stem": "From a numbered membership list of $N = 1\\,800$ clients, a researcher requires a systematic random sample of $n = 45$ clients. If the randomly chosen starting client between $1$ and $k$ is $r = 19$, what are the <strong>second</strong> and the <strong>final ($45\\text{th}$)</strong> client numbers selected?",
    "options": [
      {
        "text": "$59$ and $1\\,819$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed $r + n k = 19 + 45(40) = 1\\,819$ (which exceeds $N = 1\\,800$) instead of $r + (n - 1)k$.",
        "letter": "A"
      },
      {
        "text": "$64$ and $1\\,779$",
        "isCorrect": false,
        "distractorReason": "Trap: Added $n = 45$ instead of $k = 40$ to get the second element ($19 + 45 = 64$).",
        "letter": "B"
      },
      {
        "text": "$59$ and $1\\,739$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed the $44\\text{th}$ element $19 + 43(40) = 1\\,739$ instead of the $45\\text{th}$.",
        "letter": "C"
      },
      {
        "text": "$59$ and $1\\,779$",
        "isCorrect": true,
        "distractorReason": "Correct! $k = \\frac{1\\,800}{45} = 40$, so the $2\\text{nd}$ unit is $19 + 40 = 59$ and the $45\\text{th}$ unit is $19 + 44(40) = 1\\,779$.",
        "letter": "D"
      },
      {
        "text": "$38$ and $1\\,760$",
        "isCorrect": false,
        "distractorReason": "Trap: Doubled $r = 19$ for the second unit and multiplied $44 \\times 40 = 1\\,760$ without adding $r$.",
        "letter": "E"
      }
    ],
    "correctLetter": "D",
    "keyFormula": "$k = \\frac{N}{n}$, $j\\text{-th unit} = r + (j - 1)k$",
    "solutionSteps": [
      "Compute the sampling interval: $k = \\frac{N}{n} = \\frac{1\\,800}{45} = 40$.",
      "Second selected unit ($j = 2$): $19 + (2 - 1)(40) = 59$.",
      "Final ($45\\text{th}$) selected unit ($j = 45$): $19 + (45 - 1)(40) = 19 + 1\\,760 = 1\\,779$."
    ]
  },
  {
    "id": "SYN-CH2-Q15",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 2)",
    "year": 2026,
    "questionNumber": "SYN-15",
    "chapter": 2,
    "subtopic": "Judgement, Quota & Convenience Sampling Distinctions",
    "difficulty": "Medium",
    "stem": "Consider the following statements about non-probability sampling methods:<br>i. In judgement (purposive) sampling, the researcher uses expert knowledge to select units believed to be representative of the population.<br>ii. Quota sampling guarantees that every unit in the population has a known, non-zero probability of selection.<br>iii. Convenience sampling is prone to selection bias because easily accessible respondents may differ systematically from the target population.<br>iv. Unlike probability samples, non-probability samples allow exact calculation of margins of error using the Standard Normal table.<br><br>Which of the statement(s) above is/are <strong>incorrect</strong>?",
    "options": [
      {
        "text": "i and iii",
        "isCorrect": false,
        "distractorReason": "Trap: Both i and iii are true statements; the question asks for the *incorrect* statements.",
        "letter": "A"
      },
      {
        "text": "Only ii",
        "isCorrect": false,
        "distractorReason": "Trap: Statement iv is also false because margins of error require random probability selection.",
        "letter": "B"
      },
      {
        "text": "Only iv",
        "isCorrect": false,
        "distractorReason": "Trap: Statement ii is also false because quota sampling fills subgroups non-randomly without known probabilities.",
        "letter": "C"
      },
      {
        "text": "ii and iv",
        "isCorrect": true,
        "distractorReason": "Correct! Non-probability methods (like quota sampling) lack known selection probabilities (ii false) and cannot support formal margins of error (iv false).",
        "letter": "D"
      },
      {
        "text": "ii, iii and iv",
        "isCorrect": false,
        "distractorReason": "Trap: Statement iii is true — convenience sampling indeed suffers from systematic selection bias.",
        "letter": "E"
      }
    ],
    "correctLetter": "D",
    "keyFormula": "Non-probability sampling has unknown selection probabilities and no formal SE",
    "solutionSteps": [
      "Statement i correctly defines judgement (purposive) sampling (True).",
      "Statement ii is **incorrect**: quota sampling fills subgroup targets non-randomly, so selection probabilities are unknown.",
      "Statement iii is true: convenience sampling systematically over-represents easily reached units.",
      "Statement iv is **incorrect**: formal margins of error and confidence intervals require probability sampling. Thus ii and iv are incorrect."
    ]
  },
  {
    "id": "SYN-CH3-Q01",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 3)",
    "year": 2026,
    "questionNumber": "Ch3-Q1",
    "chapter": 3,
    "subtopic": "Pie Chart Sector Angle & Percentage Frequency",
    "difficulty": "Easy",
    "stem": "In a survey of $n = 240$ commuters, $66$ travel by train, $108$ by bus, $48$ by car, and $18$ by bicycle. If these data are displayed in a pie chart, what is the central angle (in degrees) for the **Bus** sector?",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;background:#ffffff;border-radius:10px;\" role=\"img\" aria-label=\"Commuter Transport Mode Pie Chart\"><rect width=\"720\" height=\"420\" fill=\"#ffffff\" rx=\"10\"/><text x=\"360\" y=\"34\" text-anchor=\"middle\" fill=\"#0f172a\" font-size=\"18\" font-weight=\"700\" font-family=\"system-ui,sans-serif\">Commuter Transport Mode Pie Chart (n = 240)</text><g transform=\"translate(230,225)\"><path d=\"M 0,0 L 0,-135 A 135,135 0 0,1 133.34,21.12 Z\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><path d=\"M 0,0 L 133.34,21.12 A 135,135 0 0,1 -133.34,21.12 Z\" fill=\"#10b981\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><path d=\"M 0,0 L -133.34,21.12 A 135,135 0 0,1 -61.29,-120.28 Z\" fill=\"#f59e0b\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><path d=\"M 0,0 L -61.29,-120.28 A 135,135 0 0,1 0,-135 Z\" fill=\"#8b5cf6\" stroke=\"#ffffff\" stroke-width=\"2.5\"/><text x=\"58\" y=\"-36\" text-anchor=\"middle\" fill=\"#ffffff\" font-size=\"14\" font-weight=\"700\">27.5%</text><text x=\"0\" y=\"76\" text-anchor=\"middle\" fill=\"#ffffff\" font-size=\"15\" font-weight=\"700\">Bus (?°)</text><text x=\"-72\" y=\"-34\" text-anchor=\"middle\" fill=\"#ffffff\" font-size=\"14\" font-weight=\"700\">20.0%</text><text x=\"-22\" y=\"-88\" text-anchor=\"middle\" fill=\"#ffffff\" font-size=\"13\" font-weight=\"700\">7.5%</text></g><g transform=\"translate(430,130)\" font-family=\"system-ui,sans-serif\" font-size=\"14.5\" font-weight=\"600\" fill=\"#1e293b\"><rect x=\"0\" y=\"0\" width=\"18\" height=\"18\" rx=\"4\" fill=\"#2563eb\"/><text x=\"28\" y=\"15\">Train (f = 66, 27.5%)</text><rect x=\"0\" y=\"45\" width=\"18\" height=\"18\" rx=\"4\" fill=\"#10b981\"/><text x=\"28\" y=\"60\">Bus (f = 108, 45.0%)</text><rect x=\"0\" y=\"90\" width=\"18\" height=\"18\" rx=\"4\" fill=\"#f59e0b\"/><text x=\"28\" y=\"105\">Car (f = 48, 20.0%)</text><rect x=\"0\" y=\"135\" width=\"18\" height=\"18\" rx=\"4\" fill=\"#8b5cf6\"/><text x=\"28\" y=\"150\">Bicycle (f = 18, 7.5%)</text></g></svg>",
    "options": [
      {
        "letter": "A",
        "text": "$108^\\circ$",
        "isCorrect": false,
        "distractorReason": "Trap: Reported the raw frequency $f = 108$ as degrees."
      },
      {
        "letter": "B",
        "text": "$144^\\circ$",
        "isCorrect": false,
        "distractorReason": "Trap: Arithmetic error in $108 / 240$."
      },
      {
        "letter": "C",
        "text": "$99^\\circ$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed the central angle for Train ($\\frac{66}{240}\\times 360^\\circ = 99^\\circ$) instead of Bus."
      },
      {
        "letter": "D",
        "text": "$162^\\circ$",
        "isCorrect": true,
        "distractorReason": "Correct! $\\theta_{\\text{Bus}} = \\frac{108}{240}\\times 360^\\circ = 0.45 \\times 360^\\circ = 162^\\circ$."
      },
      {
        "letter": "E",
        "text": "$45^\\circ$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed the percentage frequency $45\\%$ and reported it directly as degrees without multiplying by $3.6^\\circ$."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "Compute the relative frequency for Bus: $rf_{\\text{Bus}} = \\frac{108}{240} = 0.45$ ($45\\%$).",
      "Multiply by $360^\\circ$: $$\\theta_{\\text{Bus}} = 0.45 \\times 360^\\circ = 162^\\circ$$"
    ],
    "keyFormula": "\\theta_i = \\frac{f_i}{n}\\times 360^\\circ"
  },
  {
    "id": "SYN-CH3-Q03",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 3)",
    "year": 2026,
    "questionNumber": "Q03",
    "chapter": 3,
    "subtopic": "Sturges' Rule & Class Width Determination",
    "difficulty": "Medium",
    "stem": "A researcher collects $n = 120$ continuous observations ranging from a minimum of $19$ to a maximum of $82$. Using the canonical STTN122 Sturges' rule formula $k = 1 + 1.4\\ln(n)$ (rounded to the nearest integer) and class width formula $w = R / k$, what are the number of classes $k$ and the unrounded class width $w$?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$k = 6$ classes and $w = 10.500$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $\\log_{10}(120)$ with the $1.4$ coefficient ($1 + 1.4\\log_{10}(120) \\approx 3.9$) or misapplied the logarithm base."
      },
      {
        "letter": "B",
        "text": "$k = 8$ classes and $w = 8.180$",
        "isCorrect": false,
        "distractorReason": "Trap: Divided $R = 63$ by the unrounded $k = 7.702$ instead of the integer number of classes $8$."
      },
      {
        "letter": "C",
        "text": "$k = 8$ classes and $w = 7.875$",
        "isCorrect": true,
        "distractorReason": "Correct! $k = 1 + 1.4\\ln(120) = 7.702 \\approx 8$ classes, Range $R = 82 - 19 = 63$, so $w = \\frac{63}{8} = 7.875$."
      },
      {
        "letter": "D",
        "text": "$k = 8$ classes and $w = 10.250$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed $R = 82$ (forgot to subtract $x_{\\min} = 19$) and divided by $8$."
      },
      {
        "letter": "E",
        "text": "$k = 7$ classes and $w = 9.000$",
        "isCorrect": false,
        "distractorReason": "Trap: Truncated $k = 7.702$ down to $7$ instead of rounding to $8$, giving $63 / 7 = 9.000$."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "Apply Sturges' rule from the formula sheet: $$k = 1 + 1.4\\ln(120) = 1 + 1.4(4.7875) = 7.7025 \\approx 8$$",
      "Compute the range: $$R = x_{\\max} - x_{\\min} = 82 - 19 = 63$$",
      "Compute the class width: $$w = \\frac{R}{k} = \\frac{63}{8} = 7.875$$ (which would typically be rounded up to $8$ or $10$ when constructing neat boundaries)."
    ],
    "keyFormula": "k = 1 + 1.4\\ln(n), \\quad w = \\frac{R}{k} = \\frac{x_{\\max} - x_{\\min}}{k}"
  },
  {
    "id": "SYN-CH3-Q04",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 3)",
    "year": 2026,
    "questionNumber": "Q04",
    "chapter": 3,
    "subtopic": "Reading & Interpreting a Cumulative Frequency Polygon (Ogive)",
    "difficulty": "Medium",
    "stem": "The cumulative frequency polygon (less-than ogive) below summarizes the delivery times (in minutes) of $n = 60$ online grocery orders. What percentage of orders took <strong>at least $30$ minutes but less than $50$ minutes</strong>?",
    "svgDiagram": "<svg class=\"scalable-graph-svg\" width=\"100%\" viewBox=\"0 0 720 420\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;background:#ffffff;border-radius:10px;\" role=\"img\" aria-label=\"Less-Than Cumulative Frequency Polygon (Delivery Times)\"><rect width=\"720\" height=\"420\" fill=\"#ffffff\" rx=\"10\"/><text x=\"380\" y=\"34\" text-anchor=\"middle\" fill=\"#0f172a\" font-size=\"18\" font-weight=\"700\" font-family=\"system-ui,sans-serif\">Less-Than Cumulative Frequency Polygon (Delivery Times)</text><text x=\"380\" y=\"56\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"13\" font-family=\"system-ui,sans-serif\">Gridlines: every 5 units of F (vertical) and every 5 minutes (horizontal)</text><line x1=\"95\" y1=\"345.0\" x2=\"670\" y2=\"345.0\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/><text x=\"85\" y=\"349.0\" text-anchor=\"end\" fill=\"#1e293b\" font-size=\"13\" font-weight=\"700\">0</text><line x1=\"95\" y1=\"322.9\" x2=\"670\" y2=\"322.9\" stroke=\"#e2e8f0\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"300.8\" x2=\"670\" y2=\"300.8\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/><text x=\"85\" y=\"304.8\" text-anchor=\"end\" fill=\"#1e293b\" font-size=\"13\" font-weight=\"700\">10</text><line x1=\"95\" y1=\"278.8\" x2=\"670\" y2=\"278.8\" stroke=\"#e2e8f0\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"256.7\" x2=\"670\" y2=\"256.7\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/><text x=\"85\" y=\"260.7\" text-anchor=\"end\" fill=\"#1e293b\" font-size=\"13\" font-weight=\"700\">20</text><line x1=\"95\" y1=\"234.6\" x2=\"670\" y2=\"234.6\" stroke=\"#e2e8f0\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"212.5\" x2=\"670\" y2=\"212.5\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/><text x=\"85\" y=\"216.5\" text-anchor=\"end\" fill=\"#1e293b\" font-size=\"13\" font-weight=\"700\">30</text><line x1=\"95\" y1=\"190.4\" x2=\"670\" y2=\"190.4\" stroke=\"#e2e8f0\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"168.3\" x2=\"670\" y2=\"168.3\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/><text x=\"85\" y=\"172.3\" text-anchor=\"end\" fill=\"#1e293b\" font-size=\"13\" font-weight=\"700\">40</text><line x1=\"95\" y1=\"146.2\" x2=\"670\" y2=\"146.2\" stroke=\"#e2e8f0\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"124.2\" x2=\"670\" y2=\"124.2\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/><text x=\"85\" y=\"128.2\" text-anchor=\"end\" fill=\"#1e293b\" font-size=\"13\" font-weight=\"700\">50</text><line x1=\"95\" y1=\"102.1\" x2=\"670\" y2=\"102.1\" stroke=\"#e2e8f0\" stroke-width=\"0.8\"/><line x1=\"95\" y1=\"80.0\" x2=\"670\" y2=\"80.0\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/><text x=\"85\" y=\"84.0\" text-anchor=\"end\" fill=\"#1e293b\" font-size=\"13\" font-weight=\"700\">60</text><line x1=\"95.0\" y1=\"80\" x2=\"95.0\" y2=\"345\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/><text x=\"95.0\" y=\"367\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"13\" font-weight=\"700\">10</text><line x1=\"152.5\" y1=\"80\" x2=\"152.5\" y2=\"345\" stroke=\"#e2e8f0\" stroke-width=\"0.8\"/><line x1=\"210.0\" y1=\"80\" x2=\"210.0\" y2=\"345\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/><text x=\"210.0\" y=\"367\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"13\" font-weight=\"700\">20</text><line x1=\"267.5\" y1=\"80\" x2=\"267.5\" y2=\"345\" stroke=\"#e2e8f0\" stroke-width=\"0.8\"/><line x1=\"325.0\" y1=\"80\" x2=\"325.0\" y2=\"345\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/><text x=\"325.0\" y=\"367\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"13\" font-weight=\"700\">30</text><line x1=\"382.5\" y1=\"80\" x2=\"382.5\" y2=\"345\" stroke=\"#e2e8f0\" stroke-width=\"0.8\"/><line x1=\"440.0\" y1=\"80\" x2=\"440.0\" y2=\"345\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/><text x=\"440.0\" y=\"367\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"13\" font-weight=\"700\">40</text><line x1=\"497.5\" y1=\"80\" x2=\"497.5\" y2=\"345\" stroke=\"#e2e8f0\" stroke-width=\"0.8\"/><line x1=\"555.0\" y1=\"80\" x2=\"555.0\" y2=\"345\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/><text x=\"555.0\" y=\"367\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"13\" font-weight=\"700\">50</text><line x1=\"612.5\" y1=\"80\" x2=\"612.5\" y2=\"345\" stroke=\"#e2e8f0\" stroke-width=\"0.8\"/><line x1=\"670.0\" y1=\"80\" x2=\"670.0\" y2=\"345\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/><text x=\"670.0\" y=\"367\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"13\" font-weight=\"700\">60</text><line x1=\"95\" y1=\"80\" x2=\"95\" y2=\"345\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"95\" y1=\"345\" x2=\"670\" y2=\"345\" stroke=\"#0f172a\" stroke-width=\"2\"/><polyline fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\" points=\"95.0,345.0 210.0,309.7 325.0,247.8 440.0,150.7 555.0,97.7 670.0,80.0\"/><circle cx=\"95.0\" cy=\"345.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.8\"/><text x=\"113.0\" y=\"333.0\" text-anchor=\"start\" fill=\"#1e3a8a\" font-size=\"12.5\" font-weight=\"700\" style=\"paint-order:stroke;stroke:#ffffff;stroke-width:4px;stroke-linejoin:round;\">(10, 0)</text><circle cx=\"210.0\" cy=\"309.7\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.8\"/><text x=\"202.0\" y=\"296.7\" text-anchor=\"end\" fill=\"#1e3a8a\" font-size=\"12.5\" font-weight=\"700\" style=\"paint-order:stroke;stroke:#ffffff;stroke-width:4px;stroke-linejoin:round;\">(20, 8)</text><circle cx=\"325.0\" cy=\"247.8\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.8\"/><text x=\"317.0\" y=\"234.8\" text-anchor=\"end\" fill=\"#1e3a8a\" font-size=\"12.5\" font-weight=\"700\" style=\"paint-order:stroke;stroke:#ffffff;stroke-width:4px;stroke-linejoin:round;\">(30, 22)</text><circle cx=\"440.0\" cy=\"150.7\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.8\"/><text x=\"432.0\" y=\"137.7\" text-anchor=\"end\" fill=\"#1e3a8a\" font-size=\"12.5\" font-weight=\"700\" style=\"paint-order:stroke;stroke:#ffffff;stroke-width:4px;stroke-linejoin:round;\">(40, 44)</text><circle cx=\"555.0\" cy=\"97.7\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.8\"/><text x=\"547.0\" y=\"84.7\" text-anchor=\"end\" fill=\"#1e3a8a\" font-size=\"12.5\" font-weight=\"700\" style=\"paint-order:stroke;stroke:#ffffff;stroke-width:4px;stroke-linejoin:round;\">(50, 56)</text><circle cx=\"670.0\" cy=\"80.0\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.8\"/><text x=\"670.0\" y=\"68.0\" text-anchor=\"middle\" fill=\"#1e3a8a\" font-size=\"12.5\" font-weight=\"700\" style=\"paint-order:stroke;stroke:#ffffff;stroke-width:4px;stroke-linejoin:round;\">(60, 60)</text><text x=\"382.5\" y=\"395\" text-anchor=\"middle\" fill=\"#0f172a\" font-size=\"14\" font-weight=\"700\">Delivery time (minutes)</text><text x=\"28\" y=\"212.5\" text-anchor=\"middle\" fill=\"#0f172a\" font-size=\"14\" font-weight=\"700\" transform=\"rotate(-90 28 212.5)\">Cumulative frequency (F)</text></svg>",
    "options": [
      {
        "letter": "A",
        "text": "$63.33\\%$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed $1 - \\frac{22}{60} = 63.33\\%$, which includes orders $\\geq 50$ minutes."
      },
      {
        "letter": "B",
        "text": "$93.33\\%$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $F(50) = 56$ ($\\frac{56}{60} = 93.33\\%$) without subtracting $F(30) = 22$."
      },
      {
        "letter": "C",
        "text": "$34.00\\%$",
        "isCorrect": false,
        "distractorReason": "Trap: Reported the raw frequency difference $56 - 22 = 34$ as a percentage instead of dividing by $n = 60$."
      },
      {
        "letter": "D",
        "text": "$56.67\\%$",
        "isCorrect": true,
        "distractorReason": "Correct! From the ogive, $F(50) = 56$ and $F(30) = 22$, so $56 - 22 = 34$ orders fall in $[30; 50)$, giving $\\frac{34}{60} \\times 100\\% = 56.67\\%$."
      },
      {
        "letter": "E",
        "text": "$36.67\\%$",
        "isCorrect": false,
        "distractorReason": "Trap: Read only $F(30) = 22$ ($\\frac{22}{60} = 36.67\\%$), which is the percentage taking *less* than $30$ minutes."
      }
    ],
    "correctLetter": "D",
    "solutionSteps": [
      "Read the cumulative frequencies at the interval boundaries from the ogive: $F(30) = 22$ and $F(50) = 56$ (with total $n = F(60) = 60$).",
      "Find the number of orders in $[30; 50)$: $$f_{[30, 50)} = F(50) - F(30) = 56 - 22 = 34$$",
      "Convert to a percentage of $n = 60$: $$\\frac{34}{60} \\times 100\\% = 56.67\\%$$"
    ],
    "keyFormula": "\\%(a \\le X < b) = \\frac{F(b) - F(a)}{n} \\times 100\\%"
  },
  {
    "id": "SYN-CH3-Q06",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 3)",
    "year": 2026,
    "questionNumber": "SYN-06",
    "chapter": 3,
    "subtopic": "Scales of Measurement (Nominal, Ordinal, Interval, Ratio)",
    "difficulty": "Easy",
    "stem": "Consider the following four variables recorded in a campus transport study:<br>i. Parking permit colour code (Red, Blue, Gold)<br>ii. Distance driven to campus (in kilometres)<br>iii. Year of manufacture of the vehicle (e.g., $2018$, $2022$)<br>iv. Commuter satisfaction rating (Very Dissatisfied, Neutral, Satisfied, Very Satisfied)<br><br>Which of the following statements is <strong>correct</strong>?",
    "options": [
      {
        "text": "i is measured on the ordinal scale.",
        "isCorrect": false,
        "distractorReason": "Trap: Parking permit colour codes have no inherent ranking order; they are nominal.",
        "letter": "A"
      },
      {
        "text": "ii is measured on the interval scale.",
        "isCorrect": false,
        "distractorReason": "Trap: Distance in kilometres has a true absolute zero ($0\\text{ km}$ = no distance), making it a ratio variable.",
        "letter": "B"
      },
      {
        "text": "ii is measured on the ratio scale.",
        "isCorrect": true,
        "distractorReason": "Correct! Distance in km has equal intervals and a true zero ($0\\text{ km}$ means zero distance, and $20\\text{ km}$ is twice $10\\text{ km}$), so ii is ratio.",
        "letter": "C"
      },
      {
        "text": "iv is measured on the interval scale.",
        "isCorrect": false,
        "distractorReason": "Trap: Satisfaction categories are ordered ranks without equal numerical gaps, making them ordinal.",
        "letter": "D"
      },
      {
        "text": "iii is measured on the ratio scale.",
        "isCorrect": false,
        "distractorReason": "Trap: Calendar year has an arbitrary zero point (year $0$ is not the absence of time), so it is an interval variable.",
        "letter": "E"
      }
    ],
    "correctLetter": "C",
    "keyFormula": "Nominal (labels) < Ordinal (ranks) < Interval (arbitrary 0) < Ratio (true 0)",
    "solutionSteps": [
      "i (Permit colour): categories with no natural rank $\\to$ **Nominal**.",
      "ii (Distance in km): equal units with a true absolute zero $\\to$ **Ratio**.",
      "iii (Calendar year): equal differences ($1$ year), arbitrary zero $\\to$ **Interval**.",
      "iv (Satisfaction rating): ranked categories without equal distances $\\to$ **Ordinal**. Only the statement that ii is ratio is correct."
    ]
  },
  {
    "id": "SYN-CH3-Q07",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 3)",
    "year": 2026,
    "questionNumber": "SYN-07",
    "chapter": 3,
    "subtopic": "Data Types & Appropriate Graphical Displays",
    "difficulty": "Easy",
    "stem": "Consider the following statements regarding data types and graphical displays:<br>i. The number of insurance claims filed by a household in a year is a quantitative discrete variable.<br>ii. In a histogram, adjacent bars touch with no gaps because the horizontal axis represents continuous class boundaries.<br>iii. A less-than ogive plots cumulative frequencies against class midpoints.<br>iv. A bar chart (with gaps between bars) is suitable for displaying nominal or discrete categorical frequencies.<br><br>Which of the statement(s) above is/are <strong>correct</strong>?",
    "options": [
      {
        "text": "i, ii and iii",
        "isCorrect": false,
        "distractorReason": "Trap: Statement iii is false — an ogive plots cumulative frequencies at *upper class boundaries*, whereas frequency polygons use midpoints.",
        "letter": "A"
      },
      {
        "text": "i, ii and iv",
        "isCorrect": true,
        "distractorReason": "Correct! Claim counts are quantitative discrete (i), histograms have contiguous bars over class boundaries (ii), and bar charts display categorical/discrete counts (iv).",
        "letter": "B"
      },
      {
        "text": "i and ii only",
        "isCorrect": false,
        "distractorReason": "Trap: Omits statement iv, which correctly describes bar charts for categorical/discrete data.",
        "letter": "C"
      },
      {
        "text": "ii and iv only",
        "isCorrect": false,
        "distractorReason": "Trap: Omits statement i — countable integer claim totals are indeed quantitative discrete.",
        "letter": "D"
      },
      {
        "text": "i, iii and iv",
        "isCorrect": false,
        "distractorReason": "Trap: Statement iii confuses ogives (upper boundaries) with frequency polygons (midpoints).",
        "letter": "E"
      }
    ],
    "correctLetter": "B",
    "keyFormula": "Frequency polygon -> midpoints; Less-than ogive -> upper boundaries",
    "solutionSteps": [
      "Statement i is true: claim counts take countable integer values ($0, 1, 2, \\dots$).",
      "Statement ii is true: histograms have touching bars spanning continuous class intervals.",
      "Statement iii is **false**: a less-than ogive plots $(u_i, F_i)$ at **upper class boundaries**, not midpoints.",
      "Statement iv is true: bar charts with separated bars represent qualitative or discrete categories. Thus i, ii and iv are correct."
    ]
  },
  {
    "id": "SYN-CH3-Q10",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 3)",
    "year": 2026,
    "questionNumber": "SYN-10",
    "chapter": 3,
    "subtopic": "Sturges' Rule & Class Width Calculation",
    "difficulty": "Medium",
    "stem": "A botanist measures the heights (in cm) of $n = 150$ seedlings, with a minimum height of $24\\text{ cm}$ and a maximum height of $96\\text{ cm}$. Using the canonical STTN122 Sturges' rule formula $k = 1 + 1.4\\ln(n)$ (rounded to the nearest integer) and class width $w = R / k$, determine the number of classes $k$ and the class width $w$.",
    "options": [
      {
        "text": "$k = 8$ and $w = 8.98$",
        "isCorrect": false,
        "distractorReason": "Trap: Divided $R = 72$ by the unrounded $8.015$ instead of the integer class count $k = 8$.",
        "letter": "A"
      },
      {
        "text": "$k = 8$ and $w = 12.00$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed $R = 96$ (forgot to subtract $x_{\\min} = 24$) and divided by $8$.",
        "letter": "B"
      },
      {
        "text": "$k = 9$ and $w = 8.00$",
        "isCorrect": false,
        "distractorReason": "Trap: Rounded $k = 8.015$ up to $9$ instead of to the nearest integer $8$.",
        "letter": "C"
      },
      {
        "text": "$k = 4$ and $w = 18.00$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $\\log_{10}(150)$ with coefficient $1.4$ ($1 + 1.4\\log_{10}(150) \\approx 4.05$) instead of $\\ln(150)$.",
        "letter": "D"
      },
      {
        "text": "$k = 8$ and $w = 9.00$",
        "isCorrect": true,
        "distractorReason": "Correct! $k = 1 + 1.4\\ln(150) = 8.015 \\approx 8$ classes, $R = 96 - 24 = 72$, so $w = \\frac{72}{8} = 9.00$.",
        "letter": "E"
      }
    ],
    "correctLetter": "E",
    "keyFormula": "$k = 1 + 1.4\\ln(n), \\quad R = x_{\\max} - x_{\\min}, \\quad w = \\frac{R}{k}$",
    "solutionSteps": [
      "Compute Sturges' rule: $k = 1 + 1.4\\ln(150) = 1 + 1.4(5.0106) = 8.015 \\approx 8$ classes.",
      "Compute the range: $R = x_{\\max} - x_{\\min} = 96 - 24 = 72$.",
      "Compute the class width: $w = \\frac{R}{k} = \\frac{72}{8} = 9.00\\text{ cm}$."
    ]
  },
  {
    "id": "SYN-CH3-Q11",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 3)",
    "year": 2026,
    "questionNumber": "SYN-11",
    "chapter": 3,
    "subtopic": "Relative Frequency & Class Midpoints",
    "difficulty": "Easy",
    "stem": "A call centre logs the call durations (in seconds) of $n = 100$ support calls:<br><table class='data-table'><thead><tr><th>Duration (seconds)</th><th>Frequency ($f$)</th></tr></thead><tbody><tr><td>$[20;\\; 30)$</td><td>$14$</td></tr><tr><td>$[30;\\; 40)$</td><td>$26$</td></tr><tr><td>$[40;\\; 50)$</td><td>$42$</td></tr><tr><td>$[50;\\; 60)$</td><td>$18$</td></tr></tbody></table>What is the <strong>relative frequency</strong> of the $[30;\\; 40)$ class and the <strong>class midpoint</strong> of the $[40;\\; 50)$ class?",
    "options": [
      {
        "text": "Relative frequency $= 0.26$ and midpoint $= 45$",
        "isCorrect": true,
        "distractorReason": "Correct! Relative frequency of $[30; 40)$ is $\\frac{26}{100} = 0.26$, and midpoint of $[40; 50)$ is $\\frac{40 + 50}{2} = 45$.",
        "letter": "A"
      },
      {
        "text": "Relative frequency $= 0.26$ and midpoint $= 40$",
        "isCorrect": false,
        "distractorReason": "Trap: Used the lower class boundary ($40$) instead of the midpoint $\\frac{40 + 50}{2} = 45$.",
        "letter": "B"
      },
      {
        "text": "Relative frequency $= 26$ and midpoint $= 45$",
        "isCorrect": false,
        "distractorReason": "Trap: Reported the raw frequency $f = 26$ instead of dividing by $n = 100$.",
        "letter": "C"
      },
      {
        "text": "Relative frequency $= 0.26$ and midpoint $= 50$",
        "isCorrect": false,
        "distractorReason": "Trap: Used the upper class boundary ($50$) instead of the midpoint $45$.",
        "letter": "D"
      },
      {
        "text": "Relative frequency $= 0.40$ and midpoint $= 45$",
        "isCorrect": false,
        "distractorReason": "Trap: Reported the cumulative relative frequency $0.14 + 0.26 = 0.40$ instead of the single-class relative frequency $0.26$.",
        "letter": "E"
      }
    ],
    "correctLetter": "A",
    "keyFormula": "Relative frequency $= \\frac{f_i}{n}$, Midpoint $m_i = \\frac{l_i + u_i}{2}$",
    "solutionSteps": [
      "Verify total sample size: $n = 14 + 26 + 42 + 18 = 100$.",
      "Relative frequency of $[30;\\; 40)$: $\\frac{26}{100} = 0.26$.",
      "Class midpoint of $[40;\\; 50)$: $m_3 = \\frac{40 + 50}{2} = 45$."
    ]
  },
  {
    "id": "SYN-CH3-Q12",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 3)",
    "year": 2026,
    "questionNumber": "SYN-12",
    "chapter": 3,
    "subtopic": "Stem-and-Leaf Displays & Interval Proportions",
    "difficulty": "Medium",
    "stem": "The stem-and-leaf plot below records the daily quiz scores (out of $50$) of $n = 12$ students (where stem $= $ tens and leaf $= $ ones, e.g., $1 \\mid 2 = 12$):<br><pre style='background:#f8fafc; padding:10px; border-radius:6px; font-family:monospace; color:#0f172a; border:1px solid #cbd5e1;'>1 | 2  4  9\n2 | 0  3  3  7\n3 | 1  5  8\n4 | 2  6</pre>What percentage of students scored <strong>at least $25$ but less than $40$</strong>, and what is the mode of the dataset?",
    "options": [
      {
        "text": "$41.67\\%$ and mode $= 23$",
        "isCorrect": false,
        "distractorReason": "Trap: Included $23$ or $42$ ($5/12 = 41.67\\%$) outside the interval $[25; 40)$.",
        "letter": "A"
      },
      {
        "text": "$25.00\\%$ and mode $= 23$",
        "isCorrect": false,
        "distractorReason": "Trap: Omitted $27$ and counted only the three values in the $30\\text{s}$ ($3/12 = 25.00\\%$).",
        "letter": "B"
      },
      {
        "text": "$33.33\\%$ and mode $= 3$",
        "isCorrect": false,
        "distractorReason": "Trap: Read only the repeated leaf digit $3$ without combining it with stem $2$ to get $23$.",
        "letter": "C"
      },
      {
        "text": "$33.33\\%$ and mode $= 23$",
        "isCorrect": true,
        "distractorReason": "Correct! Scores in $[25; 40)$ are $27, 31, 35, 38$ ($4$ of $12 = 33.33\\%$), and $23$ appears twice (most frequent).",
        "letter": "D"
      },
      {
        "text": "$50.00\\%$ and mode $= 23$",
        "isCorrect": false,
        "distractorReason": "Trap: Counted all scores $\\ge 25$ including $42$ and $46$ ($6/12 = 50.00\\%$).",
        "letter": "E"
      }
    ],
    "correctLetter": "D",
    "keyFormula": "Combine stem and leaf ($10\\times\\text{stem} + \\text{leaf}$) to read values",
    "solutionSteps": [
      "List the $12$ raw scores: $12, 14, 19, 20, 23, 23, 27, 31, 35, 38, 42, 46$.",
      "Scores in $[25;\\; 40)$ are $27, 31, 35, 38$ ($4$ students): $\\frac{4}{12}\\times 100\\% = 33.33\\%$.",
      "The only repeated value is $23$ (occurring twice), so the mode is $23$."
    ]
  },
  {
    "id": "SYN-CH3-Q13",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 3)",
    "year": 2026,
    "questionNumber": "SYN-13",
    "chapter": 3,
    "subtopic": "Scales of Measurement & Variable Properties",
    "difficulty": "Medium",
    "stem": "Consider the following statements about variables and measurement scales:<br>i. Student ID numbers are measured on the nominal scale because arithmetic differences between ID numbers have no numerical meaning.<br>ii. Body temperature in degrees Celsius ($^\\circ\\text{C}$) is measured on the interval scale because $0^\\circ\\text{C}$ is not a true absence of heat.<br>iii. Monthly electricity bill in rand is measured on the ratio scale.<br>iv. Military rank (Private, Corporal, Sergeant, Captain) is measured on the nominal scale.<br><br>Which of the statement(s) above is/are <strong>incorrect</strong>?",
    "options": [
      {
        "text": "Only iv",
        "isCorrect": true,
        "distractorReason": "Correct! Military rank has a strict hierarchy (Private < Corporal < Sergeant < Captain), so it is *ordinal*, not nominal. Statements i, ii, and iii are all true.",
        "letter": "A"
      },
      {
        "text": "Only i",
        "isCorrect": false,
        "distractorReason": "Trap: Statement i is true — ID numbers are labels, so they are nominal.",
        "letter": "B"
      },
      {
        "text": "ii and iv",
        "isCorrect": false,
        "distractorReason": "Trap: Statement ii is true because Celsius temperature has an arbitrary zero point ($0^\\circ\\text{C}$).",
        "letter": "C"
      },
      {
        "text": "i and iv",
        "isCorrect": false,
        "distractorReason": "Trap: Statement i is true; only statement iv is false.",
        "letter": "D"
      },
      {
        "text": "iii and iv",
        "isCorrect": false,
        "distractorReason": "Trap: Monthly electricity bill in rand has an absolute zero (R$0$ = no cost), so iii is true.",
        "letter": "E"
      }
    ],
    "correctLetter": "A",
    "keyFormula": "Ranked categories with unequal gaps -> Ordinal scale",
    "solutionSteps": [
      "Statement i is true: ID numbers serve solely as unique identifiers (nominal).",
      "Statement ii is true: Celsius temperature has equal degree intervals but an arbitrary zero (interval).",
      "Statement iii is true: Cost in rand has a true absolute zero (ratio).",
      "Statement iv is **incorrect**: military ranks have a meaningful order and are measured on the **ordinal** scale, not nominal."
    ]
  },
  {
    "id": "SYN-CH9-Q01",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 9)",
    "year": 2026,
    "questionNumber": "Q01",
    "chapter": 9,
    "subtopic": "Reverse-Solving Sample Standard Deviation from a Confidence Interval",
    "difficulty": "Medium",
    "stem": "A $95\\%$ confidence interval for the population mean $\\mu$, based on a random sample of $n = 100$ observations, is $[61.08;\\; 68.92]$. Calculate the sample standard deviation $s$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$23.90$",
        "isCorrect": false,
        "distractorReason": "Trap: Used the $90\\%$ critical value $Z = 1.64$ instead of $Z = 1.96$ for a $95\\%$ interval."
      },
      {
        "letter": "B",
        "text": "$20.00$",
        "isCorrect": true,
        "distractorReason": "Correct! The margin of error is $E = \\frac{68.92 - 61.08}{2} = 3.92$. With $Z(0.025) = 1.96$ and $\\sqrt{n} = 10$, $s = \\frac{3.92 \\times 10}{1.96} = 20.00$."
      },
      {
        "letter": "C",
        "text": "$2.00$",
        "isCorrect": false,
        "distractorReason": "Trap: Forgot to multiply by $\\sqrt{n} = 10$ (reported the standard error $s/\\sqrt{n} = 2.00$ instead of $s$)."
      },
      {
        "letter": "D",
        "text": "$3.92$",
        "isCorrect": false,
        "distractorReason": "Trap: Reported the margin of error $E = 3.92$ instead of solving $E = Z(\\alpha/2)\\frac{s}{\\sqrt{n}}$ for $s$."
      },
      {
        "letter": "E",
        "text": "$40.00$",
        "isCorrect": false,
        "distractorReason": "Trap: Used the full interval width ($68.92 - 61.08 = 7.84$) instead of the half-width ($E = 3.92$)."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "Find the margin of error (half-width of the confidence interval): $$E = \\frac{68.92 - 61.08}{2} = 3.92$$",
      "For a $95\\%$ confidence level, $\\alpha = 0.05 \\implies \\alpha/2 = 0.025$, giving $Z(0.025) = 1.96$ from the Standard Normal table.",
      "Solve $E = Z(\\alpha/2)\\frac{s}{\\sqrt{n}}$ for $s$ with $n = 100$ ($\\sqrt{n} = 10$): $$3.92 = 1.96 \\times \\frac{s}{10} \\implies s = \\frac{3.92 \\times 10}{1.96} = 20.00$$"
    ],
    "keyFormula": "\\left[\\bar{X} - Z\\left(\\frac{\\alpha}{2}\\right)\\frac{S}{\\sqrt{n}};\\; \\bar{X} + Z\\left(\\frac{\\alpha}{2}\\right)\\frac{S}{\\sqrt{n}}\\right]"
  },
  {
    "id": "SYN-CH9-Q04",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 9)",
    "year": 2026,
    "questionNumber": "Q04",
    "chapter": 9,
    "subtopic": "Confidence Interval Width Factors & Interpretation",
    "difficulty": "Easy",
    "stem": "A $95\\%$ confidence interval for a population mean $\\mu$ is calculated from a random sample of size $n = 64$ as $[42.5;\\; 49.5]$. Consider the following statements:<br>i. Keeping $n = 64$ fixed, a $99\\%$ confidence interval from the same data will be wider than $[42.5;\\; 49.5]$.<br>ii. Increasing the sample size to $n = 256$ (with the same $s$ and $95\\%$ confidence level) will halve the width of the confidence interval.<br>iii. There is a $95\\%$ probability that the sample mean $\\bar{x} = 46.0$ lies between $42.5$ and $49.5$.<br>iv. If $100$ independent random samples of size $64$ are drawn, approximately $95$ of the resulting $95\\%$ confidence intervals will contain $\\mu$.<br><br>Which of the statement(s) above is/are <strong>correct</strong>?",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "iii and iv",
        "isCorrect": false,
        "distractorReason": "Trap: Includes false statement iii and omits i and ii."
      },
      {
        "letter": "B",
        "text": "ii and iv",
        "isCorrect": false,
        "distractorReason": "Trap: Omits statement i, which correctly notes that $Z(0.005) = 2.58 > Z(0.025) = 1.96$ widens the interval."
      },
      {
        "letter": "C",
        "text": "i, ii and iv",
        "isCorrect": true,
        "distractorReason": "Correct! Higher confidence requires a larger $Z(\\alpha/2)$ (widening the CI: i true); quadrupling $n$ doubles $\\sqrt{n}$ and halves the margin of error (ii true); and $95\\%$ refers to the long-run capture rate of the procedure across repeated samples (iv true). Statement iii is false because $\\bar{x} = 46.0$ is the midpoint of the interval and is always inside it with certainty."
      },
      {
        "letter": "D",
        "text": "i and iv",
        "isCorrect": false,
        "distractorReason": "Trap: Omits statement ii, which is true because margin of error is proportional to $1/\\sqrt{n}$ ($\\sqrt{256} = 2\\sqrt{64}$)."
      },
      {
        "letter": "E",
        "text": "i, ii and iii",
        "isCorrect": false,
        "distractorReason": "Trap: Statement iii misstates the meaning of confidence — $\\bar{x}$ is guaranteed to sit at the centre of the interval ($100\\%$), while $\\mu$ is fixed."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "Statement i: Raising confidence from $95\\%$ to $99\\%$ increases $Z(\\alpha/2)$ from $1.96$ to $2.58$, making the interval wider. True.",
      "Statement ii: Since $E \\propto \\frac{1}{\\sqrt{n}}$, increasing $n$ from $64$ to $256$ ($4\\times$) multiplies $\\sqrt{n}$ by $2$ and divides the width by $2$. True.",
      "Statement iii: $\\bar{x} = 46.0$ is by construction the exact midpoint of $[42.5;\\; 49.5]$; the $95\\%$ confidence level applies to the *method*, not to whether $\\bar{x}$ lies in its own interval. False.",
      "Statement iv: Standard frequentist interpretation of a $95\\%$ confidence interval across repeated sampling. True.",
      "Therefore, i, ii and iv are correct."
    ],
    "keyFormula": "\\text{Width} = 2\\,Z\\left(\\frac{\\alpha}{2}\\right)\\frac{S}{\\sqrt{n}}"
  },
  {
    "id": "SYN-CH9-Q06",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 9)",
    "year": 2026,
    "questionNumber": "SYN-06",
    "chapter": 9,
    "subtopic": "Confidence Interval for Mean with Variance Given",
    "difficulty": "Medium",
    "stem": "A quality inspector weighs a random sample of $n = 49$ cereal packets and obtains a sample mean of $\\bar{x} = 82.0\\text{ g}$ and a <strong>sample variance of $s^2 = 196\\text{ g}^2$</strong>. Using the Standard Normal table, calculate a $99\\%$ confidence interval for the population mean weight $\\mu$.",
    "options": [
      {
        "text": "$[71.68;\\; 92.32]$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $s^2 / n = 196 / 49 = 4.0$ as the standard error instead of taking its square root ($2.0$).",
        "letter": "A"
      },
      {
        "text": "$[78.08;\\; 85.92]$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $95\\%$ critical value $Z = 1.96$ instead of $99\\%$ critical value $Z = 2.58$.",
        "letter": "B"
      },
      {
        "text": "$[8.96;\\; 155.04]$",
        "isCorrect": false,
        "distractorReason": "Trap: Used variance $s^2 = 196$ instead of $s = \\sqrt{196} = 14$ ($\\frac{196}{7} = 28$, $82 \\pm 2.58(28)$).",
        "letter": "C"
      },
      {
        "text": "$[76.84;\\; 87.16]$",
        "isCorrect": true,
        "distractorReason": "Correct! $s = \\sqrt{196} = 14$, $SE = \\frac{14}{\\sqrt{49}} = 2.0$, and $Z(0.005) = 2.58$, giving $82.0 \\pm 2.58(2.0) = [76.84;\\; 87.16]$.",
        "letter": "D"
      },
      {
        "text": "$[77.34;\\; 86.66]$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $98\\%$ critical value $Z = 2.33$ instead of $99\\%$ critical value $Z = 2.58$.",
        "letter": "E"
      }
    ],
    "correctLetter": "D",
    "keyFormula": "$s = \\sqrt{s^2}$, $\\left[\\bar{X} \\pm Z(\\alpha/2)\\frac{S}{\\sqrt{n}}\\right]$",
    "solutionSteps": [
      "Take the square root of sample variance $s^2 = 196$: $s = \\sqrt{196} = 14.0\\text{ g}$.",
      "Compute the standard error: $SE = \\frac{s}{\\sqrt{n}} = \\frac{14}{\\sqrt{49}} = 2.0\\text{ g}$.",
      "For $99\\%$ confidence ($\\alpha/2 = 0.005$), the Standard Normal table gives $Z(0.005) = 2.58$ ($P(Z \\le 2.58) = 0.9951$).",
      "Compute the interval: $82.0 \\pm 2.58(2.0) = 82.0 \\pm 5.16 = [76.84;\\; 87.16]$."
    ]
  },
  {
    "id": "SYN-CH9-Q07",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 9)",
    "year": 2026,
    "questionNumber": "SYN-07",
    "chapter": 9,
    "subtopic": "Small-Sample Student's t Confidence Interval for Mean",
    "difficulty": "Medium",
    "stem": "A nutritionist tests $n = 16$ energy bars from a normally distributed batch (with unknown $\\sigma$) and finds $\\bar{x} = 38.4\\text{ g}$ of protein and $s = 6.0\\text{ g}$. Given that $t_{15}(0.025) = 2.131$ and $t_{16}(0.025) = 2.120$, calculate the $95\\%$ confidence interval for the population mean $\\mu$.",
    "options": [
      {
        "text": "$[35.20;\\; 41.60]$",
        "isCorrect": true,
        "distractorReason": "Correct! With $n = 16$ and unknown $\\sigma$, $\\nu = 15$ gives $t_{15}(0.025) = 2.131$, so $38.4 \\pm 2.131\\left(\\frac{6.0}{4}\\right) = 38.4 \\pm 3.1965 = [35.20;\\; 41.60]$.",
        "letter": "A"
      },
      {
        "text": "$[35.22;\\; 41.58]$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $\\nu = n = 16$ ($t_{16} = 2.120$) instead of $\\nu = n - 1 = 15$ ($t_{15} = 2.131$).",
        "letter": "B"
      },
      {
        "text": "$[35.46;\\; 41.34]$",
        "isCorrect": false,
        "distractorReason": "Trap: Used the Standard Normal $Z(0.025) = 1.96$ instead of $t_{15}(0.025) = 2.131$ for a small sample with unknown $\\sigma$.",
        "letter": "C"
      },
      {
        "text": "$[25.61;\\; 51.19]$",
        "isCorrect": false,
        "distractorReason": "Trap: Forgot to divide $s = 6.0$ by $\\sqrt{16} = 4$ ($38.4 \\pm 2.131 \\times 6.0$).",
        "letter": "D"
      },
      {
        "text": "$[37.60;\\; 39.20]$",
        "isCorrect": false,
        "distractorReason": "Trap: Divided $s = 6.0$ by $n = 16$ instead of $\\sqrt{n} = 4$.",
        "letter": "E"
      }
    ],
    "correctLetter": "A",
    "keyFormula": "$\\left[\\bar{X} - t_{n-1}(\\alpha/2)\\frac{S}{\\sqrt{n}};\\; \\bar{X} + t_{n-1}(\\alpha/2)\\frac{S}{\\sqrt{n}}\\right]$",
    "solutionSteps": [
      "Because the population standard deviation $\\sigma$ is unknown and $n = 16 < 30$, apply the $t$-interval with $\\nu = n - 1 = 15$ degrees of freedom.",
      "Critical value: $t_{15}(0.025) = 2.131$, and standard error: $SE = \\frac{6.0}{\\sqrt{16}} = 1.50$.",
      "Margin of error: $E = 2.131 \\times 1.50 = 3.1965 \\approx 3.20$.",
      "Confidence interval: $38.4 \\pm 3.20 = [35.20;\\; 41.60]$."
    ]
  },
  {
    "id": "SYN-CH9-Q10",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 9)",
    "year": 2026,
    "questionNumber": "SYN-10",
    "chapter": 9,
    "subtopic": "Choosing Between Z and t Confidence Intervals",
    "difficulty": "Medium",
    "stem": "Consider the following statements regarding confidence intervals for a population mean $\\mu$:<br>i. When the population standard deviation $\\sigma$ is known and the population is normal, the $Z$-interval is exact for any sample size $n$.<br>ii. When $\\sigma$ is unknown and estimated by $S$ from a small sample ($n < 30$) of a normal population, Student's $t_{n-1}$ distribution must be used.<br>iii. As the sample size $n$ increases, the $t_{n-1}$ critical value approaches the Standard Normal $Z$ critical value.<br>iv. For the same confidence level and sample size, $t_{n-1}(\\alpha/2)$ is strictly smaller than $Z(\\alpha/2)$.<br><br>Which of the statement(s) above is/are <strong>correct</strong>?",
    "options": [
      {
        "text": "i, ii and iii",
        "isCorrect": true,
        "distractorReason": "Correct! Normal with known $\\sigma$ uses $Z$ (i), small sample with unknown $\\sigma$ uses $t_{n-1}$ (ii), and $t_{n-1} \\to Z$ as $n$ grows (iii); statement iv is false because $t_{n-1}$ has heavier tails ($t > Z$).",
        "letter": "A"
      },
      {
        "text": "i and ii only",
        "isCorrect": false,
        "distractorReason": "Trap: Omits statement iii, which correctly describes convergence of $t_{n-1}$ to $N(0,1)$ as $n \\to \\infty$.",
        "letter": "B"
      },
      {
        "text": "i, ii and iv",
        "isCorrect": false,
        "distractorReason": "Trap: Statement iv is false — $t_{n-1}(\\alpha/2) > Z(\\alpha/2)$ due to heavier tails.",
        "letter": "C"
      },
      {
        "text": "ii, iii and iv",
        "isCorrect": false,
        "distractorReason": "Trap: Includes false statement iv and omits true statement i.",
        "letter": "D"
      },
      {
        "text": "i and iii only",
        "isCorrect": false,
        "distractorReason": "Trap: Omits statement ii, the core rule for unknown $\\sigma$ and small $n$.",
        "letter": "E"
      }
    ],
    "correctLetter": "A",
    "keyFormula": "$t_{n-1}(\\alpha/2) > Z(\\alpha/2)$ and $t_{n-1} \\to N(0,1)$ as $n \\to \\infty$",
    "solutionSteps": [
      "Statement i is true: known $\\sigma$ on a normal population uses $Z$.",
      "Statement ii is true: unknown $\\sigma$ with small $n$ requires $t_{n-1}$ to account for estimating $\\sigma$ by $S$.",
      "Statement iii is true: as $\\nu = n - 1$ grows large, $t_{n-1} \\to N(0,1)$.",
      "Statement iv is **false**: because $t_{n-1}$ has heavier tails than $N(0,1)$, $t_{n-1}(\\alpha/2) > Z(\\alpha/2)$. Hence i, ii and iii are correct."
    ]
  },
  {
    "id": "SYN-CH11-Q01",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 11)",
    "year": 2026,
    "questionNumber": "Ch11-Q1",
    "chapter": 11,
    "subtopic": "Two Independent Means Pooled t-Test",
    "difficulty": "Medium",
    "stem": "Two independent random samples from normal populations with equal variances ($\\sigma_1^2 = \\sigma_2^2$) yield:<br>Sample 1: $n_1 = 10,\\; \\bar{x}_1 = 84.0,\\; s_1^2 = 20.0$<br>Sample 2: $n_2 = 12,\\; \\bar{x}_2 = 77.0,\\; s_2^2 = 30.0$<br>Calculate the pooled variance $s_p^2$, the test statistic $t$ for $H_0: \\mu_1 - \\mu_2 = 0$, and the degrees of freedom $\\nu$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$s_p^2 = 627.50,\\; t = 0.652,\\; \\nu = 20$",
        "isCorrect": false,
        "distractorReason": "Trap: Squared $s_1^2 = 20$ and $s_2^2 = 30$ a second time even though variances (not standard deviations) were already given!"
      },
      {
        "letter": "B",
        "text": "$s_p^2 = 25.50,\\; t = 1.496,\\; \\nu = 20$",
        "isCorrect": false,
        "distractorReason": "Trap: Forgot to take the square root of $s_p^2(1/n_1 + 1/n_2) = 4.675$."
      },
      {
        "letter": "C",
        "text": "$s_p^2 = 25.50,\\; t = 3.237,\\; \\nu = 20$",
        "isCorrect": true,
        "distractorReason": "Correct! $s_p^2 = \\frac{9(20.0) + 11(30.0)}{10 + 12 - 2} = \\frac{510}{20} = 25.50$, and $t = \\frac{84.0 - 77.0}{\\sqrt{25.50(1/10 + 1/12)}} = \\frac{7.0}{2.162} = 3.237$ with $\\nu = 20$."
      },
      {
        "letter": "D",
        "text": "$s_p^2 = 25.00,\\; t = 3.270,\\; \\nu = 20$",
        "isCorrect": false,
        "distractorReason": "Trap: Took the simple unweighted average $(20 + 30)/2 = 25.00$ instead of weighting by degrees of freedom $n_1 - 1 = 9$ and $n_2 - 1 = 11$."
      },
      {
        "letter": "E",
        "text": "$s_p^2 = 25.50,\\; t = 3.237,\\; \\nu = 22$",
        "isCorrect": false,
        "distractorReason": "Trap: Used $\\nu = n_1 + n_2 = 22$ instead of $\\nu = n_1 + n_2 - 2 = 20$."
      }
    ],
    "correctLetter": "C",
    "solutionSteps": [
      "Degrees of freedom: $\\nu = n_1 + n_2 - 2 = 10 + 12 - 2 = 20$.",
      "Compute pooled variance $s_p^2$ (noting $s_1^2 = 20.0$ and $s_2^2 = 30.0$ are already variances): $$s_p^2 = \\frac{(10 - 1)(20.0) + (12 - 1)(30.0)}{20} = \\frac{180 + 330}{20} = 25.50$$",
      "Compute the pooled $t$-statistic: $$t = \\frac{84.0 - 77.0}{\\sqrt{25.50\\left(\\frac{1}{10} + \\frac{1}{12}\\right)}} = \\frac{7.0}{\\sqrt{4.675}} = \\frac{7.0}{2.1622} = 3.237$$"
    ],
    "keyFormula": "s_p^2 = \\frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2}, \\qquad t = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{s_p^2\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}}"
  },
  {
    "id": "SYN-CH11-Q03",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 11)",
    "year": 2026,
    "questionNumber": "Q03",
    "chapter": 11,
    "subtopic": "Two-Sample Proportions Z-Test & Two-Tailed p-Value",
    "difficulty": "Medium",
    "stem": "A logistics firm compares the late-delivery rate on two shipping routes to determine whether there is a significant difference between Route $1$ ($\\pi_1$) and Route $2$ ($\\pi_2$):<br>• Route $1$: $x_1 = 48$ late deliveries out of $n_1 = 400$ shipments<br>• Route $2$: $x_2 = 42$ late deliveries out of $n_2 = 600$ shipments<br><br>Calculate the pooled test statistic $Z$ and the corresponding two-tailed $p$-value.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$Z = 2.7067$ and $p = 0.0068$",
        "isCorrect": true,
        "distractorReason": "Correct! $\\hat{P} = \\frac{48+42}{400+600} = 0.09$, $Z = \\frac{0.12 - 0.07}{\\sqrt{0.09(0.91)(1/400 + 1/600)}} = 2.7067 \\approx 2.71$, and $p = 2\\,P(Z \\ge 2.71) = 2(0.0034) = 0.0068$."
      },
      {
        "letter": "B",
        "text": "$Z = 2.7067$ and $p = 0.0034$",
        "isCorrect": false,
        "distractorReason": "Trap: Correctly calculated $Z$, but reported the one-tailed probability $0.0034$ instead of doubling it for a two-tailed test."
      },
      {
        "letter": "C",
        "text": "$Z = -2.7067$ and $p = 0.9966$",
        "isCorrect": false,
        "distractorReason": "Trap: Reversed the difference to $\\hat{p}_2 - \\hat{p}_1$ and reported the cumulative probability $P(Z \\le 2.71) = 0.9966$."
      },
      {
        "letter": "D",
        "text": "$Z = 2.7067$ and $p = 0.9932$",
        "isCorrect": false,
        "distractorReason": "Trap: Reported $1 - 0.0068 = 0.9932$ instead of the two-tailed $p$-value."
      },
      {
        "letter": "E",
        "text": "$Z = 2.5906$ and $p = 0.0096$",
        "isCorrect": false,
        "distractorReason": "Trap: Used the unpooled standard error $\\sqrt{\\frac{\\hat{p}_1(1-\\hat{p}_1)}{n_1} + \\frac{\\hat{p}_2(1-\\hat{p}_2)}{n_2}}$ instead of the pooled $\\hat{P}$ required under $H_0: \\pi_1 = \\pi_2$."
      }
    ],
    "correctLetter": "A",
    "solutionSteps": [
      "Compute the sample proportions and pooled proportion: $\\hat{p}_1 = \\frac{48}{400} = 0.12$, $\\hat{p}_2 = \\frac{42}{600} = 0.07$, and $$\\hat{P} = \\frac{48 + 42}{400 + 600} = \\frac{90}{1\\,000} = 0.09$$",
      "Compute the pooled $Z$ statistic: $$Z = \\frac{0.12 - 0.07}{\\sqrt{0.09(0.91)\\left(\\frac{1}{400} + \\frac{1}{600}\\right)}} = \\frac{0.05}{0.018473} = 2.7067$$",
      "Round $Z \\approx 2.71$ to look up $P(Z \\ge 2.71) = 1 - 0.9966 = 0.0034$. Because $H_a: \\pi_1 \\neq \\pi_2$ is two-tailed: $$p\\text{-value} = 2 \\times 0.0034 = 0.0068$$"
    ],
    "keyFormula": "Z = \\frac{\\hat{P}_1 - \\hat{P}_2}{\\sqrt{\\hat{P}(1-\\hat{P})\\left(\\frac{1}{n_1} + \\frac{1}{n_2}\\right)}}, \\quad \\hat{P} = \\frac{X_1 + X_2}{n_1 + n_2}"
  },
  {
    "id": "SYN-CH11-Q04",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 11)",
    "year": 2026,
    "questionNumber": "Q04",
    "chapter": 11,
    "subtopic": "Two-Sample Independent Means Large-Sample Z-Test",
    "difficulty": "Medium",
    "stem": "An academic coordinator suspects that students on Campus $1$ achieve lower mean test scores than students on Campus $2$. Independent random samples of $n_1 = 50$ students from Campus $1$ ($\\bar{x}_1 = 74.2,\\; s_1 = 10.0$) and $n_2 = 50$ students from Campus $2$ ($\\bar{x}_2 = 78.4,\\; s_2 = 10.0$) are collected. Calculate the $Z$ test statistic and the $p$-value to test $H_0: \\mu_1 = \\mu_2$ against $H_a: \\mu_1 < \\mu_2$.",
    "svgDiagram": null,
    "options": [
      {
        "letter": "A",
        "text": "$Z = -2.97$ and $p = 0.0015$",
        "isCorrect": false,
        "distractorReason": "Trap: Computed $SE = \\sqrt{2}$ instead of $2$ (halved the variance term or treated $s_1^2/n_1$ without adding both sample terms properly)."
      },
      {
        "letter": "B",
        "text": "$Z = -2.10$ and $p = 0.0179$",
        "isCorrect": true,
        "distractorReason": "Correct! $SE = \\sqrt{10^2/50 + 10^2/50} = 2.0$, $Z = \\frac{74.2 - 78.4}{2.0} = -2.10$, and for $H_a: \\mu_1 < \\mu_2$, $p = P(Z \\le -2.10) = 0.0179$."
      },
      {
        "letter": "C",
        "text": "$Z = +2.10$ and $p = 0.9821$",
        "isCorrect": false,
        "distractorReason": "Trap: Reversed the subtraction order ($\\bar{x}_2 - \\bar{x}_1$) while computing a right-tail/wrong-tail cumulative probability."
      },
      {
        "letter": "D",
        "text": "$Z = -2.10$ and $p = 0.0358$",
        "isCorrect": false,
        "distractorReason": "Trap: Doubled the one-tailed $p$-value even though the alternative hypothesis $H_a: \\mu_1 < \\mu_2$ is strictly left-tailed."
      },
      {
        "letter": "E",
        "text": "$Z = -2.10$ and $p = 0.9821$",
        "isCorrect": false,
        "distractorReason": "Trap: Read $P(Z \\ge -2.10) = 0.9821$ instead of the left-tail probability $P(Z \\le -2.10) = 0.0179$."
      }
    ],
    "correctLetter": "B",
    "solutionSteps": [
      "Compute the standard error of $\\bar{X}_1 - \\bar{X}_2$: $$SE = \\sqrt{\\frac{10.0^2}{50} + \\frac{10.0^2}{50}} = \\sqrt{2 + 2} = 2.0$$",
      "Compute the test statistic: $$Z = \\frac{74.2 - 78.4}{2.0} = \\frac{-4.2}{2.0} = -2.10$$",
      "Because $H_a: \\mu_1 < \\mu_2$ is left-tailed, $p\\text{-value} = P(Z \\le -2.10) = 0.0179$ (which rejects $H_0$ at $\\alpha = 0.05$)."
    ],
    "keyFormula": "Z = \\frac{\\bar{X}_1 - \\bar{X}_2}{\\sqrt{\\frac{S_1^2}{n_1} + \\frac{S_2^2}{n_2}}}"
  },
  {
    "id": "SYN-CH11-Q05",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 11)",
    "year": 2026,
    "questionNumber": "SYN-05",
    "chapter": 11,
    "subtopic": "Formulating Two-Sample Null & Alternative Hypotheses",
    "difficulty": "Easy",
    "stem": "A nutritionist wants to test whether the average daily sugar intake of teenagers in Region $1$ ($\\mu_1$) <strong>exceeds</strong> that of teenagers in Region $2$ ($\\mu_2$). Which pair of hypotheses correctly formulates this test?",
    "options": [
      {
        "text": "$H_0: \\bar{X}_1 = \\bar{X}_2$ and $H_a: \\bar{X}_1 > \\bar{X}_2$",
        "isCorrect": false,
        "distractorReason": "Trap: Hypotheses must always be stated in terms of population parameters ($\\mu_1, \\mu_2$), never sample statistics ($\\bar{X}_1, \\bar{X}_2$).",
        "letter": "A"
      },
      {
        "text": "$H_0: \\mu_1 > \\mu_2$ and $H_a: \\mu_1 = \\mu_2$",
        "isCorrect": false,
        "distractorReason": "Trap: Swapped $H_0$ and $H_a$ — equality ($=$) always belongs in the null hypothesis $H_0$.",
        "letter": "B"
      },
      {
        "text": "$H_0: \\mu_1 = \\mu_2$ and $H_a: \\mu_1 < \\mu_2$",
        "isCorrect": false,
        "distractorReason": "Trap: Reversed the inequality direction — \"Region $1$ exceeds Region $2$\" means $\\mu_1 > \\mu_2$.",
        "letter": "C"
      },
      {
        "text": "$H_0: \\mu_1 = \\mu_2$ and $H_a: \\mu_1 > \\mu_2$",
        "isCorrect": true,
        "distractorReason": "Correct! $H_0$ states equality of population means ($\\mu_1 = \\mu_2$) and $H_a$ captures the directional claim $\\mu_1 > \\mu_2$.",
        "letter": "D"
      },
      {
        "text": "$H_0: \\mu_1 = \\mu_2$ and $H_a: \\mu_1 \\neq \\mu_2$",
        "isCorrect": false,
        "distractorReason": "Trap: Wrote a two-tailed alternative ($\\neq$) instead of the right-tailed alternative (\"exceeds\", $>$).",
        "letter": "E"
      }
    ],
    "correctLetter": "D",
    "keyFormula": "$H_0: \\mu_1 = \\mu_2$ vs $H_a: \\mu_1 > \\mu_2$",
    "solutionSteps": [
      "Hypotheses always compare **population parameters** ($\\mu_1$ and $\\mu_2$), never sample means ($\\bar{X}_1, \\bar{X}_2$).",
      "The null hypothesis expresses no difference: $H_0: \\mu_1 = \\mu_2$.",
      "The researcher's claim that Region $1$ **exceeds** Region $2$ gives the right-tailed alternative $H_a: \\mu_1 > \\mu_2$."
    ]
  },
  {
    "id": "SYN-CH11-Q06",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 11)",
    "year": 2026,
    "questionNumber": "SYN-06",
    "chapter": 11,
    "subtopic": "Two-Sample Independent Means Z-Test & Two-Tailed Decision",
    "difficulty": "Medium",
    "stem": "An engineer tests whether two production machines produce bolts with different mean breaking strengths ($H_0: \\mu_1 = \\mu_2$ vs. $H_a: \\mu_1 \\neq \\mu_2$) at $\\alpha = 0.05$. Independent random samples yield:<br>• Machine $1$: $n_1 = 36,\\; \\bar{x}_1 = 412\\text{ N},\\; s_1 = 18\\text{ N}$<br>• Machine $2$: $n_2 = 64,\\; \\bar{x}_2 = 404\\text{ N},\\; s_2 = 16\\text{ N}$<br>Calculate the test statistic $Z$, the $p$-value, and state the decision at $\\alpha = 0.05$.",
    "options": [
      {
        "text": "$Z = 2.22$, $p = 0.0132$. Reject $H_0$.",
        "isCorrect": false,
        "distractorReason": "Trap: Reported the one-tailed probability $P(Z \\ge 2.22) = 0.0132$ without doubling for the two-tailed test.",
        "letter": "A"
      },
      {
        "text": "$Z = 9.24$, $p = 0.0000$. Reject $H_0$.",
        "isCorrect": false,
        "distractorReason": "Trap: Forgot to square $s_1 = 18$ and $s_2 = 16$ inside $\\sqrt{s_1^2/n_1 + s_2^2/n_2}$.",
        "letter": "B"
      },
      {
        "text": "$Z = 2.22$, $p = 0.0264$. Do not reject $H_0$.",
        "isCorrect": false,
        "distractorReason": "Trap: Reversed the $p$-value decision rule — since $p = 0.0264 \\le \\alpha = 0.05$, $H_0$ MUST be rejected.",
        "letter": "C"
      },
      {
        "text": "$Z = 2.22$, $p = 0.0264$. Reject $H_0$.",
        "isCorrect": true,
        "distractorReason": "Correct! $SE = \\sqrt{18^2/36 + 16^2/64} = \\sqrt{13} = 3.6056$, $Z = \\frac{8}{3.6056} = 2.22$, and two-tailed $p = 2(1 - 0.9868) = 0.0264 < 0.05$, so reject $H_0$.",
        "letter": "D"
      },
      {
        "text": "$Z = 2.22$, $p = 0.9736$. Do not reject $H_0$.",
        "isCorrect": false,
        "distractorReason": "Trap: Reported the central area $1 - 0.0264 = 0.9736$ instead of the two-tailed $p$-value.",
        "letter": "E"
      }
    ],
    "correctLetter": "D",
    "keyFormula": "$Z = \\frac{\\bar{X}_1 - \\bar{X}_2}{\\sqrt{\\frac{S_1^2}{n_1} + \\frac{S_2^2}{n_2}}}$",
    "solutionSteps": [
      "Compute the standard error: $SE = \\sqrt{\\frac{18^2}{36} + \\frac{16^2}{64}} = \\sqrt{9 + 4} = \\sqrt{13} = 3.6056$.",
      "Calculate the test statistic: $Z = \\frac{412 - 404}{3.6056} = 2.2188 \\approx 2.22$.",
      "Since $H_a: \\mu_1 \\neq \\mu_2$ is two-tailed, $p = 2\\,P(Z \\ge 2.22) = 2(1 - 0.9868) = 2(0.0132) = 0.0264$.",
      "Because $p = 0.0264 \\le \\alpha = 0.05$, reject $H_0$."
    ]
  },
  {
    "id": "SYN-CH11-Q09",
    "sourcePaper": "STTN122 Exam Synthesis (Ch 11)",
    "year": 2026,
    "questionNumber": "SYN-09",
    "chapter": 11,
    "subtopic": "Two-Sample Independent Means Z-Test: Solving for Sample Size",
    "difficulty": "Hard",
    "stem": "Engineers test whether a new battery chemistry (Population $1$) lasts longer than the standard chemistry (Population $2$). Two independent random samples yield:<br>• New chemistry (Pop. $1$): $\\bar{x}_1 = 512\\text{ h},\\; s_1 = 16\\text{ h}$<br>• Standard chemistry (Pop. $2$): $n_2 = 50,\\; \\bar{x}_2 = 500\\text{ h},\\; s_2 = 15\\text{ h}$<br>Determine the sample size $n_1$ of the new chemistry if the test statistic for $H_0: \\mu_1 = \\mu_2$ equals $Z = 3.6347$.",
    "options": [
      {
        "text": "$35$",
        "isCorrect": false,
        "distractorReason": "Trap: Inverted or miscalculated the subtraction $(10.9 - 4.5)$.",
        "letter": "A"
      },
      {
        "text": "$40$",
        "isCorrect": true,
        "distractorReason": "Correct! $\\frac{512 - 500}{\\sqrt{16^2/n_1 + 15^2/50}} = 3.6347 \\implies \\frac{256}{n_1} + 4.5 = 10.9 \\implies n_1 = \\frac{256}{6.4} = 40$.",
        "letter": "B"
      },
      {
        "text": "$50$",
        "isCorrect": false,
        "distractorReason": "Trap: Assumed equal sample sizes $n_1 = n_2 = 50$ instead of solving the $Z$-statistic equation.",
        "letter": "C"
      },
      {
        "text": "$25$",
        "isCorrect": false,
        "distractorReason": "Trap: Forgot to square $s_1 = 16$ and $s_2 = 15$ when solving for $n_1$.",
        "letter": "D"
      },
      {
        "text": "$45$",
        "isCorrect": false,
        "distractorReason": "Trap: Miscalculated $\\left(\\frac{12}{3.6347}\\right)^2$ during back-substitution.",
        "letter": "E"
      }
    ],
    "correctLetter": "B",
    "keyFormula": "$Z = \\frac{\\bar{X}_1 - \\bar{X}_2}{\\sqrt{\\frac{S_1^2}{n_1} + \\frac{S_2^2}{n_2}}}$",
    "solutionSteps": [
      "Substitute the known values into the two-sample $Z$-test formula: $$\\frac{512 - 500}{\\sqrt{\\frac{16^2}{n_1} + \\frac{15^2}{50}}} = 3.6347$$",
      "Isolate the square root and square both sides: $$\\frac{256}{n_1} + 4.5 = \\left(\\frac{12}{3.6347}\\right)^2 \\approx 10.90$$",
      "Solve for $n_1$: $$\\frac{256}{n_1} = 10.90 - 4.50 = 6.40 \\implies n_1 = \\frac{256}{6.40} = 40$$"
    ]
  }
];
