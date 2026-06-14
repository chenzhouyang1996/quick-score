import type { QuestionDiagram as QuestionDiagramType } from '@/types';
import { MathText } from '@/components/MathText';

function AxisGrid({
  children,
  xTicks,
  yTicks
}: {
  children: React.ReactNode;
  xTicks: number[];
  yTicks: number[];
}) {
  return (
    <svg viewBox="0 0 320 220" className="w-full h-auto">
      <rect x="0" y="0" width="320" height="220" rx="18" fill="#0F0F15" />
      {xTicks.map((tick) => (
        <line key={`x-${tick}`} x1={tick} y1="24" x2={tick} y2="196" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      ))}
      {yTicks.map((tick) => (
        <line key={`y-${tick}`} x1="32" y1={tick} x2="296" y2={tick} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      ))}
      {children}
    </svg>
  );
}

function buildTicks(min: number, max: number, length: number, offset: number) {
  const values: number[] = [];
  for (let i = min; i <= max; i += 1) {
    const ratio = (i - min) / Math.max(max - min, 1);
    values.push(offset + ratio * length);
  }
  return values;
}

function createMapper(xDomain: [number, number], yDomain: [number, number]) {
  const left = 32;
  const top = 24;
  const width = 264;
  const height = 172;

  return {
    x: (value: number) => left + ((value - xDomain[0]) / Math.max(xDomain[1] - xDomain[0], 1)) * width,
    y: (value: number) => top + height - ((value - yDomain[0]) / Math.max(yDomain[1] - yDomain[0], 1)) * height,
    left,
    top,
    width,
    height
  };
}

function samplePath(diagram: QuestionDiagramType, map: ReturnType<typeof createMapper>) {
  const [xMin, xMax] = diagram.xDomain;
  const steps = 60;
  const coords: string[] = [];

  for (let i = 0; i <= steps; i += 1) {
    const x = xMin + ((xMax - xMin) * i) / steps;
    let y = 0;

    if (diagram.kind === 'modulus') {
      y = diagram.a * Math.abs(x - diagram.h) + diagram.k;
    } else if (diagram.kind === 'line') {
      const pointA = diagram.points?.[0];
      const pointB = diagram.points?.[1];
      if (!pointA || !pointB) continue;
      const slope = (pointB.y - pointA.y) / Math.max(pointB.x - pointA.x, 1e-6);
      y = pointA.y + slope * (x - pointA.x);
    } else {
      y = diagram.a * x ** 3 + diagram.b * x ** 2 + diagram.c * x + diagram.d;
    }

    coords.push(`${i === 0 ? 'M' : 'L'} ${map.x(x).toFixed(2)} ${map.y(y).toFixed(2)}`);
  }

  return coords.join(' ');
}

function renderPoints(
  points: { x: number; y: number; label?: string }[] | undefined,
  map: ReturnType<typeof createMapper>
) {
  if (!points?.length) return null;

  return points.map((point) => (
    <g key={`${point.x}-${point.y}-${point.label || ''}`}>
      <circle cx={map.x(point.x)} cy={map.y(point.y)} r="4.5" fill="#00FF88" />
      {point.label && (
        <text x={map.x(point.x) + 8} y={map.y(point.y) - 8} fill="#F4F1E8" fontSize="11">
          {point.label}
        </text>
      )}
    </g>
  ));
}

export function QuestionDiagram({ diagram }: { diagram: QuestionDiagramType }) {
  const map = createMapper(diagram.xDomain, diagram.yDomain);
  const xAxisY = map.y(0);
  const yAxisX = map.x(0);
  const xTicks = buildTicks(diagram.xDomain[0], diagram.xDomain[1], map.width, map.left);
  const yTicks = buildTicks(diagram.yDomain[0], diagram.yDomain[1], map.height, map.top);

  return (
    <div className="rounded-2xl border border-[#232330] bg-[#101017] p-4 mb-6">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="text-[11px] uppercase tracking-[0.14em] text-[#8A8A9A]">Diagram</span>
        <MathText text={diagram.expression} className="text-sm text-[#D6D6DE]" />
      </div>

      <AxisGrid xTicks={xTicks} yTicks={yTicks}>
        <line x1={map.left} y1={xAxisY} x2={map.left + map.width} y2={xAxisY} stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
        <line x1={yAxisX} y1={map.top} x2={yAxisX} y2={map.top + map.height} stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
        <path d={samplePath(diagram, map)} fill="none" stroke="#69A4FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {diagram.kind === 'modulus' && renderPoints(diagram.highlightPoint ? [diagram.highlightPoint] : undefined, map)}
        {diagram.kind === 'line' && renderPoints(diagram.points, map)}
        {diagram.kind === 'cubic' && renderPoints(diagram.highlightPoints, map)}
        <text x={map.left + map.width - 8} y={xAxisY - 6} fill="#8A8A9A" fontSize="10">x</text>
        <text x={yAxisX + 6} y={map.top + 12} fill="#8A8A9A" fontSize="10">y</text>
        {diagram.kind === 'line' && diagram.xLabel && (
          <text x={map.left + map.width - 32} y={map.top + map.height - 10} fill="#FFB800" fontSize="10">
            {diagram.xLabel}
          </text>
        )}
        {diagram.kind === 'line' && diagram.yLabel && (
          <text x={map.left + 10} y={map.top + 14} fill="#FFB800" fontSize="10">
            {diagram.yLabel}
          </text>
        )}
      </AxisGrid>
    </div>
  );
}
