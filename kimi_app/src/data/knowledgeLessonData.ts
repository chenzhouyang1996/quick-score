import type { KnowledgePoint, QuestionDiagram } from '@/types';

export interface LessonSection {
  title: string;
  body: string[];
  bullets?: string[];
}

export interface LessonExample {
  prompt: string;
  working: string[];
  answer: string;
}

export interface KnowledgeLesson {
  strapline: string;
  textbookAnchor: string;
  sections: LessonSection[];
  example?: LessonExample;
  checklist: string[];
  traps: string[];
  diagram?: QuestionDiagram;
}

function composeBaseLesson(
  point: KnowledgePoint,
  override: Partial<KnowledgeLesson>
): KnowledgeLesson {
  return {
    strapline: override.strapline || point.description,
    textbookAnchor: override.textbookAnchor || `${point.l1Module} -> ${point.l2Topic} -> ${point.l3MethodFamily}`,
    sections: override.sections || [],
    example: override.example,
    checklist: override.checklist || point.tips,
    traps: override.traps || [
      '还没识别结构就先开始算代数。',
      '最后一步没有把区间、限制或题目要求写完整。',
      '方法本身对了，但顺序用错了。'
    ],
    diagram: override.diagram
  };
}

export function getKnowledgeLesson(point: KnowledgePoint): KnowledgeLesson {
  const id = point.id;

  if (id.startsWith('func-comp')) {
    return composeBaseLesson(point, {
      strapline: '这部分讲的是复合函数 (composite function) 的顺序规则：先做里面那层，再把结果送进外面那层。',
      textbookAnchor: '依据 Edexcel C3 Notes 的 Functions 章节改写。',
      sections: [
        {
          title: '核心理解',
          body: [
            '教材把复合函数 (composite function) 看成连续两步动作。如果题目要求 fg(x)，就必须先做 g，再做 f。',
            '最稳妥的理解方式，是把每个函数看成一台机器 (machine)：输入先经过里面那台机器，输出结果再进入外面那台机器。'
          ]
        },
        {
          title: '考试里怎么写',
          body: [
            '先把“代入”这一步明确写出来。比如 g(x) = x + 1，f(x) = 3x^2 - 2，那么 fg(x) 应先写成 f(x + 1)。',
            '代入完成后再化简，而且一定要把 fg(x) 和 gf(x) 分开处理，不能混掉。'
          ],
          bullets: [
            '先把内层代入写在纸面上。',
            '看见代入结构以后再化简。',
            '如果题目同时问 fg 和 gf，就分别独立构造。'
          ]
        }
      ],
      example: {
        prompt: '已知 f(x) = 3x^2 - 2，g(x) = x + 1，求 fg(x) 和 gf(x)。',
        working: [
          'fg(x) = f(x + 1) = 3(x + 1)^2 - 2.',
          'So fg(x) = 3(x^2 + 2x + 1) - 2 = 3x^2 + 6x + 1.',
          'gf(x) = g(3x^2 - 2) = (3x^2 - 2) + 1 = 3x^2 - 1.'
        ],
        answer: 'fg(x) = 3x^2 + 6x + 1，而 gf(x) = 3x^2 - 1。两者不同，原因就是顺序不同。'
      },
      traps: [
        '把 fg(x) 和 gf(x) 当成乘法一样可交换。',
        '太早展开，结果把代入结构看丢了。',
        '看到 fg(5) 这种数值题时，忘记先算 g(5)。'
      ]
    });
  }

  if (id.startsWith('func-inverse')) {
    return composeBaseLesson(point, {
      strapline: '反函数 (inverse function) 可以理解为“反向规则”，图像上则对应关于 y = x 的对称反射 (reflection)。',
      textbookAnchor: '依据 Edexcel C3 Notes 的 inverse functions 部分改写。',
      sections: [
        {
          title: '标准步骤',
          body: [
            '先写 y = f(x)，再交换 x 和 y，最后把 y 表成 x 的函数。',
            '这叫代数反转 (algebraic reversal)，绝对不是把 f(x) 变成 1 / f(x)。'
          ],
          bullets: [
            '先交换 x 和 y。',
            '再把 y 单独整理出来。',
            '最后结合图像限制，写清 domain（定义域）和 range（值域）。'
          ]
        },
        {
          title: '为什么限制条件很重要',
          body: [
            '教材会用受限二次函数来说明：抛物线不能整条都拿来求反函数，通常只能取其中一支。',
            '如果原函数的 domain（定义域）是 x >= 3，那么反函数的 range（值域）就会变成 y >= 3；同时反函数的 domain（定义域）来自原函数的 range（值域）。'
          ]
        }
      ],
      example: {
        prompt: '求 f(x) = 3x - 2 的反函数，并说明图像关系。',
        working: [
          'Let y = 3x - 2.',
          'Swap x and y: x = 3y - 2.',
          'Solve for y: x + 2 = 3y, so y = (x + 2) / 3.'
        ],
        answer: 'f^-1(x) = (x + 2) / 3，并且它的图像是 y = f(x) 关于直线 y = x 的对称反射 (reflection)。'
      },
      diagram: {
        kind: 'line',
        expression: 'y = x and inverse reflection idea',
        xDomain: [-1, 5],
        yDomain: [-1, 5],
        points: [
          { x: 1, y: 1, label: 'on y=x' },
          { x: 2, y: 4, label: 'A' },
          { x: 4, y: 2, label: 'A\'' }
        ],
        xLabel: 'x',
        yLabel: 'y'
      },
      traps: [
        '把 f^-1(x) 误写成 1 / f(x)。',
        '对不是一一对应的图像求反函数时，忘记先加限制条件。',
        '忘记“反函数的定义域 = 原函数的值域”。'
      ]
    });
  }

  if (id.startsWith('func-mod')) {
    return composeBaseLesson(point, {
      strapline: '绝对值函数 (modulus function) 要分两类来看：y = |f(x)| 是把负的输出翻到 x 轴上方；y = f(|x|) 是把右半边图像镜像到左半边。',
      textbookAnchor: '依据 Edexcel C3 Notes 的 modulus functions 部分改写。',
      sections: [
        {
          title: '两种完全不同的绝对值变换',
          body: [
            '对于 y = |f(x)|，先画 y = f(x)，再把所有在 x 轴下方的部分向上翻折。',
            '对于 y = f(|x|)，先画右半边，再把右半边关于 y 轴反射到左边。'
          ]
        },
        {
          title: '顶点与截距控制',
          body: [
            '如果绝对值函数写成 y = a|x - h| + k，那么顶点 (vertex) 立刻就是 (h, k)。',
            '这个点会直接决定最小值或最大值、range（值域），很多时候连不等式的解法也会由它带出来。'
          ],
          bullets: [
            '先令绝对值内部等于 0，找顶点横坐标。',
            '再根据 a 的正负判断 V 形开口向上还是向下。',
            '图像轮廓清楚以后，再去求截距。'
          ]
        }
      ],
      example: {
        prompt: '用教材的方法画出 y = |x^2 - 3x| 的图像。',
        working: [
          '先从 y = x^2 - 3x 开始。',
          '找出这条曲线位于 x 轴下方的部分。',
          '只把这部分向上翻到正半轴区域。'
        ],
        answer: '最终图像会保留原来在 x 轴上方的部分，同时把原来在 x 轴下方的那段弧线镜像翻到上方。'
      },
      diagram: {
        kind: 'modulus',
        expression: 'y = |2x - 6| + 1',
        a: 2,
        h: 3,
        k: 1,
        xDomain: [0, 6],
        yDomain: [0, 8],
        highlightPoint: { x: 3, y: 1, label: 'V' }
      },
      traps: [
        '把整张图都翻折，而不是只翻负输出部分。',
        '把 y = |f(x)| 和 y = f(|x|) 混为一谈。',
        '明明画草图更快，却硬先做代数。'
      ]
    });
  }

  if (id.startsWith('trig-recip') || id.startsWith('trig-graph-recip')) {
    return composeBaseLesson(point, {
      strapline: '教材强调：只要遇到 sec、cosec、cot 的计算或解方程，最好立刻改写成 cos、sin、tan 的形式。',
      textbookAnchor: '依据 Edexcel C3 Notes 的 reciprocal trig functions 部分改写。',
      sections: [
        {
          title: '倒数三角函数是什么意思',
          body: [
            'sec x = 1 / cos x，cosec x = 1 / sin x，cot x = 1 / tan x = cos x / sin x。',
            '这不只是定义，它还直接决定图像的渐近线 (asymptote) 在哪里，以及方程应该怎么解。'
          ]
        },
        {
          title: '考试里的标准处理',
          body: [
            '如果计算器没有 sec 或 cosec 按键，就先把方程转成 sin 或 cos 的形式。',
            '画图时先找分母等于 0 的位置，因为这些地方通常就是渐近线 (asymptote)。'
          ]
        }
      ],
      checklist: [
        '做题时优先把 sec、cosec、cot 改写成 sin、cos、tan。',
        '分母为 0 的位置先标成渐近线 (asymptote)。',
        '注意标准周期和给定区间。'
      ],
      traps: [
        '把 sec x 当成只是“换了名字的 cos x”。',
        '漏掉由 sin x = 0 或 cos x = 0 带来的渐近线。',
        '在弧度制 (radians) 题里用角度制 (degrees) 的直觉。'
      ]
    });
  }

  if (id.startsWith('trig-identities') || id.startsWith('trig-angle') || id.startsWith('trig-higher')) {
    return composeBaseLesson(point, {
      strapline: '三角恒等式 (trigonometric identities) 在教材里就是工具箱：double-angle、triple-angle、sum-to-product、product-to-sum 都要非常熟。',
      textbookAnchor: '依据 Edexcel C3 Notes 的 trigonometric identities 部分改写。',
      sections: [
        {
          title: '教材希望你的思路',
          body: [
            '不要一上来乱展开，先判断目标形式，再选最合适的恒等式。',
            '证明题 (proof) 一般只从一边开始，通常从左边 (LHS) 出发，一路变到右边。'
          ]
        },
        {
          title: '最常用的高价值恒等式',
          body: [
            'cos 2x 可以按需要改写成 cos^2 x - sin^2 x、1 - 2sin^2 x，或者 2cos^2 x - 1。',
            'sin P - sin Q 和 sin P + sin Q 在解方程时，常常要用 sum-to-product 化简。'
          ]
        }
      ],
      example: {
        prompt: '按教材思路化简 2sin x cos x。',
        working: [
          '先认出它正好是 double-angle（倍角）结构。',
          '立即应用 sin 2x = 2sin x cos x。'
        ],
        answer: '所以 2sin x cos x = sin 2x。'
      },
      traps: [
        '证明题同时从两边乱做。',
        '目标形式需要哪一种 double-angle，却选错了。',
        '忘记有些 sum-to-product 公式不在公式表里，需要自己记。'
      ]
    });
  }

  if (id.startsWith('trig-aux')) {
    return composeBaseLesson(point, {
      strapline: '辅助角法 (auxiliary angle method) 的目的，是把 a sin x + b cos x 压缩成一个平移后的单一波形，方便看振幅、最值和解方程。',
      textbookAnchor: '依据 Edexcel C3 Notes 的 R cos(x + a) / R sin(x + a) 部分改写。',
      sections: [
        {
          title: '压缩思路',
          body: [
            '先把式子匹配成 R sin(x + alpha) 或 R cos(x + alpha) 的形式。',
            'R 通常先由 R = sqrt(a^2 + b^2) 求出，再通过比较系数找到 alpha。'
          ]
        },
        {
          title: '为什么这样做很有用',
          body: [
            '一旦表达式变成单个 sin 或 cos 曲线，最大值、最小值会立刻变得清楚。',
            '原来混杂的三角表达式，也会变成标准三角方程，解起来更稳。'
          ]
        }
      ],
      example: {
        prompt: '把 12sin x - 5cos x 改写成教材里的压缩形式。',
        working: [
          'Set 12sin x - 5cos x = Rsin(x - alpha).',
          'Then Rcos alpha = 12 and Rsin alpha = 5.',
          'So R = sqrt(12^2 + 5^2) = 13.'
        ],
        answer: '所以 12sin x - 5cos x = 13sin(x - alpha)，并且 alpha 由 tan alpha = 5 / 12 求出。'
      },
      traps: [
        '选了和原式符号不一致的压缩形式。',
        '忘记规定 R 要取正。',
        '还没决定用 sin-form 还是 cos-form，就先乱比较系数。'
      ]
    });
  }

  if (id.startsWith('trig-standard') || id.startsWith('trig-equation') || id.startsWith('trig-interval')) {
    return composeBaseLesson(point, {
      strapline: 'The notes emphasise one principle: choose the best identity first, reduce the equation, then solve only within the required interval.',
      textbookAnchor: 'Based on Edexcel C3 Notes, solving trig equations pages.',
      sections: [
        {
          title: 'Best identity first',
          body: [
            'The notes explicitly say you must choose the best identity. That means reduce the equation before trying to solve it.',
            'Examples include turning sin 3x - sin 5x into a product, or replacing sec^2 x with tan^2 x + 1.'
          ]
        },
        {
          title: 'Interval discipline',
          body: [
            'After solving the reduced standard equation, keep only the answers in the stated range.',
            'Always write the final set in the interval asked for rather than all periodic solutions.'
          ]
        }
      ],
      traps: [
        'Solving before reducing the equation.',
        'Missing one branch in the interval.',
        'Using radian results in a degree interval, or the reverse.'
      ]
    });
  }

  if (id.startsWith('mod-exp') || id.startsWith('mod-log') || id.startsWith('mod-line') || id.startsWith('mod-long')) {
    return composeBaseLesson(point, {
      strapline: '教材把 ln x 看成 e^x 的反函数 (inverse function)，并且把这种反关系同时用于解方程和线性化 (linearisation) 建模。',
      textbookAnchor: '依据 Edexcel C3 Notes 的 exponentials and logarithms 章节改写。',
      sections: [
        {
          title: '反函数关系',
          body: [
            'y = ln x 的图像，是 y = e^x 关于 y = x 的对称反射。',
            '因此，解 e^(ax+b) = k 这类方程时要取自然对数 (natural log)；而解 ln(f(x)) = c 时，本质上是把两边指数化。'
          ]
        },
        {
          title: '建模里的理解方式',
          body: [
            '在增长/衰减模型里，指数项外面的常数往往控制极限值 (limiting value) 或整体平移。',
            '做线性化 (linearisation) 时，教材会把非线性模型改写成直线形式，再用 gradient（斜率）和 intercept（截距）反推出参数。'
          ],
          bullets: [
            '必须先把指数项单独隔离出来，再取对数。',
            '把线性化后的式子直接和 Y = mX + c 对比。',
            '最后答案要回到原变量和原单位。'
          ]
        }
      ],
      example: {
        prompt: '按教材方法求解 e^(2x + 3) = 5。',
        working: [
          'Take natural logs: ln(e^(2x + 3)) = ln 5.',
          'So 2x + 3 = ln 5.',
          'Hence x = (ln 5 - 3) / 2.'
        ],
        answer: '所以 x = (ln 5 - 3) / 2。'
      },
      diagram: {
        kind: 'line',
        expression: 'log y = log a + x log b',
        xDomain: [0, 4],
        yDomain: [0, 3],
        points: [
          { x: 1, y: 1.1, label: 'P' },
          { x: 3, y: 2.0, label: 'Q' }
        ],
        xLabel: 'x',
        yLabel: 'log y'
      },
      traps: [
        '指数项还没单独移出来，就先取对数。',
        '忘记 ln 和 e 本来就是互逆关系。',
        '在线性化图像中，把 gradient（斜率）和 intercept（截距）读错。'
      ]
    });
  }

  if (id.startsWith('calc-chain') || id.startsWith('calc-exp') || id.startsWith('calc-log') || id.startsWith('calc-trig-diff')) {
    return composeBaseLesson(point, {
      strapline: '链式法则 (chain rule) 的核心可以压缩成一句话：先对外层求导，再乘以内层的导数。',
      textbookAnchor: '依据 Edexcel C3 Notes 的 chain rule 与复合函数求导部分改写。',
      sections: [
        {
          title: '核心模式',
          body: [
            '可以先把里面那层临时看成 u，再对外层关于 u 求导，最后乘上 du/dx。',
            '教材对幂函数、指数函数、对数函数和复合三角函数，都是按这个逻辑处理。'
          ]
        },
        {
          title: '高频特例',
          body: [
            '若 y = e^(u)，则 dy/dx = e^(u) * du/dx。',
            '若 y = ln(u)，则 dy/dx = u\' / u。',
            '若 y = sin(u)，则 dy/dx = cos(u) * u\'.'
          ]
        }
      ],
      example: {
        prompt: '求 y = (5x^2 - 7)^9 的导数。',
        working: [
          'Let u = 5x^2 - 7.',
          'Then y = u^9, so dy/du = 9u^8.',
          'du/dx = 10x.'
        ],
        answer: '所以 dy/dx = 90x(5x^2 - 7)^8。'
      },
      traps: [
        '外层导数做对了，却漏乘内层导数。',
        '把 ln(u) 的导数误当成只有 1/u。',
        '三角函数求导时，用了角度制 (degrees) 而不是弧度制 (radians)。'
      ]
    });
  }

  if (id.startsWith('calc-product') || id.startsWith('calc-quotient')) {
    return composeBaseLesson(point, {
      strapline: '乘积法则 (product rule) 和商法则 (quotient rule) 在教材里是非常程序化的：先设 u、v，再代公式。',
      textbookAnchor: '依据 Edexcel C3 Notes 的 product rule 和 quotient rule 部分改写。',
      sections: [
        {
          title: '乘积法则',
          body: [
            '如果 y = uv，那么 dy/dx = u dv/dx + v du/dx。',
            '教材会先明确标出 u 和 v，再开始求导，这样更不容易漏项或乱顺序。'
          ]
        },
        {
          title: '商法则',
          body: [
            '如果 y = u / v，那么 dy/dx = (v du/dx - u dv/dx) / v^2。',
            '顺序不能错：先“分母乘分子的导数”，再减去“分子乘分母的导数”。'
          ]
        }
      ],
      traps: [
        'uv\' + vu\' 里漏掉其中一项。',
        '商法则分子顺序写反。',
        '最后的代数式没有整理干净。'
      ]
    });
  }

  if (id.startsWith('calc-stationary')) {
    return composeBaseLesson(point, {
      strapline: '驻点 (stationary point) 题在教材里分成两步：先求导，再令 dy/dx = 0，之后才谈坐标或分类。',
      textbookAnchor: '依据 Edexcel C3 Notes 的 differentiation applications 部分改写。',
      sections: [
        {
          title: '驻点方程怎么立',
          body: [
            '先把原函数认真求导。',
            '然后令 dy/dx = 0。驻点来自导数方程，不是来自 y = 0。'
          ]
        },
        {
          title: '解出 x 以后做什么',
          body: [
            '把 x 代回原函数，得到驻点坐标。',
            '如果题目要求分类，就用符号变化或二阶导数来判断极大/极小。'
          ]
        }
      ],
      example: {
        prompt: '对于 y = x^3 - 3x^2，求驻点对应的 x 值。',
        working: [
          'dy/dx = 3x^2 - 6x.',
          'Set 3x^2 - 6x = 0.',
          'Factorise: 3x(x - 2) = 0.'
        ],
        answer: '所以驻点出现在 x = 0 和 x = 2。'
      },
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
      },
      traps: [
        '把原函数设为 0，而不是把导数设为 0。',
        '只求出 x，没继续求坐标。',
        '分类时靠猜，不靠微积分判断。'
      ]
    });
  }

  if (id.startsWith('calc-tangent') || id.startsWith('par-curve') || id.startsWith('par-hidden')) {
    return composeBaseLesson(point, {
      strapline: '切线 (tangent) / 法线 (normal) 题在教材里是非常固定的流程：求导，代点求斜率，再取负倒数得到法线斜率，最后写直线方程。',
      textbookAnchor: '依据 Edexcel C3 Notes 中曲线几何题的固定流程改写。',
      sections: [
        {
          title: '切线步骤',
          body: [
            '先求导，得到一般斜率表达式。',
            '再把题目给的点代进去，求切线斜率。'
          ]
        },
        {
          title: '法线步骤',
          body: [
            '把切线斜率取负倒数，得到法线斜率。',
            '然后用点斜式 (point-slope form) 写出直线方程。'
          ]
        }
      ],
      traps: [
        '法线还在继续用切线斜率。',
        '点的坐标还没找清楚，就先写直线。',
        '题目要求 ax + by + c = 0，但最后没整理到这种形式。'
      ]
    });
  }

  if (id.startsWith('calc-pf') || id.startsWith('calc-af')) {
    return composeBaseLesson(point, {
      strapline: '代数分式 (algebraic fractions) 和部分分式 (partial fractions) 在教材里强调的是顺序：先因式分解，再选模板，再求常数，最后才积分。',
      textbookAnchor: '依据 Edexcel C3 Notes 的 algebraic fractions 与 partial fractions 部分改写。',
      sections: [
        {
          title: '代数分式基础',
          body: [
            '无论约分还是通分，分子分母都应该先完全因式分解。',
            '做加减法时，先找最低公分母 (lowest common denominator)，再展开。'
          ]
        },
        {
          title: '部分分式拆分',
          body: [
            '先看分母结构来决定模板。若是不同的一次因式，就各自配一个常数分子。',
            '只有拆分形式正确了，后面的比较系数或代值法才有意义。'
          ]
        }
      ],
      traps: [
        '还没因式分解就急着约分。',
        '部分分式模板选错。',
        '常数还没求出来，就先开始积分。'
      ]
    });
  }

  if (id.startsWith('calc-exact-trig') || id.startsWith('calc-reverse')) {
    return composeBaseLesson(point, {
      strapline: '积分题里，教材总是先简化再积分：要么先用恒等式，要么先识别“函数本身 + 它的导数”这种反链式结构。',
      textbookAnchor: '依据 Edexcel C3 Notes 的 exact trig integration 与 reverse-chain 风格内容改写。',
      sections: [
        {
          title: '反链式结构识别',
          body: [
            '如果你同时看到了 f(x) 和 f\'(x)，那这个积分很可能就是直接的 reverse chain（反链式）结构。',
            '它本质上就是链式法则 (chain rule) 在积分里的反向版本。'
          ]
        },
        {
          title: '三角积分为什么要先化简',
          body: [
            '当出现 sin^2 x、cos^2 x 这种幂次形式时，通常要先用恒等式改写。',
            '如果一个恒等式可以把题目变成标准积分，教材不会鼓励你硬算。'
          ]
        }
      ],
      traps: [
        '还没化简结构，就直接开始积分。',
        '漏掉隐藏的内层导数因子。',
        '用了一个让式子更复杂的三角恒等式。'
      ]
    });
  }

  if (id.startsWith('num-')) {
    return composeBaseLesson(point, {
      strapline: '数值法 (numerical methods) 在教材里分三件事：先证符号变化，再改写成可用的迭代式 (iteration)，最后证明精度。',
      textbookAnchor: '依据 Edexcel C3 Notes 的 numerical methods 章节改写。',
      sections: [
        {
          title: '如何定位根 (root)',
          body: [
            '草图可以帮助你大致判断，但正式论证靠的是“符号变化 + 连续性 (continuity)”。',
            '如果 f(a) 和 f(b) 异号，而且函数在区间内连续，那么在 [a, b] 中至少有一个根。'
          ]
        },
        {
          title: '迭代步骤',
          body: [
            '先把原方程改写成 x = g(x) 的形式。',
            '从题目给的初始值 (seed value) 出发，继续算 x2、x3、x4……直到结果稳定到要求精度。'
          ]
        },
        {
          title: '最后怎么证明精度',
          body: [
            '教材通常会在近似值附近再检验一个很短的小区间，并证明该区间内有符号变化。',
            '所以最后答案不只是“把迭代值四舍五入”，而是“经过证明、满足要求精度的根”。'
          ]
        }
      ],
      example: {
        prompt: '证明方程 x^3 - 8x - 7 = 0 的一个根位于 3 和 4 之间。',
        working: [
          'f(3) = 27 - 24 - 7 = -4.',
          'f(4) = 64 - 32 - 7 = 25.',
          'The signs are opposite.'
        ],
        answer: '因为函数在该区间连续，并且函数值由负变正，所以区间 [3, 4] 内存在一个根。'
      },
      traps: [
        '只写数值，不写异号论证。',
        '做了迭代，但最后没有按要求精度明确写根。',
        '讨论迭代是否可靠时，忘记收敛条件 (convergence condition)。'
      ]
    });
  }

  return composeBaseLesson(point, {
    strapline: `${point.description} 这里保留核心术语，但整体讲解采用中文。`,
    textbookAnchor: `按 Edexcel C3 Notes 的结构重写：${point.l2Topic}。`,
    sections: [
      {
        title: '这一部分在训练什么',
        body: [
          point.notes,
          '这个知识点最好理解成“可以重复执行的考试动作”，而不是一条孤立结论。'
        ]
      },
      {
        title: '题目里怎么用',
        body: [
          '先识别题目结构，再走最短、最稳的解题路线。',
          '最后一句话要和题目的原始要求精确对应。'
        ],
        bullets: point.tips
      }
    ],
    checklist: point.tips
  });
}
