# Kicking Stones v2 — Remotion Video

## Renderizar videos

El ambiente de nube bloquea `remotion.media`, que es donde Remotion descarga Chrome Headless Shell por defecto.
Usar siempre el binary preinstalado con `--browser-executable`:

```bash
cd "MIRROR-CRY_DISONANCIAS/Kicking Stones v2/remotion_video"

# English green screen (palabra a palabra)
npx remotion render src/index.ts KickingStonesLyricsGreenScreen \
  out/KickingStonesLyricsGreenScreen.mp4 \
  --browser-executable=/opt/pw-browsers/chromium_headless_shell-1194/chrome-linux/headless_shell

# Spanish green screen (línea completa)
npx remotion render src/index.ts KickingStonesLyricsGreenScreenEs \
  out/KickingStonesLyricsGreenScreenEs.mp4 \
  --browser-executable=/opt/pw-browsers/chromium_headless_shell-1194/chrome-linux/headless_shell

# Video con fotos (vertical)
npx remotion render src/index.ts KickingStonesVerticalPhotos \
  out/KickingStonesVerticalPhotos.mp4 \
  --browser-executable=/opt/pw-browsers/chromium_headless_shell-1194/chrome-linux/headless_shell

# Comprimir video de fotos (muy pesado sin compresión)
ffmpeg -i out/KickingStonesVerticalPhotos.mp4 \
  -c:v libx264 -crf 28 -preset medium \
  -c:a aac -b:a 160k \
  out/KickingStonesVerticalPhotos_compressed.mp4 -y
```

## Composiciones disponibles

| ID | Descripción |
|----|-------------|
| `KickingStones` | Horizontal 1920x1080, fondo brutalista |
| `KickingStonesVertical` | Vertical 1080x1920, fondo brutalista |
| `KickingStonesVerticalPhotos` | Vertical con fotos reales |
| `KickingStonesVerticalVideo` | Vertical con video de fondo |
| `KickingStonesLyricsGreenScreen` | Letras EN, fondo verde para chroma key |
| `KickingStonesLyricsGreenScreenEs` | Letras ES, fondo verde para chroma key |

## Timing de letras

- `src/data/lyrics_timing.json` — inglés, word-by-word
- `src/data/lyrics_timing_es.json` — español, por línea

Para re-tapar tiempos: abrir `tools/lyric_timing_editor.html` en el browser.

## npm run build vs npx remotion render

`npm run build` usa el script del package.json que no pasa `--browser-executable`.
**Siempre usar `npx remotion render ... --browser-executable=...` directamente.**
