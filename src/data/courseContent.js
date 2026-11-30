export const FONT_OPTIONS = [
  { id: 'opendyslexic', label: 'OpenDyslexic', className: 'font-opendyslexic', note: 'Weighted bottoms prevent letter flipping' },
  { id: 'lexend', label: 'Lexend', className: 'font-lexend', note: 'Designed to reduce visual crowding' },
  { id: 'atkinson', label: 'Atkinson', className: 'font-atkinson', note: 'High letterform differentiation' },
  { id: 'verdana', label: 'Verdana', className: 'font-verdana', note: 'Wide counters & clear x-height' },
  { id: 'bengali', label: 'Noto Bengali', className: 'font-bengali', note: 'Optimized for Bangla + English' },
];

export const OVERLAY_OPTIONS = [
  { id: 'cream', name: 'Warm Cream', bg: '#FEFCE8', text: '#1E293B', border: '#FDE047' },
  { id: 'blue', name: 'Soft Blue', bg: '#EFF6FF', text: '#0F172A', border: '#93C5FD' },
  { id: 'peach', name: 'Soft Peach', bg: '#FFF7ED', text: '#1C1917', border: '#FDBA74' },
  { id: 'mint', name: 'Calm Mint', bg: '#F0FDF4', text: '#14532D', border: '#86EFAC' },
  { id: 'lavender', name: 'Lavender', bg: '#FAF5FF', text: '#2E1065', border: '#D8B4FE' },
  { id: 'dark', name: 'Low-Glare Dark', bg: '#111827', text: '#F3F4F6', border: '#374151' },
];

export const PRESET_PROFILES = {
  balanced: {
    name: 'Balanced Study',
    font: 'lexend',
    fontSize: 20,
    letterSpacing: 1.5,
    wordSpacing: 5,
    lineHeight: 2.0,
    overlay: 'cream',
    bionic: false,
    ruler: true,
    focusMode: false,
    ttsRate: 0.95,
  },
  severe: {
    name: 'High Support',
    font: 'opendyslexic',
    fontSize: 22,
    letterSpacing: 2.5,
    wordSpacing: 8,
    lineHeight: 2.3,
    overlay: 'blue',
    bionic: true,
    ruler: true,
    focusMode: true,
    ttsRate: 0.85,
  },
  night: {
    name: 'Night Comfort',
    font: 'atkinson',
    fontSize: 20,
    letterSpacing: 1.8,
    wordSpacing: 6,
    lineHeight: 2.1,
    overlay: 'dark',
    bionic: false,
    ruler: false,
    focusMode: true,
    ttsRate: 0.9,
  },
};
