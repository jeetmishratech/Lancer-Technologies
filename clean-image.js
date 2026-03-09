const Jimp = require('jimp');
const path = require('path');

async function removeCheckerboardBackground(inputPath, outputPath) {
  try {
    const image = await Jimp.read(inputPath);
    
    // Define the colors of the fake checkerboard pattern
    // Usually it's white (255,255,255) and a light gray like (204,204,204)
    const colorWhite = Jimp.rgbaToInt(255, 255, 255, 255);
    const colorGray1 = Jimp.rgbaToInt(204, 204, 204, 255); // #cccccc
    const colorGray2 = Jimp.rgbaToInt(238, 238, 238, 255); // #eeeeee
    const colorGray3 = Jimp.rgbaToInt(242, 242, 242, 255); // #f2f2f2
    const colorGray4 = Jimp.rgbaToInt(230, 230, 230, 255); // #e6e6e6

    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function (x, y, idx) {
      const red = this.bitmap.data[idx + 0];
      const green = this.bitmap.data[idx + 1];
      const blue = this.bitmap.data[idx + 2];
      const alpha = this.bitmap.data[idx + 3];

      // Quick check if it's a grayscale/whiteish pixel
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
const outputImage = 'C:\\Users\\LENOVO\\.gemini\\antigravity\\brain\\f25f44e4-834f-4923-94b5-fa96e04a5367\\hero-illustration-cleaned.png';

removeCheckerboardBackground(inputImage, outputImage);
