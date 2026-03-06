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
