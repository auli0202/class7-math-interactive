import React, { useEffect, useRef, useState } from 'react';
import { Calculator, PenTool, X, Trash2, Download, Eraser } from 'lucide-react';
import { safeEvalMath, toBnDigits } from '../utils/bn';

export const FloatingTools: React.FC<{ compactHidden?: boolean }> = ({ compactHidden = false }) => {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'calc' | 'pad'>('calc');

  // Calculator state
  const [expr, setExpr] = useState('√144 + 25 * 2');
  const calcResult = safeEvalMath(expr);

  // Canvas scratchpad state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [drawing, setDrawing] = useState(false);
  const [color, setColor] = useState('#0F766E');
  const [erasing, setErasing] = useState(false);

  useEffect(() => {
    if (open && mode === 'pad' && canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx && canvasRef.current.dataset.init !== '1') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvasRef.current.width, canvasRef.current.height);
        canvasRef.current.dataset.init = '1';
      }
    }
  }, [open, mode]);

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = canvasRef.current!;
    const rect = c.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * c.width,
      y: ((e.clientY - rect.top) / rect.height) * c.height,
    };
  };

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = erasing ? '#FFFFFF' : color;
    ctx.lineWidth = erasing ? 18 : 3;
    ctx.lineCap = 'round';
    setDrawing(true);
  };

  const moveDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const clearPad = () => {
    const c = canvasRef.current;
    const ctx = c?.getContext('2d');
    if (!c || !ctx) return;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, c.width, c.height);
  };

  const savePad = () => {
    const c = canvasRef.current;
    if (!c) return;
    const a = document.createElement('a');
    a.download = 'gonit7-rough-work.png';
    a.href = c.toDataURL('image/png');
    a.click();
  };

  return (
    <div
      className={`fixed bottom-[3.4rem] right-2.5 lg:bottom-5 lg:right-5 z-40 transition-all duration-200 no-print lg:opacity-100 lg:pointer-events-auto lg:translate-y-0 ${
        compactHidden && !open ? 'opacity-0 pointer-events-none translate-y-4' : 'opacity-100 translate-y-0'
      }`}
    >
      {open && (
        <div className="mb-3 w-[calc(100vw-2rem)] max-w-[360px] rounded-3xl border-2 border-[var(--ink-primary)] bg-[var(--paper-surface)] shadow-[5px_5px_0px_var(--ink-primary)] overflow-hidden dark:border-teal-400">
          <div className="flex items-center justify-between bg-slate-900 px-4 py-3 text-white dark:bg-teal-700">
            <div className="flex gap-1.5">
              <button
                onClick={() => setMode('calc')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer ${
                  mode === 'calc' ? 'bg-white text-slate-900' : 'text-white/80 hover:text-white'
                }`}
              >
                <Calculator className="h-3.5 w-3.5" /> ক্যালকুলেটর
              </button>
              <button
                onClick={() => setMode('pad')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer ${
                  mode === 'pad' ? 'bg-white text-slate-900' : 'text-white/80 hover:text-white'
                }`}
              >
                <PenTool className="h-3.5 w-3.5" /> রাফ খাতা
              </button>
            </div>
            <button onClick={() => setOpen(false)} className="rounded-lg p-1 hover:bg-white/15 cursor-pointer">
              <X className="h-4 w-4" />
            </button>
          </div>

          {mode === 'calc' && (
            <div className="p-4 space-y-3">
              <input
                type="text"
                value={expr}
                onChange={(e) => setExpr(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 font-mono text-base outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800"
                placeholder="যেমন: (১২+৮)×৫"
              />
              <div className="rounded-xl bg-teal-50 px-4 py-3 text-right dark:bg-teal-950/40">
                <div className="text-[11px] text-teal-700 dark:text-teal-300">ফলাফল</div>
                <div className="text-2xl font-extrabold text-teal-900 dark:text-white">
                  {calcResult !== null ? toBnDigits(Number(calcResult.toFixed(6))) : '—'}
                </div>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {['7', '8', '9', '+', '(', '4', '5', '6', '-', ')', '1', '2', '3', '×', '^2', '0', '.', '÷', '√(', 'C'].map((k) => (
                  <button
                    key={k}
                    onClick={() => (k === 'C' ? setExpr('') : setExpr((prev) => prev + k))}
                    className={`rounded-xl py-2 text-sm font-bold cursor-pointer ${
                      k === 'C'
                        ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300'
                        : 'bg-slate-100 text-slate-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100'
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>
          )}

          {mode === 'pad' && (
            <div className="p-3 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  {['#0F766E', '#4F46E5', '#E11D48', '#0F172A'].map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        setColor(c);
                        setErasing(false);
                      }}
                      className={`h-6 w-6 rounded-full border-2 cursor-pointer ${
                        color === c && !erasing ? 'border-amber-400 scale-110' : 'border-white'
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                  <button
                    onClick={() => setErasing((v) => !v)}
                    className={`rounded-lg p-1.5 text-xs cursor-pointer ${
                      erasing ? 'bg-amber-200 text-amber-900' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                    title="রাবার / ইরেজার"
                  >
                    <Eraser className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="flex gap-1">
                  <button onClick={clearPad} className="rounded-lg bg-slate-100 p-1.5 text-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer" title="মুছে ফেলো">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                  <button onClick={savePad} className="rounded-lg bg-teal-600 p-1.5 text-white cursor-pointer" title="ছবি সেভ করো">
                    <Download className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <canvas
                ref={canvasRef}
                width={340}
                height={230}
                className="w-full rounded-xl border border-slate-300 touch-none cursor-crosshair bg-white"
                onPointerDown={startDraw}
                onPointerMove={moveDraw}
                onPointerUp={() => setDrawing(false)}
                onPointerLeave={() => setDrawing(false)}
              />
            </div>
          )}
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        className="ml-auto flex h-11 w-11 sm:h-auto sm:w-auto items-center justify-center gap-2 rounded-full border-2 border-[#141e30] bg-[#b83a14] p-0 sm:px-5 sm:py-3 text-xs sm:text-sm font-extrabold text-white shadow-[3px_3px_0px_#141e30] hover:-translate-y-0.5 transition cursor-pointer dark:border-amber-300 dark:bg-amber-400 dark:text-slate-950 dark:shadow-[3px_3px_0px_#fbbf24]"
        aria-label="টুলস ও রাফ খাতা"
        title="টুলস ও রাফ খাতা"
      >
        <Calculator className="h-4.5 w-4.5 sm:h-4 sm:w-4" />
        <span className="hidden sm:inline">টুলস ও রাফ খাতা</span>
      </button>
    </div>
  );
};
