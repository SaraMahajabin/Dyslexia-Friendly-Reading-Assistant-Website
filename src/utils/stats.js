/**
 * Computes WCAG 2.1 contrast ratio between two hex colors (#RRGGBB).
 */
function relativeLuminance(hex) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const toLinear = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function computeContrastRatio(bgHex, textHex) {
  const l1 = relativeLuminance(bgHex);
  const l2 = relativeLuminance(textHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  const ratio = (lighter + 0.05) / (darker + 0.05);
  return {
    ratio: Number(ratio.toFixed(1)),
    grade: ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : 'Low',
  };
}

/**
 * Lightweight English syllable-dot formatter for words >= 5 ASCII letters.
 */
export function formatWordWithSyllables(word) {
  const match = word.match(/^([^A-Za-z]*)([A-Za-z]+)([^A-Za-z]*)$/);
  if (!match) return word;
  const [, prefix, core, suffix] = match;
  if (core.length < 5) return word;
  const chunks = core.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy](?=[^aeiouy]))?/gi);
  if (!chunks || chunks.length <= 1) return word;
  const joined = chunks.join('');
  const remainder = core.slice(joined.length);
  const syllables = remainder
    ? [...chunks.slice(0, -1), chunks[chunks.length - 1] + remainder]
    : chunks;
  return `${prefix}${syllables.join('·')}${suffix}`;
}

/**
 * Log-gamma via Lanczos approximation for Student's t-distribution CDF.
 */
function logGamma(z) {
  const g = 7;
  const p = [
    0.9999999999998099, 676.5203681218851, -1259.1392167224028,
    771.3234287776531, -176.6150291621406, 12.507343278686905,
    -0.13857109526572012, 9.984369578019572e-6, 1.5056327351493116e-7,
  ];
  if (z < 0.5) {
    return Math.log(Math.PI) - Math.log(Math.sin(Math.PI * z)) - logGamma(1 - z);
  }
  const shifted = z - 1;
  let x = p[0];
  for (let i = 1; i < g + 2; i++) {
    x += p[i] / (shifted + i);
  }
  const t = shifted + g + 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (shifted + 0.5) * Math.log(t) - t + Math.log(x);
}

function betacf(a, b, x) {
  const maxIter = 100;
  const eps = 3e-7;
  const qab = a + b;
  const qap = a + 1;
  const qam = a - 1;
  let c = 1;
  let d = 1 - (qab * x) / qap;
  if (Math.abs(d) < 1e-30) d = 1e-30;
  d = 1 / d;
  let h = d;
  for (let m = 1; m <= maxIter; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < 1e-30) d = 1e-30;
    c = 1 + aa / c;
    if (Math.abs(c) < 1e-30) c = 1e-30;
    d = 1 / d;
    h *= d * c;
    aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < 1e-30) d = 1e-30;
    c = 1 + aa / c;
    if (Math.abs(c) < 1e-30) c = 1e-30;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < eps) break;
  }
  return h;
}

function betai(a, b, x) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bt = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  if (x < (a + 1) / (a + b + 2)) {
    return (bt * betacf(a, b, x)) / a;
  }
  return 1 - (bt * betacf(b, a, 1 - x)) / b;
}

function twoTailedPFromT(tAbs, df) {
  if (df < 1) return 1;
  const x = df / (df + tAbs * tAbs);
  return Math.min(1, Math.max(0, betai(df / 2, 0.5, x)));
}

/**
 * Computes aggregate metrics and a paired t-test (assistedWpm - standardWpm).
 */
export function computeStudyStats(logs) {
  const n = logs.length;
  if (n === 0) return null;

  const avg = (arr) => Math.round(arr.reduce((s, v) => s + v, 0) / n);
  const meanStdWpm = avg(logs.map((l) => l.standardWpm));
  const meanAstWpm = avg(logs.map((l) => l.assistedWpm));
  const meanStdAcc = avg(logs.map((l) => l.standardAcc));
  const meanAstAcc = avg(logs.map((l) => l.assistedAcc));
  const meanSus = Number((logs.reduce((s, l) => s + l.susScore, 0) / n).toFixed(1));

  let tStat = null;
  let pValue = null;
  let meanDiff = null;

  if (n >= 2) {
    const diffs = logs.map((l) => l.assistedWpm - l.standardWpm);
    meanDiff = diffs.reduce((s, v) => s + v, 0) / n;
    const variance = diffs.reduce((s, v) => s + (v - meanDiff) ** 2, 0) / (n - 1);
    const sd = Math.sqrt(variance);
    if (sd > 0) {
      tStat = meanDiff / (sd / Math.sqrt(n));
      pValue = twoTailedPFromT(Math.abs(tStat), n - 1);
    } else if (meanDiff === 0) {
      tStat = 0;
      pValue = 1;
    }
  }

  return {
    n,
    meanStdWpm,
    meanAstWpm,
    meanStdAcc,
    meanAstAcc,
    meanSus,
    meanDiff: meanDiff !== null ? Number(meanDiff.toFixed(1)) : null,
    tStat: tStat !== null ? Number(tStat.toFixed(2)) : null,
    pValue,
    significant: pValue !== null && pValue < 0.05 && meanDiff > 0,
  };
}
