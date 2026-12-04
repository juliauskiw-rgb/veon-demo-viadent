// One-off: converts the client's own photos (downloaded from the current site's CDN) into WebP sets.
// Usage: node scripts/prepare-images.mjs <folder with downloaded originals>
import sharp from "sharp";
import path from "node:path";
const src = process.argv[2];
const out = path.resolve("public/img");
const jobs = [
  // [source id, output name, ratio w/h, widths, crop position]
  ["6554cd6ede88d5000f8856d2", "logo", null, [280, 560], "centre"],
  ["654f8aabee0130000ffd01f3", "microscope", 3 / 2, [640, 960, 1280], "centre"],
  ["655e376565ec58000f0ee320", "kt-room", 3 / 2, [480, 800], "centre"],
  ["654fa8cc008977000e18fb1b", "dychek-zinovii-38", 4 / 5, [320, 480, 720], "north"],
  ["654fa9a73d7514000f640eb3", "dychek-zinovii-18", 4 / 5, [320, 480, 720], "north"],
  ["654faa69927e8c000f78c32d", "dychek-tetiana", 4 / 5, [320, 480, 720], "centre"],
  ["654faad22c9392000ee66266", "rishko-andrii", 4 / 5, [320, 480, 720], "north"],
  ["654fab512c9392000ee6638c", "hryhoriv-taras", 4 / 5, [320, 480, 720], "north"],
  ["654fbf856bc85f000f857b11", "tkachivskyi-nazar", 4 / 5, [320, 480, 720], "north"],
  ["654fac18927e8c000f78c606", "starchenko-viktor", 4 / 5, [320, 480, 720], "north"],
  ["654fac653d7514000f641316", "bileichuk-iryna", 4 / 5, [320, 480, 720], "north"],
  ["654facc9008977000e1902bf", "melnyk-yurii", 4 / 5, [320, 480, 720], "north"],
  ["654faceb008977000e190301", "oliinyk-oleh", 4 / 5, [320, 480, 720], "north"],
  ["654faddc2c9392000ee66889", "lebid-yuliia", 4 / 5, [320, 480, 720], "north"],
  ["654fad2d008977000e19036f", "borkovska-uliana", 4 / 5, [320, 480, 720], "north"],
  ["654fadb12c9392000ee66819", "hotsuliak-mariia", 4 / 5, [320, 480, 720], "north"],
  ["654fadb73d7514000f641549", "krutofist-ihor", 4 / 5, [320, 480, 720], "north"],
];
for (const [id, name, ratio, widths, position] of jobs) {
  const input = path.join(src, `${id}.bin`);
  const meta = await sharp(input).metadata();
  for (const w of widths) {
    const h = ratio ? Math.round(w / ratio) : Math.round((meta.height / meta.width) * w);
    await sharp(input)
      .resize(w, h, { fit: "cover", position, withoutEnlargement: false })
      .webp({ quality: name === "logo" ? 90 : 74, alphaQuality: 100 })
      .toFile(path.join(out, `${name}-${w}.webp`));
  }
  console.log(name, meta.width, "x", meta.height);
}
