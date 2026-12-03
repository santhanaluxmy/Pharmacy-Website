import fs from "node:fs/promises";
import sharp from "sharp";

const folder = "src/assets/images";
for (const filename of await fs.readdir(folder)) {
  if (!/\.jpe?g$/i.test(filename)) continue;
  const source = `${folder}/${filename}`;
  const target = source.replace(/\.jpe?g$/i, ".webp");
  await sharp(source)
    .rotate()
    .resize({
      width: filename.startsWith("pharmacy") ? 1400 : 720,
      withoutEnlargement: true,
    })
    .webp({ quality: 82 })
    .toFile(target);
  console.log(`${filename} → ${target}`);
}
