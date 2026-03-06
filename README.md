# Bloom Booth 🌸

A modern photobooth web app built with **React + Vite**.

## Quick Start

```bash
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
bloombooth/
├── index.html                  # HTML entry point
├── vite.config.js              # Vite configuration
├── package.json
│
└── src/
    ├── main.jsx                # React entry (renders <App/>)
    ├── App.jsx                 # Root: camera gate + header + layout
    │
    ├── styles/
    │   └── global.css          # Design tokens (CSS vars) + resets + animations
    │
    ├── data/
    │   └── config.js           # All app data: FRAMES, FILTERS, STICKERS, FONTS
    │
    ├── hooks/                  # Reusable logic hooks
    │   ├── useCamera.js        # Webcam stream lifecycle
    │   ├── useOverlayCanvas.js # Sticker/text canvas + drag & drop
    │   ├── useCountdown.js     # Capture countdown timer
    │   └── useToast.js         # Toast notification state
    │
    ├── utils/                  # Pure utility functions
    │   ├── canvasExport.js     # Photo/strip compositing → PNG
    │   ├── shareUtils.js       # Download + Web Share API
    │   └── aiCaption.js        # Claude AI caption API call
    │
    ├── pages/                  # Page-level components
    │   ├── PermissionPage.jsx  # Camera permission screen
    │   └── BoothPage.jsx       # Main booth UI + state orchestration
    │
    └── components/
        ├── UI/                 # Reusable design-system primitives
        │   ├── Button.jsx
        │   ├── Card.jsx
        │   ├── Toast.jsx
        │   ├── SectionTitle.jsx
        │   └── index.js        # Barrel export
        │
        ├── Camera/             # Camera-related components
        │   ├── CameraFeed.jsx  # Video + overlay canvas + countdown + flash
        │   ├── CaptureControls.jsx
        │   └── StripProgress.jsx
        │
        ├── Panels/             # Customisation tool panels (used inside Sidebar)
        │   ├── FramesPanel.jsx
        │   ├── FiltersPanel.jsx
        │   ├── StickersPanel.jsx
        │   └── TextPanel.jsx
        │
        ├── Sidebar/            # Right-hand sidebar
        │   ├── Sidebar.jsx     # Tabbed container for panels
        │   └── QRCard.jsx      # QR code generator
        │
        └── Result/             # Post-capture result components
            ├── ResultPhoto.jsx     # Single photo + download/share/AI
            ├── AICaptionBox.jsx    # Claude AI caption widget
            ├── StripResult.jsx     # Photo strip layout + download
            └── SessionGallery.jsx  # Thumbnail history
```

---

## 🔧 How to Customize

| What you want to change | Where to go |
|---|---|
| Add a new frame style | `src/data/config.js` → `FRAMES` array |
| Add a new filter | `src/data/config.js` → `FILTERS` array |
| Add emoji sticker packs | `src/data/config.js` → `STICKER_PACKS` object |
| Change colors / fonts | `src/styles/global.css` → `:root` CSS variables |
| Change AI caption prompt | `src/utils/aiCaption.js` |
| Add a new sidebar tab | `src/components/Sidebar/Sidebar.jsx` + new Panel |
| Add a new page | `src/pages/` + route in `App.jsx` |

---

## 🛠️ Tech Stack

- **React 18** — UI framework
- **Vite 5** — dev server + build tool
- **Canvas API** — photo compositing
- **MediaDevices API** — webcam access
- **qrcode.react** — QR code generation
- **Anthropic Claude API** — AI captions
- **Web Share API** — native mobile sharing
