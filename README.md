# FRAME — Photo Studio

A browser-first photo editor built with Next.js, React, TypeScript and Canvas. Photos are processed locally in your browser; they are not uploaded to a server.

## Features
- Import JPG, PNG and WebP images (30 MB maximum)
- Live brightness, contrast, saturation and warmth controls
- Cinematic, Vintage, Moody, Film, Warm and Cold presets
- Undo / redo editing history
- Rotate and centred aspect-ratio crop (1:1, 4:5, 16:9, 3:2)
- Export high-quality JPEG files
- Save edits in a private IndexedDB gallery on this device
- Responsive dark interface and installable web-app manifest

## Run locally
Requires Node.js 20.9+.

```bash
npm install
npm run dev
``

Open http://localhost:3000.

## Privacy
Images are processed in-browser. Saved gallery items live in this browser's IndexedDB and do not sync across devices. Exported images are downloaded directly to your device.

## Deploy
Import this repository into Vercel. The framework is detected as Next.js; no environment variables are required.
