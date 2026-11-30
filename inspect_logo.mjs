import sharp from 'sharp';
import fs from 'fs';

async function processLogo() {
  const inputPath = 'C:/Users/hp/.gemini/antigravity/brain/7bb334ca-769a-4917-a5e3-7e1148b56537/.user_uploaded/media_1795626233778_db4fdf3b.webp';
  const img = sharp(inputPath);
  const metadata = await img.metadata();
  console.log('Original Dimensions:', metadata.width, metadata.height, 'Channels:', metadata.channels);

  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  console.log('Buffer info:', info);

  // Check corner pixels (0,0) to see if checkerboard
  const cornerIdx = 0;
  console.log('Corner (0,0):', data[cornerIdx], data[cornerIdx+1], data[cornerIdx+2], data[cornerIdx+3]);
  const sample16 = (16 * info.width + 16) * info.channels;
  console.log('Sample (16,16):', data[sample16], data[sample16+1], data[sample16+2], data[sample16+3]);
}

processLogo().catch(console.error);
