// Abstract image generation service that supports multiple providers
import openaiService from './openaiService.js';
import stabilityAIService from './stabilityAIService.js';
import replicateService from './replicateService.js';
import huggingFaceService from './huggingFaceService.js';
import mockImageService from './mockImageService.js';
import config from '../config/index.js';

class ImageGenerationService {
  constructor() {
    this.provider = config.imageProvider || 'mock'; // Default to mock
  }

  async generateImage(prompt, size = '1024x1024', quality = 'standard') {
    switch (this.provider) {
      case 'openai':
        return await openaiService.generateImage(prompt, size, quality);
      
      case 'stability':
        return await stabilityAIService.generateImage(prompt, size);
      
      case 'replicate':
        return await replicateService.generateImage(prompt, size);
      
      case 'huggingface':
        return await huggingFaceService.generateImage(prompt, size);
      
      case 'mock':
        return await mockImageService.generateImage(prompt, size);
      
      default:
        throw new Error(`Unknown image provider: ${this.provider}`);
    }
  }

  setProvider(provider) {
    if (
      [
        'openai',
        'stability',
        'replicate',
        'huggingface',
        'mock',
      ].includes(provider)
    ) {
      this.provider = provider;
    } else {
      throw new Error(`Unsupported provider: ${provider}`);
    }
  }

  getProvider() {
    return this.provider;
  }
}

export default new ImageGenerationService();

