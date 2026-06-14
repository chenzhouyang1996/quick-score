# Edexcel IAL P3 Knowledge Tree Prototype

Scope:
- `L1` uses the textbook chapter titles from `P3_1777958636962.pdf`.
- `L2` uses the textbook second-level section titles.
- `L3` is exam-driven and written to match how past-paper methods actually split.
- `Atomic node` is the unit that should appear as a single knowledge-tree node on the website.
- Some nodes are intentionally `non-plannable`: they stay in the tree for structure and dependency, but do not need their own study task if question support is weak.

## Textbook Spine

Horizontal view of the textbook spine:

| L1 | L2 | L3 | Atomic node | Notes |
| --- | --- | --- | --- | --- |
| Chapter 1 Algebraic Methods | 1.1 Arithmetic operations with algebraic fractions | Factorise-cancel-multiply discipline | Manipulate algebraic fractions cleanly | Structural prerequisite for later partial fractions |
| Chapter 1 Algebraic Methods | 1.2 Improper fractions | Decomposition form selection | Choose the partial-fractions template |  |
| Chapter 1 Algebraic Methods | 1.2 Improper fractions | Constant determination | Find partial-fractions constants |  |
| Chapter 1 Algebraic Methods | 1.2 Improper fractions | Integration after decomposition | Integrate after partial fractions |  |
| Chapter 2 Functions and Graphs | 2.1 The modulus function | Vertex extraction | Find modulus vertex |  |
| Chapter 2 Functions and Graphs | 2.1 The modulus function | Axis intercepts | Find modulus intercepts |  |
| Chapter 2 Functions and Graphs | 2.1 The modulus function | Output bound | State modulus range |  |
| Chapter 2 Functions and Graphs | 2.2 Functions and mappings | Restriction logic | State function domain restrictions |  |
| Chapter 2 Functions and Graphs | 2.2 Functions and mappings | Graph/shape reading | State function range from structure |  |
| Chapter 2 Functions and Graphs | 2.2 Functions and mappings | Algebraic simplification | Rewrite a function before using it |  |
| Chapter 2 Functions and Graphs | 2.3 Composite functions | Substitution into a function | Compute fg(x) / gf(x) |  |
| Chapter 2 Functions and Graphs | 2.4 Inverse functions | Algebraic reversal | Find f^-1(x) |  |
| Chapter 2 Functions and Graphs | 2.4 Inverse functions | Domain-range swap | Domain of f^-1 from range of f |  |
| Chapter 2 Functions and Graphs | 2.4 Inverse functions | Domain-range swap | Range of f^-1 from domain of f |  |
| Chapter 2 Functions and Graphs | 2.4 Inverse functions | Monotonicity via derivative | Use f'(x) to prove increasing/decreasing |  |
| Chapter 2 Functions and Graphs | 2.5 y = \|f(x)\| and y = f(\|x\|) | Graph transformation reading | Interpret y = \|f(x)\| |  |
| Chapter 2 Functions and Graphs | 2.5 y = \|f(x)\| and y = f(\|x\|) | Graph transformation reading | Interpret y = f(\|x\|) |  |
| Chapter 2 Functions and Graphs | 2.6 Combining transformations | Coordinate mapping | Map a point under a transformation |  |
| Chapter 2 Functions and Graphs | 2.7 Solving modulus problems | Modulus equation / inequality solving | Solve modulus equations and inequalities |  |
| Chapter 3 Trigonometric Functions | 3.1 Secant, cosecant and cotangent | Ratio conversion | Convert between trig ratios |  |
| Chapter 3 Trigonometric Functions | 3.2 Graphs of sec x, cosec x and cot x | Graph features and asymptotes | Sketch sec x, cosec x and cot x |  |
| Chapter 3 Trigonometric Functions | 3.3 Using sec x, cosec x and cot x | Equation and simplification use | Use sec, cosec and cot in equations |  |
| Chapter 3 Trigonometric Functions | 3.4 Trigonometric identities | Core identity control | Switch between equivalent trig identities |  |
| Chapter 3 Trigonometric Functions | 3.5 Inverse trigonometric functions | Differentiate with respect to the other variable | Differentiate through the hidden angle/variable |  |
| Chapter 3 Trigonometric Functions | 3.5 Inverse trigonometric functions | Trig clean-up after differentiation | Eliminate the hidden angle/variable |  |
| Chapter 4 Trigonometric Addition Formulae | 4.1 Addition formulae | Direct angle-sum expansion | Apply sin(A +/- B) and cos(A +/- B) |  |
| Chapter 4 Trigonometric Addition Formulae | 4.2 Using the angle addition formulae | Higher-angle transformation | Rewrite with higher-angle identities |  |
| Chapter 4 Trigonometric Addition Formulae | 4.3 Double-angle formulae | Angle transformation | Rewrite with double-angle identities |  |
| Chapter 4 Trigonometric Addition Formulae | 4.4 Solving trigonometric equations | Equation reduction | Reduce a trig equation into solvable form |  |
| Chapter 4 Trigonometric Addition Formulae | 4.4 Solving trigonometric equations | Standard solution extraction | Solve a standard trig equation |  |
| Chapter 4 Trigonometric Addition Formulae | 4.4 Solving trigonometric equations | Interval control | Filter solutions by interval |  |
| Chapter 4 Trigonometric Addition Formulae | 4.5 Simplifying a cos x +/- b sin x | Auxiliary-angle method | Convert a sin x + b cos x into one wave |  |
| Chapter 4 Trigonometric Addition Formulae | 4.6 Proving trigonometric identities | Proof structure | Sequence a full trig proof |  |
| Chapter 5 Exponentials and Logarithms | 5.1 Exponential functions | Basic exponential structure | Read and manipulate basic exponential forms |  |
| Chapter 5 Exponentials and Logarithms | 5.2 y = e^(ax+b) + c | Transform and asymptote reading | Interpret y = e^(ax+b) + c |  |
| Chapter 5 Exponentials and Logarithms | 5.2 y = e^(ax+b) + c | Long-run behaviour | Interpret limiting value / asymptote |  |
| Chapter 5 Exponentials and Logarithms | 5.3 Natural logarithms | Log solving and rearrangement | Use ln to solve exponential equations |  |
| Chapter 5 Exponentials and Logarithms | 5.4 Logarithms and non-linear data | Log transformation | Convert a nonlinear model into a line |  |
| Chapter 5 Exponentials and Logarithms | 5.4 Logarithms and non-linear data | Parameter extraction from a line | Recover model constants from gradient/intercept |  |
| Chapter 5 Exponentials and Logarithms | 5.5 Exponential modelling | Initial-condition fitting | Find a model constant from starting data |  |
| Chapter 5 Exponentials and Logarithms | 5.5 Exponential modelling | Rate fitting | Find the growth/decay constant |  |
| Chapter 5 Exponentials and Logarithms | 5.5 Exponential modelling | Forward evaluation | Use the model to predict a value |  |
| Chapter 5 Exponentials and Logarithms | 5.5 Exponential modelling | Inverse-time solving | Solve for time from model output |  |
| Chapter 5 Exponentials and Logarithms | 5.5 Exponential modelling | Context and units control | Keep units and context consistent |  |
| Chapter 6 Differentiation | 6.1 Differentiating sin x and cos x | Base trig derivatives | Differentiate sin x and cos x directly |  |
| Chapter 6 Differentiation | 6.2 Differentiating exponentials and logarithms | Exponential differentiation | Differentiate e^(f(x)) forms |  |
| Chapter 6 Differentiation | 6.2 Differentiating exponentials and logarithms | Logarithmic differentiation form | Differentiate ln(f(x)) forms |  |
| Chapter 6 Differentiation | 6.3 The chain rule | Chain rule | Differentiate a composite function |  |
| Chapter 6 Differentiation | 6.4 The product rule | Product rule | Differentiate a product |  |
| Chapter 6 Differentiation | 6.5 The quotient rule | Quotient rule | Differentiate a quotient |  |
| Chapter 6 Differentiation | 6.6 Differentiating trigonometric functions | Trigonometric differentiation | Differentiate trig expressions |  |
| Chapter 6 Differentiation | 6.6 Differentiating trigonometric functions | Component differentiation | Find dx/dt and dy/dt |  |
| Chapter 6 Differentiation | 6.6 Differentiating trigonometric functions | Ratio method | Use dy/dx = (dy/dt)/(dx/dt) |  |
| Chapter 6 Differentiation | 6.3-6.6 Differentiation methods in exam applications | Critical-equation setup | Form and solve f'(x) = 0 |  |
| Chapter 6 Differentiation | 6.3-6.6 Differentiation methods in exam applications | Coordinate recovery | Recover stationary-point coordinates |  |
| Chapter 6 Differentiation | 6.3-6.6 Differentiation methods in exam applications | Classification logic | Classify a stationary point |  |
| Chapter 6 Differentiation | 6.3-6.6 Differentiation methods in exam applications | Gradient extraction | Find tangent gradient at a point |  |
| Chapter 6 Differentiation | 6.3-6.6 Differentiation methods in exam applications | Perpendicular-gradient rule | Convert tangent gradient to normal gradient |  |
| Chapter 6 Differentiation | 6.3-6.6 Differentiation methods in exam applications | Equation of line | Form tangent/normal equation |  |
| Chapter 6 Differentiation | 6.3-6.6 Differentiation methods in exam applications | Tangent/normal follow-up | Build tangent/normal equations from implicit or parametric derivatives |  |
| Chapter 6 Differentiation | 6.3-6.6 Differentiation methods in exam applications | Re-intersection logic | Find where tangent/normal meets the curve again |  |
| Chapter 7 Integration | 7.1 Integrating standard functions | Power rule | Integrate algebraic powers |  |
| Chapter 7 Integration | 7.1 Integrating standard functions | Definite evaluation | Evaluate a definite integral exactly |  |
| Chapter 7 Integration | 7.2 Integrating f'(x)/f(x) | Direct over-f recognition | Integrate f'(x)/f(x) directly |  |
| Chapter 7 Integration | 7.3 Using trigonometric identities | Algebraic rewriting before integration | Rewrite an integrand before integrating |  |
| Chapter 7 Integration | 7.3 Using trigonometric identities | Identity-led integration | Use a trig identity before integrating exactly |  |
| Chapter 7 Integration | 7.4 Reverse chain rule | Reverse chain rule | Recognise reverse chain structure |  |
| Chapter 7 Integration | 7.4 Reverse chain rule | Reverse product-pattern recognition | Notice derivative-pattern products |  |
| Chapter 8 Numerical Methods | 8.1 Locating roots | Endpoint testing | Evaluate endpoints for a root interval |  |
| Chapter 8 Numerical Methods | 8.1 Locating roots | Existence justification | Justify a root in an interval |  |
| Chapter 8 Numerical Methods | 8.2 Fixed point iteration | Rearrangement to iterative form | Rearrange into a fixed-point formula |  |
| Chapter 8 Numerical Methods | 8.2 Fixed point iteration | Iterative computation | Compute successive iterates |  |
| Chapter 8 Numerical Methods | 8.2 Fixed point iteration | Root extraction from iteration | State the root from the iteration |  |

## Dependency Notes

Strong prerequisite chains that the website should enforce:
- `Manipulate algebraic fractions cleanly` -> `Choose the partial-fractions template` -> `Find partial-fractions constants` -> `Integrate after partial fractions`
- `Convert between trig ratios` -> `Switch between equivalent trig identities` -> `Rewrite with double-angle identities` -> `Reduce a trig equation into solvable form`
- `Read and manipulate basic exponential forms` -> `Use ln to solve exponential equations` -> `Find the growth/decay constant` -> `Solve for time from model output`
- `Differentiate sin x and cos x directly` + `Differentiate a composite function` -> `Differentiate trig expressions`
- `Integrate algebraic powers` + `Differentiate ln(f(x)) forms` -> `Integrate f'(x)/f(x) directly` -> `Recognise reverse chain structure`

## Current Website Sync Target

The website knowledge tree should now reflect:
- textbook chapter order
- textbook second-level section labels
- exam-driven atomic nodes underneath each section
- structural nodes kept visible even when `non-plannable`

## Scoring Dimensions

Current retained dimensions for each atomic knowledge point:
- `Difficulty`: intrinsic difficulty of the method itself
- `Study Time`: relative time cost to become exam-usable on this node
- `Connectivity`: how much this node unlocks or supports other nodes
- `Avg Marks`: rough recent-paper average marks tied to this method family
- `Frequency`: rough appearance frequency across recent P3 papers
- `ROI`: current website formula
  - `ROI = (Avg Marks * Frequency * Connectivity) / (Difficulty * Study Time)`
- `Plannable`: whether this node should appear as a standalone study task in the plan

Note:
- these values are now sourced from the same data used by the website
- `Study Time` here is still a relative score, not literal clock hours
- literal task duration on the website is handled separately by `estimatedMinutes`

## Atomic Knowledge Scoring Table

| L1 | L2 | L3 | Atomic Node | Difficulty | Study Time | Connectivity | Avg Marks | Frequency | ROI | Plannable |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Chapter 1 Algebraic Methods | 1.1 Arithmetic operations with algebraic fractions | Factorise-cancel-multiply discipline | Manipulate algebraic fractions cleanly | 4 | 3 | 7 | 2 | 5 | 5.83 | No |
| Chapter 1 Algebraic Methods | 1.2 Improper fractions | Decomposition form selection | Choose the partial-fractions template | 6 | 6 | 8 | 3 | 7 | 4.67 | Yes |
| Chapter 1 Algebraic Methods | 1.2 Improper fractions | Constant determination | Find partial-fractions constants | 6 | 6 | 7 | 3 | 7 | 4.08 | Yes |
| Chapter 1 Algebraic Methods | 1.2 Improper fractions | Integration after decomposition | Integrate after partial fractions | 7 | 7 | 8 | 5 | 7 | 5.71 | Yes |
| Chapter 2 Functions and Graphs | 2.1 The modulus function | Vertex extraction | Find modulus vertex | 3 | 2 | 5 | 2 | 7 | 11.67 | Yes |
| Chapter 2 Functions and Graphs | 2.1 The modulus function | Axis intercepts | Find modulus intercepts | 3 | 2 | 5 | 2 | 6 | 10.00 | Yes |
| Chapter 2 Functions and Graphs | 2.1 The modulus function | Output bound | State modulus range | 3 | 2 | 6 | 1 | 6 | 6.00 | No |
| Chapter 2 Functions and Graphs | 2.2 Functions and mappings | Restriction logic | State function domain restrictions | 4 | 3 | 7 | 1.5 | 7 | 6.12 | No |
| Chapter 2 Functions and Graphs | 2.2 Functions and mappings | Graph/shape reading | State function range from structure | 5 | 4 | 8 | 2 | 7 | 5.60 | No |
| Chapter 2 Functions and Graphs | 2.2 Functions and mappings | Algebraic simplification | Rewrite a function before using it | 4 | 4 | 8 | 3 | 7 | 10.50 | No |
| Chapter 2 Functions and Graphs | 2.3 Composite functions | Substitution into a function | Compute fg(x) / gf(x) | 3 | 2 | 6 | 2 | 8 | 16.00 | Yes |
| Chapter 2 Functions and Graphs | 2.4 Inverse functions | Algebraic reversal | Find f^-1(x) | 4 | 4 | 8 | 3 | 8 | 12.00 | Yes |
| Chapter 2 Functions and Graphs | 2.4 Inverse functions | Domain-range swap | Domain of f^-1 from range of f | 5 | 4 | 8 | 2 | 6 | 4.80 | Yes |
| Chapter 2 Functions and Graphs | 2.4 Inverse functions | Domain-range swap | Range of f^-1 from domain of f | 5 | 4 | 7 | 2 | 5 | 3.50 | No |
| Chapter 2 Functions and Graphs | 2.4 Inverse functions | Monotonicity via derivative | Use f'(x) to prove increasing/decreasing | 5 | 5 | 8 | 3 | 5 | 4.80 | No |
| Chapter 2 Functions and Graphs | 2.5 y = \|f(x)\| and y = f(\|x\|) | Graph transformation reading | Interpret y = \|f(x)\| | 4 | 3 | 6 | 2 | 4 | 4.00 | No |
| Chapter 2 Functions and Graphs | 2.5 y = \|f(x)\| and y = f(\|x\|) | Graph transformation reading | Interpret y = f(\|x\|) | 4 | 3 | 6 | 2 | 4 | 4.00 | No |
| Chapter 2 Functions and Graphs | 2.6 Combining transformations | Coordinate mapping | Map a point under a transformation | 4 | 3 | 6 | 2 | 4 | 4.00 | No |
| Chapter 2 Functions and Graphs | 2.7 Solving modulus problems | Modulus equation / inequality solving | Solve modulus equations and inequalities | 5 | 4 | 7 | 4 | 6 | 8.40 | Yes |
| Chapter 3 Trigonometric Functions | 3.1 Secant, cosecant and cotangent | Ratio conversion | Convert between trig ratios | 4 | 3 | 9 | 2 | 9 | 13.50 | No |
| Chapter 3 Trigonometric Functions | 3.2 Graphs of sec x, cosec x and cot x | Graph features and asymptotes | Sketch sec x, cosec x and cot x | 5 | 4 | 7 | 2 | 5 | 3.50 | No |
| Chapter 3 Trigonometric Functions | 3.3 Using sec x, cosec x and cot x | Equation and simplification use | Use sec, cosec and cot in equations | 5 | 4 | 8 | 2 | 6 | 4.80 | No |
| Chapter 3 Trigonometric Functions | 3.4 Trigonometric identities | Core identity control | Switch between equivalent trig identities | 5 | 4 | 9 | 2 | 8 | 7.20 | No |
| Chapter 3 Trigonometric Functions | 3.5 Inverse trigonometric functions | Differentiate with respect to the other variable | Differentiate through the hidden angle/variable | 7 | 6 | 8 | 3 | 7 | 4.00 | Yes |
| Chapter 3 Trigonometric Functions | 3.5 Inverse trigonometric functions | Trig clean-up after differentiation | Eliminate the hidden angle/variable | 7 | 6 | 8 | 3 | 7 | 4.00 | Yes |
| Chapter 4 Trigonometric Addition Formulae | 4.1 Addition formulae | Direct angle-sum expansion | Apply sin(A +/- B) and cos(A +/- B) | 6 | 5 | 8 | 2 | 6 | 3.20 | No |
| Chapter 4 Trigonometric Addition Formulae | 4.2 Using the angle addition formulae | Higher-angle transformation | Rewrite with higher-angle identities | 7 | 6 | 8 | 3 | 5 | 2.86 | Yes |
| Chapter 4 Trigonometric Addition Formulae | 4.3 Double-angle formulae | Angle transformation | Rewrite with double-angle identities | 6 | 5 | 9 | 3 | 9 | 8.10 | Yes |
| Chapter 4 Trigonometric Addition Formulae | 4.4 Solving trigonometric equations | Standard solution extraction | Solve a standard trig equation | 5 | 4 | 7 | 3 | 8 | 8.40 | Yes |
| Chapter 4 Trigonometric Addition Formulae | 4.4 Solving trigonometric equations | Equation reduction | Reduce a trig equation into solvable form | 7 | 6 | 8 | 4 | 9 | 6.86 | Yes |
| Chapter 4 Trigonometric Addition Formulae | 4.4 Solving trigonometric equations | Interval control | Filter solutions by interval | 5 | 4 | 6 | 2 | 9 | 5.40 | Yes |
| Chapter 4 Trigonometric Addition Formulae | 4.5 Simplifying a cos x +/- b sin x | Auxiliary-angle method | Convert a sin x + b cos x into one wave | 6 | 5 | 8 | 3 | 7 | 5.60 | Yes |
| Chapter 4 Trigonometric Addition Formulae | 4.6 Proving trigonometric identities | Proof structure | Sequence a full trig proof | 7 | 6 | 9 | 5 | 8 | 8.57 | No |
| Chapter 5 Exponentials and Logarithms | 5.1 Exponential functions | Basic exponential structure | Read and manipulate basic exponential forms | 4 | 3 | 7 | 2 | 7 | 8.17 | No |
| Chapter 5 Exponentials and Logarithms | 5.2 y = e^(ax+b) + c | Transform and asymptote reading | Interpret y = e^(ax+b) + c | 5 | 4 | 6 | 2 | 5 | 3.00 | No |
| Chapter 5 Exponentials and Logarithms | 5.2 y = e^(ax+b) + c | Long-run behaviour | Interpret limiting value / asymptote | 5 | 4 | 6 | 2 | 5 | 3.00 | No |
| Chapter 5 Exponentials and Logarithms | 5.3 Natural logarithms | Log solving and rearrangement | Use ln to solve exponential equations | 5 | 4 | 8 | 2 | 8 | 6.40 | No |
| Chapter 5 Exponentials and Logarithms | 5.4 Logarithms and non-linear data | Log transformation | Convert a nonlinear model into a line | 5 | 4 | 7 | 3 | 8 | 8.40 | Yes |
| Chapter 5 Exponentials and Logarithms | 5.4 Logarithms and non-linear data | Parameter extraction from a line | Recover model constants from gradient/intercept | 5 | 4 | 7 | 4 | 8 | 11.20 | Yes |
| Chapter 5 Exponentials and Logarithms | 5.4-5.5 Model interpretation | Context and units control | Keep units and context consistent | 3 | 2 | 6 | 1 | 8 | 8.00 | No |
| Chapter 5 Exponentials and Logarithms | 5.5 Exponential modelling | Initial-condition fitting | Find a model constant from starting data | 3 | 2 | 6 | 2 | 10 | 20.00 | Yes |
| Chapter 5 Exponentials and Logarithms | 5.5 Exponential modelling | Rate fitting | Find the growth/decay constant | 5 | 4 | 7 | 3 | 10 | 10.50 | Yes |
| Chapter 5 Exponentials and Logarithms | 5.5 Exponential modelling | Forward evaluation | Use the model to predict a value | 3 | 2 | 6 | 2 | 10 | 20.00 | Yes |
| Chapter 5 Exponentials and Logarithms | 5.5 Exponential modelling | Inverse-time solving | Solve for time from model output | 5 | 4 | 7 | 3 | 9 | 9.45 | Yes |
| Chapter 6 Differentiation | 6.1 Differentiating sin x and cos x | Base trig derivatives | Differentiate sin x and cos x directly | 4 | 3 | 8 | 2 | 8 | 10.67 | No |
| Chapter 6 Differentiation | 6.2 Differentiating exponentials and logarithms | Exponential differentiation | Differentiate e^(f(x)) forms | 5 | 4 | 9 | 3 | 9 | 12.15 | Yes |
| Chapter 6 Differentiation | 6.2 Differentiating exponentials and logarithms | Logarithmic differentiation form | Differentiate ln(f(x)) forms | 6 | 5 | 9 | 3 | 8 | 7.20 | Yes |
| Chapter 6 Differentiation | 6.3 The chain rule | Chain rule | Differentiate a composite function | 5 | 4 | 9 | 2 | 10 | 9.00 | Yes |
| Chapter 6 Differentiation | 6.4 The product rule | Product rule | Differentiate a product | 4 | 3 | 8 | 2 | 9 | 12.00 | Yes |
| Chapter 6 Differentiation | 6.5 The quotient rule | Quotient rule | Differentiate a quotient | 5 | 4 | 8 | 2 | 7 | 5.60 | No |
| Chapter 6 Differentiation | 6.6 Differentiating trigonometric functions | Trigonometric differentiation | Differentiate trig expressions | 6 | 5 | 9 | 3 | 8 | 7.20 | No |
| Chapter 6 Differentiation | 6.6 Differentiating trigonometric functions | Component differentiation | Find dx/dt and dy/dt | 6 | 5 | 8 | 2 | 6 | 3.20 | No |
| Chapter 6 Differentiation | 6.6 Differentiating trigonometric functions | Ratio method | Use dy/dx = (dy/dt)/(dx/dt) | 6 | 5 | 8 | 2 | 6 | 3.20 | No |
| Chapter 6 Differentiation | 6.3-6.6 Differentiation methods in exam applications | Critical-equation setup | Form and solve f'(x) = 0 | 5 | 5 | 8 | 4 | 8 | 10.24 | Yes |
| Chapter 6 Differentiation | 6.3-6.6 Differentiation methods in exam applications | Coordinate recovery | Recover stationary-point coordinates | 4 | 4 | 7 | 2 | 7 | 6.12 | Yes |
| Chapter 6 Differentiation | 6.3-6.6 Differentiation methods in exam applications | Classification logic | Classify a stationary point | 5 | 4 | 7 | 2 | 5 | 3.50 | No |
| Chapter 6 Differentiation | 6.3-6.6 Differentiation methods in exam applications | Gradient extraction | Find tangent gradient at a point | 4 | 3 | 7 | 2 | 8 | 9.33 | Yes |
| Chapter 6 Differentiation | 6.3-6.6 Differentiation methods in exam applications | Perpendicular-gradient rule | Convert tangent gradient to normal gradient | 3 | 2 | 6 | 1 | 8 | 8.00 | Yes |
| Chapter 6 Differentiation | 6.3-6.6 Differentiation methods in exam applications | Equation of line | Form tangent/normal equation | 4 | 3 | 7 | 2 | 8 | 9.33 | Yes |
| Chapter 6 Differentiation | 6.3-6.6 Differentiation methods in exam applications | Tangent/normal follow-up | Build tangent/normal equations from implicit or parametric derivatives | 7 | 6 | 8 | 4 | 6 | 4.57 | Yes |
| Chapter 6 Differentiation | 6.3-6.6 Differentiation methods in exam applications | Re-intersection logic | Find where tangent/normal meets the curve again | 7 | 6 | 8 | 5 | 5 | 4.76 | No |
| Chapter 7 Integration | 7.1 Integrating standard functions | Power rule | Integrate algebraic powers | 3 | 2 | 7 | 2 | 9 | 21.00 | No |
| Chapter 7 Integration | 7.1 Integrating standard functions | Definite evaluation | Evaluate a definite integral exactly | 4 | 3 | 7 | 2 | 8 | 9.33 | No |
| Chapter 7 Integration | 7.2 Integrating f'(x)/f(x) | Direct over-f recognition | Integrate f'(x)/f(x) directly | 6 | 5 | 9 | 3 | 7 | 6.30 | No |
| Chapter 7 Integration | 7.3 Using trigonometric identities | Algebraic rewriting before integration | Rewrite an integrand before integrating | 5 | 4 | 8 | 3 | 8 | 9.60 | No |
| Chapter 7 Integration | 7.3 Using trigonometric identities | Identity-led integration | Use a trig identity before integrating exactly | 7 | 6 | 8 | 4 | 6 | 4.57 | Yes |
| Chapter 7 Integration | 7.4 Reverse chain rule | Reverse chain rule | Recognise reverse chain structure | 7 | 6 | 10 | 4 | 8 | 7.62 | Yes |
| Chapter 7 Integration | 7.4 Reverse chain rule | Reverse product-pattern recognition | Notice derivative-pattern products | 7 | 6 | 9 | 4 | 7 | 6.00 | No |
| Chapter 8 Numerical Methods | 8.1 Locating roots | Endpoint testing | Evaluate endpoints for a root interval | 3 | 2 | 5 | 1 | 7 | 5.83 | Yes |
| Chapter 8 Numerical Methods | 8.1 Locating roots | Existence justification | Justify a root in an interval | 4 | 3 | 6 | 1 | 7 | 3.50 | Yes |
| Chapter 8 Numerical Methods | 8.2 Fixed point iteration | Rearrangement to iterative form | Rearrange into a fixed-point formula | 6 | 5 | 7 | 1.5 | 7 | 2.45 | Yes |
| Chapter 8 Numerical Methods | 8.2 Fixed point iteration | Iterative computation | Compute successive iterates | 4 | 3 | 6 | 1.5 | 8 | 6.00 | Yes |
| Chapter 8 Numerical Methods | 8.2 Fixed point iteration | Root extraction from iteration | State the root from the iteration | 5 | 4 | 7 | 3 | 8 | 8.40 | Yes |
