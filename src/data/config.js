// ============================================================
// APP CONFIG — add frames, filters, stickers & fonts here
// ============================================================

export const FRAMES = [
  { id: 'none',     label: 'None',     icon: '⬜', canvasStyle: null,
    overlayStyle: {} },
  { id: 'polaroid', label: 'Polaroid', icon: '📷',
    overlayStyle: { border: '16px solid white', borderBottom: '52px solid white' },
    canvasStyle: { type: 'polaroid' } },
  { id: 'roses',    label: 'Roses',    icon: '🌸',
    overlayStyle: { border: '12px solid #f4a7b9' },
    canvasStyle: { type: 'stroke', color: '#f4a7b9' } },
  { id: 'neon',     label: 'Neon',     icon: '💜',
    overlayStyle: { border: '3px solid #ff6eb4', boxShadow: 'inset 0 0 20px rgba(255,110,180,0.35), 0 0 20px rgba(255,110,180,0.35)' },
    canvasStyle: { type: 'neon' } },
  { id: 'vintage',  label: 'Vintage',  icon: '🏆',
    overlayStyle: { border: '14px solid #e8c96a', boxShadow: 'inset 0 0 30px rgba(0,0,0,0.18)' },
    canvasStyle: { type: 'stroke', color: '#e8c96a' } },
  { id: 'film',     label: 'Film',     icon: '🎞️',
    overlayStyle: { borderTop: '22px solid #1a1a1a', borderBottom: '22px solid #1a1a1a' },
    canvasStyle: { type: 'film' } },
  { id: 'heart',    label: 'Heart',    icon: '💗',
    overlayStyle: { border: '10px solid #f4a7b9', borderRadius: '20px', outline: '4px dashed rgba(244,167,185,0.5)', outlineOffset: '4px' },
    canvasStyle: { type: 'stroke', color: '#f4a7b9' } },
]

export const FILTERS = [
  { id: 'none',    label: 'Original', css: '' },
  { id: 'warm',    label: 'Warm',     css: 'sepia(40%) saturate(120%) hue-rotate(-10deg)' },
  { id: 'cool',    label: 'Cool',     css: 'saturate(80%) hue-rotate(20deg) brightness(1.05)' },
  { id: 'bw',      label: 'B&W',      css: 'grayscale(100%)' },
  { id: 'vintage', label: 'Vintage',  css: 'sepia(30%) contrast(90%) brightness(95%) saturate(85%)' },
  { id: 'vivid',   label: 'Vivid',    css: 'saturate(160%) contrast(110%)' },
  { id: 'dreamy',  label: 'Dreamy',   css: 'saturate(70%) brightness(1.1) contrast(90%)' },
]

export const STICKER_PACKS = {
  'Cute 🥰':  ['🌸','🌷','🌺','🌼','🌻','🍓','🍒','🍑','🫧','🧁','🍰','🎂','🍡','🧋','🫖'],
  'Love 💕':  ['❤️','🩷','💕','💗','💖','💝','💘','💓','🥰','😍','😘','💋','🌹','💍','🎀'],
  'Fun 🎉':   ['🎉','🎊','✨','⭐','🌟','💫','🎈','🎁','🎠','🎡','🪄','🎭','🎪','🎨','🎯'],
  'Nature 🌿':['🌿','🍃','🌱','🌾','🍀','🌙','☀️','🌈','❄️','⛅','🌊','🦋','🐝','🌍','🌺'],
  'Vibes 😎': ['😎','🤩','🥳','💅','👑','💎','🔮','🪩','🫶','✌️','🤙','💪','🙌','🤍','⚡'],
  'Food 🍜':  ['🍜','🍣','🍰','🧇','🍩','🍪','🍦','🧃','🫐','🍇','🍉','🥑','🌮','🍔','🥐'],
}

export const FONTS = [
  { id: 'Caveat, cursive',           label: 'Handwrite' },
  { id: "'Playfair Display', serif", label: 'Elegant'   },
  { id: "'DM Sans', sans-serif",     label: 'Clean'     },
  { id: 'Georgia, serif',            label: 'Classic'   },
  { id: "'Courier New', monospace",  label: 'Retro'     },
]

export const TIMER_OPTIONS = [0, 3, 5, 10]  // seconds; 0 = off

export const STRIP_SHOT_COUNT = 4

// Grid / layout choices for strip mode
export const STRIP_LAYOUTS = [
  { id: '1x2', cols: 1, rows: 2, label: '1 × 2', desc: '2 photos vertical' },
  { id: '2x1', cols: 2, rows: 1, label: '2 × 1', desc: '2 photos side by side' },
  { id: '1x3', cols: 1, rows: 3, label: '1 × 3', desc: '3 photos strip' },
  { id: '3x1', cols: 3, rows: 1, label: '3 × 1', desc: '3 photos wide' },
  { id: '1x4', cols: 1, rows: 4, label: '1 × 4', desc: 'Classic 4-strip' },
  { id: '2x2', cols: 2, rows: 2, label: '2 × 2', desc: '4 photos grid' },
  { id: '4x1', cols: 4, rows: 1, label: '4 × 1', desc: '4 photos wide' },
  { id: '2x3', cols: 2, rows: 3, label: '2 × 3', desc: '6 photos portrait grid' },
  { id: '3x2', cols: 3, rows: 2, label: '3 × 2', desc: '6 photos landscape grid' },
  { id: '3x3', cols: 3, rows: 3, label: '3 × 3', desc: '9 photos grid' },
]

// Strip visual style choices
export const STRIP_STYLES = [
  { id: 'classic',  label: 'Classic',    icon: '🤍', bgColor: '#ffffff', textColor: '#aaaaaa', desc: 'White & clean' },
  { id: 'dark',     label: 'Dark Film',  icon: '🖤', bgColor: '#111111', textColor: '#c8a050', desc: 'Cinematic black' },
  { id: 'polaroid', label: 'Polaroid',   icon: '📷', bgColor: '#e8e5e0', textColor: '#aaaaaa', desc: 'Retro frames' },
  { id: 'pastel',   label: 'Pastel',     icon: '🌸', bgColor: '#fce4ec', textColor: '#c97fa0', desc: 'Dreamy pink' },
  { id: 'vintage',  label: 'Vintage',    icon: '📜', bgColor: '#f5e6c8', textColor: '#8b6030', desc: 'Warm film' },
  { id: 'neon',     label: 'Neon',       icon: '💜', bgColor: '#0d0010', textColor: '#ff6eb4', desc: 'Glow effect' },
  { id: 'grid',     label: 'Clean',      icon: '🩶', bgColor: '#fafafa', textColor: '#aaaaaa', desc: 'Light grey' },
  { id: 'minimal',  label: 'Minimal',    icon: '⬜', bgColor: '#ffffff', textColor: '#dddddd', desc: 'No border' },
]
