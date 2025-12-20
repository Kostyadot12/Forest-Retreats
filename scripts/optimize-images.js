import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const inputDir = 'attached_assets';
const outputDir = 'client/public/optimized';

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const files = fs.readdirSync(inputDir);
const imageFiles = files.filter(f => /\.(jpg|jpeg|png)$/i.test(f));

console.log(`Found ${imageFiles.length} images to optimize...`);

let processed = 0;

for (const file of imageFiles) {
  const inputPath = path.join(inputDir, file);
  const outputName = file.replace(/\.(jpg|jpeg|png)$/i, '.webp');
  const outputPath = path.join(outputDir, outputName);
  
  try {
    const stats = fs.statSync(inputPath);
    const sizeMB = (stats.size / 1024 / 1024).toFixed(2);
    
    await sharp(inputPath)
      .resize(1920, 1280, { 
        fit: 'inside', 
        withoutEnlargement: true 
      })
      .webp({ quality: 75 })
      .toFile(outputPath);
    
    const newStats = fs.statSync(outputPath);
    const newSizeMB = (newStats.size / 1024 / 1024).toFixed(2);
    
    processed++;
    console.log(`[${processed}/${imageFiles.length}] ${file}: ${sizeMB}MB -> ${newSizeMB}MB`);
  } catch (err) {
    console.error(`Error processing ${file}:`, err.message);
  }
}

console.log(`\nDone! Optimized ${processed} images.`);
