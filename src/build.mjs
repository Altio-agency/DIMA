// Writes the four pages into public/. All words live in pages.mjs.
import { writeFile } from "node:fs/promises";
import { pages } from "./pages.mjs";

for (const [file, html] of Object.entries(pages)) await writeFile(new URL(`../public/${file}`, import.meta.url), html);
console.log(`${Object.keys(pages).length} pages written`);
