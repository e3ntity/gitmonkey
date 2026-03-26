# GitMonkey

Chrome extension (Manifest V3) that automates tedious GitHub tasks.

## Dev Setup

```bash
npm install
npm run dev        # watch mode
npm run build      # production build to dist/
npm run typecheck  # type-check without emitting
```

## Install in Chrome

1. `npm run build`
2. Open `chrome://extensions`, enable Developer mode
3. Click "Load unpacked" → select the `dist/` folder
