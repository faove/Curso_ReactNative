const sharp = require("sharp");
const path = require("path");

const THRESHOLD = 235;

async function removeWhiteBackground(inputPath, outputPath) {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    if (r >= THRESHOLD && g >= THRESHOLD && b >= THRESHOLD) {
      data[i + 3] = 0;
    }
  }

  await sharp(data, {
    raw: {
      width: info.width,
      height: info.height,
      channels: 4,
    },
  })
    .png()
    .toFile(outputPath);

  console.log("Created:", outputPath);
}

const imagesDir = path.join(__dirname, "..", "imagenes");

async function main() {
  await removeWhiteBackground(
    path.join(imagesDir, "logo_small_elantar.jpg"),
    path.join(imagesDir, "logo_small_elantar.png")
  );
  await removeWhiteBackground(
    path.join(imagesDir, "logo_grande_elantar.jpg"),
    path.join(imagesDir, "logo_grande_elantar.png")
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
