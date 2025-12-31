import fs from 'fs';
import path from 'path';

export function getAchievementImages(): string[] {
  const imagesDirectory = path.join(process.cwd(), 'public/achivement img');
  
  if (!fs.existsSync(imagesDirectory)) {
    console.warn(`Directory not found: ${imagesDirectory}`);
    return [];
  }

  const fileNames = fs.readdirSync(imagesDirectory);
  
  // Filter for common image extensions
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.JPG', '.JPEG', '.PNG'];
  
  const images = fileNames
    .filter(fileName => {
      const ext = path.extname(fileName);
      return imageExtensions.includes(ext);
    })
    .map(fileName => `/achivement img/${fileName}`);

  return images;
}
