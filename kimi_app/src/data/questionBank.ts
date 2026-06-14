import type { Module, Question } from '@/types';

export const diagnosticQuestions: Question[] = [
  {
    id: 'dq-func-comp',
    knowledgeId: 'func-comp',
    module: 'func',
    type: 'single',
    question: 'If f(x) = 2x + 1 and g(x) = x^2, what is f(g(x))?',
    options: [
      { id: 'a', text: '2x^2 + 1' },
      { id: 'b', text: '(2x + 1)^2' },
      { id: 'c', text: 'x^2 + 1' },
      { id: 'd', text: '2x + 2' }
    ],
    correctAnswers: ['a'],
    explanation: 'Substitute g(x) into f(x): f(g(x)) = 2(x^2) + 1 = 2x^2 + 1.',
    isExamQuestion: false
  },
  {
    id: 'dq-func-inverse',
    knowledgeId: 'func-inverse',
    module: 'func',
    type: 'single',
    question: 'If f(x) = 3x - 5, then f^-1(x) is:',
    options: [
      { id: 'a', text: '(x + 5) / 3' },
      { id: 'b', text: '(x - 5) / 3' },
      { id: 'c', text: '3x + 5' },
      { id: 'd', text: '1 / (3x - 5)' }
    ],
    correctAnswers: ['a'],
    explanation: 'Set y = 3x - 5, swap x and y, then solve for y.',
    isExamQuestion: false
  },
  {
    id: 'dq-calc-chain',
    knowledgeId: 'calc-chain',
    module: 'calc',
    type: 'single',
    question: 'Differentiate y = (3x^2 + 1)^5.',
    options: [
      { id: 'a', text: '30x(3x^2 + 1)^4' },
      { id: 'b', text: '5(3x^2 + 1)^4' },
      { id: 'c', text: '6x(3x^2 + 1)^5' },
      { id: 'd', text: '15x(3x^2 + 1)^4' }
    ],
    correctAnswers: ['a'],
    explanation: 'Differentiate outer first, then multiply by the derivative of the inner function.',
    isExamQuestion: false
  },
  {
    id: 'dq-trig-identities',
    knowledgeId: 'trig-identities',
    module: 'trig',
    type: 'single',
    question: 'Which identity is correct?',
    options: [
      { id: 'a', text: 'sin 2x = sin x + cos x' },
      { id: 'b', text: 'cos 2x = 1 - 2sin^2 x' },
      { id: 'c', text: 'tan x = sin^2 x / cos x' },
      { id: 'd', text: 'sec x = 1 / sin x' }
    ],
    correctAnswers: ['b'],
    explanation: 'cos 2x = 1 - 2sin^2 x is a standard double-angle identity.',
    isExamQuestion: false
  },
  {
    id: 'dq-mod-exp',
    knowledgeId: 'mod-exp',
    module: 'mod',
    type: 'single',
    question: 'In N = Ae^(-kt), the constant A usually represents:',
    options: [
      { id: 'a', text: 'The decay rate' },
      { id: 'b', text: 'The initial value' },
      { id: 'c', text: 'The limiting value' },
      { id: 'd', text: 'The half-life' }
    ],
    correctAnswers: ['b'],
    explanation: 'At t = 0, e^0 = 1, so N = A.',
    isExamQuestion: false
  },
  {
    id: 'dq-num-iteration',
    knowledgeId: 'num-iteration',
    module: 'num',
    type: 'single',
    question: 'To show a root lies in [a, b], the standard first move is to:',
    options: [
      { id: 'a', text: 'Differentiate the function' },
      { id: 'b', text: 'Show f(a) and f(b) have opposite signs' },
      { id: 'c', text: 'Set f(a) = f(b)' },
      { id: 'd', text: 'Integrate the function' }
    ],
    correctAnswers: ['b'],
    explanation: 'A sign change plus continuity gives the root-existence argument.',
    isExamQuestion: false
  },
  {
    id: 'dq-calc-reverse-chain',
    knowledgeId: 'calc-reverse-chain',
    module: 'calc',
    type: 'single',
    question: 'The fastest antiderivative of 6x e^(3x^2) is:',
    options: [
      { id: 'a', text: '2e^(3x^2) + C' },
      { id: 'b', text: 'e^(3x^2) + C' },
      { id: 'c', text: '3x^2 e^(3x^2) + C' },
      { id: 'd', text: '6e^(3x^2) + C' }
    ],
    correctAnswers: ['b'],
    explanation: 'This is direct reverse chain rule with inner function 3x^2.',
    isExamQuestion: false
  },
  {
    id: 'dq-calc-stationary',
    knowledgeId: 'calc-stationary',
    module: 'calc',
    type: 'single',
    question: 'A stationary point occurs where:',
    options: [
      { id: 'a', text: 'y = 0' },
      { id: 'b', text: 'dy/dx = 0' },
      { id: 'c', text: 'd^2y/dx^2 = 0 always' },
      { id: 'd', text: 'x = 0' }
    ],
    correctAnswers: ['b'],
    explanation: 'The stationary-point equation is dy/dx = 0.',
    isExamQuestion: false
  },
  {
    id: 'dq-trig-reduction',
    knowledgeId: 'trig-reduction',
    module: 'trig',
    type: 'single',
    question: 'A common goal in trig equation work is to reduce the equation into:',
    options: [
      { id: 'a', text: 'Two different trig functions mixed together' },
      { id: 'b', text: 'A standard solvable form like sin 2x = k or tan x = k' },
      { id: 'c', text: 'A graph-sketching exercise only' },
      { id: 'd', text: 'A partial fraction decomposition' }
    ],
    correctAnswers: ['b'],
    explanation: 'Reduction into a standard solvable form is the main method.',
    isExamQuestion: false
  },
  {
    id: 'dq-mod-linearise',
    knowledgeId: 'mod-linearise',
    module: 'mod',
    type: 'single',
    question: 'To linearise y = ab^x, a useful transform is:',
    options: [
      { id: 'a', text: 'Take logs to get log y = log a + x log b' },
      { id: 'b', text: 'Differentiate both sides immediately' },
      { id: 'c', text: 'Square both sides' },
      { id: 'd', text: 'Integrate with respect to x' }
    ],
    correctAnswers: ['a'],
    explanation: 'Taking logs turns the model into a straight-line form.',
    isExamQuestion: false
  }
];

const practiceByKnowledge: Record<string, Question[]> = {
  'func-comp': [
    {
      id: 'pr-func-comp-1',
      knowledgeId: 'func-comp',
      module: 'func',
      type: 'single',
      question: 'If f(x) = 3x - 2 and g(x) = x + 4, what is gf(x)?',
      options: [
        { id: 'a', text: '3x + 2' },
        { id: 'b', text: '3x - 6' },
        { id: 'c', text: '3x + 6' },
        { id: 'd', text: 'x + 2' }
      ],
      correctAnswers: ['a'],
      explanation: 'gf(x) = g(3x - 2) = (3x - 2) + 4 = 3x + 2.',
      isExamQuestion: false
    },
    {
      id: 'pr-func-comp-2',
      knowledgeId: 'func-comp',
      module: 'func',
      type: 'single',
      question: 'If f(x) = x^2 + 1 and g(x) = 2x - 3, what is fg(4)?',
      options: [
        { id: 'a', text: '26' },
        { id: 'b', text: '5' },
        { id: 'c', text: '17' },
        { id: 'd', text: '65' }
      ],
      correctAnswers: ['a'],
      explanation: 'g(4) = 5, so fg(4) = f(5) = 5^2 + 1 = 26.',
      isExamQuestion: false
    },
    {
      id: 'pr-func-comp-3',
      knowledgeId: 'func-comp',
      module: 'func',
      type: 'single',
      question: 'If f(x) = 1 / (x + 1) and g(x) = 3x, what is f(g(x))?',
      options: [
        { id: 'a', text: '1 / (3x + 1)' },
        { id: 'b', text: '3 / (x + 1)' },
        { id: 'c', text: '1 / (x + 4)' },
        { id: 'd', text: '1 / (3x)' }
      ],
      correctAnswers: ['a'],
      explanation: 'Substitute g(x) = 3x into f(x): f(g(x)) = 1 / (3x + 1).',
      isExamQuestion: false
    }
  ],
  'func-inverse': [
    {
      id: 'pr-func-inverse-1',
      knowledgeId: 'func-inverse',
      module: 'func',
      type: 'single',
      question: 'If f(x) = 2x + 7, what is f^-1(11)?',
      options: [
        { id: 'a', text: '2' },
        { id: 'b', text: '4' },
        { id: 'c', text: '9' },
        { id: 'd', text: '18' }
      ],
      correctAnswers: ['a'],
      explanation: 'f^-1(x) = (x - 7)/2, so f^-1(11) = 2.',
      isExamQuestion: false
    },
    {
      id: 'pr-func-inverse-2',
      knowledgeId: 'func-inverse',
      module: 'func',
      type: 'single',
      question: 'If f(x) = (x - 4) / 3, what is f^-1(x)?',
      options: [
        { id: 'a', text: '3x + 4' },
        { id: 'b', text: '(x + 4) / 3' },
        { id: 'c', text: '3x - 4' },
        { id: 'd', text: '1 / (x - 4)' }
      ],
      correctAnswers: ['a'],
      explanation: 'Let y = (x - 4)/3. Then 3y = x - 4, so x = 3y + 4 and f^-1(x) = 3x + 4.',
      isExamQuestion: false
    },
    {
      id: 'pr-func-inverse-3',
      knowledgeId: 'func-inverse',
      module: 'func',
      type: 'single',
      question: 'The function f(x) = x^2 + 1 is defined for x >= 0. What is f^-1(x)?',
      options: [
        { id: 'a', text: 'sqrt(x - 1)' },
        { id: 'b', text: 'sqrt(x + 1)' },
        { id: 'c', text: 'x^2 - 1' },
        { id: 'd', text: '-sqrt(x - 1)' }
      ],
      correctAnswers: ['a'],
      explanation: 'Swap x and y in y = x^2 + 1 to get x = y^2 + 1, then y = sqrt(x - 1) because x >= 0 in the original function.',
      isExamQuestion: false
    }
  ],
  'func-modulus': [
    {
      id: 'pr-func-modulus-1',
      knowledgeId: 'func-modulus',
      module: 'func',
      type: 'single',
      question: 'Find the vertex of y = |2x - 6| + 1.',
      options: [
        { id: 'a', text: '(3, 1)' },
        { id: 'b', text: '(1, 3)' },
        { id: 'c', text: '(6, 1)' },
        { id: 'd', text: '(3, 0)' }
      ],
      correctAnswers: ['a'],
      explanation: 'Set 2x - 6 = 0 to get x = 3; then y = 1.',
      isExamQuestion: false,
      diagram: {
        kind: 'modulus',
        expression: 'y = |2x - 6| + 1',
        a: 2,
        h: 3,
        k: 1,
        xDomain: [0, 6],
        yDomain: [0, 8],
        highlightPoint: { x: 3, y: 1, label: 'V' }
      }
    },
    {
      id: 'pr-func-modulus-2',
      knowledgeId: 'func-modulus',
      module: 'func',
      type: 'single',
      question: 'For the graph shown, what is the minimum value of y for y = |x - 2| + 4?',
      options: [
        { id: 'a', text: '2' },
        { id: 'b', text: '4' },
        { id: 'c', text: '6' },
        { id: 'd', text: '0' }
      ],
      correctAnswers: ['b'],
      explanation: 'The vertex is at (2, 4), so the minimum value is 4.',
      isExamQuestion: false,
      diagram: {
        kind: 'modulus',
        expression: 'y = |x - 2| + 4',
        a: 1,
        h: 2,
        k: 4,
        xDomain: [-1, 5],
        yDomain: [0, 8],
        highlightPoint: { x: 2, y: 4, label: 'V' }
      }
    },
    {
      id: 'pr-func-modulus-3',
      knowledgeId: 'func-modulus',
      module: 'func',
      type: 'single',
      question: 'For y = 3|x + 1| - 2, which coordinate is the vertex?',
      options: [
        { id: 'a', text: '(-1, -2)' },
        { id: 'b', text: '(1, -2)' },
        { id: 'c', text: '(-1, 2)' },
        { id: 'd', text: '(0, -2)' }
      ],
      correctAnswers: ['a'],
      explanation: 'Set x + 1 = 0 to get x = -1. Then y = -2.',
      isExamQuestion: false
    }
  ],
  'calc-chain': [
    {
      id: 'pr-calc-chain-1',
      knowledgeId: 'calc-chain',
      module: 'calc',
      type: 'single',
      question: 'Differentiate y = ln(5x + 1).',
      options: [
        { id: 'a', text: '5 / (5x + 1)' },
        { id: 'b', text: '1 / (5x + 1)' },
        { id: 'c', text: 'ln 5' },
        { id: 'd', text: '5x / (5x + 1)' }
      ],
      correctAnswers: ['a'],
      explanation: 'For ln(u), differentiate as u\'/u.',
      isExamQuestion: false
    },
    {
      id: 'pr-calc-chain-2',
      knowledgeId: 'calc-chain',
      module: 'calc',
      type: 'single',
      question: 'Differentiate y = (2x - 1)^6.',
      options: [
        { id: 'a', text: '12(2x - 1)^5' },
        { id: 'b', text: '6(2x - 1)^5' },
        { id: 'c', text: '12x(2x - 1)^5' },
        { id: 'd', text: '(2x - 1)^6' }
      ],
      correctAnswers: ['a'],
      explanation: 'Differentiate the outer power, then multiply by the inner derivative 2.',
      isExamQuestion: false
    },
    {
      id: 'pr-calc-chain-3',
      knowledgeId: 'calc-chain',
      module: 'calc',
      type: 'single',
      question: 'Differentiate y = e^(4x^2).',
      options: [
        { id: 'a', text: '8x e^(4x^2)' },
        { id: 'b', text: '4x e^(4x^2)' },
        { id: 'c', text: 'e^(8x)' },
        { id: 'd', text: '8 e^(4x^2)' }
      ],
      correctAnswers: ['a'],
      explanation: 'For e^(u), the derivative is u\' e^(u). Here u = 4x^2, so u\' = 8x.',
      isExamQuestion: false
    }
  ],
  'trig-identities': [
    {
      id: 'pr-trig-identities-1',
      knowledgeId: 'trig-identities',
      module: 'trig',
      type: 'single',
      question: 'Rewrite sin 2x using sin x and cos x.',
      options: [
        { id: 'a', text: 'sin x + cos x' },
        { id: 'b', text: '2 sin x cos x' },
        { id: 'c', text: '1 - 2sin^2 x' },
        { id: 'd', text: 'cos^2 x - sin^2 x' }
      ],
      correctAnswers: ['b'],
      explanation: 'sin 2x = 2 sin x cos x.',
      isExamQuestion: false
    },
    {
      id: 'pr-trig-identities-2',
      knowledgeId: 'trig-identities',
      module: 'trig',
      type: 'single',
      question: 'Which expression is equal to cos 2x?',
      options: [
        { id: 'a', text: '2 sin x cos x' },
        { id: 'b', text: 'cos^2 x - sin^2 x' },
        { id: 'c', text: '1 + 2sin^2 x' },
        { id: 'd', text: '2cos^2 x + 1' }
      ],
      correctAnswers: ['b'],
      explanation: 'cos 2x = cos^2 x - sin^2 x is one of the standard double-angle identities.',
      isExamQuestion: false
    },
    {
      id: 'pr-trig-identities-3',
      knowledgeId: 'trig-identities',
      module: 'trig',
      type: 'single',
      question: 'If sin 3x is written in terms of sin x only, which is correct?',
      options: [
        { id: 'a', text: '3 sin x - 4 sin^3 x' },
        { id: 'b', text: '4 sin^3 x - 3 sin x' },
        { id: 'c', text: '3 sin x + 4 sin^3 x' },
        { id: 'd', text: 'sin x(3 + 4 sin^2 x)' }
      ],
      correctAnswers: ['a'],
      explanation: 'The standard triple-angle identity is sin 3x = 3 sin x - 4 sin^3 x.',
      isExamQuestion: false
    }
  ],
  'mod-exp': [
    {
      id: 'pr-mod-exp-1',
      knowledgeId: 'mod-exp',
      module: 'mod',
      type: 'single',
      question: 'If N = Ae^(-kt) and N = 120 when t = 0, what is A?',
      options: [
        { id: 'a', text: '120' },
        { id: 'b', text: 'k' },
        { id: 'c', text: '0' },
        { id: 'd', text: '1/120' }
      ],
      correctAnswers: ['a'],
      explanation: 'At t = 0, the exponential term is 1.',
      isExamQuestion: false
    },
    {
      id: 'pr-mod-exp-2',
      knowledgeId: 'mod-exp',
      module: 'mod',
      type: 'single',
      question: 'In T = 24 + 280e^(-0.05t), the value 24 represents:',
      options: [
        { id: 'a', text: 'The limiting temperature' },
        { id: 'b', text: 'The initial temperature' },
        { id: 'c', text: 'The decay rate' },
        { id: 'd', text: 'The time constant' }
      ],
      correctAnswers: ['a'],
      explanation: 'As t increases, the exponential term tends to 0, so T tends to 24.',
      isExamQuestion: false
    },
    {
      id: 'pr-mod-exp-3',
      knowledgeId: 'mod-exp',
      module: 'mod',
      type: 'single',
      question: 'If N = 500e^(-0.2t), what is N when t = 0?',
      options: [
        { id: 'a', text: '0' },
        { id: 'b', text: '100' },
        { id: 'c', text: '500' },
        { id: 'd', text: 'e^(-0.2)' }
      ],
      correctAnswers: ['c'],
      explanation: 'At t = 0, e^0 = 1, so N = 500.',
      isExamQuestion: false
    }
  ],
  'calc-reverse-chain': [
    {
      id: 'pr-calc-reverse-chain-1',
      knowledgeId: 'calc-reverse-chain',
      module: 'calc',
      type: 'single',
      question: 'Integrate 8x(4x^2 + 1)^3 dx.',
      options: [
        { id: 'a', text: '(4x^2 + 1)^4 + C' },
        { id: 'b', text: '(4x^2 + 1)^4 / 4 + C' },
        { id: 'c', text: '8(4x^2 + 1)^4 + C' },
        { id: 'd', text: 'x(4x^2 + 1)^4 + C' }
      ],
      correctAnswers: ['b'],
      explanation: 'u = 4x^2 + 1 gives du = 8x dx, so integrate u^3 to get u^4/4.',
      isExamQuestion: false
    },
    {
      id: 'pr-calc-reverse-chain-2',
      knowledgeId: 'calc-reverse-chain',
      module: 'calc',
      type: 'single',
      question: 'Integrate 6x e^(3x^2) dx.',
      options: [
        { id: 'a', text: 'e^(3x^2) + C' },
        { id: 'b', text: '3x^2 e^(3x^2) + C' },
        { id: 'c', text: '6e^(3x^2) + C' },
        { id: 'd', text: 'e^(x^3) + C' }
      ],
      correctAnswers: ['a'],
      explanation: 'Let u = 3x^2, then du = 6x dx, so the integral is e^u + C.',
      isExamQuestion: false
    },
    {
      id: 'pr-calc-reverse-chain-3',
      knowledgeId: 'calc-reverse-chain',
      module: 'calc',
      type: 'single',
      question: 'Integrate (2x + 5)^4 dx.',
      options: [
        { id: 'a', text: '(2x + 5)^5 / 5 + C' },
        { id: 'b', text: '(2x + 5)^5 / 10 + C' },
        { id: 'c', text: '4(2x + 5)^3 + C' },
        { id: 'd', text: '(2x + 5)^3 / 3 + C' }
      ],
      correctAnswers: ['b'],
      explanation: 'Let u = 2x + 5, so du = 2 dx and dx = du / 2. Then integrate u^4 / 2.',
      isExamQuestion: false
    }
  ],
  'calc-stationary': [
    {
      id: 'pr-calc-stationary-1',
      knowledgeId: 'calc-stationary',
      module: 'calc',
      type: 'single',
      question: 'For y = x^3 - 3x^2, the stationary-point equation is:',
      options: [
        { id: 'a', text: '3x^2 - 6x = 0' },
        { id: 'b', text: 'x^3 - 3x^2 = 0' },
        { id: 'c', text: '3x - 6 = 0' },
        { id: 'd', text: 'x^2 - 3x = 0' }
      ],
      correctAnswers: ['a'],
      explanation: 'Differentiate first, then set dy/dx = 0.',
      isExamQuestion: false,
      diagram: {
        kind: 'cubic',
        expression: 'y = x^3 - 3x^2',
        a: 1,
        b: -3,
        c: 0,
        d: 0,
        xDomain: [-1, 3],
        yDomain: [-5, 1],
        highlightPoints: [
          { x: 0, y: 0, label: 'A' },
          { x: 2, y: -4, label: 'B' }
        ]
      }
    },
    {
      id: 'pr-calc-stationary-2',
      knowledgeId: 'calc-stationary',
      module: 'calc',
      type: 'single',
      question: 'For y = x^3 - 3x^2, which x-values give stationary points?',
      options: [
        { id: 'a', text: 'x = 0 and x = 2' },
        { id: 'b', text: 'x = 0 and x = 3' },
        { id: 'c', text: 'x = 1 and x = 2' },
        { id: 'd', text: 'x = -1 and x = 2' }
      ],
      correctAnswers: ['a'],
      explanation: 'dy/dx = 3x^2 - 6x = 3x(x - 2), so x = 0 or x = 2.',
      isExamQuestion: false
    },
    {
      id: 'pr-calc-stationary-3',
      knowledgeId: 'calc-stationary',
      module: 'calc',
      type: 'single',
      question: 'If y = x^3 - 3x^2, what is the y-coordinate of the stationary point when x = 2?',
      options: [
        { id: 'a', text: '-4' },
        { id: 'b', text: '4' },
        { id: 'c', text: '-2' },
        { id: 'd', text: '0' }
      ],
      correctAnswers: ['a'],
      explanation: 'Substitute x = 2 into y = x^3 - 3x^2 to get 8 - 12 = -4.',
      isExamQuestion: false
    }
  ],
  'num-iteration': [
    {
      id: 'pr-num-iteration-1',
      knowledgeId: 'num-iteration',
      module: 'num',
      type: 'single',
      question: 'If x_(n+1) = 0.5(3 + cos x_n), what do you do after substituting x_1?',
      options: [
        { id: 'a', text: 'Stop immediately' },
        { id: 'b', text: 'Compute x_2, then continue until values stabilise to the required d.p.' },
        { id: 'c', text: 'Differentiate the iteration' },
        { id: 'd', text: 'Solve it exactly instead' }
      ],
      correctAnswers: ['b'],
      explanation: 'Fixed-point iteration is a repeated substitution process.',
      isExamQuestion: false
    },
    {
      id: 'pr-num-iteration-2',
      knowledgeId: 'num-iteration',
      module: 'num',
      type: 'single',
      question: 'To justify that a root lies in the interval [1, 2], which statement is sufficient if f is continuous?',
      options: [
        { id: 'a', text: 'f(1)f(2) < 0' },
        { id: 'b', text: 'f(1) = f(2)' },
        { id: 'c', text: 'f\'(1) > 0' },
        { id: 'd', text: 'f\'\'(2) < 0' }
      ],
      correctAnswers: ['a'],
      explanation: 'A sign change over a continuous interval guarantees at least one root.',
      isExamQuestion: false
    },
    {
      id: 'pr-num-iteration-3',
      knowledgeId: 'num-iteration',
      module: 'num',
      type: 'single',
      question: 'If x_(n+1) = 0.5(3 + cos x_n) and x_1 = 1, which expression gives x_2?',
      options: [
        { id: 'a', text: '0.5(3 + cos 1)' },
        { id: 'b', text: '0.5(3 + cos x_2)' },
        { id: 'c', text: '0.5(3 + sin 1)' },
        { id: 'd', text: '3 + cos 1' }
      ],
      correctAnswers: ['a'],
      explanation: 'Substitute x_1 directly into the iteration formula to generate x_2.',
      isExamQuestion: false
    }
  ],
  'trig-reduction': [
    {
      id: 'pr-trig-reduction-1',
      knowledgeId: 'trig-reduction',
      module: 'trig',
      type: 'single',
      question: 'A useful reduction of 2sin x cos x is:',
      options: [
        { id: 'a', text: 'sin 2x' },
        { id: 'b', text: 'cos 2x' },
        { id: 'c', text: '2cos^2 x - 1' },
        { id: 'd', text: 'tan x' }
      ],
      correctAnswers: ['a'],
      explanation: 'This is the standard double-angle identity for sine.',
      isExamQuestion: false
    },
    {
      id: 'pr-trig-reduction-2',
      knowledgeId: 'trig-reduction',
      module: 'trig',
      type: 'single',
      question: 'Which reduction is most useful for solving 2sin x cos x = 1/2?',
      options: [
        { id: 'a', text: 'sin 2x = 1/2' },
        { id: 'b', text: 'cos 2x = 1/2' },
        { id: 'c', text: 'tan x = 1/2' },
        { id: 'd', text: 'sin x = 1/2' }
      ],
      correctAnswers: ['a'],
      explanation: 'Use 2 sin x cos x = sin 2x to reduce the equation to a standard form.',
      isExamQuestion: false
    },
    {
      id: 'pr-trig-reduction-3',
      knowledgeId: 'trig-reduction',
      module: 'trig',
      type: 'single',
      question: 'To solve 2cos^2 x - 1 = 0, which standard form is best?',
      options: [
        { id: 'a', text: 'cos 2x = 0' },
        { id: 'b', text: 'sin 2x = 0' },
        { id: 'c', text: 'tan x = 0' },
        { id: 'd', text: 'cos x = 0 only' }
      ],
      correctAnswers: ['a'],
      explanation: 'Since cos 2x = 2cos^2 x - 1, the equation becomes cos 2x = 0.',
      isExamQuestion: false
    }
  ],
  'mod-linearise': [
    {
      id: 'pr-mod-linearise-1',
      knowledgeId: 'mod-linearise',
      module: 'mod',
      type: 'single',
      question: 'If log y = log a + x log b, which part is the graph gradient in a plot of log y against x?',
      options: [
        { id: 'a', text: 'log a' },
        { id: 'b', text: 'log b' },
        { id: 'c', text: 'a' },
        { id: 'd', text: 'b' }
      ],
      correctAnswers: ['b'],
      explanation: 'In Y = mX + c form, the gradient is log b.',
      isExamQuestion: false,
      diagram: {
        kind: 'line',
        expression: 'log y = log a + x log b',
        xDomain: [0, 4],
        yDomain: [0, 3],
        points: [
          { x: 1, y: 1.2, label: 'P' },
          { x: 3, y: 2.0, label: 'Q' }
        ],
        xLabel: 'x',
        yLabel: 'log y'
      }
    },
    {
      id: 'pr-mod-linearise-2',
      knowledgeId: 'mod-linearise',
      module: 'mod',
      type: 'single',
      question: 'A graph of log y against x is a straight line with gradient 0.3 and intercept 1.2. Which statement is correct?',
      options: [
        { id: 'a', text: 'log b = 0.3 and log a = 1.2' },
        { id: 'b', text: 'a = 0.3 and b = 1.2' },
        { id: 'c', text: 'log a = 0.3 and log b = 1.2' },
        { id: 'd', text: 'a + b = 1.5' }
      ],
      correctAnswers: ['a'],
      explanation: 'Compare with log y = log a + x log b: intercept is log a and gradient is log b.',
      isExamQuestion: false
    },
    {
      id: 'pr-mod-linearise-3',
      knowledgeId: 'mod-linearise',
      module: 'mod',
      type: 'single',
      question: 'If y = ab^x and you plot log y against x, what shape should the graph have?',
      options: [
        { id: 'a', text: 'A straight line' },
        { id: 'b', text: 'A parabola' },
        { id: 'c', text: 'A circle' },
        { id: 'd', text: 'A modulus graph' }
      ],
      correctAnswers: ['a'],
      explanation: 'Taking logs gives log y = log a + x log b, which is linear in x.',
      isExamQuestion: false
    }
  ],
  'trig-aux': [
    {
      id: 'pr-trig-aux-1',
      knowledgeId: 'trig-aux',
      module: 'trig',
      type: 'single',
      question: 'For 3 sin x + 4 cos x = R sin(x + alpha), what is R?',
      options: [
        { id: 'a', text: '5' },
        { id: 'b', text: '7' },
        { id: 'c', text: '1' },
        { id: 'd', text: '25' }
      ],
      correctAnswers: ['a'],
      explanation: 'R = sqrt(3^2 + 4^2) = 5.',
      isExamQuestion: false
    },
    {
      id: 'pr-trig-aux-2',
      knowledgeId: 'trig-aux',
      module: 'trig',
      type: 'single',
      question: 'If 5 cos alpha = 4 and 5 sin alpha = 3, what is tan alpha?',
      options: [
        { id: 'a', text: '3 / 4' },
        { id: 'b', text: '4 / 3' },
        { id: 'c', text: '5 / 3' },
        { id: 'd', text: '5 / 4' }
      ],
      correctAnswers: ['a'],
      explanation: 'tan alpha = sin alpha / cos alpha = (3/5) / (4/5) = 3/4.',
      isExamQuestion: false
    },
    {
      id: 'pr-trig-aux-3',
      knowledgeId: 'trig-aux',
      module: 'trig',
      type: 'single',
      question: 'For 6 cos x - 8 sin x = R cos(x + alpha), what is R?',
      options: [
        { id: 'a', text: '10' },
        { id: 'b', text: '14' },
        { id: 'c', text: '2' },
        { id: 'd', text: 'sqrt(14)' }
      ],
      correctAnswers: ['a'],
      explanation: 'R = sqrt(6^2 + 8^2) = 10.',
      isExamQuestion: false
    }
  ],
  'calc-tangent': [
    {
      id: 'pr-calc-tangent-1',
      knowledgeId: 'calc-tangent',
      module: 'calc',
      type: 'single',
      question: 'If the tangent gradient is 2, the normal gradient is:',
      options: [
        { id: 'a', text: '-1/2' },
        { id: 'b', text: '1/2' },
        { id: 'c', text: '-2' },
        { id: 'd', text: '2' }
      ],
      correctAnswers: ['a'],
      explanation: 'Normal gradient is the negative reciprocal of the tangent gradient.',
      isExamQuestion: false
    },
    {
      id: 'pr-calc-tangent-2',
      knowledgeId: 'calc-tangent',
      module: 'calc',
      type: 'single',
      question: 'If the tangent gradient at P is -3, what is the normal gradient?',
      options: [
        { id: 'a', text: '1 / 3' },
        { id: 'b', text: '-1 / 3' },
        { id: 'c', text: '3' },
        { id: 'd', text: '-3' }
      ],
      correctAnswers: ['a'],
      explanation: 'The normal gradient is the negative reciprocal, so it is 1/3.',
      isExamQuestion: false
    },
    {
      id: 'pr-calc-tangent-3',
      knowledgeId: 'calc-tangent',
      module: 'calc',
      type: 'single',
      question: 'A normal has gradient -1/2 and passes through (4, 3). Which equation is correct?',
      options: [
        { id: 'a', text: 'y - 3 = -(1/2)(x - 4)' },
        { id: 'b', text: 'y - 4 = -(1/2)(x - 3)' },
        { id: 'c', text: 'y - 3 = 2(x - 4)' },
        { id: 'd', text: 'y = -x / 2' }
      ],
      correctAnswers: ['a'],
      explanation: 'Use the point-slope form y - y_1 = m(x - x_1) with m = -1/2 and point (4, 3).',
      isExamQuestion: false
    }
  ],
  'calc-partial': [
    {
      id: 'pr-calc-partial-1',
      knowledgeId: 'calc-partial',
      module: 'calc',
      type: 'single',
      question: 'A correct partial fraction form for (3x + 5)/[(x - 1)(x + 2)] is:',
      options: [
        { id: 'a', text: 'A/(x - 1) + B/(x + 2)' },
        { id: 'b', text: 'A/(x - 1)^2 + B/(x + 2)' },
        { id: 'c', text: '(Ax + B)/[(x - 1)(x + 2)]' },
        { id: 'd', text: 'A + B' }
      ],
      correctAnswers: ['a'],
      explanation: 'Distinct linear factors require separate constants over each factor.',
      isExamQuestion: false
    },
    {
      id: 'pr-calc-partial-2',
      knowledgeId: 'calc-partial',
      module: 'calc',
      type: 'single',
      question: 'A suitable partial fraction form for 5 / [x(x + 1)] is:',
      options: [
        { id: 'a', text: 'A / x + B / (x + 1)' },
        { id: 'b', text: 'A / x^2 + B / (x + 1)' },
        { id: 'c', text: '(Ax + B) / [x(x + 1)]' },
        { id: 'd', text: 'A + Bx' }
      ],
      correctAnswers: ['a'],
      explanation: 'Distinct linear factors x and x + 1 require separate constant numerators.',
      isExamQuestion: false
    },
    {
      id: 'pr-calc-partial-3',
      knowledgeId: 'calc-partial',
      module: 'calc',
      type: 'single',
      question: 'If 1 / [x(x + 2)] = A / x + B / (x + 2), which equation is obtained after multiplying through by x(x + 2)?',
      options: [
        { id: 'a', text: '1 = A(x + 2) + Bx' },
        { id: 'b', text: '1 = Ax + B(x + 2)' },
        { id: 'c', text: '1 = A + B' },
        { id: 'd', text: 'x(x + 2) = A + B' }
      ],
      correctAnswers: ['a'],
      explanation: 'Multiplying by the denominator leaves 1 = A(x + 2) + Bx.',
      isExamQuestion: false
    }
  ],
  'par-implicit': [
    {
      id: 'pr-par-implicit-1',
      knowledgeId: 'par-implicit',
      module: 'par',
      type: 'single',
      question: 'If x = 2 sin y, then differentiating with respect to x gives:',
      options: [
        { id: 'a', text: '1 = 2 cos y (dy/dx)' },
        { id: 'b', text: 'dy/dx = 2 cos y' },
        { id: 'c', text: '1 = 2 sin y (dy/dx)' },
        { id: 'd', text: 'dx/dy = 2 sin y' }
      ],
      correctAnswers: ['a'],
      explanation: 'Differentiate both sides with respect to x, treating y as a function of x.',
      isExamQuestion: false
    },
    {
      id: 'pr-par-implicit-2',
      knowledgeId: 'par-implicit',
      module: 'par',
      type: 'single',
      question: 'If x = y^2 + 1, what is dx/dy?',
      options: [
        { id: 'a', text: '2y' },
        { id: 'b', text: '1 / (2y)' },
        { id: 'c', text: 'y' },
        { id: 'd', text: '2' }
      ],
      correctAnswers: ['a'],
      explanation: 'Differentiate with respect to y directly: dx/dy = 2y.',
      isExamQuestion: false
    },
    {
      id: 'pr-par-implicit-3',
      knowledgeId: 'par-implicit',
      module: 'par',
      type: 'single',
      question: 'If dx/dy = 4, what is dy/dx?',
      options: [
        { id: 'a', text: '1 / 4' },
        { id: 'b', text: '-1 / 4' },
        { id: 'c', text: '4' },
        { id: 'd', text: '0' }
      ],
      correctAnswers: ['a'],
      explanation: 'Provided the derivative is non-zero, dy/dx is the reciprocal of dx/dy.',
      isExamQuestion: false
    }
  ],
  'calc-exact-trig': [
    {
      id: 'pr-calc-exact-trig-1',
      knowledgeId: 'calc-exact-trig',
      module: 'calc',
      type: 'single',
      question: 'A standard identity to start integrating sin^2 x exactly is:',
      options: [
        { id: 'a', text: 'sin^2 x = (1 - cos 2x) / 2' },
        { id: 'b', text: 'sin^2 x = 2 sin x cos x' },
        { id: 'c', text: 'sin^2 x = 1 + cos 2x' },
        { id: 'd', text: 'sin^2 x = tan x' }
      ],
      correctAnswers: ['a'],
      explanation: 'This transforms the power into an integrable exact form.',
      isExamQuestion: false
    },
    {
      id: 'pr-calc-exact-trig-2',
      knowledgeId: 'calc-exact-trig',
      module: 'calc',
      type: 'single',
      question: 'Which identity is useful for integrating cos^2 x exactly?',
      options: [
        { id: 'a', text: 'cos^2 x = (1 + cos 2x) / 2' },
        { id: 'b', text: 'cos^2 x = 1 - sin^2 x' },
        { id: 'c', text: 'cos^2 x = 2 cos x' },
        { id: 'd', text: 'cos^2 x = sec^2 x' }
      ],
      correctAnswers: ['a'],
      explanation: 'The power-reduction identity writes cos^2 x in a directly integrable form.',
      isExamQuestion: false
    },
    {
      id: 'pr-calc-exact-trig-3',
      knowledgeId: 'calc-exact-trig',
      module: 'calc',
      type: 'single',
      question: 'After using sin^2 x = (1 - cos 2x) / 2, the integral of sin^2 x is reduced to:',
      options: [
        { id: 'a', text: 'Integral of 1/2 - (1/2)cos 2x' },
        { id: 'b', text: 'Integral of sin 2x only' },
        { id: 'c', text: 'Integral of tan x only' },
        { id: 'd', text: 'No simpler form is possible' }
      ],
      correctAnswers: ['a'],
      explanation: 'Substitute the identity directly before integrating term by term.',
      isExamQuestion: false
    }
  ]
};

export const practiceQuestions: Question[] = Object.values(practiceByKnowledge).flat();

const knowledgeAliases: Record<string, string[]> = {
  'func-comp-eval': ['func-comp'],
  'func-inverse-algebra': ['func-inverse'],
  'func-inverse-domain': ['func-inverse'],
  'func-inverse-range': ['func-inverse'],
  'func-mod-vertex': ['func-modulus'],
  'func-mod-intercepts': ['func-modulus'],
  'func-mod-range': ['func-modulus'],
  'trig-angle-transform': ['trig-identities'],
  'trig-higher-angle': ['trig-identities'],
  'trig-aux-method': ['trig-aux'],
  'trig-proof-structure': ['trig-identities', 'trig-reduction'],
  'trig-standard-solve': ['trig-reduction'],
  'trig-equation-reduction': ['trig-reduction'],
  'trig-interval-control': ['trig-reduction'],
  'calc-product-rule': ['calc-chain'],
  'calc-chain-rule': ['calc-chain'],
  'calc-exp-diff': ['calc-chain'],
  'calc-log-diff': ['calc-chain'],
  'calc-stationary-setup': ['calc-stationary'],
  'calc-stationary-coords': ['calc-stationary'],
  'calc-stationary-classify': ['calc-stationary'],
  'calc-tangent-gradient': ['calc-tangent'],
  'calc-normal-gradient': ['calc-tangent'],
  'calc-line-equation': ['calc-tangent'],
  'calc-reintersection': ['calc-tangent'],
  'calc-reverse-chain': ['calc-reverse-chain'],
  'calc-reverse-pattern': ['calc-reverse-chain'],
  'calc-pf-template': ['calc-partial'],
  'calc-pf-constants': ['calc-partial'],
  'calc-pf-integrate': ['calc-partial'],
  'calc-exact-trig': ['calc-exact-trig'],
  'num-endpoint-test': ['num-iteration'],
  'num-root-justify': ['num-iteration'],
  'num-fpi-rearrange': ['num-iteration'],
  'num-fpi-iterate': ['num-iteration'],
  'num-fpi-root': ['num-iteration'],
  'par-hidden-diff': ['par-implicit'],
  'par-hidden-cleanup': ['par-implicit'],
  'par-curve-geometry': ['par-implicit'],
  'mod-init-fit': ['mod-exp'],
  'mod-rate-fit': ['mod-exp'],
  'mod-forward-eval': ['mod-exp'],
  'mod-inverse-time': ['mod-exp'],
  'mod-log-transform': ['mod-linearise'],
  'mod-line-params': ['mod-linearise'],
  'mod-long-run': ['mod-exp']
};

function makeExamQuestion(
  id: string,
  knowledgeId: string,
  module: Question['module'],
  sourceYear: string,
  sourcePaper: string,
  sourceQuestionNumber: number,
  sourceSnippet: string,
  question: string,
  options: Question['options'],
  correctAnswers: string[],
  explanation: string
): Question {
  return {
    id,
    knowledgeId,
    module,
    type: 'single',
    question,
    options,
    correctAnswers,
    explanation,
    isExamQuestion: true,
    sourceYear,
    sourcePaper,
    sourceQuestionNumber,
    sourceSnippet
  };
}

const examByKnowledge: Record<string, Question[]> = {
  'func-comp': [
    makeExamQuestion(
      'ex-func-comp-2022-jun-q2',
      'func-comp',
      'func',
      '2022',
      '2022-Jun-P3-Question Paper',
      2,
      'The functions f and g are defined, and the first task is to evaluate fg(5).',
      'Real paper focus: when a functions question starts with fg(5), what is the real method being checked?',
      [
        { id: 'a', text: 'Substitute 5 into g first, then feed that output into f' },
        { id: 'b', text: 'Differentiate both functions first' },
        { id: 'c', text: 'Find inverses before evaluating' },
        { id: 'd', text: 'Sketch both graphs first' }
      ],
      ['a'],
      'Composite-function questions usually begin with correct order discipline. The mark is about performing the substitution chain without mixing up fg and gf.'
    ),
    makeExamQuestion(
      'ex-func-comp-2023-jan-q1',
      'func-comp',
      'func',
      '2023',
      '2023-Jan-P3-Question Paper',
      1,
      'The functions f and g are defined and an early part asks for the value of fg(1.5).',
      'Real paper focus: when the paper asks for a direct value like fg(1.5), what is the exact procedural discipline being tested?',
      [
        { id: 'a', text: 'Evaluate g at 1.5 first, then pass that value into f' },
        { id: 'b', text: 'Swap the order because numbers commute' },
        { id: 'c', text: 'Find f^-1 first' },
        { id: 'd', text: 'Differentiate both functions first' }
      ],
      ['a'],
      'This is still pure composition control. P3 often uses a simple numeric input to check whether the order of composition is genuinely understood.'
    ),
    makeExamQuestion(
      'ex-func-comp-2026-jan-p3a-q2',
      'func-comp',
      'func',
      '2026',
      '2026-Jan-P3A-Question Paper',
      2,
      'Given f(g(x)) and later asked to find fg(x) and show the equation fg(x) = gf(x) has no real solutions.',
      'Real paper focus: when the paper places fg(x) and gf(x) side by side, what is the core idea you must keep stable?',
      [
        { id: 'a', text: 'Each composition has its own order, and they must be built separately before any comparison' },
        { id: 'b', text: 'fg(x) and gf(x) are always equal for real functions' },
        { id: 'c', text: 'Composition can be skipped if the graphs are similar' },
        { id: 'd', text: 'Only the domains matter, not the substitutions' }
      ],
      ['a'],
      'The scoring pressure here is still composition order. Later algebra only works if the two composites were formed correctly from the start.'
    )
  ],
  'func-inverse': [
    makeExamQuestion(
      'ex-func-inverse-2021-jan-q3',
      'func-inverse',
      'func',
      '2021',
      '2021-Jan-P3-Question Paper',
      3,
      'Show the function can be written in a simpler form, hence find f^-1(x), then find the domain of f^-1.',
      'Real paper focus: use the given rational-style function to find f^-1(x) and then state the domain of f^-1.',
      [
        { id: 'a', text: 'Treat it as pure differentiation first' },
        { id: 'b', text: 'Rewrite the function simply, swap x and y, solve for y, then infer the inverse domain from the original range' },
        { id: 'c', text: 'Sketch the reciprocal graph only' },
        { id: 'd', text: 'Expand everything and ignore restrictions' }
      ],
      ['b'],
      'This paper tests the full inverse-function chain: simplify the function, reverse it algebraically, then convert original range information into the domain of the inverse.'
    ),
    makeExamQuestion(
      'ex-func-inverse-2023-jan-q1',
      'func-inverse',
      'func',
      '2023',
      '2023-Jan-P3-Question Paper',
      1,
      'Given y = log10(2x + 1), express x in terms of y and hence find dy/dx.',
      'Real paper focus: if the paper gives y = log10(2x + 1) and asks you to express x in terms of y, what is the core inverse move?',
      [
        { id: 'a', text: 'Undo the logarithm first, then rearrange for x' },
        { id: 'b', text: 'Differentiate before rearranging' },
        { id: 'c', text: 'Assume x = y immediately' },
        { id: 'd', text: 'Square the equation first' }
      ],
      ['a'],
      'This is still inverse-function algebra. Remove the log structure correctly, then isolate x as a function of y.'
    ),
    makeExamQuestion(
      'ex-func-inverse-2023-jun-q4',
      'func-inverse',
      'func',
      '2023',
      '2023-Jun-P3-Question Paper',
      4,
      'The function f(x) = 2x^2 - 5, x >= 0, is given. You must state the range of f and sketch y = f^-1(x).',
      'Real paper focus: if the paper asks for y = f^-1(x) from a restricted quadratic, what link is it really checking?',
      [
        { id: 'a', text: 'The inverse graph comes from the original graph plus the restriction-driven range/domain swap' },
        { id: 'b', text: 'Quadratics never have inverses' },
        { id: 'c', text: 'The inverse can be sketched without using the original restriction' },
        { id: 'd', text: 'Only the y-intercept matters' }
      ],
      ['a'],
      'Restricted quadratics are standard inverse-function material. The paper is checking whether the original domain restriction is carried into the inverse picture correctly.'
    ),
    makeExamQuestion(
      'ex-func-inverse-2024-jun-q5',
      'func-inverse',
      'func',
      '2024',
      '2024-Jun-P3-Question Paper',
      5,
      'With f(x) = ln(2x + 5), one part asks for f^-1(22), and later another function inverse is also required.',
      'Real paper focus: when the inverse is requested at a single value like f^-1(22), what should you do first?',
      [
        { id: 'a', text: 'Solve 22 = ln(2x + 5) by undoing the logarithm cleanly' },
        { id: 'b', text: 'Differentiate ln(2x + 5) first' },
        { id: 'c', text: 'Replace 22 with x immediately' },
        { id: 'd', text: 'Assume the answer must be approximate' }
      ],
      ['a'],
      'Even a single inverse-value question is still inverse algebra. Undo the outer function first, then isolate x without drifting into unrelated calculus.'
    ),
    makeExamQuestion(
      'ex-func-inverse-2024-oct-q6',
      'func-inverse',
      'func',
      '2024',
      '2024-Oct-P3-Question Paper',
      6,
      'The functions f and g are defined, including a part that asks for f^-1(x), before later composition-style solving.',
      'Real paper focus: in mixed function questions, why is the inverse part still a separate scored routine?',
      [
        { id: 'a', text: 'Because finding f^-1 follows its own swap-and-solve method before later function work begins' },
        { id: 'b', text: 'Because inverse functions are guessed from graphs only' },
        { id: 'c', text: 'Because composition and inverse are identical methods' },
        { id: 'd', text: 'Because you should ignore restrictions until the end' }
      ],
      ['a'],
      'These combined questions still split into clean routines. The inverse mark is usually won by a disciplined algebraic reversal before any later composition work.'
    )
  ],
  'func-modulus': [
    makeExamQuestion(
      'ex-func-modulus-2021-jan-q4',
      'func-modulus',
      'func',
      '2021',
      '2021-Jan-P3-Question Paper',
      4,
      'Find, in terms of a, the coordinates of the vertex P, then sketch the modulus graph.',
      'Real paper focus: for y = |3x + a| + a, what is the first scoring move before any sketching?',
      [
        { id: 'a', text: 'Differentiate immediately' },
        { id: 'b', text: 'Set the inside of the modulus equal to zero to get the vertex x-coordinate' },
        { id: 'c', text: 'Assume the y-intercept is the vertex' },
        { id: 'd', text: 'Square both sides' }
      ],
      ['b'],
      'The key low-friction mark is locating the vertex from the modulus core. Once that is fixed, the sketch and range become much easier.'
    ),
    makeExamQuestion(
      'ex-func-modulus-2024-jan-q7',
      'func-modulus',
      'func',
      '2024',
      '2024-Jan-P3-Question Paper',
      7,
      'Figure 1 shows the graph with equation y = 2|x - 5| + 10. State the coordinates of P and solve an inequality involving the graph.',
      'Real paper focus: if the graph is y = 2|x - 5| + 10, which feature should you extract first because it drives all the later marks?',
      [
        { id: 'a', text: 'The vertex' },
        { id: 'b', text: 'The derivative at x = 0' },
        { id: 'c', text: 'An inverse function' },
        { id: 'd', text: 'A fixed-point iteration' }
      ],
      ['a'],
      'For modulus graph questions, the vertex is usually the anchor for range, inequalities, and sketch-based interpretation.'
    ),
    makeExamQuestion(
      'ex-func-modulus-2023-jun-q6',
      'func-modulus',
      'func',
      '2023',
      '2023-Jun-P3-Question Paper',
      6,
      'For y = 3|x - 2| - 10, find the coordinates of the vertex, evaluate ff(0), and solve an inequality.',
      'Real paper focus: what single feature of a modulus graph keeps unlocking the rest of the question?',
      [
        { id: 'a', text: 'The vertex position' },
        { id: 'b', text: 'The second derivative' },
        { id: 'c', text: 'The inverse function' },
        { id: 'd', text: 'A numerical iteration formula' }
      ],
      ['a'],
      'Modulus questions usually cascade out of the vertex. Once you fix the turning point correctly, sketching, range work, and inequality solving become much more mechanical.'
    ),
    makeExamQuestion(
      'ex-func-modulus-2025-jan-q7',
      'func-modulus',
      'func',
      '2025',
      '2025-Jan-P3-Question Paper',
      7,
      'Sketch y = |3x - a| and y = |3x - a| - b and label the minimum point and intercept behaviour.',
      'Real paper focus: in parameterised modulus sketches, which algebra move finds the minimum point fastest?',
      [
        { id: 'a', text: 'Set 3x - a = 0 first, then apply any vertical shift' },
        { id: 'b', text: 'Differentiate both branches separately first' },
        { id: 'c', text: 'Substitute x = 0 only' },
        { id: 'd', text: 'Use trial and error graphing' }
      ],
      ['a'],
      'Parameter modulus questions still reduce to the same core move: zero the inside, then apply the outside transformations carefully.'
    ),
    makeExamQuestion(
      'ex-func-modulus-2026-jan-q7',
      'func-modulus',
      'func',
      '2026',
      '2026-Jan-P3-Question Paper',
      7,
      'A sketch of y = f(x) with a modulus form is shown and the vertex P must be stated before solving f(x) = 8.',
      'Real paper focus: why is the vertex almost always the first scored target in a modulus question?',
      [
        { id: 'a', text: 'Because it controls the graph geometry before any equation-solving starts' },
        { id: 'b', text: 'Because it gives the derivative directly' },
        { id: 'c', text: 'Because it is always on the x-axis' },
        { id: 'd', text: 'Because modulus questions are really about integration' }
      ],
      ['a'],
      'These questions are built around graph structure first. The vertex tells you the shift and shape, which then drives intersections, range, and solving steps.'
    )
  ],
  'calc-chain': [
    makeExamQuestion(
      'ex-calc-chain-2023-jun-q3',
      'calc-chain',
      'calc',
      '2023',
      '2023-Jun-P3-Question Paper',
      3,
      'One part asks for d/dx of x ln(sin 2x), written in simplest form.',
      'Real paper focus: when a derivative mixes an outside x-factor with ln(sin 2x), what usually matters most?',
      [
        { id: 'a', text: 'Combining product rule with chain rule without dropping the inner derivative of sin 2x' },
        { id: 'b', text: 'Using partial fractions' },
        { id: 'c', text: 'Turning everything into exact values first' },
        { id: 'd', text: 'Applying numerical iteration' }
      ],
      ['a'],
      'This is a layered derivative question. The real separator is whether you can keep the outer product structure and the inner chain structure both under control.'
    ),
    makeExamQuestion(
      'ex-calc-chain-2025-oct-q6',
      'calc-chain',
      'calc',
      '2025',
      '2025-Oct-P3-Question Paper',
      6,
      'Given y = ln(2x^2 + 5), find dy/dx.',
      'Real paper focus: for y = ln(2x^2 + 5), what is the clean derivative pattern the examiner expects immediately?',
      [
        { id: 'a', text: 'Differentiate as u\'/u with u = 2x^2 + 5' },
        { id: 'b', text: 'Differentiate the logarithm as 1/u only and stop' },
        { id: 'c', text: 'Expand the logarithm first' },
        { id: 'd', text: 'Integrate the inside first' }
      ],
      ['a'],
      'Log derivatives in P3 are usually just disciplined chain rule. If the inside function is clear, the mark should be fast and stable.'
    ),
    makeExamQuestion(
      'ex-calc-chain-2026-jan-q2',
      'calc-chain',
      'calc',
      '2026',
      '2026-Jan-P3-Question Paper',
      2,
      'Given y = 2x ln x, find dy/dx in simplest form.',
      'Real paper focus: when a differentiation part mixes ln x with an algebraic factor, what skill is really under pressure?',
      [
        { id: 'a', text: 'Product-rule discipline with the derivative of ln x handled cleanly' },
        { id: 'b', text: 'Partial fractions only' },
        { id: 'c', text: 'A modulus transformation' },
        { id: 'd', text: 'Auxiliary angle' }
      ],
      ['a'],
      'Even when the expression does not look like a chain-rule-only question, P3 is often testing whether you can combine derivative rules without losing structure.'
    )
  ],
  'trig-identities': [
    makeExamQuestion(
      'ex-trig-identities-2023-oct-q3',
      'trig-identities',
      'trig',
      '2023',
      '2023-Oct-P3-Question Paper',
      3,
      'Using the identity for cos(A + B), prove that cos 2A is equivalent to 2cos^2 A - 1.',
      'Real paper focus: when the paper explicitly asks you to prove a standard identity, what is it actually testing?',
      [
        { id: 'a', text: 'That you can expand and rewrite a known identity in a controlled direction' },
        { id: 'b', text: 'That you can solve numerically from the graph' },
        { id: 'c', text: 'That auxiliary angle is required immediately' },
        { id: 'd', text: 'That radians should be changed to degrees' }
      ],
      ['a'],
      'Identity proofs are still about disciplined conversion. The scoring is in choosing a valid starting identity and pushing it toward the exact requested target.'
    ),
    makeExamQuestion(
      'ex-trig-identities-2024-oct-q5',
      'trig-identities',
      'trig',
      '2024',
      '2024-Oct-P3-Question Paper',
      5,
      'Show that sin 3x can be written in the form P sin x + Q sin^3 x before solving the later equation.',
      'Real paper focus: why is the expansion of sin 3x such a useful early mark in this type of question?',
      [
        { id: 'a', text: 'It turns a multiple-angle expression into a polynomial-style trig form that is easier to solve' },
        { id: 'b', text: 'It avoids all interval work automatically' },
        { id: 'c', text: 'It converts the question into calculus' },
        { id: 'd', text: 'It proves that exact values are impossible' }
      ],
      ['a'],
      'Multiple-angle identities often exist to reduce a later solving step. Once the structure is rewritten into a standard power form, the rest of the algebra becomes manageable.'
    ),
    makeExamQuestion(
      'ex-trig-identities-2025-oct-q9',
      'trig-identities',
      'trig',
      '2025',
      '2025-Oct-P3-Question Paper',
      9,
      'Express 6 sin 2theta cot 2theta + 4 sin theta cos theta in terms of sin 2theta and cos 2theta only.',
      'Real paper focus: if the paper asks you to rewrite everything in terms of sin 2theta and cos 2theta only, what is the real method demand?',
      [
        { id: 'a', text: 'Controlled identity conversion until every term lives in the requested trig language' },
        { id: 'b', text: 'Numerical iteration' },
        { id: 'c', text: 'Inverse-function algebra' },
        { id: 'd', text: 'Graph sketching only' }
      ],
      ['a'],
      'These questions are identity-management tests. The marks sit in rewriting each term consistently into the target language before any solving begins.'
    )
  ],
  'mod-exp': [
    makeExamQuestion(
      'ex-mod-exp-2021-jan-q5',
      'mod-exp',
      'mod',
      '2021',
      '2021-Jan-P3-Question Paper',
      5,
      'The temperature inside an oven is modelled exponentially. Given the initial temperature, find A and then use later data to fit k.',
      'Real paper focus: in an oven model of the form theta = A - 180e^(-kt), which value should be used first to fit A?',
      [
        { id: 'a', text: 'The long-run temperature' },
        { id: 'b', text: 'The initial condition at t = 0' },
        { id: 'c', text: 'The half-life' },
        { id: 'd', text: 'Any later data point only' }
      ],
      ['b'],
      'The initial-value mark is usually the fastest mark in these modelling questions. Put t = 0 in immediately and collapse the exponential term to 1.'
    ),
    makeExamQuestion(
      'ex-mod-exp-2025-jan-q5',
      'mod-exp',
      'mod',
      '2025',
      '2025-Jan-P3-Question Paper',
      5,
      'A hot piece of metal is cooled by dropping it into water. The temperature is modelled by H = 280e^(-0.05t) + 24.',
      'Real paper focus: in a cooling model with an added constant term, what should you interpret that constant as before doing anything else?',
      [
        { id: 'a', text: 'The ambient or limiting temperature' },
        { id: 'b', text: 'The derivative at t = 0 only' },
        { id: 'c', text: 'The inverse function domain' },
        { id: 'd', text: 'A trig amplitude' }
      ],
      ['a'],
      'In shifted exponential models, the constant outside the exponential usually controls the long-run value. Recognising that makes the interpretation marks easy.'
    ),
    makeExamQuestion(
      'ex-mod-exp-2023-oct-q4',
      'mod-exp',
      'mod',
      '2023',
      '2023-Oct-P3-Question Paper',
      4,
      'Total sales are modelled by N = 125 - Ae^(-0.109t), and the first part uses N = 32 when t = 0.',
      'Real paper focus: in a model like N = 125 - Ae^(-kt), which quantity should be substituted first to recover A quickly?',
      [
        { id: 'a', text: 'The initial value at t = 0' },
        { id: 'b', text: 'The limiting value only' },
        { id: 'c', text: 'A tangent gradient' },
        { id: 'd', text: 'An inverse function output' }
      ],
      ['a'],
      'This is standard model fitting. The initial-condition mark is cheap if you substitute t = 0 immediately and simplify the exponential term first.'
    ),
    makeExamQuestion(
      'ex-mod-exp-2024-jan-q5',
      'mod-exp',
      'mod',
      '2024',
      '2024-Jan-P3-Question Paper',
      5,
      'The air temperature in a room is modelled by T = 10 + Ae^(-Bt), with constants found from initial and later data.',
      'Real paper focus: in shifted exponential decay like T = 10 + Ae^(-Bt), what should the +10 trigger in your interpretation?',
      [
        { id: 'a', text: 'It is the limiting temperature the model approaches' },
        { id: 'b', text: 'It is the initial temperature automatically' },
        { id: 'c', text: 'It is always the gradient' },
        { id: 'd', text: 'It means the model is linear' }
      ],
      ['a'],
      'Shifted exponential models reward interpretation before calculation. Recognising the limiting value keeps later algebra and explanation marks straightforward.'
    )
  ],
  'calc-reverse-chain': [
    makeExamQuestion(
      'ex-calc-reverse-chain-2021-jan-q9',
      'calc-reverse-chain',
      'calc',
      '2021',
      '2021-Jan-P3-Question Paper',
      9,
      'Find a pair of short integrals, including one exponential integral with a clear reverse-chain structure.',
      'Real paper focus: when the integrand contains a visible function together with its derivative inside an exponential, what is the highest-value recognition?',
      [
        { id: 'a', text: 'Reverse chain rule is available directly' },
        { id: 'b', text: 'The question must use parts' },
        { id: 'c', text: 'You should expand the exponential first' },
        { id: 'd', text: 'The answer must be numerical' }
      ],
      ['a'],
      'These short integration parts are usually testing whether you recognise the derivative-inside pattern immediately instead of doing unnecessary algebra.'
    ),
    makeExamQuestion(
      'ex-calc-reverse-chain-2023-jun-q3',
      'calc-reverse-chain',
      'calc',
      '2023',
      '2023-Jun-P3-Question Paper',
      3,
      'After differentiating a power form, the next part asks you to use that result to show an exact definite integral has a simple integer value.',
      'Real paper focus: when the paper says "hence show that the integral ...", what recognition usually unlocks the marks fastest?',
      [
        { id: 'a', text: 'The integrand has been engineered to match a reverse-chain pattern from the previous derivative' },
        { id: 'b', text: 'A graph sketch is required first' },
        { id: 'c', text: 'The expression must be expanded fully' },
        { id: 'd', text: 'Only numerical approximation is possible' }
      ],
      ['a'],
      'These linked parts often hand you the reverse-chain structure in part (i) so that part (ii) becomes quick if you spot the derivative-inside relationship.'
    )
  ],
  'calc-stationary': [
    makeExamQuestion(
      'ex-calc-stationary-2021-jun-q1',
      'calc-stationary',
      'calc',
      '2021',
      '2021-Jun-P3-Question Paper',
      1,
      'A stationary point on y = x^2 cos(x/2) leads to an iterative equation and a numerical approximation.',
      'Real paper focus: when a stationary point leads to an equation like x = 2 arctan(4/x), what is the exam testing before the iteration begins?',
      [
        { id: 'a', text: 'Correct stationary-point setup from dy/dx = 0 and valid rearrangement into iteration form' },
        { id: 'b', text: 'Only the graph sketch' },
        { id: 'c', text: 'A modulus transformation' },
        { id: 'd', text: 'A partial fractions template' }
      ],
      ['a'],
      'This is a classic two-stage P3 pattern: first calculus creates the stationary-point equation, then numerical methods approximate the root.'
    ),
    makeExamQuestion(
      'ex-calc-stationary-2025-jan-q9',
      'calc-stationary',
      'calc',
      '2025',
      '2025-Jan-P3-Question Paper',
      9,
      'For y = 6 - x ln(4x), state the x-intercept and then use calculus to find the stationary point Q.',
      'Real paper focus: in a stationary-point question with logs, what still remains the backbone method?',
      [
        { id: 'a', text: 'Differentiate cleanly, set dy/dx = 0, then solve the resulting equation with discipline' },
        { id: 'b', text: 'Use a modulus graph only' },
        { id: 'c', text: 'Take an inverse function immediately' },
        { id: 'd', text: 'Convert everything to degrees' }
      ],
      ['a'],
      'Even when the function contains logs or exponentials, the stationary-point spine is the same: differentiate, solve, then recover the coordinate.'
    ),
    makeExamQuestion(
      'ex-calc-stationary-2022-jan-q1',
      'calc-stationary',
      'calc',
      '2022',
      '2022-Jan-P3-Question Paper',
      1,
      'Find, using calculus, the x coordinate of the stationary point on y = (2x + 5)e^(3x).',
      'Real paper focus: on an exponential-product stationary-point question, what does the method still reduce to?',
      [
        { id: 'a', text: 'Differentiate carefully, set the derivative equal to zero, then solve the resulting equation' },
        { id: 'b', text: 'Integrate first to remove the exponential' },
        { id: 'c', text: 'Use the graph only' },
        { id: 'd', text: 'Find the inverse function' }
      ],
      ['a'],
      'Even when the expression contains exponentials, the stationary-point workflow does not change. The main risk is algebra drift inside the derivative.'
    ),
    makeExamQuestion(
      'ex-calc-stationary-2021-oct-q6',
      'calc-stationary',
      'calc',
      '2021',
      '2021-Oct-P3-Question Paper',
      6,
      'Show that the curve C1 has a stationary point at x = p/2, where p is a constant to be found.',
      'Real paper focus: what is the examiner usually checking when they ask you to prove a stationary point occurs at a specific x-form?',
      [
        { id: 'a', text: 'That you can simplify dy/dx = 0 to the exact requested form without losing the underlying method' },
        { id: 'b', text: 'That the graph has already been fully sketched' },
        { id: 'c', text: 'That numerical iteration replaces calculus' },
        { id: 'd', text: 'That the second derivative is always zero' }
      ],
      ['a'],
      'Proof-style stationary-point parts are still ordinary calculus with cleaner algebraic presentation demands. The method mark sits in setting and simplifying the derivative condition correctly.'
    )
  ],
  'num-iteration': [
    makeExamQuestion(
      'ex-num-iteration-2021-jan-q6',
      'num-iteration',
      'num',
      '2021',
      '2021-Jan-P3-Question Paper',
      6,
      'Show the stationary-point equation can be written in iterative form, then use the formula starting with x1 = 2.5.',
      'Real paper focus: after showing a stationary-point equation can be written as x = arctan(k/x), what is the standard next move?',
      [
        { id: 'a', text: 'Integrate the equation' },
        { id: 'b', text: 'Use the stated iterative formula from the given starting value and continue to the required accuracy' },
        { id: 'c', text: 'Convert to partial fractions' },
        { id: 'd', text: 'Sketch only and stop' }
      ],
      ['b'],
      'These questions often chain stationary-point work into iteration. Once the fixed-point form is shown, the mark flow is repeated substitution with clean calculator working.'
    ),
    makeExamQuestion(
      'ex-num-iteration-2026-jan-p3a-q9',
      'num-iteration',
      'num',
      '2026',
      '2026-Jan-P3A-Question Paper',
      9,
      'The equation arctan(...) = 0 has a positive root alpha. Show 5 < alpha < 6 and then use iteration.',
      'Real paper focus: in a root-finding question built around arctan, which two method chunks usually carry the marks?',
      [
        { id: 'a', text: 'Bracketing the root first, then iterating from a valid formula' },
        { id: 'b', text: 'Sketching only' },
        { id: 'c', text: 'Partial fractions and integration' },
        { id: 'd', text: 'Inverse-modulus graph work' }
      ],
      ['a'],
      'A strong numerical-methods solution usually has both pieces: a justified interval for the root and a clean iterative approximation.'
    ),
    makeExamQuestion(
      'ex-num-iteration-2023-jun-q1',
      'num-iteration',
      'num',
      '2023',
      '2023-Jun-P3-Question Paper',
      1,
      'Show that g(x) = 0 has a root in [3, 4], then use a given iteration formula to approximate it.',
      'Real paper focus: what two-step routine does a standard iteration question usually want before any calculator work?',
      [
        { id: 'a', text: 'Bracket the root first, then iterate using the given recurrence' },
        { id: 'b', text: 'Differentiate twice before starting' },
        { id: 'c', text: 'Sketch only' },
        { id: 'd', text: 'Integrate to find the root exactly' }
      ],
      ['a'],
      'P3 numerical-methods questions are usually stable in structure: root existence first, repeated substitution second.'
    ),
    makeExamQuestion(
      'ex-num-iteration-2023-oct-q1',
      'num-iteration',
      'num',
      '2023',
      '2023-Oct-P3-Question Paper',
      1,
      'For f(x) = x^2 - 5x + e^x, show a root lies in [1, 2] and then use a stated iteration formula to approximate it.',
      'Real paper focus: why does the bracketing step still matter even when the iteration formula is already given?',
      [
        { id: 'a', text: 'Because the paper still wants a justified existence claim before the approximation process' },
        { id: 'b', text: 'Because the bracket gives the exact root' },
        { id: 'c', text: 'Because it replaces the iteration' },
        { id: 'd', text: 'Because it proves the derivative is zero' }
      ],
      ['a'],
      'The existence argument is often a separate scored block. Good students treat bracketing and iteration as two distinct method chunks.'
    ),
    makeExamQuestion(
      'ex-num-iteration-2024-jan-q2',
      'num-iteration',
      'num',
      '2024',
      '2024-Jan-P3-Question Paper',
      2,
      'Show f(x) = 0 has a root in [2, 3], rewrite it in iterative form, then use the stated recurrence.',
      'Real paper focus: after the interval is shown, what is the method hinge before repeated substitution?',
      [
        { id: 'a', text: 'Rearrange the equation into a valid fixed-point form and state that formula clearly' },
        { id: 'b', text: 'Take logarithms of both sides regardless of form' },
        { id: 'c', text: 'Sketch the reciprocal graph' },
        { id: 'd', text: 'Switch to degrees' }
      ],
      ['a'],
      'These questions often test rearrangement quality as well as the iteration itself. A clean fixed-point formula is a real scored move.'
    ),
    makeExamQuestion(
      'ex-num-iteration-2025-jan-q1',
      'num-iteration',
      'num',
      '2025',
      '2025-Jan-P3-Question Paper',
      1,
      'A root alpha satisfies 0.1 < alpha < 0.2, then alpha is shown to satisfy x = 1/2 - (1/3)cos x before iteration begins.',
      'Real paper focus: what is the point of showing alpha satisfies a new equation before iterating?',
      [
        { id: 'a', text: 'It builds the fixed-point form needed for the recurrence' },
        { id: 'b', text: 'It proves the answer must be exact' },
        { id: 'c', text: 'It removes the need for bracketing' },
        { id: 'd', text: 'It converts the problem into a modulus graph' }
      ],
      ['a'],
      'The rearranged equation is not cosmetic. It is the bridge from root equation to working iteration formula.'
    ),
    makeExamQuestion(
      'ex-num-iteration-2026-jan-q1',
      'num-iteration',
      'num',
      '2026',
      '2026-Jan-P3-Question Paper',
      1,
      'Show g(x) = 0 has a root in [0.7, 0.8], rewrite it as x = arcsin(...), then iterate.',
      'Real paper focus: when the paper rewrites the root equation using arcsin, what is being tested beyond calculator use?',
      [
        { id: 'a', text: 'Correct algebraic rearrangement into an iteration that preserves the root' },
        { id: 'b', text: 'That inverse trig gives an exact answer immediately' },
        { id: 'c', text: 'That the interval can be ignored afterwards' },
        { id: 'd', text: 'That graph sketching replaces computation' }
      ],
      ['a'],
      'This is the same root-finding template in a different outfit. The important skill is building a legitimate iteration form and then using it steadily.'
    )
  ],
  'trig-reduction': [
    makeExamQuestion(
      'ex-trig-reduction-2021-jan-q7',
      'trig-reduction',
      'trig',
      '2021',
      '2021-Jan-P3-Question Paper',
      7,
      'Prove an identity and hence solve a mixed trig equation over a stated interval.',
      'Real paper focus: in a long trig equation containing sin, cos, cot and cosec terms, what usually decides whether the question becomes manageable?',
      [
        { id: 'a', text: 'Converting everything into a single standard trig equation first' },
        { id: 'b', text: 'Changing radians into degrees only' },
        { id: 'c', text: 'Using a graphing calculator immediately' },
        { id: 'd', text: 'Differentiating both sides' }
      ],
      ['a'],
      'The scoring hinge is almost always the reduction step. Once the equation is reduced correctly, standard solving and interval control finish the question.'
    ),
    makeExamQuestion(
      'ex-trig-reduction-2025-jan-q8',
      'trig-reduction',
      'trig',
      '2025',
      '2025-Jan-P3-Question Paper',
      8,
      'Solve 3 cosec theta = 8 cos theta for 0 < theta < pi and then continue to a second trig-solving part.',
      'Real paper focus: after a trig equation is reduced to one standard function relationship, what must you still do to score the full method?',
      [
        { id: 'a', text: 'Extract every valid solution in the stated interval' },
        { id: 'b', text: 'Switch to calculus' },
        { id: 'c', text: 'Ignore the interval' },
        { id: 'd', text: 'Replace exact values with estimates immediately' }
      ],
      ['a'],
      'Reduction is the gateway step, but interval control is often where later marks are actually won or lost.'
    ),
    makeExamQuestion(
      'ex-trig-reduction-2024-oct-q1',
      'trig-reduction',
      'trig',
      '2024',
      '2024-Oct-P3-Question Paper',
      1,
      'Solve 3 tan^2 theta + 7 sec theta - 3 = 0 for 0 < theta <= 360 degrees.',
      'Real paper focus: in a mixed tan-sec equation, what makes the question solvable without guesswork?',
      [
        { id: 'a', text: 'Use identities to reduce it to a standard equation in one trig function' },
        { id: 'b', text: 'Switch immediately to decimal testing' },
        { id: 'c', text: 'Differentiate both sides' },
        { id: 'd', text: 'Replace all angles with radians only' }
      ],
      ['a'],
      'Mixed trig equations usually become scoreable only after identity reduction. Once the equation is in one function, interval solving becomes routine.'
    ),
    makeExamQuestion(
      'ex-trig-reduction-2026-jan-q6',
      'trig-reduction',
      'trig',
      '2026',
      '2026-Jan-P3-Question Paper',
      6,
      'Show that a trig equation can be written in the form tan theta = ... and hence solve it.',
      'Real paper focus: why is reaching a tan theta = k form such a valuable midpoint?',
      [
        { id: 'a', text: 'Because it converts an ugly mixed equation into a standard solvable trig form' },
        { id: 'b', text: 'Because it proves the answer is unique' },
        { id: 'c', text: 'Because it removes all interval checking' },
        { id: 'd', text: 'Because it turns the problem into integration' }
      ],
      ['a'],
      'Many P3 trig solutions are decided by the reduction stage. A clean standard form is what unlocks the later solution marks.'
    )
  ],
  'mod-linearise': [
    makeExamQuestion(
      'ex-mod-linearise-2021-jan-q8',
      'mod-linearise',
      'mod',
      '2021',
      '2021-Jan-P3-Question Paper',
      8,
      'An internet-access model P = ab^t is linked to straight-line graph information to recover the constants.',
      'Real paper focus: if a model is P = ab^t and the data are shown on a straight-line graph, what translation step is being tested?',
      [
        { id: 'a', text: 'Convert the model to a log-linear form and read constants from gradient/intercept' },
        { id: 'b', text: 'Differentiate to get velocity' },
        { id: 'c', text: 'Use modulus transformations' },
        { id: 'd', text: 'Solve a trig identity' }
      ],
      ['a'],
      'The paper is testing whether you can recognise the linearisation and recover the original model parameters from the line.'
    ),
    makeExamQuestion(
      'ex-mod-linearise-2022-jan-q8',
      'mod-linearise',
      'mod',
      '2022',
      '2022-Jan-P3-Question Paper',
      8,
      'A dose of antibiotics satisfies log10 x = 2.74 - 0.079t, and you must rewrite the model in the form x = pq^(-t).',
      'Real paper focus: if the model is given directly in log10 form, what does the first conversion step have to do?',
      [
        { id: 'a', text: 'Translate the line back into an exponential model with clear base and exponent structure' },
        { id: 'b', text: 'Differentiate the logarithm first' },
        { id: 'c', text: 'Use a modulus sketch' },
        { id: 'd', text: 'Ignore the base of the logarithm' }
      ],
      ['a'],
      'Linearisation questions often come in reverse: the straight-line form is given first, and you must reconstruct the original exponential model cleanly.'
    ),
    makeExamQuestion(
      'ex-mod-linearise-2023-jan-q3',
      'mod-linearise',
      'mod',
      '2023',
      '2023-Jan-P3-Question Paper',
      3,
      'A straight line links log10 y and x, passing through (0, 1.5) and (-4.8, 0), and you must express y in the form kb^x.',
      'Real paper focus: if the graph is drawn for log10 y against x, what should you recover before touching the original model?',
      [
        { id: 'a', text: 'The straight-line equation in log form, then translate it back into exponential form' },
        { id: 'b', text: 'The derivative of the line only' },
        { id: 'c', text: 'A modulus graph equivalent' },
        { id: 'd', text: 'A trig identity for the gradient' }
      ],
      ['a'],
      'Linearisation questions reward translation control. First build the line, then unpack it back into the original nonlinear model.'
    ),
    makeExamQuestion(
      'ex-mod-linearise-2024-jun-q3',
      'mod-linearise',
      'mod',
      '2024',
      '2024-Jun-P3-Question Paper',
      3,
      'Sketch log10 y against log10 x for y = 10x^0.6, then use a straight-line graph of log3 N against t.',
      'Real paper focus: when both axes are logarithmic, what is the paper really checking?',
      [
        { id: 'a', text: 'That you can identify the transformed variables and read intercept/gradient meaning in the new coordinates' },
        { id: 'b', text: 'That the original graph stays unchanged' },
        { id: 'c', text: 'That powers can be ignored in logs' },
        { id: 'd', text: 'That the answer must be numerical only' }
      ],
      ['a'],
      'Double-log or log-linear graphs are still linearisation questions. The marks sit in knowing exactly what the transformed axes are saying about the original model.'
    ),
    makeExamQuestion(
      'ex-mod-linearise-2024-oct-q4',
      'mod-linearise',
      'mod',
      '2024',
      '2024-Oct-P3-Question Paper',
      4,
      'The model is given as log10 N = 0.35t + 2 and you must interpret the initial amount and later growth.',
      'Real paper focus: when the model is already in log10 form, what is the first scoring translation?',
      [
        { id: 'a', text: 'Convert the intercept and gradient into the original exponential growth model' },
        { id: 'b', text: 'Differentiate with respect to t immediately' },
        { id: 'c', text: 'Treat the relationship as linear in N' },
        { id: 'd', text: 'Sketch a modulus transformation' }
      ],
      ['a'],
      'This is a pure translation question. The mark flow starts by decoding the line back into an exponential model and interpreting the constants correctly.'
    ),
    makeExamQuestion(
      'ex-mod-linearise-2025-oct-q3',
      'mod-linearise',
      'mod',
      '2025',
      '2025-Oct-P3-Question Paper',
      3,
      'A graph of log10 V against t passes through (0, 2) and (5, 2.25), and you must form an equation for the share price model.',
      'Real paper focus: what is the high-value move once two points on the log graph are given?',
      [
        { id: 'a', text: 'Find the line equation first, then reconstruct the original price model' },
        { id: 'b', text: 'Guess the final model from the intercept only' },
        { id: 'c', text: 'Take another logarithm' },
        { id: 'd', text: 'Use an inverse function instead' }
      ],
      ['a'],
      'Two-point line building is often the fast route in these questions. Once the straight-line equation is secure, the exponential model follows directly.'
    )
  ],
  'trig-aux': [
    makeExamQuestion(
      'ex-trig-aux-2021-jun-q9',
      'trig-aux',
      'trig',
      '2021',
      '2021-Jun-P3-Question Paper',
      9,
      'Express 12 sin x - 5 cos x in auxiliary-angle form before using it inside a periodic model.',
      'Real paper focus: why is expressing 12 sin x - 5 cos x as R sin(x - alpha) so valuable?',
      [
        { id: 'a', text: 'It compresses two trig terms into one wave so later solving or modelling becomes cleaner' },
        { id: 'b', text: 'It removes the need for any interval work' },
        { id: 'c', text: 'It always makes R equal to 1' },
        { id: 'd', text: 'It converts the question into calculus' }
      ],
      ['a'],
      'The auxiliary-angle method is not cosmetic. It creates a single-wave form that is far easier to solve and interpret.'
    ),
    makeExamQuestion(
      'ex-trig-aux-2023-jan-q6',
      'trig-aux',
      'trig',
      '2023',
      '2023-Jan-P3-Question Paper',
      6,
      'Write f(x) in the form a sin 2x + b cos 2x + c and then in the form R sin(2x + alpha) + c.',
      'Real paper focus: once a trig expression has been reduced to a sin 2x plus cos 2x pattern, what method usually follows next?',
      [
        { id: 'a', text: 'Auxiliary-angle compression into one shifted wave' },
        { id: 'b', text: 'Partial fractions' },
        { id: 'c', text: 'Inverse-function swapping' },
        { id: 'd', text: 'Numerical iteration only' }
      ],
      ['a'],
      'This is a direct auxiliary-angle follow-through: once the expression is in the right shape, compress it into one wave and keep the later work tidy.'
    ),
    makeExamQuestion(
      'ex-trig-aux-2024-jun-q4',
      'trig-aux',
      'trig',
      '2024',
      '2024-Jun-P3-Question Paper',
      4,
      'Rewrite f(x) = 8 sin x cos x + 4 cos 2x - 3 first as a sin 2x + b cos 2x + c, then as R sin(2x + alpha) + c.',
      'Real paper focus: once an expression is in a sin 2x plus cos 2x pattern, what usually happens next?',
      [
        { id: 'a', text: 'Compress it into one shifted wave using the auxiliary-angle method' },
        { id: 'b', text: 'Convert it to partial fractions' },
        { id: 'c', text: 'Differentiate to find a stationary point first' },
        { id: 'd', text: 'Drop the constant term entirely' }
      ],
      ['a'],
      'This is textbook auxiliary angle. The first rewrite puts the expression into the correct language, and the second compresses it into one wave.'
    ),
    makeExamQuestion(
      'ex-trig-aux-2025-oct-p3a-q8',
      'trig-aux',
      'trig',
      '2025',
      '2025-Oct-P3A-Question Paper',
      8,
      'Express 10 cos theta - 3 sin theta in the form R cos(theta + alpha).',
      'Real paper focus: for a cos theta plus b sin theta expression, which value should usually be found first?',
      [
        { id: 'a', text: 'R = sqrt(a^2 + b^2)' },
        { id: 'b', text: 'The gradient of the graph' },
        { id: 'c', text: 'The inverse function' },
        { id: 'd', text: 'A fixed-point iteration formula' }
      ],
      ['a'],
      'Auxiliary-angle questions are very process-driven. If R is found first and the matching coefficients are handled carefully, the rest is routine.'
    ),
    makeExamQuestion(
      'ex-trig-aux-2026-jan-q9',
      'trig-aux',
      'trig',
      '2026',
      '2026-Jan-P3-Question Paper',
      9,
      'Write h(x) in the form P + R sin(2x - alpha), giving exact values of P and R.',
      'Real paper focus: why does the paper like the form P + R sin(2x - alpha)?',
      [
        { id: 'a', text: 'It isolates the baseline and amplitude so later graph or range work becomes cleaner' },
        { id: 'b', text: 'It removes the need for any trig identities' },
        { id: 'c', text: 'It guarantees only one solution' },
        { id: 'd', text: 'It converts the problem into modelling' }
      ],
      ['a'],
      'This is auxiliary-angle structure used for interpretation as much as solving. Separating the vertical shift and the compressed wave makes later conclusions easier.'
    )
  ],
  'calc-tangent': [
    makeExamQuestion(
      'ex-calc-tangent-2021-oct-q9',
      'calc-tangent',
      'calc',
      '2021',
      '2021-Oct-P3-Question Paper',
      9,
      'The line l is the normal to the curve at O and meets the curve again at P.',
      'Real paper focus: when a normal is defined geometrically on a sketch, what method still generates it?',
      [
        { id: 'a', text: 'Differentiate at the point, find the tangent gradient, then invert it for the normal' },
        { id: 'b', text: 'Use the same gradient as the tangent' },
        { id: 'c', text: 'Read the line directly from the picture' },
        { id: 'd', text: 'Integrate to get the normal' }
      ],
      ['a'],
      'Even when the diagram adds extra geometry, the scoring method for the normal itself does not change.'
    ),
    makeExamQuestion(
      'ex-calc-tangent-2022-jun-q1',
      'calc-tangent',
      'calc',
      '2022',
      '2022-Jun-P3-Question Paper',
      1,
      'Find the derivative of y = (3x - 2)^6 and use point P to form the normal in ax + by + c = 0 form.',
      'Real paper focus: if you already have the tangent gradient at P, what is the cleanest route to the normal equation?',
      [
        { id: 'a', text: 'Take the negative reciprocal, then substitute the point into the line equation' },
        { id: 'b', text: 'Use the same gradient as the tangent' },
        { id: 'c', text: 'Integrate the gradient' },
        { id: 'd', text: 'Reflect the curve in y = x first' }
      ],
      ['a'],
      'This question is mostly process discipline: differentiate, evaluate the tangent gradient, invert it for the normal, then write the line cleanly.'
    ),
    makeExamQuestion(
      'ex-calc-tangent-2026-jan-p3a-q1',
      'calc-tangent',
      'calc',
      '2026',
      '2026-Jan-P3A-Question Paper',
      1,
      'The curve C has equation y = ... The point P on C has x-coordinate 4. Find an equation of the normal at P.',
      'Real paper focus: why do tangent/normal questions stay scoreable even when the algebra around the curve is ugly?',
      [
        { id: 'a', text: 'Because the method chain stays fixed: differentiate, evaluate gradient, invert for normal, then write the line' },
        { id: 'b', text: 'Because the graph removes all algebra' },
        { id: 'c', text: 'Because no derivative is needed' },
        { id: 'd', text: 'Because interval solving is the main skill' }
      ],
      ['a'],
      'The surface expression can change a lot across papers, but the tangent/normal method sequence is stable and highly trainable.'
    ),
    makeExamQuestion(
      'ex-calc-tangent-2024-jun-q6',
      'calc-tangent',
      'calc',
      '2024',
      '2024-Jun-P3-Question Paper',
      6,
      'A normal line l is drawn to a curve at a stated point P, and later geometry depends on that line.',
      'Real paper focus: why are tangent/normal questions still high-value in revision?',
      [
        { id: 'a', text: 'Because the method chain is stable even when the surrounding algebra changes' },
        { id: 'b', text: 'Because no derivative is needed once a point is given' },
        { id: 'c', text: 'Because the line equation can be guessed from the graph' },
        { id: 'd', text: 'Because interval solving is the real skill' }
      ],
      ['a'],
      'This topic stays trainable because the process hardly moves across papers: differentiate, evaluate, invert, then build the line.'
    )
  ],
  'calc-partial': [
    makeExamQuestion(
      'ex-calc-partial-2023-jan-q4',
      'calc-partial',
      'calc',
      '2023',
      '2023-Jan-P3-Question Paper',
      4,
      'Find constants A, B, C and D for a rational decomposition and hence evaluate an integral of f(x).',
      'Real paper focus: why does the constant-finding stage matter so much in these integration questions?',
      [
        { id: 'a', text: 'Because the integration only becomes standard once the decomposition template and constants are correct' },
        { id: 'b', text: 'Because the constants are not used later' },
        { id: 'c', text: 'Because differentiation replaces integration afterwards' },
        { id: 'd', text: 'Because the exact answer is not required' }
      ],
      ['a'],
      'The decomposition stage is the real gateway. If the constants are wrong, the downstream exact integration marks are usually lost as well.'
    ),
    makeExamQuestion(
      'ex-calc-partial-2024-jun-q2',
      'calc-partial',
      'calc',
      '2024',
      '2024-Jun-P3-Question Paper',
      2,
      'Write g(x) in the form A + B/(...) + C/(...), then use algebraic integration to prove a logarithmic exact result.',
      'Real paper focus: in a decomposition-plus-integration question, what is the first thing the examiner wants to see?',
      [
        { id: 'a', text: 'A correct algebraic split into integrable pieces' },
        { id: 'b', text: 'A graph sketch of the denominator only' },
        { id: 'c', text: 'A numerical approximation' },
        { id: 'd', text: 'An auxiliary-angle rewrite' }
      ],
      ['a'],
      'These questions are built to reward the setup. Once the rational expression is split correctly, the exact logarithmic integration is usually straightforward.'
    ),
    makeExamQuestion(
      'ex-calc-partial-2025-jan-q4',
      'calc-partial',
      'calc',
      '2025',
      '2025-Jan-P3-Question Paper',
      4,
      'Find constants in a rational decomposition and hence evaluate the integral exactly.',
      'Real paper focus: in a long rational integrand, what is the first mark-bearing decision before any integration?',
      [
        { id: 'a', text: 'Choose and state the correct partial-fraction decomposition template' },
        { id: 'b', text: 'Differentiate the denominator immediately' },
        { id: 'c', text: 'Approximate numerically' },
        { id: 'd', text: 'Convert to radians' }
      ],
      ['a'],
      'On these bigger calculus questions, template choice is a real scored step. If the setup is wrong, the rest of the algebra usually collapses.'
    )
  ],
  'par-implicit': [
    makeExamQuestion(
      'ex-par-implicit-2021-jan-q10',
      'par-implicit',
      'par',
      '2021',
      '2021-Jan-P3-Question Paper',
      10,
      'Starting from a sec-based inverse relation, differentiate and then form the normal at a stated point.',
      'Real paper focus: after differentiating x and y through an inverse-trig relation, what often earns the next method marks?',
      [
        { id: 'a', text: 'Express dy/dx fully in terms of x by removing the hidden angle' },
        { id: 'b', text: 'Switch to decimals immediately' },
        { id: 'c', text: 'Ignore the parametric restriction' },
        { id: 'd', text: 'Square the final answer' }
      ],
      ['a'],
      'The strong-student separator is usually the clean-up step: differentiate correctly, then use identities or the original relation to eliminate the angle variable.'
    ),
    makeExamQuestion(
      'ex-par-implicit-2022-oct-q8',
      'par-implicit',
      'par',
      '2022',
      '2022-Oct-P3-Question Paper',
      8,
      'A curve is defined by y = arcsin(x/2), then you are asked to show dy/dx has a surd form and form the normal at a stated point.',
      'Real paper focus: on inverse-trig curve questions, which step usually costs time but carries the real method marks?',
      [
        { id: 'a', text: 'Cleaning the derivative into a pure x-expression after using the trig relation' },
        { id: 'b', text: 'Graphing only' },
        { id: 'c', text: 'Using fixed-point iteration' },
        { id: 'd', text: 'Partial fraction decomposition' }
      ],
      ['a'],
      'For inverse-trig curves, differentiating is only half the job. The real skill is removing the hidden angle without losing algebraic control.'
    ),
    makeExamQuestion(
      'ex-par-implicit-2024-oct-q2',
      'par-implicit',
      'par',
      '2024',
      '2024-Oct-P3-Question Paper',
      2,
      'The curve is given by x = 2y^2 + 5y - 6. Find dy/dx in terms of y, then use the condition that the tangent is parallel to the y-axis.',
      'Real paper focus: when the tangent is parallel to the y-axis, what derivative fact are you meant to use carefully?',
      [
        { id: 'a', text: 'A vertical tangent means dx/dy = 0 or equivalently dy/dx is undefined, so the derivative relation must be interpreted correctly' },
        { id: 'b', text: 'dy/dx must equal 1' },
        { id: 'c', text: 'The tangent gradient is always zero' },
        { id: 'd', text: 'No differentiation is needed if the graph is shown' }
      ],
      ['a'],
      'Implicit or parametric-style questions often test whether you understand what a geometric condition means for the derivative, not just whether you can differentiate.'
    ),
    makeExamQuestion(
      'ex-par-implicit-2025-jan-q10',
      'par-implicit',
      'par',
      '2025',
      '2025-Jan-P3-Question Paper',
      10,
      'The curve has equation x = 3 cos 2y - 3, and you must find dx/dy first, then show dy/dx has a form involving x.',
      'Real paper focus: after finding dx/dy from a trig-defined curve, what is the real clean-up step?',
      [
        { id: 'a', text: 'Eliminate y using the original trig relation so the final derivative is written in x only' },
        { id: 'b', text: 'Keep the answer in y because that is always accepted' },
        { id: 'c', text: 'Approximate using decimals immediately' },
        { id: 'd', text: 'Switch to a numerical method' }
      ],
      ['a'],
      'This is classic P3 clean-up. The derivative is not finished until the hidden trig variable has been removed using the original curve definition.'
    ),
    makeExamQuestion(
      'ex-par-implicit-2026-jan-q8',
      'par-implicit',
      'par',
      '2026',
      '2026-Jan-P3-Question Paper',
      8,
      'A curve has equation x = e^(2y) tan(...). Show that dy/dx can be written in a required x-and-log form.',
      'Real paper focus: on implicit inverse-style curves, what is usually harder than the first differentiation itself?',
      [
        { id: 'a', text: 'Rearranging and eliminating the hidden variable to match the requested final x-form' },
        { id: 'b', text: 'Sketching the graph exactly' },
        { id: 'c', text: 'Choosing a partial-fraction template' },
        { id: 'd', text: 'Converting radians to degrees' }
      ],
      ['a'],
      'These questions often become algebra-clean-up tests after differentiation. The final mark is usually tied to expressing the derivative in the required variable only.'
    )
  ],
  'calc-exact-trig': [
    makeExamQuestion(
      'ex-calc-exact-trig-2022-jan-q3',
      'calc-exact-trig',
      'calc',
      '2022',
      '2022-Jan-P3-Question Paper',
      3,
      'Show, by algebraic integration, that a definite integral involving trig structure and a logarithm equals a rational constant.',
      'Real paper focus: before an exact trig integral becomes manageable, what usually has to be recognised?',
      [
        { id: 'a', text: 'A trig identity or reverse-chain structure that turns the integral into a standard exact form' },
        { id: 'b', text: 'That decimals should be used early' },
        { id: 'c', text: 'That graphing is enough' },
        { id: 'd', text: 'That the answer must be estimated numerically' }
      ],
      ['a'],
      'Exact trig integration rarely starts by brute force. The mark flow depends on spotting the identity-led or reverse-chain-led structure first.'
    ),
    makeExamQuestion(
      'ex-calc-exact-trig-2023-oct-q3',
      'calc-exact-trig',
      'calc',
      '2023',
      '2023-Oct-P3-Question Paper',
      3,
      'After proving a cosine identity, use algebraic integration to find the exact value of an integral over a stated interval.',
      'Real paper focus: why does the examiner ask for an identity proof before the integral?',
      [
        { id: 'a', text: 'Because the identity creates the exact integrable form needed for the later calculus' },
        { id: 'b', text: 'Because the proof is unrelated preparation' },
        { id: 'c', text: 'Because the integral should then be approximated' },
        { id: 'd', text: 'Because no trig substitution is involved' }
      ],
      ['a'],
      'In these questions, the proof is doing real work. It manufactures the form that makes the later exact integration short enough to score well.'
    ),
    makeExamQuestion(
      'ex-calc-exact-trig-2025-oct-q4',
      'calc-exact-trig',
      'calc',
      '2025',
      '2025-Oct-P3-Question Paper',
      4,
      'Express a trig expression in the form R sin(2x - alpha), then use that simplified structure in the rest of the question.',
      'Real paper focus: after rewriting a trig expression into a compact form like R sin(2x - alpha), what makes the later exact work possible?',
      [
        { id: 'a', text: 'The identity step has simplified the structure enough for exact manipulation and controlled solving' },
        { id: 'b', text: 'It means decimals should be used early' },
        { id: 'c', text: 'It removes all need for algebra' },
        { id: 'd', text: 'It converts the paper into numerical methods' }
      ],
      ['a'],
      'Exact trig integration and exact trig solving both begin with structure compression. The identity or auxiliary-angle step is what makes the rest realistic.'
    )
  ]
};

export function getQuestionsByKnowledge(knowledgeId: string): Question[] {
  const direct = practiceByKnowledge[knowledgeId] || [];
  const aliased = (knowledgeAliases[knowledgeId] || []).flatMap((aliasId) => practiceByKnowledge[aliasId] || []);
  return [...direct, ...aliased];
}

export function getExamQuestionsByKnowledge(knowledgeId: string): Question[] {
  const direct = examByKnowledge[knowledgeId] || [];
  const aliased = (knowledgeAliases[knowledgeId] || []).flatMap((aliasId) => examByKnowledge[aliasId] || []);
  return [...direct, ...aliased];
}

export function getExamCoverageCount(knowledgeId: string): number {
  return getExamQuestionsByKnowledge(knowledgeId).length;
}

export interface AdaptiveDiagnosticQuestion extends Question {
  difficultyBand: 'hard' | 'medium' | 'easy';
}

export interface AdaptiveDiagnosticModule {
  id: string;
  module: Module;
  scoreModule: Module;
  label: string;
  knowledgeIds: string[];
  questions: AdaptiveDiagnosticQuestion[];
}

export const adaptiveDiagnosticModules: AdaptiveDiagnosticModule[] = [
  {
    id: 'alg',
    module: 'calc',
    scoreModule: 'calc',
    label: 'Algebraic Methods',
    knowledgeIds: ['calc-af-ops', 'calc-pf-template', 'calc-pf-constants', 'calc-pf-integrate'],
    questions: [
      {
        id: 'ad-alg-hard',
        knowledgeId: 'calc-pf-template',
        module: 'calc',
        type: 'single',
        difficultyBand: 'hard',
        question: 'Chapter 1, Improper fractions example: express (x^2 + 5x + 8) / (x - 2) in mixed form.',
        options: [
          { id: 'a', text: 'x + 7 + 22 / (x - 2)' },
          { id: 'b', text: 'x + 3 + 14 / (x - 2)' },
          { id: 'c', text: 'x + 7 - 22 / (x - 2)' },
          { id: 'd', text: 'x^2 + 7 + 22 / (x - 2)' }
        ],
        correctAnswers: ['a'],
        explanation: 'Use algebraic division: x^2 + 5x + 8 = (x + 7)(x - 2) + 22.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 1, improper fractions example, p5'
      },
      {
        id: 'ad-alg-medium',
        knowledgeId: 'calc-af-ops',
        module: 'calc',
        type: 'single',
        difficultyBand: 'medium',
        question: 'Chapter 1, Q6: express 36 / (x^2 - 1) - 6 / (x - 1) as a single fraction in its simplest form.',
        options: [
          { id: 'a', text: '6(5 - x) / (x^2 - 1)' },
          { id: 'b', text: '6(x - 5) / (x^2 - 1)' },
          { id: 'c', text: '30 / (x^2 - 1)' },
          { id: 'd', text: '6 / (x + 1)' }
        ],
        correctAnswers: ['a'],
        explanation: 'Write over the common denominator (x - 1)(x + 1), then simplify the numerator.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 1, Exercise on arithmetic operations with algebraic fractions, p5'
      },
      {
        id: 'ad-alg-easy',
        knowledgeId: 'calc-pf-constants',
        module: 'calc',
        type: 'single',
        difficultyBand: 'easy',
        question: 'Chapter 1, factorising checkpoint: which factorisation is correct for x^2 - 1?',
        options: [
          { id: 'a', text: '(x - 1)^2' },
          { id: 'b', text: '(x + 1)^2' },
          { id: 'c', text: '(x - 1)(x + 1)' },
          { id: 'd', text: 'x(x - 1)' }
        ],
        correctAnswers: ['c'],
        explanation: 'This is the difference of two squares.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 1 prior-knowledge factorising step used throughout algebraic fractions, p1'
      }
    ]
  },
  {
    id: 'func',
    module: 'func',
    scoreModule: 'func',
    label: 'Functions',
    knowledgeIds: ['func-comp-eval', 'func-inverse-algebra', 'func-inverse-domain', 'func-domain-restrict', 'func-range-structure', 'func-setup-simplify'],
    questions: [
      {
        id: 'ad-func-hard',
        knowledgeId: 'func-inverse-domain',
        module: 'func',
        type: 'single',
        difficultyBand: 'hard',
        question: 'Exercise 2D, Q5: The function t(x) is defined by t(x) = x^2 - 6x + 5, x >= 5. Find t^-1(x).',
        options: [
          { id: 'a', text: 't^-1(x) = 3 + sqrt(x + 4)' },
          { id: 'b', text: 't^-1(x) = 3 - sqrt(x + 4)' },
          { id: 'c', text: 't^-1(x) = sqrt(x - 5) + 6' },
          { id: 'd', text: 't^-1(x) = x^2 + 6x + 5' }
        ],
        correctAnswers: ['a'],
        explanation: 'Complete the square: t(x) = (x - 3)^2 - 4. Since x >= 5, take the positive branch when reversing.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 2, Exercise 2D Q5, p26'
      },
      {
        id: 'ad-func-medium',
        knowledgeId: 'func-inverse-algebra',
        module: 'func',
        type: 'single',
        difficultyBand: 'medium',
        question: 'Exercise 2D, Q2a: Find the inverse of f(x) = 10 - x, x in R.',
        options: [
          { id: 'a', text: 'f^-1(x) = 10 - x' },
          { id: 'b', text: 'f^-1(x) = x - 10' },
          { id: 'c', text: 'f^-1(x) = 1 / (10 - x)' },
          { id: 'd', text: 'f^-1(x) = 10 + x' }
        ],
        correctAnswers: ['a'],
        explanation: 'This function is self-inverse: swapping x and y gives the same expression back.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 2, Exercise 2D Q2a, p26'
      },
      {
        id: 'ad-func-easy',
        knowledgeId: 'func-comp-eval',
        module: 'func',
        type: 'single',
        difficultyBand: 'easy',
        question: 'Example 10: Given f(x) = x^2 and g(x) = x + 1, find g(f(3)).',
        options: [
          { id: 'a', text: '9' },
          { id: 'b', text: '10' },
          { id: 'c', text: '16' },
          { id: 'd', text: '81' }
        ],
        correctAnswers: ['b'],
        explanation: 'Work inside out: f(3) = 9, then g(9) = 10.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 2, Example 10, p20'
      }
    ]
  },
  {
    id: 'trig',
    module: 'trig',
    scoreModule: 'trig',
    label: 'Trigonometry',
    knowledgeIds: ['trig-ratio-convert', 'trig-core-identity', 'trig-double-angle', 'trig-equation-reduction', 'trig-standard-solve', 'trig-interval-control', 'trig-aux-method'],
    questions: [
      {
        id: 'ad-trig-hard',
        knowledgeId: 'trig-equation-reduction',
        module: 'trig',
        type: 'single',
        difficultyBand: 'hard',
        question: 'Exercise 4E, Q8a: Solve 6 sin x + 8 cos x = 5 for 0 deg <= x <= 360 deg.',
        options: [
          { id: 'a', text: 'x = 30.0 deg or 150.0 deg' },
          { id: 'b', text: 'x = 96.9 deg or 336.9 deg' },
          { id: 'c', text: 'x = 53.1 deg or 233.1 deg' },
          { id: 'd', text: 'x = 83.1 deg or 263.1 deg' }
        ],
        correctAnswers: ['b'],
        explanation: 'Write 6 sin x + 8 cos x as 10 sin(x + alpha), where tan alpha = 4/3, then solve sin(x + alpha) = 1/2.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 4, Exercise 4E Q8a, p90'
      },
      {
        id: 'ad-trig-medium',
        knowledgeId: 'trig-core-identity',
        module: 'trig',
        type: 'single',
        difficultyBand: 'medium',
        question: 'Exercise 4E, Q1: Given 5 sin theta + 12 cos theta = R sin(theta + alpha), find R and tan alpha.',
        options: [
          { id: 'a', text: 'R = 13, tan alpha = 12/5' },
          { id: 'b', text: 'R = 17, tan alpha = 5/12' },
          { id: 'c', text: 'R = 13, tan alpha = 5/12' },
          { id: 'd', text: 'R = sqrt(119), tan alpha = 12/5' }
        ],
        correctAnswers: ['a'],
        explanation: 'Match coefficients after expanding R sin(theta + alpha): R cos alpha = 5 and R sin alpha = 12.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 4, Exercise 4E Q1, p88'
      },
      {
        id: 'ad-trig-easy',
        knowledgeId: 'trig-ratio-convert',
        module: 'trig',
        type: 'single',
        difficultyBand: 'easy',
        question: 'Exercise 3C, Q5a: Solve sec theta = 2 in the interval 0 deg < theta < 360 deg.',
        options: [
          { id: 'a', text: 'theta = 60 deg or 300 deg' },
          { id: 'b', text: 'theta = 30 deg or 150 deg' },
          { id: 'c', text: 'theta = 45 deg or 315 deg' },
          { id: 'd', text: 'theta = 120 deg or 240 deg' }
        ],
        correctAnswers: ['a'],
        explanation: 'sec theta = 2 means cos theta = 1/2, so theta is in quadrants I and IV.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 3, Exercise 3C Q5a, p53'
      }
    ]
  },
  {
    id: 'mod',
    module: 'mod',
    scoreModule: 'mod',
    label: 'Modelling',
    knowledgeIds: ['mod-basic-exp', 'mod-log-solve', 'mod-log-transform', 'mod-line-params', 'mod-init-fit', 'mod-rate-fit', 'mod-forward-eval', 'mod-inverse-time'],
    questions: [
      {
        id: 'ad-mod-hard',
        knowledgeId: 'mod-log-transform',
        module: 'mod',
        type: 'single',
        difficultyBand: 'hard',
        question: 'Example 8: A line for log P against t has gradient 0.6 and intercept 2, and P = a b^t. Which pair (a, b) is correct?',
        options: [
          { id: 'a', text: 'a = 2, b = 0.6' },
          { id: 'b', text: 'a = 100, b = 3.98' },
          { id: 'c', text: 'a = 10, b = 6' },
          { id: 'd', text: 'a = 100, b = 0.6' }
        ],
        correctAnswers: ['b'],
        explanation: 'From log P = 0.6t + 2, we get P = 10^(0.6t + 2) = 100(10^0.6)^t, so a = 100 and b = 10^0.6.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 5, Example 8, p113'
      },
      {
        id: 'ad-mod-medium',
        knowledgeId: 'mod-inverse-time',
        module: 'mod',
        type: 'single',
        difficultyBand: 'medium',
        question: 'Example 5b: Solve ln x = 3, giving your answer in exact form.',
        options: [
          { id: 'a', text: 'x = 3e' },
          { id: 'b', text: 'x = e^3' },
          { id: 'c', text: 'x = 1/e^3' },
          { id: 'd', text: 'x = ln 3' }
        ],
        correctAnswers: ['b'],
        explanation: 'The inverse of ln is the exponential function, so x = e^3.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 5, Example 5b, p108'
      },
      {
        id: 'ad-mod-easy',
        knowledgeId: 'mod-forward-eval',
        module: 'mod',
        type: 'single',
        difficultyBand: 'easy',
        question: 'Exercise 5E, Q4b: The rabbit model is x = 12e^(0.2m). What does the constant 12 represent?',
        options: [
          { id: 'a', text: 'The monthly growth rate' },
          { id: 'b', text: 'The initial rabbit population' },
          { id: 'c', text: 'The limiting population' },
          { id: 'd', text: 'The population after one year' }
        ],
        correctAnswers: ['b'],
        explanation: 'At m = 0, x = 12e^0 = 12, so 12 is the starting population.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 5, Exercise 5E Q4b, p118'
      }
    ]
  },
  {
    id: 'diff',
    module: 'calc',
    scoreModule: 'calc',
    label: 'Differentiation',
    knowledgeIds: ['calc-chain-rule', 'calc-exp-diff', 'calc-log-diff', 'calc-product-rule', 'calc-quotient-rule', 'calc-stationary-setup', 'calc-stationary-coords', 'calc-tangent-gradient', 'calc-normal-gradient', 'calc-line-equation'],
    questions: [
      {
        id: 'ad-calc-hard',
        knowledgeId: 'calc-reverse-chain',
        module: 'calc',
        type: 'single',
        difficultyBand: 'hard',
        question: 'Exercise 6D, Q4: For y = (x - 2)^2(2x + 3), which are the x-coordinates of the stationary points?',
        options: [
          { id: 'a', text: 'x = 2 and x = -1/3' },
          { id: 'b', text: 'x = 2 and x = 1/3' },
          { id: 'c', text: 'x = -2 and x = 1/3' },
          { id: 'd', text: 'x = -2 and x = -1/3' }
        ],
        correctAnswers: ['a'],
        explanation: 'Differentiate to get y\' = 2(x - 2)(3x + 1), then set y\' = 0.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 6, Exercise 6D Q4, p133'
      },
      {
        id: 'ad-calc-medium',
        knowledgeId: 'calc-chain-rule',
        module: 'calc',
        type: 'single',
        difficultyBand: 'medium',
        question: 'Example 6: Given y = (3 + x^2)^5, find dy/dx.',
        options: [
          { id: 'a', text: '10x(3 + x^2)^4' },
          { id: 'b', text: '5(3 + x^2)^4' },
          { id: 'c', text: '2x(3 + x^2)^5' },
          { id: 'd', text: '10(3 + x^2)^4' }
        ],
        correctAnswers: ['a'],
        explanation: 'Use the chain rule: outer derivative 5u^4, inner derivative 2x.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 6, Example 6, p128'
      },
      {
        id: 'ad-calc-easy',
        knowledgeId: 'calc-stationary-setup',
        module: 'calc',
        type: 'single',
        difficultyBand: 'easy',
        question: 'Exercise 6A, Q1a: Differentiate y = 2 cos x - 1.',
        options: [
          { id: 'a', text: '-2 sin x' },
          { id: 'b', text: '2 sin x' },
          { id: 'c', text: '-2 cos x' },
          { id: 'd', text: '2 cos x' }
        ],
        correctAnswers: ['a'],
        explanation: 'The derivative of cos x is -sin x, and constants vanish.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 6, Exercise 6A Q1a, p125'
      }
    ]
  },
  {
    id: 'int',
    module: 'calc',
    scoreModule: 'calc',
    label: 'Integration',
    knowledgeIds: ['calc-int-power', 'calc-int-definite', 'calc-over-f', 'calc-int-rewrite', 'calc-reverse-chain', 'calc-reverse-pattern', 'calc-exact-trig'],
    questions: [
      {
        id: 'ad-int-hard',
        knowledgeId: 'calc-reverse-chain',
        module: 'calc',
        type: 'single',
        difficultyBand: 'hard',
        question: 'Chapter 7, Example 9b: find ∫ x(x^2 + 5)^3 dx.',
        options: [
          { id: 'a', text: '(x^2 + 5)^4 / 4 + C' },
          { id: 'b', text: '(x^2 + 5)^4 / 8 + C' },
          { id: 'c', text: 'x^2(x^2 + 5)^3 / 2 + C' },
          { id: 'd', text: '(x^2 + 5)^3 / 2 + C' }
        ],
        correctAnswers: ['b'],
        explanation: 'Treat x^2 + 5 as the inner function. Its derivative is 2x, so the visible x gives a factor of 1/2.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 7, Example 9b, p154'
      },
      {
        id: 'ad-int-medium',
        knowledgeId: 'calc-over-f',
        module: 'calc',
        type: 'single',
        difficultyBand: 'medium',
        question: 'Chapter 7, Example 8b: find ∫ cos x / (3 + 2 sin x) dx.',
        options: [
          { id: 'a', text: 'ln(3 + 2 sin x) + C' },
          { id: 'b', text: '1 / (3 + 2 sin x) + C' },
          { id: 'c', text: '(1 / 2) ln|3 + 2 sin x| + C' },
          { id: 'd', text: '(1 / 3) ln|3 + 2 sin x| + C' }
        ],
        correctAnswers: ['c'],
        explanation: 'The derivative of 3 + 2 sin x is 2 cos x, so the integral is one half of ln|3 + 2 sin x|.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 7, Example 8b, p154'
      },
      {
        id: 'ad-int-easy',
        knowledgeId: 'calc-int-power',
        module: 'calc',
        type: 'single',
        difficultyBand: 'easy',
        question: 'Chapter 7 standard-functions checkpoint: find ∫ 3x^2 dx.',
        options: [
          { id: 'a', text: 'x^3 + C' },
          { id: 'b', text: '3x^3 + C' },
          { id: 'c', text: '6x + C' },
          { id: 'd', text: 'x^2 + C' }
        ],
        correctAnswers: ['a'],
        explanation: 'Use the power rule and keep the constant multiple outside.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 7, integrating standard functions, pp146-147'
      }
    ]
  },
  {
    id: 'par',
    module: 'par',
    scoreModule: 'par',
    label: 'Implicit / Parametric',
    knowledgeIds: ['par-component-diff', 'par-ratio-method', 'par-hidden-diff', 'par-hidden-cleanup', 'par-curve-geometry'],
    questions: [
      {
        id: 'ad-par-hard',
        knowledgeId: 'par-hidden-cleanup',
        module: 'par',
        type: 'single',
        difficultyBand: 'hard',
        question: 'Exercise 3E, Q6b(ii): Given arcsin y = alpha, where 0 < alpha < pi/2, express tan alpha in terms of y.',
        options: [
          { id: 'a', text: 'tan alpha = sqrt(1 - y^2) / y' },
          { id: 'b', text: 'tan alpha = y / sqrt(1 - y^2)' },
          { id: 'c', text: 'tan alpha = y / (1 - y^2)' },
          { id: 'd', text: 'tan alpha = sqrt(1 + y^2)' }
        ],
        correctAnswers: ['b'],
        explanation: 'If sin alpha = y and alpha is acute, then cos alpha = sqrt(1 - y^2), so tan alpha = y / cos alpha.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 3, Exercise 3E Q6b(ii), p65'
      },
      {
        id: 'ad-par-medium',
        knowledgeId: 'par-hidden-diff',
        module: 'par',
        type: 'single',
        difficultyBand: 'medium',
        question: 'Example 9: At the point (2, 1) on the curve y^3 + y = x, find dy/dx.',
        options: [
          { id: 'a', text: '4' },
          { id: 'b', text: '1/4' },
          { id: 'c', text: '-4' },
          { id: 'd', text: '-1/4' }
        ],
        correctAnswers: ['b'],
        explanation: 'Differentiate implicitly: (3y^2 + 1)dy/dx = 1, then substitute y = 1.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 6, Example 9, p130'
      },
      {
        id: 'ad-par-easy',
        knowledgeId: 'par-curve-geometry',
        module: 'par',
        type: 'single',
        difficultyBand: 'easy',
        question: 'Exercise 3E, Q1b: Without using a calculator, work out arccos(-1/2).',
        options: [
          { id: 'a', text: 'pi / 6' },
          { id: 'b', text: 'pi / 3' },
          { id: 'c', text: '2pi / 3' },
          { id: 'd', text: '5pi / 6' }
        ],
        correctAnswers: ['c'],
        explanation: 'cos theta = -1/2 at theta = 2pi/3 in the principal range 0 <= theta <= pi.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 3, Exercise 3E Q1b, p64'
      }
    ]
  },
  {
    id: 'graphs',
    module: 'func',
    scoreModule: 'func',
    label: 'Graphs & Modulus',
    knowledgeIds: ['func-domain-restrict', 'func-range-structure', 'func-mod-vertex', 'func-mod-range', 'func-yabsfx', 'func-fabsx', 'func-mod-solve', 'func-transform-map'],
    questions: [
      {
        id: 'ad-graphs-hard',
        knowledgeId: 'func-fabsx',
        module: 'func',
        type: 'single',
        difficultyBand: 'hard',
        question: 'According to the C3 notes, which description is correct for the graph of y = f(|x|)?',
        options: [
          { id: 'a', text: 'Reflect the whole graph of y = f(x) in the x-axis.' },
          { id: 'b', text: 'Sketch the graph for x >= 0 first, then reflect that right-hand side in the y-axis.' },
          { id: 'c', text: 'Replace every negative y-value by a positive value.' },
          { id: 'd', text: 'Translate the graph one unit to the right.' }
        ],
        correctAnswers: ['b'],
        explanation: 'For y = f(|x|), the left-hand side is obtained by mirroring the right-hand side in the y-axis.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 2, modulus functions y = f(|x|), p11'
      },
      {
        id: 'ad-graphs-medium',
        knowledgeId: 'func-mod-range',
        module: 'func',
        type: 'single',
        difficultyBand: 'medium',
        question: 'For y = |2x - 6| + 1, what is the range?',
        options: [
          { id: 'a', text: 'y >= 0' },
          { id: 'b', text: 'y <= 1' },
          { id: 'c', text: 'y >= 1' },
          { id: 'd', text: 'y > 1' }
        ],
        correctAnswers: ['c'],
        explanation: 'The vertex is (3, 1) and the graph opens upward, so the minimum y-value is 1.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 2, modulus graph range from the vertex, p10'
      },
      {
        id: 'ad-graphs-easy',
        knowledgeId: 'func-domain-restrict',
        module: 'func',
        type: 'single',
        difficultyBand: 'easy',
        question: 'For f(x) = 2x / (x + 1), which value must be excluded from the domain?',
        options: [
          { id: 'a', text: 'x = 0' },
          { id: 'b', text: 'x = 1' },
          { id: 'c', text: 'x = -1' },
          { id: 'd', text: 'x = 2' }
        ],
        correctAnswers: ['c'],
        explanation: 'The denominator cannot be zero, so x + 1 != 0 and x != -1.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 2, domain restrictions and asymptotes, p6'
      }
    ]
  },
  {
    id: 'trig-graphs',
    module: 'trig',
    scoreModule: 'trig',
    label: 'Trig Graphs',
    knowledgeIds: ['trig-sec-graphs', 'trig-sec-apply', 'trig-ratio-convert'],
    questions: [
      {
        id: 'ad-trig-graphs-hard',
        knowledgeId: 'trig-sec-graphs',
        module: 'trig',
        type: 'single',
        difficultyBand: 'hard',
        question: 'Which statement about y = sec x is correct on 0 <= x <= 2pi?',
        options: [
          { id: 'a', text: 'It has asymptotes where cos x = 0.' },
          { id: 'b', text: 'It crosses the x-axis at x = pi/2 and 3pi/2.' },
          { id: 'c', text: 'It is defined only when sin x > 0.' },
          { id: 'd', text: 'Its minimum value is 0.' }
        ],
        correctAnswers: ['a'],
        explanation: 'Since sec x = 1 / cos x, the graph is undefined where cos x = 0 and so has vertical asymptotes there.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 3, graphs of sec, cosec and cot, p14'
      },
      {
        id: 'ad-trig-graphs-medium',
        knowledgeId: 'trig-sec-apply',
        module: 'trig',
        type: 'single',
        difficultyBand: 'medium',
        question: 'If cosec theta = 2, what is sin theta?',
        options: [
          { id: 'a', text: '2' },
          { id: 'b', text: '1/2' },
          { id: 'c', text: '-2' },
          { id: 'd', text: 'sqrt(2)' }
        ],
        correctAnswers: ['b'],
        explanation: 'cosec theta is the reciprocal of sin theta, so sin theta = 1/2.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 3, reciprocal trig functions, p14'
      },
      {
        id: 'ad-trig-graphs-easy',
        knowledgeId: 'trig-ratio-convert',
        module: 'trig',
        type: 'single',
        difficultyBand: 'easy',
        question: 'Which reciprocal conversion is correct?',
        options: [
          { id: 'a', text: 'cot x = sin x / cos x' },
          { id: 'b', text: 'sec x = 1 / sin x' },
          { id: 'c', text: 'cosec x = 1 / sin x' },
          { id: 'd', text: 'tan x = cos x / sin x' }
        ],
        correctAnswers: ['c'],
        explanation: 'cosec x is the reciprocal of sin x.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 3, reciprocal trig definitions, p14'
      }
    ]
  },
  {
    id: 'num',
    module: 'num',
    scoreModule: 'num',
    label: 'Numerical Methods',
    knowledgeIds: ['num-endpoint-test', 'num-root-justify', 'num-fpi-rearrange', 'num-fpi-iterate', 'num-fpi-root'],
    questions: [
      {
        id: 'ad-num-hard',
        knowledgeId: 'num-fpi-rearrange',
        module: 'num',
        type: 'single',
        difficultyBand: 'hard',
        question: 'Exercise 8A, Q5b: For f(x) = x + tan x on 0 < x < pi, a sign change occurs on [1.5, 1.6]. Does this guarantee a root in that interval?',
        options: [
          { id: 'a', text: 'Yes, because any sign change guarantees exactly one root.' },
          { id: 'b', text: 'Yes, because tan x is positive there.' },
          { id: 'c', text: 'No, because there is a vertical asymptote in the interval so the function is not continuous.' },
          { id: 'd', text: 'No, because tan x never has roots.' }
        ],
        correctAnswers: ['c'],
        explanation: 'The change-of-sign rule only works when the function is continuous on the interval.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 8, Exercise 8A Q5b, p161'
      },
      {
        id: 'ad-num-medium',
        knowledgeId: 'num-root-justify',
        module: 'num',
        type: 'single',
        difficultyBand: 'medium',
        question: 'Exercise 8B, Q5b: Rewrite 5x - 4 sin x - 2 = 0 in the form x = p sin x + q. What are p and q?',
        options: [
          { id: 'a', text: 'p = 4/5, q = 2/5' },
          { id: 'b', text: 'p = 5/4, q = 2/5' },
          { id: 'c', text: 'p = 4/5, q = 5/2' },
          { id: 'd', text: 'p = -4/5, q = 2/5' }
        ],
        correctAnswers: ['a'],
        explanation: 'Rearrange to 5x = 4 sin x + 2, then divide through by 5.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 8, Exercise 8B Q5b, p166'
      },
      {
        id: 'ad-num-easy',
        knowledgeId: 'num-fpi-iterate',
        module: 'num',
        type: 'single',
        difficultyBand: 'easy',
        question: 'Example 1: If f is continuous and f(1.4) > 0 while f(1.5) < 0, what can you conclude?',
        options: [
          { id: 'a', text: 'There is exactly one root at x = 1.45.' },
          { id: 'b', text: 'There is at least one root in 1.4 < x < 1.5.' },
          { id: 'c', text: 'There is no root in 1.4 < x < 1.5.' },
          { id: 'd', text: 'The function must be decreasing on that interval.' }
        ],
        correctAnswers: ['b'],
        explanation: 'A sign change across a continuous interval shows the graph crosses the x-axis somewhere inside it.',
        isExamQuestion: false,
        sourcePaper: 'P3 textbook',
        sourceSnippet: 'Chapter 8, Example 1, p159'
      }
    ]
  }
];
