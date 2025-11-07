import fs from 'fs-extra';
import path from 'path';
import config from '../config/index.js';

class StorageService {
  async saveImage(imageBuffer, prompt, metadata = {}) {
    try {
      const date = new Date();
      const dateFolder = date.toISOString().split('T')[0]; // YYYY-MM-DD
      const timestamp = date.toISOString().replace(/[:.]/g, '-');
      const filename = `image-${timestamp}.png`;
      
      const folderPath = path.join(config.paths.generated, dateFolder);
      await fs.ensureDir(folderPath);
      
      const filePath = path.join(folderPath, filename);
      await fs.writeFile(filePath, imageBuffer);
      
      // Save metadata
      const metadataPath = path.join(folderPath, `${filename}.json`);
      const imageMetadata = {
        filename,
        prompt,
        generatedAt: date.toISOString(),
        path: filePath,
        relativePath: `generated/${dateFolder}/${filename}`,
        ...metadata
      };
      
      await fs.writeJson(metadataPath, imageMetadata, { spaces: 2 });
      
      return imageMetadata;
    } catch (error) {
      console.error('Error saving image:', error);
      throw new Error(`Failed to save image: ${error.message}`);
    }
  }

  async getImage(relativePath) {
    try {
      const filePath = path.join(config.paths.public, relativePath);
      if (!(await fs.pathExists(filePath))) {
        throw new Error('Image not found');
      }
      return await fs.readFile(filePath);
    } catch (error) {
      console.error('Error reading image:', error);
      throw new Error(`Failed to read image: ${error.message}`);
    }
  }

  async listImages(limit = 50, offset = 0) {
    try {
      const images = [];
      const generatedPath = config.paths.generated;
      
      if (!(await fs.pathExists(generatedPath))) {
        return { images: [], total: 0 };
      }

      // Get all date folders, sorted descending
      const dateFolders = await fs.readdir(generatedPath);
      dateFolders.sort().reverse();

      for (const dateFolder of dateFolders) {
        const folderPath = path.join(generatedPath, dateFolder);
        const files = await fs.readdir(folderPath);
        
        // Get all JSON metadata files
        const metadataFiles = files.filter(f => f.endsWith('.json'));
        
        for (const metadataFile of metadataFiles) {
          const metadataPath = path.join(folderPath, metadataFile);
          const metadata = await fs.readJson(metadataPath);
          images.push(metadata);
        }
      }

      // Sort by generatedAt descending
      images.sort((a, b) => new Date(b.generatedAt) - new Date(a.generatedAt));

      const total = images.length;
      const paginated = images.slice(offset, offset + limit);

      return {
        images: paginated,
        total,
        limit,
        offset
      };
    } catch (error) {
      console.error('Error listing images:', error);
      throw new Error(`Failed to list images: ${error.message}`);
    }
  }

  async getImageById(id) {
    try {
      // Find image by searching through folders
      const generatedPath = config.paths.generated;
      if (!(await fs.pathExists(generatedPath))) {
        throw new Error('Image not found');
      }

      const dateFolders = await fs.readdir(generatedPath);
      
      for (const dateFolder of dateFolders) {
        const folderPath = path.join(generatedPath, dateFolder);
        const files = await fs.readdir(folderPath);
        
        for (const file of files) {
          if (file.endsWith('.json')) {
            const metadataPath = path.join(folderPath, file);
            const metadata = await fs.readJson(metadataPath);
            
            if (metadata.filename === id || metadata.relativePath === id) {
              return metadata;
            }
          }
        }
      }
      
      throw new Error('Image not found');
    } catch (error) {
      console.error('Error getting image by ID:', error);
      throw new Error(`Failed to get image: ${error.message}`);
    }
  }

  async deleteImage(date, filename) {
    const imagePath = path.join(config.paths.generated, date, filename);
    const metadataPath = `${imagePath}.json`;

    try {
      await fs.unlink(imagePath);
      await fs.unlink(metadataPath);
      return { success: true, message: 'Image and metadata deleted.' };
    } catch (error) {
      console.error('Error deleting image:', error);
      throw new Error('Failed to delete image.');
    }
  }
}

export default new StorageService();

