import type { KnowledgePoint, Module } from '@/types';

type RawKnowledgePoint = Omit<
  KnowledgePoint,
  | 'content'
  | 'priorityScore'
  | 'efficiencyScore'
  | 'scoreWeight'
  | 'learnability'
  | 'examFrequency'
  | 'tier'
  | 'lane'
> & {
  module: Module;
};

const RAW_POINTS: RawKnowledgePoint[] = [
  {
    id: 'func-comp-eval',
    module: 'func',
    l1Module: 'Chapter 2 Functions and Graphs',
    l2Topic: '2.3 Composite functions',
    l3MethodFamily: 'Substitution into a function',
    title: 'Compute fg(x) / gf(x)',
    description: 'Compute a composite function correctly, preserving the order of substitution.',
    difficulty: 3,
    studyTime: 2,
    connectivity: 6,
    avgMarks: 2,
    frequency: 8,
    prerequisites: [],
    notes: 'Fast marks. Same method, different order only.',
    tips: [
      'Substitute into the inside function first, then pass the output forward.',
      'Do not treat fg and gf as interchangeable.'
    ],
    estimatedMinutes: 26,
    plannable: true
  },
  {
    id: 'func-inverse-algebra',
    module: 'func',
    l1Module: 'Chapter 2 Functions and Graphs',
    l2Topic: '2.4 Inverse functions',
    l3MethodFamily: 'Algebraic reversal',
    title: 'Find f^-1(x)',
    description: 'Find an inverse function by swapping variables and solving back cleanly.',
    difficulty: 4,
    studyTime: 4,
    connectivity: 8,
    avgMarks: 3,
    frequency: 8,
    prerequisites: ['func-comp-eval', 'func-setup-simplify'],
    notes: 'Core inverse-function move.',
    tips: [
      'Write y = f(x), swap x and y, then make y the subject.',
      'Simplify the original expression before reversing it if the algebra is messy.'
    ],
    estimatedMinutes: 40,
    plannable: true
  },
  {
    id: 'func-inverse-domain',
    module: 'func',
    l1Module: 'Chapter 2 Functions and Graphs',
    l2Topic: '2.4 Inverse functions',
    l3MethodFamily: 'Domain-range swap',
    title: 'Domain of f^-1 from range of f',
    description: 'State the domain of the inverse function from the range of the original function.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 8,
    avgMarks: 2,
    frequency: 6,
    prerequisites: ['func-inverse-algebra', 'func-range-structure'],
    notes: 'Conceptual rather than algebraic.',
    tips: [
      'The inverse domain is the original range.',
      'Do not forget any restriction created by graph shape or monotonicity.'
    ],
    estimatedMinutes: 24,
    plannable: true
  },
  {
    id: 'func-inverse-range',
    module: 'func',
    l1Module: 'Chapter 2 Functions and Graphs',
    l2Topic: '2.4 Inverse functions',
    l3MethodFamily: 'Domain-range swap',
    title: 'Range of f^-1 from domain of f',
    description: 'State the range of the inverse function from the original function domain.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 7,
    avgMarks: 2,
    frequency: 5,
    prerequisites: ['func-inverse-algebra', 'func-domain-restrict'],
    notes: 'Same principle as inverse domain, separate output statement.',
    tips: [
      'The inverse range is the original domain.',
      'State restrictions explicitly instead of implying them.'
    ],
    estimatedMinutes: 22,
    plannable: false
  },
  {
    id: 'func-domain-restrict',
    module: 'func',
    l1Module: 'Chapter 2 Functions and Graphs',
    l2Topic: '2.2 Functions and mappings',
    l3MethodFamily: 'Restriction logic',
    title: 'State function domain restrictions',
    description: 'State a function domain from denominator, root, or logarithm restrictions.',
    difficulty: 4,
    studyTime: 3,
    connectivity: 7,
    avgMarks: 1.5,
    frequency: 7,
    prerequisites: [],
    notes: 'Recurs throughout P3.',
    tips: [
      'Denominator cannot be zero, log input must be positive, root input must be valid.',
      'State the final interval or excluded value clearly.'
    ],
    estimatedMinutes: 20,
    plannable: false
  },
  {
    id: 'func-range-structure',
    module: 'func',
    l1Module: 'Chapter 2 Functions and Graphs',
    l2Topic: '2.2 Functions and mappings',
    l3MethodFamily: 'Graph/shape reading',
    title: 'State function range from structure',
    description: 'Read off or derive a range from graph shape, turning points, or algebraic structure.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 8,
    avgMarks: 2,
    frequency: 7,
    prerequisites: ['func-domain-restrict'],
    notes: 'Often follows sketching or monotonicity.',
    tips: [
      'Think about minimum/maximum outputs before writing the range.',
      'For restricted domains, use the restriction before stating the output set.'
    ],
    estimatedMinutes: 24,
    plannable: false
  },
  {
    id: 'func-setup-simplify',
    module: 'func',
    l1Module: 'Chapter 2 Functions and Graphs',
    l2Topic: '2.2 Functions and mappings',
    l3MethodFamily: 'Algebraic simplification',
    title: 'Rewrite a function before using it',
    description: 'Simplify a function before inversion, composition, or differentiation.',
    difficulty: 4,
    studyTime: 4,
    connectivity: 8,
    avgMarks: 3,
    frequency: 7,
    prerequisites: [],
    notes: 'Hidden prerequisite in many questions.',
    tips: [
      'Simplify the structure before you start a formal method.',
      'A cleaner form usually reveals the actual exam move.'
    ],
    estimatedMinutes: 26,
    plannable: false
  },
  {
    id: 'func-monotonic-derivative',
    module: 'func',
    l1Module: 'Chapter 2 Functions and Graphs',
    l2Topic: '2.4 Inverse functions',
    l3MethodFamily: 'Monotonicity via derivative',
    title: 'Use f\'(x) to prove increasing/decreasing',
    description: 'Use derivative sign to prove a function is increasing or decreasing.',
    difficulty: 5,
    studyTime: 5,
    connectivity: 8,
    avgMarks: 3,
    frequency: 5,
    prerequisites: ['calc-chain-rule'],
    notes: 'Often supports inverse existence.',
    tips: [
      'Differentiate first, then analyse the sign rather than only computing the derivative.',
      'Link the sign result back to the exact wording in the question.'
    ],
    estimatedMinutes: 28,
    plannable: false
  },
  {
    id: 'func-mod-vertex',
    module: 'func',
    l1Module: 'Chapter 2 Functions and Graphs',
    l2Topic: '2.1 The modulus function',
    l3MethodFamily: 'Vertex extraction',
    title: 'Find modulus vertex',
    description: 'Find the vertex of a modulus graph quickly and reliably.',
    difficulty: 3,
    studyTime: 2,
    connectivity: 5,
    avgMarks: 2,
    frequency: 7,
    prerequisites: [],
    notes: 'Direct marks.',
    tips: [
      'Set the inside of the modulus equal to zero first.',
      'Then apply any outside coefficient or shift.'
    ],
    estimatedMinutes: 18,
    plannable: true
  },
  {
    id: 'func-mod-intercepts',
    module: 'func',
    l1Module: 'Chapter 2 Functions and Graphs',
    l2Topic: '2.1 The modulus function',
    l3MethodFamily: 'Axis intercepts',
    title: 'Find modulus intercepts',
    description: 'Find x-intercepts or y-intercepts of a modulus graph.',
    difficulty: 3,
    studyTime: 2,
    connectivity: 5,
    avgMarks: 2,
    frequency: 6,
    prerequisites: ['func-mod-vertex'],
    notes: 'Usually attached to sketching.',
    tips: [
      'For the y-intercept, substitute x = 0.',
      'For x-intercepts, solve carefully after resolving the modulus.'
    ],
    estimatedMinutes: 20,
    plannable: true
  },
  {
    id: 'func-mod-range',
    module: 'func',
    l1Module: 'Chapter 2 Functions and Graphs',
    l2Topic: '2.1 The modulus function',
    l3MethodFamily: 'Output bound',
    title: 'State modulus range',
    description: 'State the range of a modulus graph from its vertex and opening direction.',
    difficulty: 3,
    studyTime: 2,
    connectivity: 6,
    avgMarks: 1,
    frequency: 6,
    prerequisites: ['func-mod-vertex'],
    notes: 'Depends on vertex and orientation.',
    tips: [
      'The vertex gives the extreme output value.',
      'Check whether the graph opens upward or downward.'
    ],
    estimatedMinutes: 16,
    plannable: false
  },
  {
    id: 'func-transform-map',
    module: 'func',
    l1Module: 'Chapter 2 Functions and Graphs',
    l2Topic: '2.6 Combining transformations',
    l3MethodFamily: 'Coordinate mapping',
    title: 'Map a point under a transformation',
    description: 'Map a point or graph under a stated transformation correctly.',
    difficulty: 4,
    studyTime: 3,
    connectivity: 6,
    avgMarks: 2,
    frequency: 4,
    prerequisites: [],
    notes: 'Less frequent, but clean if rules are known.',
    tips: [
      'Track horizontal and vertical effects separately.',
      'Point mapping is often the fastest path before redrawing the graph.'
    ],
    estimatedMinutes: 18,
    plannable: false
  },
  {
    id: 'func-yabsfx',
    module: 'func',
    l1Module: 'Chapter 2 Functions and Graphs',
    l2Topic: '2.5 y = |f(x)| and y = f(|x|)',
    l3MethodFamily: 'Graph transformation reading',
    title: 'Interpret y = |f(x)|',
    description: 'Interpret how y = |f(x)| changes a graph by reflecting negative outputs above the x-axis.',
    difficulty: 4,
    studyTime: 3,
    connectivity: 6,
    avgMarks: 2,
    frequency: 4,
    prerequisites: ['func-mod-vertex'],
    notes: 'Useful for graph-reading questions, but not a high-volume standalone exam node.',
    tips: [
      'Only the parts below the x-axis move.',
      'The x-values stay fixed while the sign of y changes where needed.'
    ],
    estimatedMinutes: 18,
    plannable: false
  },
  {
    id: 'func-fabsx',
    module: 'func',
    l1Module: 'Chapter 2 Functions and Graphs',
    l2Topic: '2.5 y = |f(x)| and y = f(|x|)',
    l3MethodFamily: 'Graph transformation reading',
    title: 'Interpret y = f(|x|)',
    description: 'Interpret how y = f(|x|) changes a graph by reflecting the right-hand side into the left-hand side.',
    difficulty: 4,
    studyTime: 3,
    connectivity: 6,
    avgMarks: 2,
    frequency: 4,
    prerequisites: ['func-transform-map'],
    notes: 'More useful for graph logic than direct marks.',
    tips: [
      'Start from the right-hand side of the original graph.',
      'The left-hand side is created by reflection in the y-axis.'
    ],
    estimatedMinutes: 18,
    plannable: false
  },
  {
    id: 'func-mod-solve',
    module: 'func',
    l1Module: 'Chapter 2 Functions and Graphs',
    l2Topic: '2.7 Solving modulus problems',
    l3MethodFamily: 'Modulus equation / inequality solving',
    title: 'Solve modulus equations and inequalities',
    description: 'Solve modulus equations and inequalities using branch logic or graph structure.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 7,
    avgMarks: 4,
    frequency: 6,
    prerequisites: ['func-mod-vertex', 'func-mod-intercepts'],
    notes: 'This is where basic modulus graph knowledge becomes exam-useful.',
    tips: [
      'Decide whether the question is easier algebraically or graphically.',
      'Split into valid branches only after locating the core modulus expression.'
    ],
    estimatedMinutes: 26,
    plannable: true
  },
  {
    id: 'trig-ratio-convert',
    module: 'trig',
    l1Module: 'Chapter 3 Trigonometric Functions',
    l2Topic: '3.1 Secant, cosecant and cotangent',
    l3MethodFamily: 'Ratio conversion',
    title: 'Convert between trig ratios',
    description: 'Convert correctly between sin, cos, tan, sec, cosec, and cot.',
    difficulty: 4,
    studyTime: 3,
    connectivity: 9,
    avgMarks: 2,
    frequency: 9,
    prerequisites: [],
    notes: 'Base trig language.',
    tips: [
      'If a mixed equation is ugly, rewrite everything into sin and cos first.',
      'Reciprocal ratios should feel automatic.'
    ],
    estimatedMinutes: 20,
    plannable: false
  },
  {
    id: 'trig-sec-graphs',
    module: 'trig',
    l1Module: 'Chapter 3 Trigonometric Functions',
    l2Topic: '3.2 Graphs of sec x, cosec x and cot x',
    l3MethodFamily: 'Graph features and asymptotes',
    title: 'Sketch sec x, cosec x and cot x',
    description: 'Identify asymptotes, branch shape, period, and intercept behaviour on reciprocal trig graphs.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 7,
    avgMarks: 2,
    frequency: 5,
    prerequisites: ['trig-ratio-convert'],
    notes: 'Useful for graph interpretation and later inverse-trig reasoning.',
    tips: [
      'Sketch from the related sin, cos, or tan graph rather than from scratch.',
      'Mark asymptotes before drawing branches.'
    ],
    estimatedMinutes: 22,
    plannable: false
  },
  {
    id: 'trig-sec-apply',
    module: 'trig',
    l1Module: 'Chapter 3 Trigonometric Functions',
    l2Topic: '3.3 Using sec x, cosec x and cot x',
    l3MethodFamily: 'Equation and simplification use',
    title: 'Use sec, cosec and cot in equations',
    description: 'Rewrite or solve expressions involving sec x, cosec x, and cot x without losing reciprocal structure.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 8,
    avgMarks: 2,
    frequency: 6,
    prerequisites: ['trig-ratio-convert', 'trig-sec-graphs'],
    notes: 'Bridge node between basic reciprocal ratios and harder trig equations.',
    tips: [
      'Decide early whether to keep the reciprocal ratio or rewrite everything into sin and cos.',
      'Watch domain restrictions when multiplying through.'
    ],
    estimatedMinutes: 24,
    plannable: false
  },
  {
    id: 'trig-ident-basic',
    module: 'trig',
    l1Module: 'Chapter 3 Trigonometric Functions',
    l2Topic: '3.4 Trigonometric identities',
    l3MethodFamily: 'Core identity control',
    title: 'Switch between equivalent trig identities',
    description: 'Use reciprocal, quotient, and Pythagorean identities to move an expression into a usable trig form.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 9,
    avgMarks: 2,
    frequency: 8,
    prerequisites: ['trig-ratio-convert'],
    notes: 'Foundational identity layer before reduction, proof, and exact integration.',
    tips: [
      'Choose one trig language before simplifying further.',
      'Do not mix identities randomly; each rewrite should reduce complexity.'
    ],
    estimatedMinutes: 24,
    plannable: false
  },
  {
    id: 'trig-add-formulae',
    module: 'trig',
    l1Module: 'Chapter 4 Trigonometric Addition Formulae',
    l2Topic: '4.1 Addition formulae',
    l3MethodFamily: 'Direct angle-sum expansion',
    title: 'Apply sin(A ± B) and cos(A ± B)',
    description: 'Expand or compress expressions using the angle addition formulae accurately.',
    difficulty: 6,
    studyTime: 5,
    connectivity: 8,
    avgMarks: 2,
    frequency: 6,
    prerequisites: ['trig-ident-basic'],
    notes: 'Core structural step before double-angle work and harder equation reduction.',
    tips: [
      'Keep the sign attached to the cosine term under control.',
      'Know when the question wants expansion and when it wants recognition.'
    ],
    estimatedMinutes: 26,
    plannable: false
  },
  {
    id: 'trig-angle-transform',
    module: 'trig',
    l1Module: 'Chapter 4 Trigonometric Addition Formulae',
    l2Topic: '4.3 Double-angle formulae',
    l3MethodFamily: 'Angle transformation',
    title: 'Rewrite with double-angle identities',
    description: 'Rewrite expressions using sin 2x, cos 2x, 1 - 2sin^2 x, 2sin x cos x, and equivalent forms.',
    difficulty: 6,
    studyTime: 5,
    connectivity: 9,
    avgMarks: 3,
    frequency: 9,
    prerequisites: ['trig-ident-basic'],
    notes: 'Major bridge skill.',
    tips: [
      'Know the standard identities in both forward and reverse directions.',
      'Pick the identity that moves you toward one common trig language.'
    ],
    estimatedMinutes: 34,
    plannable: true
  },
  {
    id: 'trig-higher-angle',
    module: 'trig',
    l1Module: 'Chapter 4 Trigonometric Addition Formulae',
    l2Topic: '4.2 Using the angle addition formulae',
    l3MethodFamily: 'Higher-angle transformation',
    title: 'Rewrite with higher-angle identities',
    description: 'Rewrite expressions using triple-angle or other higher-structure identities.',
    difficulty: 7,
    studyTime: 6,
    connectivity: 8,
    avgMarks: 3,
    frequency: 5,
    prerequisites: ['trig-add-formulae', 'trig-angle-transform'],
    notes: 'Less frequent but harder.',
    tips: [
      'Only use a higher-angle identity if it genuinely simplifies the later solving.',
      'Keep track of whether the question wants powers or multiple angles.'
    ],
    estimatedMinutes: 32,
    plannable: true
  },
  {
    id: 'trig-aux-method',
    module: 'trig',
    l1Module: 'Chapter 4 Trigonometric Addition Formulae',
    l2Topic: '4.5 Simplifying a cos x ± b sin x',
    l3MethodFamily: 'Auxiliary-angle method',
    title: 'Convert a sin x + b cos x into one wave',
    description: 'Use the auxiliary-angle method to compress a sin x + b cos x into a single trig expression.',
    difficulty: 6,
    studyTime: 5,
    connectivity: 8,
    avgMarks: 3,
    frequency: 7,
    prerequisites: ['trig-ratio-convert'],
    notes: 'Distinct method, not just an identity.',
    tips: [
      'Find R first from the Pythagorean pair.',
      'Then match coefficients carefully when finding the shift angle.'
    ],
    estimatedMinutes: 30,
    plannable: true
  },
  {
    id: 'trig-proof-structure',
    module: 'trig',
    l1Module: 'Chapter 4 Trigonometric Addition Formulae',
    l2Topic: '4.6 Proving trigonometric identities',
    l3MethodFamily: 'Proof structure',
    title: 'Sequence a full trig proof',
    description: 'Complete a trig proof by choosing a valid start and sequencing transformations correctly.',
    difficulty: 7,
    studyTime: 6,
    connectivity: 9,
    avgMarks: 5,
    frequency: 8,
    prerequisites: ['trig-ratio-convert', 'trig-angle-transform'],
    notes: 'Often a discriminator.',
    tips: [
      'Start from the more complicated side unless a standard identity gives a cleaner route.',
      'Do not perform random conversions; each line should move toward the target.'
    ],
    estimatedMinutes: 34,
    plannable: false
  },
  {
    id: 'trig-standard-solve',
    module: 'trig',
    l1Module: 'Chapter 4 Trigonometric Addition Formulae',
    l2Topic: '4.4 Solving trigonometric equations',
    l3MethodFamily: 'Standard solution extraction',
    title: 'Solve a standard trig equation',
    description: 'Solve a trig equation once it has already been reduced into a standard form.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 7,
    avgMarks: 3,
    frequency: 8,
    prerequisites: ['trig-ratio-convert'],
    notes: 'Back-end solving step.',
    tips: [
      'Once the equation is standard, focus on valid solutions rather than further algebra.',
      'Keep radians and degrees discipline consistent.'
    ],
    estimatedMinutes: 24,
    plannable: true
  },
  {
    id: 'trig-equation-reduction',
    module: 'trig',
    l1Module: 'Chapter 4 Trigonometric Addition Formulae',
    l2Topic: '4.4 Solving trigonometric equations',
    l3MethodFamily: 'Equation reduction',
    title: 'Reduce a trig equation into solvable form',
    description: 'Rearrange a mixed trig equation into a standard solvable form.',
    difficulty: 7,
    studyTime: 6,
    connectivity: 8,
    avgMarks: 4,
    frequency: 9,
    prerequisites: ['trig-ratio-convert', 'trig-angle-transform'],
    notes: 'The real method tested in many questions.',
    tips: [
      'The main mark is usually the reduction step, not the final solving.',
      'Aim to express the equation in one dominant trig function.'
    ],
    estimatedMinutes: 34,
    plannable: true
  },
  {
    id: 'trig-interval-control',
    module: 'trig',
    l1Module: 'Chapter 4 Trigonometric Addition Formulae',
    l2Topic: '4.4 Solving trigonometric equations',
    l3MethodFamily: 'Interval control',
    title: 'Filter solutions by interval',
    description: 'Select all and only the solutions in the required interval.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 6,
    avgMarks: 2,
    frequency: 9,
    prerequisites: ['trig-standard-solve'],
    notes: 'Frequently where marks are lost.',
    tips: [
      'Treat interval control as a separate step after solving.',
      'Check whether the interval is open, closed, radians, or degrees.'
    ],
    estimatedMinutes: 18,
    plannable: true
  },
  {
    id: 'calc-product-rule',
    module: 'calc',
    l1Module: 'Chapter 6 Differentiation',
    l2Topic: '6.4 The product rule',
    l3MethodFamily: 'Product rule',
    title: 'Differentiate a product',
    description: 'Differentiate a product correctly and simplify without losing structure.',
    difficulty: 4,
    studyTime: 3,
    connectivity: 8,
    avgMarks: 2,
    frequency: 9,
    prerequisites: [],
    notes: 'Embedded skill.',
    tips: [
      'Preserve brackets until both derivative parts are accounted for.',
      'Do not expand first unless that obviously shortens the work.'
    ],
    estimatedMinutes: 22,
    plannable: true
  },
  {
    id: 'calc-sincos-diff',
    module: 'calc',
    l1Module: 'Chapter 6 Differentiation',
    l2Topic: '6.1 Differentiating sin x and cos x',
    l3MethodFamily: 'Base trig derivatives',
    title: 'Differentiate sin x and cos x directly',
    description: 'Apply the core derivatives of sin x and cos x correctly before extra chain or product structure appears.',
    difficulty: 4,
    studyTime: 3,
    connectivity: 8,
    avgMarks: 2,
    frequency: 8,
    prerequisites: [],
    notes: 'Foundation for later trig differentiation and stationary-point work.',
    tips: [
      'Fix the sign pattern first so the base derivative is automatic.',
      'Do not let later chain-rule structure hide the core derivative.'
    ],
    estimatedMinutes: 18,
    plannable: false
  },
  {
    id: 'calc-quotient-rule',
    module: 'calc',
    l1Module: 'Chapter 6 Differentiation',
    l2Topic: '6.5 The quotient rule',
    l3MethodFamily: 'Quotient rule',
    title: 'Differentiate a quotient',
    description: 'Differentiate a quotient correctly and simplify the result cleanly.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 8,
    avgMarks: 2,
    frequency: 7,
    prerequisites: ['calc-product-rule'],
    notes: 'Common in rational forms.',
    tips: [
      'Keep the numerator grouped until the end.',
      'Sign errors cost easy marks here.'
    ],
    estimatedMinutes: 24,
    plannable: false
  },
  {
    id: 'calc-chain-rule',
    module: 'calc',
    l1Module: 'Chapter 6 Differentiation',
    l2Topic: '6.3 The chain rule',
    l3MethodFamily: 'Chain rule',
    title: 'Differentiate a composite function',
    description: 'Differentiate a composite function correctly using the chain rule.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 9,
    avgMarks: 2,
    frequency: 10,
    prerequisites: [],
    notes: 'Core prerequisite across P3.',
    tips: [
      'Mark the outer function and inner function before differentiating.',
      'If the expression contains logs or exponentials, chain rule is often still the real core.'
    ],
    estimatedMinutes: 28,
    plannable: true
  },
  {
    id: 'calc-exp-diff',
    module: 'calc',
    l1Module: 'Chapter 6 Differentiation',
    l2Topic: '6.2 Differentiating exponentials and logarithms',
    l3MethodFamily: 'Exponential differentiation',
    title: 'Differentiate e^(f(x)) forms',
    description: 'Differentiate expressions containing e^(f(x)) with the inner derivative handled correctly.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 9,
    avgMarks: 3,
    frequency: 9,
    prerequisites: ['calc-chain-rule'],
    notes: 'Very common.',
    tips: [
      'Copy the exponential structure first, then multiply by the derivative of the exponent.',
      'Do not break e^(...) into invalid algebra.'
    ],
    estimatedMinutes: 24,
    plannable: true
  },
  {
    id: 'calc-log-diff',
    module: 'calc',
    l1Module: 'Chapter 6 Differentiation',
    l2Topic: '6.2 Differentiating exponentials and logarithms',
    l3MethodFamily: 'Logarithmic differentiation form',
    title: 'Differentiate ln(f(x)) forms',
    description: 'Differentiate expressions containing ln(f(x)) and keep the inner structure intact.',
    difficulty: 6,
    studyTime: 5,
    connectivity: 9,
    avgMarks: 3,
    frequency: 8,
    prerequisites: ['calc-chain-rule'],
    notes: 'Often tied to chain rule.',
    tips: [
      'Treat ln(f(x)) as f\'(x)/f(x).',
      'Keep the denominator unexpanded unless simplification is obvious.'
    ],
    estimatedMinutes: 24,
    plannable: true
  },
  {
    id: 'calc-trig-diff',
    module: 'calc',
    l1Module: 'Chapter 6 Differentiation',
    l2Topic: '6.6 Differentiating trigonometric functions',
    l3MethodFamily: 'Trigonometric differentiation',
    title: 'Differentiate trig expressions',
    description: 'Differentiate trig expressions, including powers and composite trig forms.',
    difficulty: 6,
    studyTime: 5,
    connectivity: 9,
    avgMarks: 3,
    frequency: 8,
    prerequisites: ['calc-sincos-diff', 'calc-chain-rule', 'trig-ratio-convert'],
    notes: 'High transfer skill.',
    tips: [
      'Separate the basic trig derivative from any outer chain or power structure.',
      'Watch sign changes on cos/sin derivatives.'
    ],
    estimatedMinutes: 28,
    plannable: false
  },
  {
    id: 'calc-stationary-setup',
    module: 'calc',
    l1Module: 'Chapter 6 Differentiation',
    l2Topic: '6.3-6.6 Differentiation methods in exam applications',
    l3MethodFamily: 'Critical-equation setup',
    title: 'Form and solve f\'(x) = 0',
    description: 'Form and solve f\'(x) = 0 to locate stationary points.',
    difficulty: 5,
    studyTime: 5,
    connectivity: 8,
    avgMarks: 4,
    frequency: 8,
    prerequisites: ['calc-chain-rule', 'calc-over-f'],
    notes: 'One of the main P3 patterns.',
    tips: [
      'Differentiate first, then isolate the zero-condition cleanly.',
      'If the equation is hard to solve, simplify before substituting back.'
    ],
    estimatedMinutes: 30,
    plannable: true
  },
  {
    id: 'calc-stationary-coords',
    module: 'calc',
    l1Module: 'Chapter 6 Differentiation',
    l2Topic: '6.3-6.6 Differentiation methods in exam applications',
    l3MethodFamily: 'Coordinate recovery',
    title: 'Recover stationary-point coordinates',
    description: 'Find the coordinates of a stationary point after solving for the x-value or parameter.',
    difficulty: 4,
    studyTime: 4,
    connectivity: 7,
    avgMarks: 2,
    frequency: 7,
    prerequisites: ['calc-stationary-setup'],
    notes: 'Secondary but standard step.',
    tips: [
      'After solving for x, substitute back carefully into the original function.',
      'Do not stop after finding the critical x-value.'
    ],
    estimatedMinutes: 20,
    plannable: true
  },
  {
    id: 'calc-stationary-classify',
    module: 'calc',
    l1Module: 'Chapter 6 Differentiation',
    l2Topic: '6.3-6.6 Differentiation methods in exam applications',
    l3MethodFamily: 'Classification logic',
    title: 'Classify a stationary point',
    description: 'Identify a stationary point as a maximum or minimum when the paper asks for classification.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 7,
    avgMarks: 2,
    frequency: 5,
    prerequisites: ['calc-stationary-setup'],
    notes: 'Sometimes explicit, sometimes implied.',
    tips: [
      'Use the second derivative or a sign change argument when needed.',
      'Tie the label back to the point you already found.'
    ],
    estimatedMinutes: 18,
    plannable: false
  },
  {
    id: 'calc-tangent-gradient',
    module: 'calc',
    l1Module: 'Chapter 6 Differentiation',
    l2Topic: '6.3-6.6 Differentiation methods in exam applications',
    l3MethodFamily: 'Gradient extraction',
    title: 'Find tangent gradient at a point',
    description: 'Find the gradient of the tangent at a given point.',
    difficulty: 4,
    studyTime: 3,
    connectivity: 7,
    avgMarks: 2,
    frequency: 8,
    prerequisites: ['calc-chain-rule'],
    notes: 'Common sub-part.',
    tips: [
      'Differentiate first, then substitute the point coordinates cleanly.',
      'Check whether the point is given by x-coordinate or full coordinates.'
    ],
    estimatedMinutes: 18,
    plannable: true
  },
  {
    id: 'calc-normal-gradient',
    module: 'calc',
    l1Module: 'Chapter 6 Differentiation',
    l2Topic: '6.3-6.6 Differentiation methods in exam applications',
    l3MethodFamily: 'Perpendicular-gradient rule',
    title: 'Convert tangent gradient to normal gradient',
    description: 'Convert a tangent gradient into a normal gradient using the perpendicular-gradient rule.',
    difficulty: 3,
    studyTime: 2,
    connectivity: 6,
    avgMarks: 1,
    frequency: 8,
    prerequisites: ['calc-tangent-gradient'],
    notes: 'Small but essential step.',
    tips: [
      'Normal gradient is the negative reciprocal of the tangent gradient.',
      'Treat zero-gradient and undefined-gradient edge cases carefully.'
    ],
    estimatedMinutes: 14,
    plannable: true
  },
  {
    id: 'calc-line-equation',
    module: 'calc',
    l1Module: 'Chapter 6 Differentiation',
    l2Topic: '6.3-6.6 Differentiation methods in exam applications',
    l3MethodFamily: 'Equation of line',
    title: 'Form tangent/normal equation',
    description: 'Form the equation of a tangent or normal once the point and gradient are known.',
    difficulty: 4,
    studyTime: 3,
    connectivity: 7,
    avgMarks: 2,
    frequency: 8,
    prerequisites: ['calc-tangent-gradient'],
    notes: 'Standard finishing move.',
    tips: [
      'Use point-gradient form first, then rearrange if needed.',
      'Do not mix the point from the curve with a different point on the line.'
    ],
    estimatedMinutes: 18,
    plannable: true
  },
  {
    id: 'calc-reintersection',
    module: 'calc',
    l1Module: 'Chapter 6 Differentiation',
    l2Topic: '6.3-6.6 Differentiation methods in exam applications',
    l3MethodFamily: 'Re-intersection logic',
    title: 'Find where tangent/normal meets the curve again',
    description: 'Find the second intersection when a tangent or normal meets the curve again.',
    difficulty: 7,
    studyTime: 6,
    connectivity: 8,
    avgMarks: 5,
    frequency: 5,
    prerequisites: ['calc-line-equation'],
    notes: 'A genuine step-up in difficulty.',
    tips: [
      'Build the line equation first, then solve simultaneously with the curve.',
      'A repeated root often explains the first contact point.'
    ],
    estimatedMinutes: 30,
    plannable: false
  },
  {
    id: 'calc-int-power',
    module: 'calc',
    l1Module: 'Chapter 7 Integration',
    l2Topic: '7.1 Integrating standard functions',
    l3MethodFamily: 'Power rule',
    title: 'Integrate algebraic powers',
    description: 'Integrate algebraic powers correctly using the power rule.',
    difficulty: 3,
    studyTime: 2,
    connectivity: 7,
    avgMarks: 2,
    frequency: 9,
    prerequisites: [],
    notes: 'Basic exact calculus.',
    tips: [
      'Increase the power by 1, then divide by the new power.',
      'Watch out for negative powers and constants outside the integral.'
    ],
    estimatedMinutes: 16,
    plannable: false
  },
  {
    id: 'calc-int-definite',
    module: 'calc',
    l1Module: 'Chapter 7 Integration',
    l2Topic: '7.1 Integrating standard functions',
    l3MethodFamily: 'Definite evaluation',
    title: 'Evaluate a definite integral exactly',
    description: 'Evaluate a definite integral exactly after finding an antiderivative.',
    difficulty: 4,
    studyTime: 3,
    connectivity: 7,
    avgMarks: 2,
    frequency: 8,
    prerequisites: ['calc-int-power'],
    notes: 'Includes exact-value discipline.',
    tips: [
      'Substitute the upper bound minus the lower bound carefully.',
      'Keep exact values if the question is exact.'
    ],
    estimatedMinutes: 18,
    plannable: false
  },
  {
    id: 'calc-over-f',
    module: 'calc',
    l1Module: 'Chapter 7 Integration',
    l2Topic: '7.2 Integrating f\'(x)/f(x)',
    l3MethodFamily: 'Direct over-f recognition',
    title: 'Integrate f\'(x)/f(x) directly',
    description: 'Recognise and integrate expressions of the form f\'(x)/f(x) as a logarithm without overcomplicating the algebra.',
    difficulty: 6,
    studyTime: 5,
    connectivity: 9,
    avgMarks: 3,
    frequency: 7,
    prerequisites: ['calc-int-power', 'calc-log-diff'],
    notes: 'This is the most textbook-specific bridge into reverse chain rule.',
    tips: [
      'Check whether the numerator is exactly the derivative of the denominator up to a constant multiple.',
      'Do not split the fraction apart if the full structure is already visible.'
    ],
    estimatedMinutes: 24,
    plannable: false
  },
  {
    id: 'calc-int-rewrite',
    module: 'calc',
    l1Module: 'Chapter 7 Integration',
    l2Topic: '7.3 Using trigonometric identities',
    l3MethodFamily: 'Algebraic rewriting before integration',
    title: 'Rewrite an integrand before integrating',
    description: 'Rewrite an integrand into an integrable algebraic or trigonometric form before integrating.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 8,
    avgMarks: 3,
    frequency: 8,
    prerequisites: ['calc-int-power', 'trig-angle-transform'],
    notes: 'Common gateway move.',
    tips: [
      'Look for a simpler equivalent form before doing any formal integration method.',
      'If exact values are expected, preserve exact trig forms.'
    ],
    estimatedMinutes: 24,
    plannable: false
  },
  {
    id: 'calc-reverse-chain',
    module: 'calc',
    l1Module: 'Chapter 7 Integration',
    l2Topic: '7.4 Reverse chain rule',
    l3MethodFamily: 'Reverse chain rule',
    title: 'Recognise reverse chain structure',
    description: 'Recognise and integrate forms like f\'(x)(f(x))^n, f\'(x)e^(f(x)), or f\'(x)/f(x).',
    difficulty: 7,
    studyTime: 6,
    connectivity: 10,
    avgMarks: 4,
    frequency: 8,
    prerequisites: ['calc-chain-rule', 'calc-over-f'],
    notes: 'Key hidden structure in many integrals.',
    tips: [
      'Scan for a visible inner function whose derivative is also present.',
      'Do not expand if the structure is already recognisable.'
    ],
    estimatedMinutes: 32,
    plannable: true
  },
  {
    id: 'calc-reverse-pattern',
    module: 'calc',
    l1Module: 'Chapter 7 Integration',
    l2Topic: '7.4 Reverse chain rule',
    l3MethodFamily: 'Reverse product-pattern recognition',
    title: 'Notice derivative-pattern products',
    description: 'Recognise when part of an integrand is the derivative of another visible part.',
    difficulty: 7,
    studyTime: 6,
    connectivity: 9,
    avgMarks: 4,
    frequency: 7,
    prerequisites: ['calc-reverse-chain'],
    notes: 'Closely related to reverse chain rule but not identical.',
    tips: [
      'Ask whether one factor looks like the derivative of another factor you can already see.',
      'This is pattern recognition first, not brute algebra first.'
    ],
    estimatedMinutes: 28,
    plannable: false
  },
  {
    id: 'calc-af-ops',
    module: 'calc',
    l1Module: 'Chapter 1 Algebraic Methods',
    l2Topic: '1.1 Arithmetic operations with algebraic fractions',
    l3MethodFamily: 'Factorise-cancel-multiply discipline',
    title: 'Manipulate algebraic fractions cleanly',
    description: 'Factorise, cancel, multiply, divide, add, and subtract algebraic fractions without losing restrictions.',
    difficulty: 4,
    studyTime: 3,
    connectivity: 7,
    avgMarks: 2,
    frequency: 5,
    prerequisites: [],
    notes: 'Foundational algebra support for later rational integration work.',
    tips: [
      'Factorise before cancelling anything.',
      'State excluded values if the structure creates restrictions.'
    ],
    estimatedMinutes: 20,
    plannable: false
  },
  {
    id: 'calc-pf-template',
    module: 'calc',
    l1Module: 'Chapter 1 Algebraic Methods',
    l2Topic: '1.2 Improper fractions',
    l3MethodFamily: 'Decomposition form selection',
    title: 'Choose the partial-fractions template',
    description: 'Choose the correct partial-fractions template for a rational expression.',
    difficulty: 6,
    studyTime: 6,
    connectivity: 8,
    avgMarks: 3,
    frequency: 7,
    prerequisites: ['calc-af-ops'],
    notes: 'Method mark driver.',
    tips: [
      'Distinct linear factors, repeated factors, and irreducible quadratics need different templates.',
      'Template choice is usually a scored step on its own.'
    ],
    estimatedMinutes: 26,
    plannable: true
  },
  {
    id: 'calc-pf-constants',
    module: 'calc',
    l1Module: 'Chapter 1 Algebraic Methods',
    l2Topic: '1.2 Improper fractions',
    l3MethodFamily: 'Constant determination',
    title: 'Find partial-fractions constants',
    description: 'Find the constants in a partial-fractions decomposition accurately.',
    difficulty: 6,
    studyTime: 6,
    connectivity: 7,
    avgMarks: 3,
    frequency: 7,
    prerequisites: ['calc-pf-template'],
    notes: 'Algebra-heavy.',
    tips: [
      'Substitute smart values if possible before coefficient comparison.',
      'Neat algebra matters because later integration depends on this stage.'
    ],
    estimatedMinutes: 28,
    plannable: true
  },
  {
    id: 'calc-pf-integrate',
    module: 'calc',
    l1Module: 'Chapter 1 Algebraic Methods',
    l2Topic: '1.2 Improper fractions',
    l3MethodFamily: 'Integration after decomposition',
    title: 'Integrate after partial fractions',
    description: 'Integrate the decomposed result exactly after partial-fractions setup.',
    difficulty: 7,
    studyTime: 7,
    connectivity: 8,
    avgMarks: 5,
    frequency: 7,
    prerequisites: ['calc-pf-constants', 'calc-int-power', 'calc-over-f'],
    notes: 'High-yield exam skill.',
    tips: [
      'Treat the decomposition stage and the integration stage as two separate chunks.',
      'Expect logarithms to appear from 1/(ax+b)-type terms.'
    ],
    estimatedMinutes: 34,
    plannable: true
  },
  {
    id: 'calc-exact-trig',
    module: 'calc',
    l1Module: 'Chapter 7 Integration',
    l2Topic: '7.3 Using trigonometric identities',
    l3MethodFamily: 'Identity-led integration',
    title: 'Use a trig identity before integrating exactly',
    description: 'Use a trig identity first, then integrate exactly.',
    difficulty: 7,
    studyTime: 6,
    connectivity: 8,
    avgMarks: 4,
    frequency: 6,
    prerequisites: ['trig-angle-transform', 'calc-int-rewrite'],
    notes: 'Combines trig and calculus methods.',
    tips: [
      'Decide the identity before touching the integration.',
      'Exact-value discipline matters more than speed here.'
    ],
    estimatedMinutes: 30,
    plannable: true
  },
  {
    id: 'num-endpoint-test',
    module: 'num',
    l1Module: 'Chapter 8 Numerical Methods',
    l2Topic: '8.1 Locating roots',
    l3MethodFamily: 'Endpoint testing',
    title: 'Evaluate endpoints for a root interval',
    description: 'Evaluate a function at interval endpoints as the first step in root location.',
    difficulty: 3,
    studyTime: 2,
    connectivity: 5,
    avgMarks: 1,
    frequency: 7,
    prerequisites: ['mod-exp-base'],
    notes: 'Mechanical first step.',
    tips: [
      'Compute endpoint values accurately before making any claim.',
      'Leave enough working to justify the sign change.'
    ],
    estimatedMinutes: 14,
    plannable: true
  },
  {
    id: 'num-root-justify',
    module: 'num',
    l1Module: 'Chapter 8 Numerical Methods',
    l2Topic: '8.1 Locating roots',
    l3MethodFamily: 'Existence justification',
    title: 'Justify a root in an interval',
    description: 'Use sign change and continuity to justify that a root lies in an interval.',
    difficulty: 4,
    studyTime: 3,
    connectivity: 6,
    avgMarks: 1,
    frequency: 7,
    prerequisites: ['num-endpoint-test'],
    notes: 'Wording matters.',
    tips: [
      'A sign change is not enough on its own; the continuity idea is part of the justification.',
      'State the interval exactly as given.'
    ],
    estimatedMinutes: 16,
    plannable: true
  },
  {
    id: 'num-fpi-rearrange',
    module: 'num',
    l1Module: 'Chapter 8 Numerical Methods',
    l2Topic: '8.2 Fixed point iteration',
    l3MethodFamily: 'Rearrangement to iterative form',
    title: 'Rearrange into a fixed-point formula',
    description: 'Rearrange an equation into a valid fixed-point iteration formula.',
    difficulty: 6,
    studyTime: 5,
    connectivity: 7,
    avgMarks: 1.5,
    frequency: 7,
    prerequisites: ['num-root-justify'],
    notes: 'Usually a show-that step.',
    tips: [
      'The rearranged form should preserve the original root.',
      'Write the recurrence clearly before calculating.'
    ],
    estimatedMinutes: 22,
    plannable: true
  },
  {
    id: 'num-fpi-iterate',
    module: 'num',
    l1Module: 'Chapter 8 Numerical Methods',
    l2Topic: '8.2 Fixed point iteration',
    l3MethodFamily: 'Iterative computation',
    title: 'Compute successive iterates',
    description: 'Compute successive iterates accurately and stably.',
    difficulty: 4,
    studyTime: 3,
    connectivity: 6,
    avgMarks: 1.5,
    frequency: 8,
    prerequisites: ['num-fpi-rearrange'],
    notes: 'Calculator execution.',
    tips: [
      'Use enough decimal places in intermediate steps.',
      'Do not round too early if later accuracy matters.'
    ],
    estimatedMinutes: 18,
    plannable: true
  },
  {
    id: 'num-fpi-root',
    module: 'num',
    l1Module: 'Chapter 8 Numerical Methods',
    l2Topic: '8.2 Fixed point iteration',
    l3MethodFamily: 'Root extraction from iteration',
    title: 'State the root from the iteration',
    description: 'Continue iteration to the required accuracy and state the root clearly.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 7,
    avgMarks: 3,
    frequency: 8,
    prerequisites: ['num-fpi-iterate'],
    notes: 'Main numerical-methods mark chunk.',
    tips: [
      'Stop only when the required accuracy is justified by stabilisation.',
      'State the final root cleanly, not just the last calculator line.'
    ],
    estimatedMinutes: 18,
    plannable: true
  },
  {
    id: 'par-component-diff',
    module: 'par',
    l1Module: 'Chapter 6 Differentiation',
    l2Topic: '6.6 Differentiating trigonometric functions',
    l3MethodFamily: 'Component differentiation',
    title: 'Find dx/dt and dy/dt',
    description: 'Differentiate the component equations correctly in a parametric setup.',
    difficulty: 6,
    studyTime: 5,
    connectivity: 8,
    avgMarks: 2,
    frequency: 6,
    prerequisites: ['calc-chain-rule'],
    notes: 'Necessary setup.',
    tips: [
      'Differentiate each component separately before combining anything.',
      'Watch whether the parameter is t, y, or another variable.'
    ],
    estimatedMinutes: 22,
    plannable: false
  },
  {
    id: 'par-ratio-method',
    module: 'par',
    l1Module: 'Chapter 6 Differentiation',
    l2Topic: '6.6 Differentiating trigonometric functions',
    l3MethodFamily: 'Ratio method',
    title: 'Use dy/dx = (dy/dt)/(dx/dt)',
    description: 'Use dy/dx = (dy/dt)/(dx/dt) correctly in a parametric question.',
    difficulty: 6,
    studyTime: 5,
    connectivity: 8,
    avgMarks: 2,
    frequency: 6,
    prerequisites: ['par-component-diff'],
    notes: 'Core parametric method.',
    tips: [
      'Do not differentiate y with respect to x directly if the setup is parametric.',
      'Simplify only after the ratio has been formed correctly.'
    ],
    estimatedMinutes: 20,
    plannable: false
  },
  {
    id: 'par-hidden-diff',
    module: 'par',
    l1Module: 'Chapter 3 Trigonometric Functions',
    l2Topic: '3.5 Inverse trigonometric functions',
    l3MethodFamily: 'Differentiate with respect to the other variable',
    title: 'Differentiate through the hidden angle/variable',
    description: 'Start from a relation like x = a sin y and derive dy/dx correctly.',
    difficulty: 7,
    studyTime: 6,
    connectivity: 8,
    avgMarks: 3,
    frequency: 7,
    prerequisites: ['calc-chain-rule', 'trig-ratio-convert'],
    notes: 'Very P3-specific pattern.',
    tips: [
      'Differentiate with respect to the variable that the relation naturally uses first.',
      'Treat the hidden variable as a function when differentiating.'
    ],
    estimatedMinutes: 30,
    plannable: true
  },
  {
    id: 'par-hidden-cleanup',
    module: 'par',
    l1Module: 'Chapter 3 Trigonometric Functions',
    l2Topic: '3.5 Inverse trigonometric functions',
    l3MethodFamily: 'Trig clean-up after differentiation',
    title: 'Eliminate the hidden angle/variable',
    description: 'Remove the hidden angle or variable after differentiation using identities or the original relation.',
    difficulty: 7,
    studyTime: 6,
    connectivity: 8,
    avgMarks: 3,
    frequency: 7,
    prerequisites: ['par-hidden-diff'],
    notes: 'The step that often separates strong students.',
    tips: [
      'The derivative is not finished until it is in the requested variable.',
      'Use the original relation as aggressively as the identities.'
    ],
    estimatedMinutes: 30,
    plannable: true
  },
  {
    id: 'par-curve-geometry',
    module: 'par',
    l1Module: 'Chapter 6 Differentiation',
    l2Topic: '6.3-6.6 Differentiation methods in exam applications',
    l3MethodFamily: 'Tangent/normal follow-up',
    title: 'Build tangent/normal equations from implicit or parametric derivatives',
    description: 'Use an implicit or parametric derivative to build a tangent or normal equation.',
    difficulty: 7,
    studyTime: 6,
    connectivity: 8,
    avgMarks: 4,
    frequency: 6,
    prerequisites: ['par-hidden-cleanup', 'calc-line-equation'],
    notes: 'Common follow-through move.',
    tips: [
      'Finish the derivative clean-up first before building the line.',
      'Then treat it like an ordinary tangent/normal question.'
    ],
    estimatedMinutes: 28,
    plannable: true
  },
  {
    id: 'mod-exp-base',
    module: 'mod',
    l1Module: 'Chapter 5 Exponentials and Logarithms',
    l2Topic: '5.1 Exponential functions',
    l3MethodFamily: 'Basic exponential structure',
    title: 'Read and manipulate basic exponential forms',
    description: 'Recognise the role of the coefficient, exponent, and growth/decay sign in standard exponential functions.',
    difficulty: 4,
    studyTime: 3,
    connectivity: 7,
    avgMarks: 2,
    frequency: 7,
    prerequisites: [],
    notes: 'Base structural node for modelling and graph interpretation.',
    tips: [
      'Separate the initial value from the rate parameter before solving anything.',
      'A sign in the exponent changes the whole story.'
    ],
    estimatedMinutes: 18,
    plannable: false
  },
  {
    id: 'mod-exp-shift',
    module: 'mod',
    l1Module: 'Chapter 5 Exponentials and Logarithms',
    l2Topic: '5.2 y = e^(ax+b) + c',
    l3MethodFamily: 'Transform and asymptote reading',
    title: 'Interpret y = e^(ax+b) + c',
    description: 'Read graph shifts, horizontal scaling, and asymptotic behaviour in transformed exponential graphs.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 6,
    avgMarks: 2,
    frequency: 5,
    prerequisites: ['mod-exp-base'],
    notes: 'Concept layer behind long-run behaviour and modelling statements.',
    tips: [
      'The outside constant controls the horizontal asymptote.',
      'The coefficient on x changes growth speed before any vertical shift is considered.'
    ],
    estimatedMinutes: 20,
    plannable: false
  },
  {
    id: 'mod-ln-solve',
    module: 'mod',
    l1Module: 'Chapter 5 Exponentials and Logarithms',
    l2Topic: '5.3 Natural logarithms',
    l3MethodFamily: 'Log solving and rearrangement',
    title: 'Use ln to solve exponential equations',
    description: 'Isolate an exponential expression and apply natural logarithms correctly when solving for an unknown.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 8,
    avgMarks: 2,
    frequency: 8,
    prerequisites: ['mod-exp-base'],
    notes: 'Direct bridge from chapter content into exponential modelling questions.',
    tips: [
      'Isolate the exponential before taking logs.',
      'Keep the log step exact until the end.'
    ],
    estimatedMinutes: 22,
    plannable: false
  },
  {
    id: 'mod-init-fit',
    module: 'mod',
    l1Module: 'Chapter 5 Exponentials and Logarithms',
    l2Topic: '5.5 Exponential modelling',
    l3MethodFamily: 'Initial-condition fitting',
    title: 'Find a model constant from starting data',
    description: 'Find a model constant using the initial condition.',
    difficulty: 3,
    studyTime: 2,
    connectivity: 6,
    avgMarks: 2,
    frequency: 10,
    prerequisites: ['mod-exp-base'],
    notes: 'Very common.',
    tips: [
      'Substitute t = 0 first unless the model says otherwise.',
      'Collapse the exponential term before rearranging.'
    ],
    estimatedMinutes: 18,
    plannable: true
  },
  {
    id: 'mod-rate-fit',
    module: 'mod',
    l1Module: 'Chapter 5 Exponentials and Logarithms',
    l2Topic: '5.5 Exponential modelling',
    l3MethodFamily: 'Rate fitting',
    title: 'Find the growth/decay constant',
    description: 'Find the growth or decay constant from model data.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 7,
    avgMarks: 3,
    frequency: 10,
    prerequisites: ['mod-init-fit', 'mod-ln-solve'],
    notes: 'Core modelling skill.',
    tips: [
      'After fitting the initial constant, isolate the exponential and take logs if needed.',
      'Keep the sign of the rate consistent with growth or decay.'
    ],
    estimatedMinutes: 24,
    plannable: true
  },
  {
    id: 'mod-forward-eval',
    module: 'mod',
    l1Module: 'Chapter 5 Exponentials and Logarithms',
    l2Topic: '5.5 Exponential modelling',
    l3MethodFamily: 'Forward evaluation',
    title: 'Use the model to predict a value',
    description: 'Use the model to predict a future or past value.',
    difficulty: 3,
    studyTime: 2,
    connectivity: 6,
    avgMarks: 2,
    frequency: 10,
    prerequisites: ['mod-init-fit'],
    notes: 'Often straightforward marks.',
    tips: [
      'Substitute the time/value requested directly once the model is fitted.',
      'Interpret the numerical answer back in context.'
    ],
    estimatedMinutes: 16,
    plannable: true
  },
  {
    id: 'mod-inverse-time',
    module: 'mod',
    l1Module: 'Chapter 5 Exponentials and Logarithms',
    l2Topic: '5.5 Exponential modelling',
    l3MethodFamily: 'Inverse-time solving',
    title: 'Solve for time from model output',
    description: 'Solve for time from a given model output, usually using logarithms.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 7,
    avgMarks: 3,
    frequency: 9,
    prerequisites: ['mod-rate-fit', 'mod-ln-solve'],
    notes: 'Standard back-solving move.',
    tips: [
      'Isolate the exponential part before taking logs.',
      'Check the answer still makes sense in the model context.'
    ],
    estimatedMinutes: 22,
    plannable: true
  },
  {
    id: 'mod-log-transform',
    module: 'mod',
    l1Module: 'Chapter 5 Exponentials and Logarithms',
    l2Topic: '5.4 Logarithms and non-linear data',
    l3MethodFamily: 'Log transformation',
    title: 'Convert a nonlinear model into a line',
    description: 'Convert a nonlinear model into straight-line form using logarithms.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 7,
    avgMarks: 3,
    frequency: 8,
    prerequisites: ['mod-exp-base', 'mod-ln-solve'],
    notes: 'Common graph-based method.',
    tips: [
      'Know exactly what plays the role of Y, X, gradient, and intercept.',
      'The transformed graph is only a tool; do not forget the original model.'
    ],
    estimatedMinutes: 24,
    plannable: true
  },
  {
    id: 'mod-line-params',
    module: 'mod',
    l1Module: 'Chapter 5 Exponentials and Logarithms',
    l2Topic: '5.4 Logarithms and non-linear data',
    l3MethodFamily: 'Parameter extraction from a line',
    title: 'Recover model constants from gradient/intercept',
    description: 'Use graph gradient and intercept to recover model constants.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 7,
    avgMarks: 4,
    frequency: 8,
    prerequisites: ['mod-log-transform'],
    notes: 'Applied algebra.',
    tips: [
      'Extract the line equation first if only two points are given.',
      'Translate back to the original model constants at the end.'
    ],
    estimatedMinutes: 24,
    plannable: true
  },
  {
    id: 'mod-long-run',
    module: 'mod',
    l1Module: 'Chapter 5 Exponentials and Logarithms',
    l2Topic: '5.2 y = e^(ax+b) + c',
    l3MethodFamily: 'Long-run behaviour',
    title: 'Interpret limiting value / asymptote',
    description: 'Interpret an asymptote, limiting value, or equilibrium-style feature in context.',
    difficulty: 5,
    studyTime: 4,
    connectivity: 6,
    avgMarks: 2,
    frequency: 5,
    prerequisites: ['mod-exp-shift'],
    notes: 'Less frequent but conceptually important.',
    tips: [
      'A constant outside the exponential often controls long-run behaviour.',
      'State the interpretation in the context units.'
    ],
    estimatedMinutes: 18,
    plannable: false
  },
  {
    id: 'mod-context-units',
    module: 'mod',
    l1Module: 'Chapter 5 Exponentials and Logarithms',
    l2Topic: '5.4-5.5 Model interpretation',
    l3MethodFamily: 'Context and units control',
    title: 'Keep units and context consistent',
    description: 'Preserve units and interpret answers in the problem context correctly.',
    difficulty: 3,
    studyTime: 2,
    connectivity: 6,
    avgMarks: 1,
    frequency: 8,
    prerequisites: [],
    notes: 'Small marks spread across papers.',
    tips: [
      'Do not answer in raw algebra if the question asks for a contextual statement.',
      'Watch whether time is in minutes, hours, weeks, or years.'
    ],
    estimatedMinutes: 12,
    plannable: false
  }
];

const chapterAlignedModuleOrder: Module[] = ['func', 'trig', 'mod', 'calc', 'par', 'num'];

const byId = Object.fromEntries(RAW_POINTS.map((point) => [point.id, point]));

function getTier(pointId: string, cache = new Map<string, number>()): number {
  if (cache.has(pointId)) return cache.get(pointId)!;
  const point = byId[pointId];
  if (!point || point.prerequisites.length === 0) {
    cache.set(pointId, 0);
    return 0;
  }

  const tier = Math.max(...point.prerequisites.map((prereqId) => getTier(prereqId, cache))) + 1;
  cache.set(pointId, tier);
  return tier;
}

const tierCache = new Map<string, number>();
const laneById = new Map<string, number>();

function getTopicSortKey(topic: string) {
  const exactMatch = topic.match(/^(\d+)\.(\d+)/);
  if (exactMatch) return Number(exactMatch[1]) * 100 + Number(exactMatch[2]);
  return 9999;
}

[...RAW_POINTS]
  .sort((a, b) => {
    const topicDiff = getTopicSortKey(a.l2Topic) - getTopicSortKey(b.l2Topic);
    if (topicDiff !== 0) return topicDiff;
    const moduleDiff = chapterAlignedModuleOrder.indexOf(a.module) - chapterAlignedModuleOrder.indexOf(b.module);
    if (moduleDiff !== 0) return moduleDiff;
    return a.title.localeCompare(b.title);
  })
  .forEach((point, index) => {
    laneById.set(point.id, index);
  });

function scorePoint(point: RawKnowledgePoint) {
  const marksWeight = point.avgMarks * 0.58;
  const frequencyWeight = point.frequency * 0.32;
  const connectivityWeight = point.connectivity * 0.1;
  const difficultyPenalty = Math.max(0, point.difficulty - 5) * 0.08;
  const priorityScore = Number(
    (marksWeight + frequencyWeight + connectivityWeight - difficultyPenalty).toFixed(3)
  );
  const efficiencyScore = Number(((point.avgMarks * 0.65) + (point.frequency * 0.35)).toFixed(3));
  const prerequisiteTitles = point.prerequisites
    .map((id) => RAW_POINTS.find((candidate) => candidate.id === id)?.title)
    .filter(Boolean) as string[];
  const unlocks = RAW_POINTS
    .filter((candidate) => candidate.prerequisites.includes(point.id))
    .map((candidate) => candidate.title);

  return {
    ...point,
    priorityScore,
    efficiencyScore,
    scoreWeight: point.frequency,
    learnability: Math.max(1, 11 - point.difficulty),
    examFrequency: point.frequency,
    tier: getTier(point.id, tierCache),
    lane: laneById.get(point.id) || 0,
    content: `## ${point.title}

### Why it matters
${point.notes}

### What the exam is really testing
${point.description}

### When to use it
- Use this when the algebra or graph clearly matches the ${point.l2Topic.toLowerCase()} pattern.
- This topic usually appears as a ${point.avgMarks}-mark move with frequency ${point.frequency}/10.
- In past papers, the main reason to prioritise it is the mark return rather than the time cost.

### Fast scoring recipe
1. Identify the exact structure before doing any algebra.
2. Apply the shortest valid method, not the longest possible method.
3. Keep the final statement aligned with what the question asked for.

### Common traps
- Starting to expand or simplify too early.
- Missing the restriction, interval, or exact-form requirement.
- Getting the method mostly right but dropping the final mark in the conclusion.

### Exam moves
${point.tips.map((tip) => `- ${tip}`).join('\n')}

### Prerequisites
${prerequisiteTitles.length > 0 ? prerequisiteTitles.map((title) => `- ${title}`).join('\n') : '- None. This is a starting node.'}

### What this unlocks
${unlocks.length > 0 ? unlocks.map((title) => `- ${title}`).join('\n') : '- Mostly a terminal scoring skill.'}
`
  };
}

export const knowledgeBase: KnowledgePoint[] = RAW_POINTS.map(scorePoint);

export const moduleDisplayNames: Record<string, string> = {
  func: 'Functions & Graphs',
  trig: 'Trigonometry',
  calc: 'Calculus',
  num: 'Numerical Methods',
  par: 'Parametric / Implicit',
  mod: 'Modelling'
};

export const moduleShortNames: Record<string, string> = {
  func: 'Functions',
  trig: 'Trig',
  calc: 'Calculus',
  num: 'Numerical',
  par: 'Implicit',
  mod: 'Modelling'
};

export const unlockMasteryThreshold = 68;
