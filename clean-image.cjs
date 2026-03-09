const Jimp = require('jimp');
const path = require('path');

async function removeCheckerboardBackground(inputPath, outputPath) {
  try {
    const image = await Jimp.read(inputPath);

    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function (x, y, idx) {
      const red = this.bitmap.data[idx + 0];
      const green = this.bitmap.data[idx + 1];
      const blue = this.bitmap.data[idx + 2];
      const alpha = this.bitmap.data[idx + 3];

      // Detect white/light gray pixels, common in fake transparent backgrounds
      if (Math.abs(red - green) < 15 && Math.abs(red - blue) < 15 && red > 190) {
        // We'll set alpha to 0 for these pixels
        this.bitmap.data[idx + 3] = 0;
      }
    });

    await image.writeAsync(outputPath);
    console.log(`Successfully removed background and saved to ${outputPath}`);
  } catch (err) {
    console.error('Error processing image:', err);
  }
}

const inputImage = 'C:\\Users\\LENOVO\\.gemini\\antigravity\\brain\\f25f44e4-834f-4923-94b5-fa96e04a5367\\tech_nontech_hero_transparent_1773050389375.png';
const outputImage = path.join(__dirname, 'src', 'assets', 'hero-illustration-new.png');

removeCheckerboardBackground(inputImage, outputImage);
