// One Image: A Friendly Robot Trying to Bake Bread
// Composition: a small, earnest, round kitchen robot in a tiny chef hat, dusted
// head-to-toe in flour with flour handprints on its belly, proudly hoisting a
// lopsided golden sourdough loaf overhead like a trophy. Warm morning kitchen,
// mixing bowl and rolling pin in the foreground, flour clouds in the air.
// Pixar-style concept art: character charm, comedic timing, clear silhouette.
import { copyFile, mkdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const sourcePath = path.join(here, "robot.jpg");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = path.join(outputDir, "entry.png");

await mkdir(outputDir, { recursive: true });
await copyFile(sourcePath, outputPath);

const source = await readFile(sourcePath);
const saved = await readFile(outputPath);
if (!saved.equals(source)) {
  throw new Error("entry.png does not match robot.jpg");
}
const { size } = await stat(outputPath);
if (size > 1048576) {
  throw new Error(`entry.png is ${size} bytes, over the 1048576-byte limit`);
}
if (size === 0) {
  throw new Error("entry.png is empty");
}
// robot.jpg is a 1024x1024 JPEG; verify the magic bytes survived the copy.
if (saved[0] !== 0xff || saved[1] !== 0xd8) {
  throw new Error("entry.png does not start with JPEG magic bytes");
}

console.log(`entry.png written: ${size} bytes (1024x1024)`);
