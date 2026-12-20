import React, { useRef, useState } from 'react';
import { Calculator, Delete, GripHorizontal, X } from 'lucide-react';

interface CbtCalculatorProps {
  onClose: () => void;
}

type Op = '+' | '-' | '*' | '/' | null;

function formatNum(value: number): string {
  if (!Number.isFinite(value)) return 'Error';
  const rounded = parseFloat(value.toPrecision(12));
  const str = String(rounded);
  return str.length > 14 ? rounded.toExponential(6) : str;
}

function applyOp(left: number, right: number, op: Exclude<Op, null>): number {
  switch (op) {
    case '+':
      return left + right;
    case '-':
      return left - right;
    case '*':
      return left * right;
    case '/':
      return right === 0 ? NaN : left / right;
  }
}

function opSymbol(op: Op): string {
  if (op === '*') return '×';
  if (op === '/') return '÷';
  if (op === '-') return '−';
  return op ?? '';
}

export const CbtCalculator: React.FC<CbtCalculatorProps> = ({ onClose }) => {
  const [display, setDisplay] = useState('0');
  const [accumulator, setAccumulator] = useState<number | null>(null);
  const [pendingOp, setPendingOp] = useState<Op>(null);
  const [overwrite, setOverwrite] = useState(false);

  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);

  const clearAll = () => {
    setDisplay('0');
    setAccumulator(null);
    setPendingOp(null);
    setOverwrite(false);
  };

  const clearEntry = () => {
    setDisplay('0');
    setOverwrite(false);
  };

  const handleDigit = (digit: string) => {
    if (display === 'Error') {
      setDisplay(digit);
      setAccumulator(null);
      setPendingOp(null);
      setOverwrite(false);
      return;
    }
    if (overwrite || display === '0') {
      setDisplay(digit);
      setOverwrite(false);
    } else if (display.replace('-', '').length < 13) {
      setDisplay(display + digit);
    }
  };

  const handleDecimal = () => {
    if (display === 'Error' || overwrite) {
      setDisplay('0.');
      setOverwrite(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleBackspace = () => {
    if (display === 'Error' || overwrite) {
      setDisplay('0');
      setOverwrite(false);
      return;
    }
    const next = display.length <= 1 || (display.length === 2 && display.startsWith('-')) ? '0' : display.slice(0, -1);
    setDisplay(next);
  };

  const handleOperator = (nextOp: Exclude<Op, null>) => {
    if (display === 'Error') return;
    const current = parseFloat(display);
    if (accumulator !== null && pendingOp && !overwrite) {
      const result = applyOp(accumulator, current, pendingOp);
      if (!Number.isFinite(result)) {
        setDisplay('Error');
        setAccumulator(null);
        setPendingOp(null);
        setOverwrite(true);
        return;
      }
      setAccumulator(result);
      setDisplay(formatNum(result));
    } else {
      setAccumulator(current);
    }
    setPendingOp(nextOp);
    setOverwrite(true);
  };

  const handleEquals = () => {
    if (display === 'Error' || accumulator === null || !pendingOp) return;
    const current = parseFloat(display);
    const result = applyOp(accumulator, current, pendingOp);
    if (!Number.isFinite(result)) {
      setDisplay('Error');
      setAccumulator(null);
      setPendingOp(null);
      setOverwrite(true);
      return;
    }
    setDisplay(formatNum(result));
    setAccumulator(null);
    setPendingOp(null);
    setOverwrite(true);
  };

  const handleSqrt = () => {
    if (display === 'Error') return;
    const current = parseFloat(display);
    if (current < 0) {
      setDisplay('Error');
      setAccumulator(null);
      setPendingOp(null);
      setOverwrite(true);
      return;
    }
    setDisplay(formatNum(Math.sqrt(current)));
    setOverwrite(true);
  };

  const handlePercent = () => {
    if (display === 'Error') return;
    const current = parseFloat(display);
    const next = accumulator !== null ? (accumulator * current) / 100 : current / 100;
    setDisplay(formatNum(next));
    setOverwrite(true);
  };

  const handleSign = () => {
    if (display === 'Error' || display === '0') return;
    setDisplay(display.startsWith('-') ? display.slice(1) : `-${display}`);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const clampedX = Math.max(-window.innerWidth + 140, Math.min(20, dragRef.current.origX + dx));
    const clampedY = Math.max(-window.innerHeight + 160, Math.min(20, dragRef.current.origY + dy));
    setOffset({ x: clampedX, y: clampedY });
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const btnBase =
    'min-h-[42px] rounded-lg border text-sm font-mono font-semibold transition-colors cursor-pointer active:scale-[0.98] flex items-center justify-center select-none';
  const numBtn = `${btnBase} bg-white dark:bg-[#0D1017] border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800/80`;
  const fnBtn = `${btnBase} bg-slate-100 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700`;
  const opBtn = `${btnBase} bg-indigo-50 dark:bg-indigo-500/15 border-indigo-200 dark:border-indigo-500/30 text-indigo-800 dark:text-indigo-200 hover:bg-indigo-100 dark:hover:bg-indigo-500/25`;

  return (
    <div
      role="dialog"
      aria-label="JAMB CBT On-Screen Calculator"
      className="fixed bottom-20 sm:bottom-5 right-3 sm:right-5 z-40 w-[264px] sm:w-[276px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#11141C] shadow-xl overflow-hidden"
      style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
    >
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="px-3 py-2 bg-slate-900 dark:bg-[#090B10] text-white flex items-center justify-between gap-2 cursor-grab active:cursor-grabbing touch-none"
      >
        <div className="flex items-center gap-1.5 text-xs font-semibold">
          <Calculator className="w-3.5 h-3.5 text-indigo-300" />
          <span>CBT Calculator</span>
          <GripHorizontal className="w-3.5 h-3.5 text-slate-500 ml-0.5 hidden sm:inline" />
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close calculator"
          className="p-1 rounded hover:bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-3 space-y-2.5">
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B0E14] px-3 py-2 text-right">
          <p className="font-mono text-[11px] text-slate-400 min-h-[16px] tabular-nums truncate">
            {accumulator !== null && pendingOp ? `${formatNum(accumulator)} ${opSymbol(pendingOp)}` : ' '}
          </p>
          <p
            className="font-mono text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums truncate"
            data-testid="cbt-calc-display"
          >
            {display}
          </p>
        </div>

        <div className="grid grid-cols-4 gap-1.5">
          <button type="button" onClick={clearAll} className={`${fnBtn} text-rose-700 dark:text-rose-400`}>
            C
          </button>
          <button type="button" onClick={clearEntry} className={fnBtn}>
            CE
          </button>
          <button type="button" onClick={handleBackspace} aria-label="Backspace" className={fnBtn}>
            <Delete className="w-4 h-4" />
          </button>
          <button type="button" onClick={() => handleOperator('/')} className={opBtn}>
            ÷
          </button>

          <button type="button" onClick={() => handleDigit('7')} className={numBtn}>7</button>
          <button type="button" onClick={() => handleDigit('8')} className={numBtn}>8</button>
          <button type="button" onClick={() => handleDigit('9')} className={numBtn}>9</button>
          <button type="button" onClick={() => handleOperator('*')} className={opBtn}>×</button>

          <button type="button" onClick={() => handleDigit('4')} className={numBtn}>4</button>
          <button type="button" onClick={() => handleDigit('5')} className={numBtn}>5</button>
          <button type="button" onClick={() => handleDigit('6')} className={numBtn}>6</button>
          <button type="button" onClick={() => handleOperator('-')} className={opBtn}>−</button>

          <button type="button" onClick={() => handleDigit('1')} className={numBtn}>1</button>
          <button type="button" onClick={() => handleDigit('2')} className={numBtn}>2</button>
          <button type="button" onClick={() => handleDigit('3')} className={numBtn}>3</button>
          <button type="button" onClick={() => handleOperator('+')} className={opBtn}>+</button>

          <button type="button" onClick={handleSign} className={fnBtn}>±</button>
          <button type="button" onClick={() => handleDigit('0')} className={numBtn}>0</button>
          <button type="button" onClick={handleDecimal} className={numBtn}>.</button>
          <button
            type="button"
            onClick={handleEquals}
            className={`${btnBase} bg-indigo-700 hover:bg-indigo-600 border-indigo-700 text-white`}
          >
            =
          </button>

          <button type="button" onClick={handleSqrt} className={`${fnBtn} col-span-2 text-xs`}>
            √x
          </button>
          <button type="button" onClick={handlePercent} className={`${fnBtn} col-span-2 text-xs`}>
            %
          </button>
        </div>
      </div>
    </div>
  );
};
