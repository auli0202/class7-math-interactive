import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
  block?: boolean;
}

function renderLatex(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(latex.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return latex;
  }
}

function renderRichPlainText(str: string, keyPrefix: string): React.ReactNode[] {
  // Convert **bold** markdown markers cleanly into <strong> elements
  const boldRegex = /\*\*([^*]+)\*\*/g;
  const out: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let idx = 0;
  while ((m = boldRegex.exec(str)) !== null) {
    if (m.index > last) {
      out.push(<React.Fragment key={`${keyPrefix}-t${idx++}`}>{str.slice(last, m.index)}</React.Fragment>);
    }
    out.push(
      <strong key={`${keyPrefix}-b${idx++}`} className="font-bold text-ink">
        {m[1]}
      </strong>
    );
    last = boldRegex.lastIndex;
  }
  if (last < str.length) {
    out.push(<React.Fragment key={`${keyPrefix}-t${idx++}`}>{str.slice(last)}</React.Fragment>);
  }
  return out;
}

export const MathBlock: React.FC<{ latex: string; className?: string }> = ({ latex, className = '' }) => {
  const html = useMemo(() => renderLatex(latex, true), [latex]);
  return <div className={`overflow-x-auto ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
};

export const MathText: React.FC<MathTextProps> = ({ text, className = '', block = false }) => {
  const parts = useMemo(() => {
    if (!text) return [];
    const tokens: Array<{ type: 'text' | 'inline' | 'display'; value: string }> = [];
    const regex = /(\$\$[\s\S]*?\$\$|\$[^$\n]+\$)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        tokens.push({ type: 'text', value: text.slice(lastIndex, match.index) });
      }
      const raw = match[0];
      if (raw.startsWith('$$') && raw.endsWith('$$')) {
        tokens.push({ type: 'display', value: raw.slice(2, -2) });
      } else {
        tokens.push({ type: 'inline', value: raw.slice(1, -1) });
      }
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < text.length) {
      tokens.push({ type: 'text', value: text.slice(lastIndex) });
    }
    return tokens;
  }, [text]);

  if (block) {
    return (
      <div className={className}>
        {parts.map((p, i) => {
          if (p.type === 'display') {
            return (
              <div
                key={i}
                className="my-2 overflow-x-auto"
                dangerouslySetInnerHTML={{ __html: renderLatex(p.value, true) }}
              />
            );
          }
          if (p.type === 'inline') {
            return (
              <span
                key={i}
                className="inline-block px-0.5 align-middle"
                dangerouslySetInnerHTML={{ __html: renderLatex(p.value, false) }}
              />
            );
          }
          return (
            <span key={i} className="whitespace-pre-line">
              {renderRichPlainText(p.value, `b${i}`)}
            </span>
          );
        })}
      </div>
    );
  }

  return (
    <span className={className}>
      {parts.map((p, i) => {
        if (p.type === 'display') {
          return (
            <span
              key={i}
              className="block my-2 overflow-x-auto"
              dangerouslySetInnerHTML={{ __html: renderLatex(p.value, true) }}
            />
          );
        }
        if (p.type === 'inline') {
          return (
            <span
              key={i}
              className="inline-block px-0.5"
              dangerouslySetInnerHTML={{ __html: renderLatex(p.value, false) }}
            />
          );
        }
        return (
          <React.Fragment key={i}>
            {renderRichPlainText(p.value, `i${i}`)}
          </React.Fragment>
        );
      })}
    </span>
  );
};
