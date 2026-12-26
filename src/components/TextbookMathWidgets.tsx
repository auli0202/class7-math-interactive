import React from 'react';
import type { MathVisualSpec } from '../data/types';

/** Renders NCTB textbook-style prime factorization ladder (e.g., 2 | 3136 / 2 | 1568 / ... / 7). */
export const PrimeFactorLadder: React.FC<{
  spec: Extract<MathVisualSpec, { type: 'prime-ladder' }>;
}> = ({ spec }) => (
  <div className="my-2 inline-block align-top rounded border border-ink/30 bg-[var(--paper-surface)] px-4 py-2.5">
    {spec.titleBn && (
      <div className="mb-1.5 text-center text-xs font-extrabold text-ink-2">{spec.titleBn}</div>
    )}
    <table className="border-collapse font-mono text-[16px] font-bold text-ink tabular-nums">
      <tbody>
        {spec.steps.map((st, idx) => (
          <tr key={idx}>
            <td className="pr-2.5 py-0.5 text-right border-r-[1.8px] border-ink">{st.divisor}</td>
            <td className="pl-2.5 pr-2 py-0.5 text-left border-b-[1.5px] border-ink">{st.value}</td>
          </tr>
        ))}
        <tr>
          <td className="pr-2.5 pt-0.5" />
          <td className="pl-2.5 pt-0.5 text-left font-extrabold">{spec.finalValue}</td>
        </tr>
      </tbody>
    </table>
  </div>
);

/** Renders NCTB textbook-style square root long-division bracket (e.g., 23 04 | 48). */
export const SqrtDivisionBracket: React.FC<{
  spec: Extract<MathVisualSpec, { type: 'sqrt-division' }>;
}> = ({ spec }) => (
  <div className="my-2 inline-block max-w-full overflow-x-auto align-top rounded border border-ink/30 bg-[var(--paper-surface)] px-4 py-3">
    {spec.titleBn && (
      <div className="mb-1.5 text-xs font-extrabold text-ink-2">{spec.titleBn}</div>
    )}
    <table className="border-collapse font-mono text-[16px] font-bold text-ink tabular-nums leading-snug">
      <tbody>
        <tr>
          <td className="pr-2.5 py-0.5 text-right align-bottom" />
          <td className="px-2.5 py-0.5 text-left border-r-[1.8px] border-ink whitespace-nowrap">
            {spec.dividendGroups}
          </td>
          <td className="pl-2.5 py-0.5 text-left font-extrabold text-ink whitespace-nowrap">
            {spec.quotient}
          </td>
        </tr>
        {spec.rows.map((r, idx) => (
          <tr key={idx}>
            <td
              className={`pr-2 py-0.5 text-right whitespace-nowrap ${
                r.divisor ? 'border-r-[1.8px] border-ink' : ''
              }`}
            >
              {r.divisor || ''}
            </td>
            <td
              colSpan={2}
              className={`py-0.5 text-left whitespace-nowrap ${
                r.underline ? 'border-b-[1.5px] border-ink' : ''
              }`}
              style={{ paddingLeft: `${0.65 + (r.indent ?? 0) * 0.65}rem` }}
            >
              {r.value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    {spec.noteBn && (
      <div className="mt-1.5 text-xs font-semibold text-ink-2">{spec.noteBn}</div>
    )}
  </div>
);

export const MathVisualRenderer: React.FC<{
  visual?: MathVisualSpec;
  visuals?: MathVisualSpec[];
}> = ({ visual, visuals }) => {
  const list = visuals && visuals.length > 0 ? visuals : visual ? [visual] : [];
  if (list.length === 0) return null;
  return (
    <div className="my-2 flex flex-wrap items-start gap-4">
      {list.map((v, i) =>
        v.type === 'prime-ladder' ? (
          <PrimeFactorLadder key={i} spec={v} />
        ) : (
          <SqrtDivisionBracket key={i} spec={v} />
        )
      )}
    </div>
  );
};
