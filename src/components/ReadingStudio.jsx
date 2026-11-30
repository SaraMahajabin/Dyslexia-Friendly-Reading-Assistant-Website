import { useEffect, useMemo, useRef, useState } from 'react';
import {
  FileUp,
  Play,
  Pause,
  Square,
  RotateCcw,
  Eye,
  Volume2,
  Sparkles,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
} from 'lucide-react';
import {
  FONT_OPTIONS,
  OVERLAY_OPTIONS,
  PRESET_PROFILES,
  SAMPLE_TEXTS,
} from '../data/courseContent';
import { extractTextFromPdf } from '../utils/pdfExtractor';
import { computeContrastRatio, formatWordWithSyllables } from '../utils/stats';

const STORAGE_KEY = 'dyslexease_settings_v1';

const DEFAULT_SETTINGS = PRESET_PROFILES.balanced;

function formatBionicWord(word) {
  if (word.length <= 2) {
    return { bold: word, rest: '' };
  }
  const splitIndex = Math.ceil(word.length * 0.45);
  return {
    bold: word.slice(0, splitIndex),
    rest: word.slice(splitIndex),
  };
}

export default function ReadingStudio() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [rawText, setRawText] = useState(SAMPLE_TEXTS.hci.content);
  const [inputOpen, setInputOpen] = useState(false);
  const [controlsOpen, setControlsOpen] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');
  const [activeWordIndex, setActiveWordIndex] = useState(-1);
  const [activeParaIndex, setActiveParaIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [rulerY, setRulerY] = useState(80);
  const [voices, setVoices] = useState(() =>
    'speechSynthesis' in window ? window.speechSynthesis.getVoices() || [] : []
  );
  const [voiceMode, setVoiceMode] = useState('auto'); // 'auto' | 'bn' | 'en' | `voice:<voiceURI>`
  const [ttsNotice, setTtsNotice] = useState('');

  const readerRef = useRef(null);
  const fallbackTimerRef = useRef(null);
  const speechRunIdRef = useRef(0);
  const wordRefs = useRef({});

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }, [settings]);

  const stopSpeech = () => {
    speechRunIdRef.current += 1;
    if (fallbackTimerRef.current) {
      clearInterval(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const refreshVoices = () => {
    if (!('speechSynthesis' in window)) return;
    const list = window.speechSynthesis.getVoices() || [];
    setVoices(list);
  };

  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
    return () => {
      if (fallbackTimerRef.current) {
        clearInterval(fallbackTimerRef.current);
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.onvoiceschanged = null;
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const paragraphs = useMemo(() => {
    return rawText
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);
  }, [rawText]);

  // Flatten tokens with character offsets for SpeechSynthesis boundary sync
  const { paragraphTokens, flatWords } = useMemo(() => {
    const pTokens = [];
    const flat = [];
    let globalIdx = 0;
    let charCursor = 0;

    paragraphs.forEach((para, pIdx) => {
      const words = para.split(/\s+/).filter(Boolean);
      const tokens = words.map((w) => {
        const token = {
          word: w,
          globalIdx,
          paraIdx: pIdx,
          charStart: charCursor,
        };
        flat.push(token);
        charCursor += w.length + 1;
        globalIdx += 1;
        return token;
      });
      pTokens.push(tokens);
    });

    return { paragraphTokens: pTokens, flatWords: flat };
  }, [paragraphs]);

  const currentFont =
    FONT_OPTIONS.find((f) => f.id === settings.font) || FONT_OPTIONS[0];
  const currentOverlay =
    OVERLAY_OPTIONS.find((o) => o.id === settings.overlay) || OVERLAY_OPTIONS[0];
  const contrastInfo = computeContrastRatio(currentOverlay.bg, currentOverlay.text);

  const banglaVoices = useMemo(() => {
    return voices
      .filter(
        (v) =>
          v.lang.toLowerCase().startsWith('bn') ||
          /bengali|bangla|বাংলা/i.test(v.name)
      )
      .sort((a, b) => {
        const aBd = a.lang.toLowerCase() === 'bn-bd' ? 0 : 1;
        const bBd = b.lang.toLowerCase() === 'bn-bd' ? 0 : 1;
        return aBd - bBd;
      });
  }, [voices]);

  const englishVoices = useMemo(() => {
    return voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  }, [voices]);

  const hasBanglaText = useMemo(() => /[\u0980-\u09FF]/.test(rawText), [rawText]);

  const pickVoiceForLang = (langType) => {
    if (voiceMode.startsWith('voice:')) {
      const targetUri = voiceMode.slice(6);
      const exact = voices.find((v) => v.voiceURI === targetUri);
      if (exact) return exact;
    }
    if (langType === 'bn') {
      return (
        banglaVoices.find((v) => v.lang.toLowerCase() === 'bn-bd') ||
        banglaVoices[0] ||
        null
      );
    }
    return (
      englishVoices.find((v) => v.lang.toLowerCase() === 'en-us') ||
      englishVoices[0] ||
      null
    );
  };

  const buildSpeechSegments = (slice) => {
    if (voiceMode === 'bn') {
      return [{ langType: 'bn', tokens: slice }];
    }
    if (voiceMode === 'en' || voiceMode.startsWith('voice:')) {
      const langType =
        voiceMode.startsWith('voice:') &&
        banglaVoices.some((v) => `voice:${v.voiceURI}` === voiceMode)
          ? 'bn'
          : 'en';
      return [{ langType, tokens: slice }];
    }

    // Auto mode: group adjacent words by script (Bangla vs English) so bilingual text speaks naturally
    const segments = [];
    slice.forEach((token) => {
      const tokenLang = /[\u0980-\u09FF]/.test(token.word) ? 'bn' : 'en';
      const last = segments[segments.length - 1];
      if (!last || last.langType !== tokenLang) {
        segments.push({ langType: tokenLang, tokens: [token] });
      } else {
        last.tokens.push(token);
      }
    });
    return segments;
  };

  const startSpeechFrom = (startIndex = 0) => {
    if (!('speechSynthesis' in window) || flatWords.length === 0) return;

    stopSpeech();
    setTtsNotice('');

    const runId = speechRunIdRef.current;
    const slice = flatWords.slice(startIndex);
    const segments = buildSpeechSegments(slice);

    if (segments.some((s) => s.langType === 'bn') && banglaVoices.length === 0) {
      setTtsNotice(
        'No Bangla TTS voice detected in this browser. Open in Microsoft Edge (Nabanita/Pradeep Bangla), Chrome with Google বাংলা, or install Bengali (Bangladesh) speech in Windows Settings.'
      );
    }

    setIsSpeaking(true);

    const speakSegmentAt = (segIndex) => {
      if (speechRunIdRef.current !== runId) return;
      if (segIndex >= segments.length) {
        stopSpeech();
        setActiveWordIndex(-1);
        return;
      }

      const seg = segments[segIndex];
      const spokenText = seg.tokens.map((t) => t.word).join(' ');
      const utterance = new SpeechSynthesisUtterance(spokenText);
      utterance.rate = settings.ttsRate;

      const chosenVoice = pickVoiceForLang(seg.langType);
      if (chosenVoice) {
        utterance.voice = chosenVoice;
        utterance.lang = chosenVoice.lang;
      } else {
        utterance.lang = seg.langType === 'bn' ? 'bn-BD' : 'en-US';
      }

      let boundaryFired = false;
      const segOffsets = [];
      let offset = 0;
      seg.tokens.forEach((item) => {
        segOffsets.push({ ...item, relOffset: offset });
        offset += item.word.length + 1;
      });

      utterance.onboundary = (event) => {
        if (speechRunIdRef.current !== runId) return;
        if (event.name === 'word' || typeof event.charIndex === 'number') {
          boundaryFired = true;
          if (fallbackTimerRef.current) {
            clearInterval(fallbackTimerRef.current);
            fallbackTimerRef.current = null;
          }
          let matched = segOffsets[0];
          for (let i = 0; i < segOffsets.length; i++) {
            if (segOffsets[i].relOffset <= event.charIndex) {
              matched = segOffsets[i];
            } else {
              break;
            }
          }
          if (matched) {
            setActiveWordIndex(matched.globalIdx);
            setActiveParaIndex(matched.paraIdx);
          }
        }
      };

      utterance.onend = () => {
        if (speechRunIdRef.current !== runId) return;
        if (fallbackTimerRef.current) {
          clearInterval(fallbackTimerRef.current);
          fallbackTimerRef.current = null;
        }
        speakSegmentAt(segIndex + 1);
      };

      utterance.onerror = () => {
        if (speechRunIdRef.current !== runId) return;
        stopSpeech();
      };

      setActiveWordIndex(seg.tokens[0].globalIdx);
      setActiveParaIndex(seg.tokens[0].paraIdx);

      if (fallbackTimerRef.current) {
        clearInterval(fallbackTimerRef.current);
      }
      let localCursor = 0;
      const msPerWord = Math.round(370 / settings.ttsRate);
      fallbackTimerRef.current = setInterval(() => {
        if (boundaryFired || speechRunIdRef.current !== runId) return;
        localCursor += 1;
        if (localCursor >= seg.tokens.length) {
          clearInterval(fallbackTimerRef.current);
          fallbackTimerRef.current = null;
          return;
        }
        setActiveWordIndex(seg.tokens[localCursor].globalIdx);
        setActiveParaIndex(seg.tokens[localCursor].paraIdx);
      }, msPerWord);

      window.speechSynthesis.speak(utterance);
    };

    speakSegmentAt(0);
  };

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stopSpeech();
    } else {
      const startAt = activeWordIndex >= 0 ? activeWordIndex : 0;
      startSpeechFrom(startAt);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    stopSpeech();

    try {
      if (file.name.toLowerCase().endsWith('.pdf')) {
        setUploadStatus('Extracting text from PDF...');
        const result = await extractTextFromPdf(file);
        if (!result.text) {
          setUploadStatus('No selectable text found in this PDF (it may be scanned images).');
          return;
        }
        setRawText(result.text);
        setActiveWordIndex(-1);
        setUploadStatus(
          `Loaded "${file.name}" (${result.extractedPages} of ${result.totalPages} pages extracted).`
        );
      } else {
        const text = await file.text();
        setRawText(text);
        setActiveWordIndex(-1);
        setUploadStatus(`Loaded "${file.name}".`);
      }
    } catch (err) {
      setUploadStatus(`Could not read file: ${err.message}`);
    }
  };

  useEffect(() => {
    if (isSpeaking && activeWordIndex >= 0 && wordRefs.current[activeWordIndex]) {
      wordRefs.current[activeWordIndex].scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  }, [activeWordIndex, isSpeaking]);

  const handlePointerRulerMove = (clientY) => {
    if (!settings.ruler || !readerRef.current) return;
    const rect = readerRef.current.getBoundingClientRect();
    setRulerY(Math.max(12, Math.min(rect.height - 48, clientY - rect.top - 22)));
  };

  const updateSetting = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const wordCount = flatWords.length;
  const estMinutes = Math.max(1, Math.ceil(wordCount / 160));
  const progressPct =
    activeWordIndex >= 0 && wordCount > 0
      ? Math.round(((activeWordIndex + 1) / wordCount) * 100)
      : 0;

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-3 py-4 sm:gap-6 sm:px-6 sm:py-6 lg:grid-cols-[320px_1fr] xl:grid-cols-[340px_1fr]">
      {/* MOBILE / TABLET COLLAPSIBLE CONTROLS TRIGGER */}
      <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/90 px-4 py-3 lg:hidden">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-400 sm:text-sm">
          <SlidersHorizontal className="h-4 w-4" />
          <span>Reading Controls</span>
        </div>
        <button
          type="button"
          onClick={() => setControlsOpen((v) => !v)}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700"
        >
          {controlsOpen ? 'Hide Controls' : 'Customize'}
          {controlsOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
      </div>

      {/* LEFT SIDEBAR: ACCESSIBILITY CONTROLS */}
      <aside
        className={`${
          controlsOpen ? 'block' : 'hidden'
        } h-fit rounded-2xl border border-slate-800 bg-slate-900/90 p-4 sm:p-5 lg:sticky lg:top-20 lg:block`}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-wider text-teal-400">
            Reading Controls
          </h2>
          <button
            type="button"
            onClick={() => setSettings(DEFAULT_SETTINGS)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1 text-xs font-medium text-slate-300 hover:border-rose-400 hover:text-rose-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        {/* Presets */}
        <div className="mb-5">
          <p className="mb-2 text-xs font-semibold text-slate-400">Quick Profiles</p>
          <div className="grid grid-cols-3 gap-1.5">
            {Object.entries(PRESET_PROFILES).map(([key, profile]) => (
              <button
                key={key}
                type="button"
                onClick={() => setSettings(profile)}
                className="rounded-lg border border-slate-700/80 bg-slate-800/70 px-2 py-2 text-xs font-semibold text-slate-200 transition hover:border-teal-400 hover:text-teal-300"
              >
                {profile.name}
              </button>
            ))}
          </div>
        </div>

        {/* Font Family */}
        <div className="mb-5">
          <p className="mb-2 text-xs font-semibold text-slate-400">Dyslexia-Friendly Font</p>
          <div className="grid grid-cols-2 gap-2">
            {FONT_OPTIONS.map((font) => (
              <button
                key={font.id}
                type="button"
                onClick={() => updateSetting('font', font.id)}
                title={font.note}
                className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                  settings.font === font.id
                    ? 'border-teal-400 bg-teal-400/15 text-teal-300'
                    : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-600'
                }`}
              >
                <div className={font.className}>{font.label}</div>
              </button>
            ))}
          </div>
          <p className="mt-1.5 text-[11px] text-slate-400">{currentFont.note}</p>
        </div>

        {/* Sliders */}
        <div className="mb-5 space-y-3.5">
          <div>
            <div className="mb-1 flex justify-between text-xs">
              <label htmlFor="fs-range" className="font-medium text-slate-300">Font Size</label>
              <span className="font-bold text-teal-400">{settings.fontSize}px</span>
            </div>
            <input
              id="fs-range"
              type="range"
              min="14"
              max="32"
              value={settings.fontSize}
              onChange={(e) => updateSetting('fontSize', Number(e.target.value))}
              className="w-full accent-teal-400"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs">
              <label htmlFor="ls-range" className="font-medium text-slate-300">Letter Spacing</label>
              <span className="font-bold text-teal-400">{settings.letterSpacing}px</span>
            </div>
            <input
              id="ls-range"
              type="range"
              min="0"
              max="6"
              step="0.5"
              value={settings.letterSpacing}
              onChange={(e) => updateSetting('letterSpacing', Number(e.target.value))}
              className="w-full accent-teal-400"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs">
              <label htmlFor="ws-range" className="font-medium text-slate-300">Word Spacing</label>
              <span className="font-bold text-teal-400">{settings.wordSpacing}px</span>
            </div>
            <input
              id="ws-range"
              type="range"
              min="0"
              max="18"
              value={settings.wordSpacing}
              onChange={(e) => updateSetting('wordSpacing', Number(e.target.value))}
              className="w-full accent-teal-400"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs">
              <label htmlFor="lh-range" className="font-medium text-slate-300">Line Height</label>
              <span className="font-bold text-teal-400">{settings.lineHeight}×</span>
            </div>
            <input
              id="lh-range"
              type="range"
              min="1.3"
              max="3.0"
              step="0.1"
              value={settings.lineHeight}
              onChange={(e) => updateSetting('lineHeight', Number(e.target.value))}
              className="w-full accent-teal-400"
            />
          </div>
        </div>

        {/* Color Overlays */}
        <div className="mb-5">
          <p className="mb-2 text-xs font-semibold text-slate-400">
            Tinted Color Overlay (Visual Stress Relief)
          </p>
          <div className="flex flex-wrap gap-2">
            {OVERLAY_OPTIONS.map((ov) => (
              <button
                key={ov.id}
                type="button"
                onClick={() => updateSetting('overlay', ov.id)}
                title={ov.name}
                aria-label={ov.name}
                style={{ backgroundColor: ov.bg }}
                className={`h-8 w-8 rounded-lg border-2 transition ${
                  settings.overlay === ov.id
                    ? 'scale-110 border-teal-400 ring-2 ring-teal-400/50'
                    : 'border-slate-600 hover:scale-105'
                }`}
              />
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
            <span>{currentOverlay.name}</span>
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-semibold text-emerald-300">
              Contrast {contrastInfo.ratio}:1 · WCAG {contrastInfo.grade}
            </span>
          </div>
        </div>

        {/* Assistive Toggles */}
        <div className="space-y-2.5 border-t border-slate-800 pt-4">
          {[
            { key: 'ruler', label: 'Reading Guide Ruler', icon: Eye },
            { key: 'focusMode', label: 'Paragraph Focus Mode', icon: Sparkles },
            { key: 'bionic', label: 'Bionic Word Anchors', icon: Sparkles },
            { key: 'syllables', label: 'Syllable Dots (in·ter·act)', icon: Sparkles },
          ].map(({ key, label }) => (
            <label
              key={key}
              className="flex cursor-pointer items-center justify-between text-xs font-medium text-slate-200"
            >
              <span>{label}</span>
              <input
                type="checkbox"
                checked={Boolean(settings[key])}
                onChange={(e) => updateSetting(key, e.target.checked)}
                className="h-4 w-4 accent-teal-400"
              />
            </label>
          ))}
        </div>
      </aside>

      {/* RIGHT MAIN AREA: INPUT + ADAPTIVE READER */}
      <div className="space-y-5">
        {/* Input / Upload Card */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setInputOpen((v) => !v)}
              className="inline-flex items-center gap-2 text-sm font-bold text-white"
            >
              <span>Source Text &amp; PDF Import</span>
              {inputOpen ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {Object.entries(SAMPLE_TEXTS).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    setRawText(item.content);
                    setActiveWordIndex(-1);
                    setUploadStatus('');
                  }}
                  className="rounded-full border border-slate-700 px-3 py-1 text-xs font-semibold text-slate-300 hover:border-teal-400 hover:text-teal-300"
                >
                  {item.label}
                </button>
              ))}

              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-300 ring-1 ring-indigo-500/40 hover:bg-indigo-500/30">
                <FileUp className="h-3.5 w-3.5" />
                Upload PDF / TXT
                <input
                  type="file"
                  accept=".pdf,.txt"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {uploadStatus && (
            <p className="mt-2 text-xs font-medium text-teal-300">{uploadStatus}</p>
          )}

          {inputOpen && (
            <textarea
              value={rawText}
              onChange={(e) => {
                stopSpeech();
                setRawText(e.target.value);
                setActiveWordIndex(-1);
              }}
              rows={4}
              placeholder="Paste any article, lecture note, or upload a PDF above..."
              className="mt-3 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm text-slate-200 placeholder:text-slate-500 focus:border-teal-400 focus:outline-none"
            />
          )}
        </section>

        {/* Multimodal Audio Toolbar */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/90 px-4 py-3.5 sm:px-5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleSpeech}
                className="inline-flex min-h-[38px] items-center gap-2 rounded-xl bg-teal-400 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-teal-300"
              >
                {isSpeaking ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {isSpeaking ? 'Pause Voice' : 'Read Aloud (TTS)'}
              </button>

              <button
                type="button"
                onClick={() => {
                  stopSpeech();
                  setActiveWordIndex(-1);
                }}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-300 hover:border-slate-500"
              >
                <Square className="h-3.5 w-3.5" />
                Stop
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
              <label htmlFor="voice-select" className="font-semibold text-slate-400">
                Voice:
              </label>
              <select
                id="voice-select"
                value={voiceMode}
                onChange={(e) => {
                  stopSpeech();
                  setVoiceMode(e.target.value);
                  setTtsNotice('');
                }}
                className="max-w-[210px] rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs font-medium text-slate-200 focus:border-teal-400 focus:outline-none"
              >
                <option value="auto">Auto (EN + Bangla)</option>
                <option value="bn">
                  Bangla ({banglaVoices[0] ? banglaVoices[0].name.slice(0, 22) : 'bn-BD'})
                </option>
                <option value="en">
                  English ({englishVoices[0] ? englishVoices[0].name.slice(0, 22) : 'en-US'})
                </option>
                {banglaVoices.map((v) => (
                  <option key={v.voiceURI} value={`voice:${v.voiceURI}`}>
                    🇧🇩 {v.name} ({v.lang})
                  </option>
                ))}
                {englishVoices.slice(0, 6).map((v) => (
                  <option key={v.voiceURI} value={`voice:${v.voiceURI}`}>
                    🇺🇸 {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2.5 text-xs text-slate-300">
              <Volume2 className="h-4 w-4 text-teal-400" />
              <span>Speed:</span>
              <input
                type="range"
                min="0.6"
                max="1.5"
                step="0.05"
                value={settings.ttsRate}
                onChange={(e) => updateSetting('ttsRate', Number(e.target.value))}
                className="w-20 accent-teal-400 sm:w-24"
              />
              <span className="font-bold text-teal-400">{settings.ttsRate.toFixed(2)}×</span>
            </div>

            <div className="text-xs text-slate-400">
              {wordCount} words · ~{estMinutes} min read
            </div>
          </div>

          {hasBanglaText && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-2 text-[11px]">
              {banglaVoices.length > 0 ? (
                <span className="text-emerald-300">
                  🔊 Bangla Speaking Voice Ready: <strong>{banglaVoices[0].name}</strong> ({banglaVoices[0].lang})
                </span>
              ) : (
                <span className="text-amber-300">
                  ⚠️ {ttsNotice || 'No Bangla voice detected in this browser yet — try Microsoft Edge or Chrome online (Google বাংলা).'}
                </span>
              )}
              <button
                type="button"
                onClick={refreshVoices}
                className="font-semibold text-teal-400 hover:underline"
              >
                ↻ Refresh Voices ({voices.length})
              </button>
            </div>
          )}
        </section>

        {/* Adaptive Reader Canvas */}
        <section
          ref={readerRef}
          onMouseMove={(e) => handlePointerRulerMove(e.clientY)}
          onTouchMove={(e) => {
            if (e.touches?.[0]) handlePointerRulerMove(e.touches[0].clientY);
          }}
          style={{
            backgroundColor: currentOverlay.bg,
            color: currentOverlay.text,
            borderColor: currentOverlay.border,
          }}
          className={`relative min-h-[300px] overflow-hidden rounded-2xl border-2 p-4 shadow-xl transition-colors sm:min-h-[340px] sm:p-6 md:p-8 ${currentFont.className}`}
        >
          {/* Reading Guide Ruler */}
          {settings.ruler && (
            <div
              aria-hidden="true"
              style={{ top: `${rulerY}px` }}
              className="pointer-events-none absolute right-0 left-0 z-10 h-11 border-y-2 border-amber-400/60 bg-amber-300/15 transition-[top] duration-75"
            />
          )}

          <div
            style={{
              fontSize: `${settings.fontSize}px`,
              letterSpacing: `${settings.letterSpacing}px`,
              wordSpacing: `${settings.wordSpacing}px`,
              lineHeight: settings.lineHeight,
            }}
            className="relative z-0 mx-auto max-w-[68ch] space-y-5 break-words sm:space-y-6"
          >
            {paragraphTokens.length === 0 ? (
              <p className="opacity-60">Paste text or upload a PDF to begin reading.</p>
            ) : (
              paragraphTokens.map((tokens, pIdx) => {
                const dimmed = settings.focusMode && pIdx !== activeParaIndex;
                return (
                  <p
                    key={pIdx}
                    onClick={() => setActiveParaIndex(pIdx)}
                    className={`cursor-pointer rounded-lg px-2 py-1 transition-opacity duration-200 ${
                      dimmed ? 'opacity-30 hover:opacity-75' : 'opacity-100'
                    }`}
                  >
                    {tokens.map((token) => {
                      const isCurrent = token.globalIdx === activeWordIndex;
                      const displayWord = settings.syllables
                        ? formatWordWithSyllables(token.word)
                        : token.word;
                      const bionic = settings.bionic ? formatBionicWord(displayWord) : null;
                      return (
                        <span
                          key={token.globalIdx}
                          ref={(el) => {
                            if (el) wordRefs.current[token.globalIdx] = el;
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveParaIndex(token.paraIdx);
                            setActiveWordIndex(token.globalIdx);
                          }}
                          onDoubleClick={(e) => {
                            e.stopPropagation();
                            startSpeechFrom(token.globalIdx);
                          }}
                          className={`inline-block rounded px-0.5 transition-colors ${
                            isCurrent
                              ? 'bg-amber-300 text-slate-950 font-bold shadow-sm'
                              : 'hover:bg-teal-400/20'
                          }`}
                        >
                          {bionic ? (
                            <>
                              <strong className="font-extrabold">{bionic.bold}</strong>
                              {bionic.rest}
                            </>
                          ) : (
                            displayWord
                          )}{' '}
                        </span>
                      );
                    })}
                  </p>
                );
              })
            )}
          </div>

          <div className="mt-8 border-t border-black/10 pt-3">
            <div className="mb-1 flex justify-between text-xs font-medium opacity-75">
              <span>Click any word to mark place · Double-click to read from there</span>
              <span>{progressPct}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/10">
              <div
                style={{ width: `${progressPct}%` }}
                className="h-full rounded-full bg-teal-500 transition-all duration-200"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
