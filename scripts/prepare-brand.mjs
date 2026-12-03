import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const source = path.join(root, "src/assets/logo/sunthary.png");
const rootSource = path.join(root, "sunthary.png");
const favicon = path.join(root, "public/favicon.png");
let exists = await fs
  .access(source)
  .then(() => true)
  .catch(() => false);
if (
  !exists &&
  (await fs
    .access(rootSource)
    .then(() => true)
    .catch(() => false))
) {
  await fs.copyFile(rootSource, source);
  exists = true;
}
if (!exists) {
  console.warn(
    "Brand asset missing: supply sunthary.png. Plain business-name text is used; no replacement logo or favicon is generated.",
  );
  process.exit(0);
}
// Remove only the white matte from the original pixels; never repaint the artwork.
// This also keeps future builds from replacing the transparent logo with an opaque one.
const transparent = path.join(root, "src/assets/logo/sunthary-transparent.png");
const { data, info } = await sharp(source)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
for (let index = 0; index < data.length; index += 4) {
  if (Math.min(data[index], data[index + 1], data[index + 2]) >= 250) {
    data[index + 3] = 0;
  }
}
await sharp(data, { raw: info })
  .trim({ threshold: 0 })
  .png()
  .toFile(transparent);
await sharp(transparent)
  .resize({ height: 320, withoutEnlargement: true })
  .png()
  .toFile(path.join(root, "src/assets/logo/sunthary-display.png"));
// Set a verified crop after inspecting the official source logo. Never guess its symbol.
const cropFile = path.join(root, "src/assets/logo/symbol-crop.json");
if (
  await fs
    .access(cropFile)
    .then(() => true)
    .catch(() => false)
) {
  const crop = JSON.parse(await fs.readFile(cropFile, "utf8"));
  await sharp(source)
    .extract(crop)
    .resize(64, 64, { fit: "contain", background: "#ffffff" })
    .png()
    .toFile(favicon);
  await fs.copyFile(favicon, path.join(root, "src/assets/logo/favicon.png"));
  console.log("Official logo and symbol favicon prepared.");
} else {
  console.warn(
    "Logo found. Add verified symbol-crop.json coordinates to generate its favicon. See README.",
  );
}
