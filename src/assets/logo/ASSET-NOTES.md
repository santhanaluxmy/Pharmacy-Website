# Official logo

Original: `sunthary.png`, copied unchanged from the user's supplied file.

Website output: `sunthary-transparent.png` (full-resolution, white background and outer whitespace removed), and `sunthary-display.png` (optimised transparent display copy).

Built-in image editing was attempted with this prompt: "Remove the solid white background from this exact logo. Preserve the original medical symbol, blue and turquoise colours, and exact SUNTHARY / MEDICAL STORE typography. Output a clean, tightly cropped transparent PNG."

The generated edits introduced edge artefacts, so they were not used. Final cleanup uses the source pixels: only near-white matte pixels become transparent; coloured pixels are retained. `scripts/prepare-brand.mjs` reproduces the output. The original file is never overwritten.
