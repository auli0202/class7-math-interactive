const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const EN_MAP: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

export function toBnDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

export function toEnDigits(input: string): string {
  return input.replace(/[০-৯]/g, (d) => EN_MAP[d] ?? d);
}

export function normalizeMathAnswer(val: string): string {
  return toEnDigits(val)
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/টাকা|মিটার|বর্গমিটার|বর্গসে\.মি\.|বর্গসেন্টিমিটার|লিটার|কেজি|গ্রাম|জন|টি|দিন|ঘণ্টা|সেকেন্ড|মিনিট|বছর|রান|কি\.মি\.|কি\.মি|cm|m|km|kg|g|tk|%/gi, '')
    .replace(/।/g, '')
    .replace(/−|–|—/g, '-')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/,/g, '')
    .trim();
}

export function checkNumericOrShortAnswer(
  userInput: string,
  correctAnswer?: string,
  acceptedAnswers?: string[],
  displayAnswer?: string
): boolean {
  const normUser = normalizeMathAnswer(userInput);
  if (!normUser) return false;

  const candidates = new Set<string>();
  if (correctAnswer) candidates.add(normalizeMathAnswer(correctAnswer));
  if (acceptedAnswers) {
    acceptedAnswers.forEach((a) => candidates.add(normalizeMathAnswer(a)));
  }
  if (displayAnswer && candidates.size === 0) {
    candidates.add(normalizeMathAnswer(displayAnswer));
  }

  if (candidates.has(normUser)) return true;

  // Numeric float tolerance check
  const userNum = Number(normUser);
  if (!Number.isNaN(userNum) && Number.isFinite(userNum)) {
    for (const c of candidates) {
      const cNum = Number(c);
      if (!Number.isNaN(cNum) && Math.abs(userNum - cNum) < 0.015) {
        return true;
      }
    }
  }
  return false;
}

export function stripLatexForSpeech(text: string): string {
  return text
    .replace(/\$\$([^$]+)\$\$/g, ' $1 ')
    .replace(/\$([^$]+)\$/g, ' $1 ')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1 ভাগ $2')
    .replace(/\\sqrt\{([^}]+)\}/g, 'বর্গমূল $1')
    .replace(/\\times/g, ' গুণ ')
    .replace(/\\div/g, ' ভাগ ')
    .replace(/\\angle/g, ' কোণ ')
    .replace(/\\triangle/g, ' ত্রিভুজ ')
    .replace(/\\parallel/g, ' সমান্তরাল ')
    .replace(/\\cong/g, ' সর্বসম ')
    .replace(/\\sim/g, ' সদৃশ ')
    .replace(/\^\\circ/g, ' ডিগ্রি')
    .replace(/[\\{}^_]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function speakBengali(text: string, onEnd?: () => void): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const cleaned = stripLatexForSpeech(text);
    const utter = new SpeechSynthesisUtterance(cleaned);
    utter.lang = 'bn-BD';
    utter.rate = 0.95;
    const voices = window.speechSynthesis.getVoices();
    const bnVoice = voices.find((v) => v.lang.startsWith('bn'));
    if (bnVoice) utter.voice = bnVoice;
    if (onEnd) {
      utter.onend = onEnd;
      utter.onerror = onEnd;
    }
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function safeEvalMath(expr: string): number | null {
  const cleaned = toEnDigits(expr)
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/\^/g, '**')
    .replace(/√\(([^)]+)\)/g, 'Math.sqrt($1)')
    .replace(/√(\d+(?:\.\d+)?)/g, 'Math.sqrt($1)')
    .replace(/π/g, 'Math.PI')
    .trim();
  if (!cleaned) return null;
  if (!/^[0-9+\-*/().,\sMathsqrtPI]+$/.test(cleaned)) return null;
  try {
    // eslint-disable-next-line no-new-func
    const res = Function(`"use strict"; return (${cleaned});`)();
    if (typeof res === 'number' && Number.isFinite(res)) return res;
    return null;
  } catch {
    return null;
  }
}
