// Generates the 1200×630 link-preview images (og:image) in public/og/ from project screenshots.
// Run after adding a project or changing its first screenshot: pnpm og-images
import { mkdirSync } from "node:fs";
import sharp from "sharp";

const pub = new URL("../public/", import.meta.url).pathname.replace(/^\/(\w:)/, "$1");
const W = 1200;
const H = 630;
const BG = "#070b14";

// [project id, source image in public/, fit]
// "top" crops the bottom of a screenshot, "center" crops evenly, "contain" centres a small or tall image on the background.
const images = [
  ["trivimo", "screenshots/trivimo-1-day.webp", "top"],
  ["subtracker", "screenshots/subtracker-dashboard.webp", "top"],
  ["snack", "screenshots/snack-channel.webp", "top"],
  ["colors", "colors/2.webp", "center"],
  ["fb-calendar", "screenshots/facebook-extension.png", "contain"],
  ["chatgpt-back", "screenshots/chatgpt-extension.png", "contain"],
  ["snake", "screenshots/snake.webp", "contain"],
  ["tetris", "screenshots/tetris.webp", "contain"],
  ["pacman", "screenshots/pacman.webp", "contain"],
];

sharp.cache(false);
mkdirSync(`${pub}og`, { recursive: true });

for (const [id, src, fit] of images) {
  let image;
  if (fit === "contain") {
    const { width, height } = await sharp(pub + src).metadata();
    // Upscale at most 1.5× so small images stay sharp.
    const scale = Math.min(1.5, (W - 80) / width, (H - 60) / height);
    const w = Math.round(width * scale);
    const h = Math.round(height * scale);
    const inner = await sharp(pub + src)
      .resize(w, h)
      .toBuffer();
    image = sharp({ create: { width: W, height: H, channels: 3, background: BG } }).composite([
      { input: inner, left: Math.round((W - w) / 2), top: Math.round((H - h) / 2) },
    ]);
  } else {
    image = sharp(pub + src).resize(W, H, { fit: "cover", position: fit === "top" ? "top" : "centre" });
  }
  const { size } = await image.jpeg({ quality: 82, mozjpeg: true }).toFile(`${pub}og/${id}.jpg`);
  console.log(`og/${id}.jpg ${Math.round(size / 1024)} KB`);
}
