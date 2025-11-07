import express from 'express';
import imageGenerationService from '../services/imageGenerationService.js';
import imageCompositionService from '../services/imageCompositionService.js';
import storageService from '../services/storageService.js';
import config from '../config/index.js';
import path from 'path';

const router = express.Router();

// Generate image on-demand
router.post('/generate', async (req, res) => {
  try {
    const { prompt, headerText, footerText } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const finalHeaderText = headerText || config.headerText;
    const finalFooterText = footerText || config.footerText;

    // Generate AI image
    const aiImageBuffer = await imageGenerationService.generateImage(prompt);
    
    // Compose with header and footer
    const finalImageBuffer = await imageCompositionService.composeImage(
      aiImageBuffer,
      finalHeaderText,
      finalFooterText
    );
    
    // Save image
    const metadata = await storageService.saveImage(finalImageBuffer, prompt, {
      type: 'on-demand',
      headerText: finalHeaderText,
      footerText: finalFooterText
    });
    
    res.json({
      success: true,
      image: metadata
    });
  } catch (error) {
    console.error('Error generating image:', error);
    
    // Determine appropriate status code based on error type
    let statusCode = 500;
    if (error.message.includes('billing') || error.message.includes('quota') || error.message.includes('API key')) {
      statusCode = 402; // Payment Required
    } else if (error.message.includes('Rate limit') || error.message.includes('rate limit')) {
      statusCode = 429; // Too Many Requests
    } else if (error.message.includes('Invalid request') || error.message.includes('Invalid')) {
      statusCode = 400; // Bad Request
    }
    
    res.status(statusCode).json({ 
      error: 'Failed to generate image',
      message: error.message,
      code: error.code || 'image_generation_error'
    });
  }
});

// List all images
router.get('/images', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const offset = parseInt(req.query.offset) || 0;
    
    const result = await storageService.listImages(limit, offset);
    res.json(result);
  } catch (error) {
    console.error('Error listing images:', error);
    res.status(500).json({ 
      error: 'Failed to list images',
      message: error.message 
    });
  }
});

// Get specific image
router.get('/images/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const metadata = await storageService.getImageById(id);
    res.json(metadata);
  } catch (error) {
    console.error('Error getting image:', error);
    res.status(404).json({ 
      error: 'Image not found',
      message: error.message 
    });
  }
});

// Serve image file
router.get('/images/:date/:filename', async (req, res) => {
  try {
    const { date, filename } = req.params;
    const relativePath = `generated/${date}/${filename}`;
    const imageBuffer = await storageService.getImage(relativePath);
    
    res.setHeader('Content-Type', 'image/png');
    res.send(imageBuffer);
  } catch (error) {
    console.error('Error serving image:', error);
    res.status(404).json({ 
      error: 'Image not found',
      message: error.message 
    });
  }
});

// Delete an image
router.delete('/images/:date/:filename', async (req, res) => {
	try {
		const { date, filename } = req.params;
		await storageService.deleteImage(date, filename);
		res.json({ success: true, message: 'Image deleted successfully.' });
	} catch (error) {
		console.error('Error deleting image:', error);
		res.status(500).json({ success: false, message: 'Failed to delete image.' });
	}
});

export default router;

