import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";

const index = new URL("../dist/index.html", import.meta.url);
const html = await readFile(index, "utf8");
if (!html.includes('src="/Pharmacy-Website/assets/')) {
  throw new Error("Build with --mode github-pages before preparing Pages files.");
}

// Pages serves real directories, without Vercel's SPA rewrite. These entry files
// let BrowserRouter load each existing route directly, including on refresh.
for (const route of ["about", "products", "contact"]) {
  const directory = new URL(`../dist/${route}/`, import.meta.url);
  await mkdir(directory, { recursive: true });
  await copyFile(index, new URL("index.html", directory));
}
// Unknown URLs still display the app's existing NotFound page.
await copyFile(index, new URL("../dist/404.html", import.meta.url));
await writeFile(new URL("../dist/.nojekyll", import.meta.url), "");
console.log("GitHub Pages route entries and .nojekyll prepared.");
