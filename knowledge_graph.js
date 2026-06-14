window.KNOWLEDGE_GRAPH = {
  unlockMasteryThreshold: 0.68,
  nodes: [
    {
      id: "comp-basic",
      name: "Composite functions",
      module: "Functions",
      parentId: "functions-core",
      prerequisiteIds: [],
      difficulty: 3,
      studyCost: 2,
      connectivity: 6,
      avgMarks: 2,
      frequency: 8,
      expensive: false,
      tier: 0,
      lane: 0,
      summary:
        "Substitute one function into another cleanly. Cheap marks, but still needs domain control when the composite is later solved.",
      drills: [
        "Compute fg(x) and gf(x) and explain why order changes the result.",
        "Check whether a composite remains valid under a restriction.",
        "Solve one short equation involving a composite."
      ],
      pastPapers: [
        { label: "2022 Jun P3 Q2", href: "P3_papers/2022/2022-Jun-P3-Question Paper.pdf" },
        { label: "2025 Oct P3 Q1", href: "P3_papers/2025/2025-Oct-P3-Question Paper.pdf" }
      ]
    },
    {
      id: "inverse-basic",
      name: "Inverse functions",
      module: "Functions",
      parentId: "functions-core",
      prerequisiteIds: ["comp-basic"],
      difficulty: 4,
      studyCost: 4,
      connectivity: 8,
      avgMarks: 3,
      frequency: 8,
      expensive: false,
      tier: 1,
      lane: 0,
      summary:
        "Reverse the algebra, then reverse the domain-range logic. P3 often gives both jobs in the same question.",
      drills: [
        "Find f^-1(x) under a restriction.",
        "State the domain of the inverse from the range of the original.",
        "Use monotonicity to justify why the inverse exists."
      ],
      pastPapers: [
        { label: "2021 Oct P3 Q1", href: "P3_papers/2021/2021-Oct-P3-Question Paper.pdf" },
        { label: "2024 Jan P3 Q4", href: "P3_papers/2024/2024-Jan-P3-Question Paper.pdf" }
      ]
    },
    {
      id: "modulus-graphs",
      name: "Modulus graphs",
      module: "Functions",
      parentId: "functions-core",
      prerequisiteIds: [],
      difficulty: 3,
      studyCost: 2,
      connectivity: 5,
      avgMarks: 5,
      frequency: 6,
      expensive: false,
      tier: 0,
      lane: 1,
      summary:
        "Read the graph fast: vertex, intercepts, range, and shifts. One of the best low-friction mark sources.",
      drills: [
        "Find the vertex from |ax+b|+c.",
        "Find both axis intercepts from the sketch and algebra.",
        "State the range and justify it."
      ],
      pastPapers: [
        { label: "2021 Oct P3 Q2", href: "P3_papers/2021/2021-Oct-P3-Question Paper.pdf" },
        { label: "2024 Jun P3 Q1", href: "P3_papers/2024/2024-Jun-P3-Question Paper.pdf" }
      ]
    },
    {
      id: "chain-rule",
      name: "Chain rule differentiation",
      module: "Calculus",
      parentId: "calculus-core",
      prerequisiteIds: [],
      difficulty: 5,
      studyCost: 4,
      connectivity: 9,
      avgMarks: 2,
      frequency: 10,
      expensive: false,
      tier: 0,
      lane: 2,
      summary:
        "This is the gateway skill. If chain rule is weak, exponentials, logs, reverse chain rule and stationary points all leak marks.",
      drills: [
        "Differentiate nested algebraic forms.",
        "Differentiate e^(f(x)), ln(f(x)), and composite trig expressions.",
        "Mark inner and outer layers before differentiating."
      ],
      pastPapers: [
        { label: "2025 Jan P3 Q3", href: "P3_papers/2025/2025-Jan-P3-Question Paper.pdf" },
        { label: "2026 Jan P3 Q2", href: "P3_papers/2026/2026-Jan-P3-Question Paper.pdf" }
      ]
    },
    {
      id: "trig-identities",
      name: "Trig identities",
      module: "Trigonometry",
      parentId: "trig-core",
      prerequisiteIds: [],
      difficulty: 6,
      studyCost: 5,
      connectivity: 9,
      avgMarks: 5,
      frequency: 9,
      expensive: false,
      tier: 0,
      lane: 3,
      summary:
        "Convert aggressively between reciprocal forms, double-angle forms and standard sin/cos structure.",
      drills: [
        "Rewrite everything in sin and cos first.",
        "Use double-angle identities in both directions.",
        "Prove one short identity from the more complicated side."
      ],
      pastPapers: [
        { label: "2021 Jan P3 Q7", href: "P3_papers/2021/2021-Jan-P3-Question Paper.pdf" },
        { label: "2023 Oct P3 Q8", href: "P3_papers/2023/2023-Oct-P3-Question Paper.pdf" }
      ]
    },
    {
      id: "exp-models",
      name: "Exponential modelling",
      module: "Modelling",
      parentId: "modelling-core",
      prerequisiteIds: [],
      difficulty: 4,
      studyCost: 4,
      connectivity: 7,
      avgMarks: 7,
      frequency: 10,
      expensive: false,
      tier: 0,
      lane: 4,
      summary:
        "Fit constants, evaluate the model, then solve backwards for time. This is one of the most consistently profitable P3 topics.",
      drills: [
        "Use initial data to find the first constant.",
        "Use a second data point to find the rate parameter.",
        "Solve an inverse-time question and interpret the unit."
      ],
      pastPapers: [
        { label: "2021 Jan P3 Q5", href: "P3_papers/2021/2021-Jan-P3-Question Paper.pdf" },
        { label: "2025 Jan P3 Q2", href: "P3_papers/2025/2025-Jan-P3-Question Paper.pdf" }
      ]
    },
    {
      id: "reverse-chain",
      name: "Reverse chain rule",
      module: "Calculus",
      parentId: "calculus-core",
      prerequisiteIds: ["chain-rule"],
      difficulty: 7,
      studyCost: 6,
      connectivity: 10,
      avgMarks: 4,
      frequency: 8,
      expensive: false,
      tier: 1,
      lane: 2,
      summary:
        "Spot derivative-inside structure before integrating. One of the biggest hidden score multipliers in P3.",
      drills: [
        "Classify an integral as power rule, reverse chain rule, or rewrite-first.",
        "Integrate f'(x)e^(f(x)), f'(x)/f(x), and f'(x)(f(x))^n.",
        "Compare the fast structural solution with the brute-force route."
      ],
      pastPapers: [
        { label: "2023 Jun P3 Q3", href: "P3_papers/2023/2023-Jun-P3-Question Paper.pdf" },
        { label: "2025 Jan P3 Q4", href: "P3_papers/2025/2025-Jan-P3-Question Paper.pdf" }
      ]
    },
    {
      id: "stationary-points",
      name: "Stationary points",
      module: "Calculus",
      parentId: "calculus-core",
      prerequisiteIds: ["chain-rule"],
      difficulty: 5,
      studyCost: 5,
      connectivity: 8,
      avgMarks: 6,
      frequency: 8,
      expensive: false,
      tier: 1,
      lane: 1,
      summary:
        "Differentiate, solve dy/dx = 0, recover the coordinate, then classify or use the point geometrically.",
      drills: [
        "Solve a stationary-point equation on an exponential or trig curve.",
        "Recover the coordinate after solving for x.",
        "Classify using sign reasoning or graph logic."
      ],
      pastPapers: [
        { label: "2022 Jan P3 Q1", href: "P3_papers/2022/2022-Jan-P3-Question Paper.pdf" },
        { label: "2023 Jun P3 Q8", href: "P3_papers/2023/2023-Jun-P3-Question Paper.pdf" }
      ]
    },
    {
      id: "root-iteration",
      name: "Root finding and iteration",
      module: "Numerical Methods",
      parentId: "numerical-core",
      prerequisiteIds: [],
      difficulty: 6,
      studyCost: 5,
      connectivity: 7,
      avgMarks: 8,
      frequency: 8,
      expensive: false,
      tier: 1,
      lane: 4,
      summary:
        "Bracket the root, rearrange the equation, then iterate. Extremely learnable for the mark return.",
      drills: [
        "Show a root exists using sign change and continuity.",
        "Rearrange into a fixed-point form.",
        "Run the iteration and state the root to the required accuracy."
      ],
      pastPapers: [
        { label: "2025 Jan P3 Q1", href: "P3_papers/2025/2025-Jan-P3-Question Paper.pdf" },
        { label: "2026 Jan P3 Q1", href: "P3_papers/2026/2026-Jan-P3-Question Paper.pdf" }
      ]
    },
    {
      id: "trig-reduction",
      name: "Trig equation reduction",
      module: "Trigonometry",
      parentId: "trig-core",
      prerequisiteIds: ["trig-identities"],
      difficulty: 7,
      studyCost: 6,
      connectivity: 8,
      avgMarks: 6,
      frequency: 9,
      expensive: false,
      tier: 1,
      lane: 3,
      summary:
        "Reduce ugly trig equations into standard solvable forms. This is the real scoring step in P3 trig equations.",
      drills: [
        "Reduce a mixed sin/cos/sec/cot equation to one ratio.",
        "Use double-angle identities to reach a standard form.",
        "Separate reduction from interval filtering."
      ],
      pastPapers: [
        { label: "2022 Jan P3 Q2", href: "P3_papers/2022/2022-Jan-P3-Question Paper.pdf" },
        { label: "2024 Oct P3 Q1", href: "P3_papers/2024/2024-Oct-P3-Question Paper.pdf" }
      ]
    },
    {
      id: "log-linearisation",
      name: "Log linearisation",
      module: "Modelling",
      parentId: "modelling-core",
      prerequisiteIds: ["exp-models"],
      difficulty: 5,
      studyCost: 4,
      connectivity: 7,
      avgMarks: 7,
      frequency: 8,
      expensive: false,
      tier: 1,
      lane: 5,
      summary:
        "Turn a nonlinear model into a straight line, then read constants from gradient and intercept.",
      drills: [
        "Rearrange to Y = mX + c after taking logs.",
        "Read constants from graph points.",
        "Convert back to the original model."
      ],
      pastPapers: [
        { label: "2023 Jun P3 Q2", href: "P3_papers/2023/2023-Jun-P3-Question Paper.pdf" },
        { label: "2025 Oct P3 Q3", href: "P3_papers/2025/2025-Oct-P3-Question Paper.pdf" }
      ]
    },
    {
      id: "aux-angle",
      name: "Auxiliary angle",
      module: "Trigonometry",
      parentId: "trig-core",
      prerequisiteIds: ["trig-identities"],
      difficulty: 6,
      studyCost: 5,
      connectivity: 8,
      avgMarks: 4,
      frequency: 7,
      expensive: false,
      tier: 2,
      lane: 2,
      summary:
        "Compress a sin x + b cos x into one clean wave. Makes equations and modelling questions much easier.",
      drills: [
        "Convert to R sin(x-alpha).",
        "Recover exact R and approximate angle.",
        "Use the transformed form to solve the equation."
      ],
      pastPapers: [
        { label: "2021 Jun P3 Q9", href: "P3_papers/2021/2021-Jun-P3-Question Paper.pdf" },
        { label: "2022 Oct P3 Q8", href: "P3_papers/2022/2022-Oct-P3-Question Paper.pdf" }
      ]
    },
    {
      id: "tangent-normal",
      name: "Tangents and normals",
      module: "Calculus",
      parentId: "calculus-core",
      prerequisiteIds: ["stationary-points"],
      difficulty: 5,
      studyCost: 4,
      connectivity: 7,
      avgMarks: 5,
      frequency: 8,
      expensive: false,
      tier: 2,
      lane: 1,
      summary:
        "Turn gradient information into line equations, then sometimes track where the line meets the curve again.",
      drills: [
        "Find the tangent equation.",
        "Convert to the normal and form its equation.",
        "Handle one re-intersection extension."
      ],
      pastPapers: [
        { label: "2022 Jun P3 Q1", href: "P3_papers/2022/2022-Jun-P3-Question Paper.pdf" },
        { label: "2025 Jan P3 Q10", href: "P3_papers/2025/2025-Jan-P3-Question Paper.pdf" }
      ]
    },
    {
      id: "partial-fractions",
      name: "Partial fractions",
      module: "Calculus",
      parentId: "calculus-core",
      prerequisiteIds: ["reverse-chain"],
      difficulty: 7,
      studyCost: 7,
      connectivity: 8,
      avgMarks: 8,
      frequency: 7,
      expensive: false,
      tier: 2,
      lane: 0,
      summary:
        "Choose the right decomposition template, solve the constants, then integrate exact pieces. Strong return if algebra stays clean.",
      drills: [
        "Choose the correct decomposition form.",
        "Solve the constants quickly.",
        "Integrate the decomposition and keep exact forms."
      ],
      pastPapers: [
        { label: "2024 Jun P3 Q2", href: "P3_papers/2024/2024-Jun-P3-Question Paper.pdf" },
        { label: "2025 Jan P3 Q4", href: "P3_papers/2025/2025-Jan-P3-Question Paper.pdf" }
      ]
    },
    {
      id: "implicit-inverse-trig",
      name: "Implicit / inverse trig differentiation",
      module: "Parametric & Implicit",
      parentId: "implicit-core",
      prerequisiteIds: ["chain-rule", "trig-identities"],
      difficulty: 7,
      studyCost: 6,
      connectivity: 8,
      avgMarks: 7,
      frequency: 7,
      expensive: false,
      tier: 2,
      lane: 4,
      summary:
        "Differentiate through the hidden angle, then remove it cleanly using identities.",
      drills: [
        "Differentiate a relation where y is inside trig.",
        "Rewrite the derivative in terms of x only.",
        "Use the result for a tangent or normal follow-up."
      ],
      pastPapers: [
        { label: "2021 Oct P3 Q8", href: "P3_papers/2021/2021-Oct-P3-Question Paper.pdf" },
        { label: "2024 Jun P3 Q9", href: "P3_papers/2024/2024-Jun-P3-Question Paper.pdf" }
      ]
    },
    {
      id: "exact-trig-integration",
      name: "Exact trig integration",
      module: "Calculus",
      parentId: "calculus-core",
      prerequisiteIds: ["reverse-chain", "trig-identities"],
      difficulty: 7,
      studyCost: 6,
      connectivity: 8,
      avgMarks: 5,
      frequency: 6,
      expensive: true,
      tier: 3,
      lane: 3,
      summary:
        "Identity first, integrate second. Good payoff, but costly enough that short-cram users may defer it once.",
      drills: [
        "Rewrite powers or products of trig first.",
        "Decide whether the integral is identity-led or reverse-chain-led.",
        "Finish the exact-value integral without decimals."
      ],
      pastPapers: [
        { label: "2021 Oct P3 Q10", href: "P3_papers/2021/2021-Oct-P3-Question Paper.pdf" },
        { label: "2023 Oct P3 Q3", href: "P3_papers/2023/2023-Oct-P3-Question Paper.pdf" }
      ]
    }
  ]
};
