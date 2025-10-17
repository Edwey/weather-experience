# PWA Icons

This folder should contain PWA app icons in the following sizes:
- icon-72x72.png
- icon-96x96.png
- icon-128x128.png
- icon-144x144.png
- icon-152x152.png
- icon-192x192.png
- icon-384x384.png
- icon-512x512.png

## 📍 Where to Place Your Source Image

**Place your source image (512x512 or larger) in this folder:**
```
/public/icons/weather-icon.png
```

Then use one of the methods below to generate all icon sizes.

## Quick Generation

### Option 1: Using a Service (Easiest)
1. Visit https://realfavicongenerator.net/ or https://www.pwabuilder.com/imageGenerator
2. Upload a 512x512 source image (weather-themed)
3. Download the generated icons
4. Place them in this folder

### Option 2: Using ImageMagick (Command Line)
If you have a source image (e.g., `weather-icon.png`):

```bash
# Install ImageMagick first
# Then run:
magick weather-icon.png -resize 72x72 icon-72x72.png
magick weather-icon.png -resize 96x96 icon-96x96.png
magick weather-icon.png -resize 128x128 icon-128x128.png
magick weather-icon.png -resize 144x144 icon-144x144.png
magick weather-icon.png -resize 152x152 icon-152x152.png
magick weather-icon.png -resize 192x192 icon-192x192.png
magick weather-icon.png -resize 384x384 icon-384x384.png
magick weather-icon.png -resize 512x512 icon-512x512.png
```

### Option 3: Simple Emoji Icon (Temporary)
For testing, you can use a simple emoji-based icon. The PWA will still work without custom icons, using browser defaults.

## Recommended Design
- Use a weather-themed icon (☀️🌦️🌈)
- Solid background color: #3b82f6 (blue)
- Simple, recognizable symbol
- Works well at small sizes
