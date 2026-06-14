import { cn } from '@/lib/utils';

function escapeHtml(text: string) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function replaceSuperscripts(text: string) {
  let output = text;
  const pattern = /([A-Za-z0-9)\]])\^(-?\d+|[A-Za-z]+|\([^()]+\))/g;

  while (pattern.test(output)) {
    output = output.replace(pattern, (_, base: string, exponent: string) => {
      const cleanExponent = exponent.startsWith('(') && exponent.endsWith(')')
        ? exponent.slice(1, -1)
        : exponent;
      return `${base}<sup>${cleanExponent}</sup>`;
    });
  }

  return output;
}

function makeFraction(numerator: string, denominator: string) {
  return `<span class="math-frac"><span class="math-frac__top">${numerator.trim()}</span><span class="math-frac__bottom">${denominator.trim()}</span></span>`;
}

function replaceFractions(text: string) {
  let output = text;

  const fractionPatterns: Array<[RegExp, (match: string, a: string, b: string) => string]> = [
    [/\(([^()]+)\)\s*\/\s*\(([^()]+)\)/g, (_, a, b) => makeFraction(a, b)],
    [/\(([^()]+)\)\s*\/\s*([A-Za-z0-9πθαβ]+)/g, (_, a, b) => makeFraction(a, b)],
    [/([A-Za-z0-9πθαβ]+)\s*\/\s*\(([^()]+)\)/g, (_, a, b) => makeFraction(a, b)],
    [/([A-Za-z0-9πθαβ]+)\s*\/\s*([A-Za-z0-9πθαβ]+)/g, (_, a, b) => makeFraction(a, b)]
  ];

  fractionPatterns.forEach(([pattern, formatter]) => {
    output = output.replace(pattern, formatter);
  });

  return output;
}

function replaceCommonMath(text: string) {
  return text
    .replace(/\bint\b/g, '∫')
    .replace(/\btheta\b/g, 'θ')
    .replace(/\balpha\b/g, 'α')
    .replace(/\bbeta\b/g, 'β')
    .replace(/\bpi\b/g, 'π')
    .replace(/\bdeg\b/g, '°')
    .replace(/\bin R\b/g, '∈ R')
    .replace(/<=/g, '≤')
    .replace(/>=/g, '≥')
    .replace(/!=/g, '≠')
    .replace(/->/g, '→')
    .replace(/\bsqrt\(([^()]+)\)/g, '√($1)');
}

export function formatMathText(text: string) {
  let html = escapeHtml(text);
  html = replaceCommonMath(html);
  html = replaceFractions(html);
  html = replaceSuperscripts(html);
  return html;
}

export function MathText({ text, className }: { text: string; className?: string }) {
  return (
    <span
      className={cn('math-text', className)}
      dangerouslySetInnerHTML={{ __html: formatMathText(text) }}
    />
  );
}
