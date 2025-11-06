// Replicate service (supports multiple models)
import config from '../config/index.js';

class ReplicateService {
  constructor() {
    this.apiKey = config.replicateApiKey || process.env.REPLICATE_API_TOKEN;
    this.apiUrl = 'https://api.replicate.com/v1/predictions';
    this.defaultModel = 'stability-ai/sdxl:39ed52f2a78e934b3ba6e2a89f5b1c712de7dfea535525255b1aa35c5565e08b';
  }

  async generateImage(prompt, size = '1024x1024') {
    try {
      if (!this.apiKey) {
        throw new Error('REPLICATE_API_TOKEN is not set in environment variables');
      }

      // Parse size
      const [width, height] = size.split('x').map(Number);
      
      // Create prediction
      const createResponse = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Token ${this.apiKey}`
        },
        body: JSON.stringify({
          version: this.defaultModel.split(':')[1],
          input: {
            prompt: prompt,
            width: width || 1024,
            height: height || 1024,
            num_outputs: 1,
            guidance_scale: 7.5,
            num_inference_steps: 30
          }
        })
      });

      if (!createResponse.ok) {
        const errorData = await createResponse.json().catch(() => ({}));
        throw new Error(errorData.detail || `Replicate API error: ${createResponse.statusText}`);
      }

      const prediction = await createResponse.json();
      const predictionId = prediction.id;
      const predictionUrl = `${this.apiUrl}/${predictionId}`;

      // Poll for completion
      let result = prediction;
      let attempts = 0;
      const maxAttempts = 60; // 5 minutes max

      while (result.status !== 'succeeded' && result.status !== 'failed' && attempts < maxAttempts) {
        await new Promise(resolve => setTimeout(resolve, 2000)); // Wait 2 seconds
        
        const statusResponse = await fetch(predictionUrl, {
          headers: {
            'Authorization': `Token ${this.apiKey}`
          }
        });

        if (!statusResponse.ok) {
          throw new Error(`Failed to check prediction status: ${statusResponse.statusText}`);
        }

        result = await statusResponse.json();
        attempts++;
      }

      if (result.status === 'failed') {
        throw new Error(result.error || 'Image generation failed');
      }

      if (result.status !== 'succeeded') {
        throw new Error('Image generation timed out');
      }

      // Download the image
      const imageUrl = result.output && result.output[0] ? result.output[0] : result.output;
      if (!imageUrl) {
        throw new Error('No image URL in response');
      }

      const imageResponse = await fetch(imageUrl);
      const imageBuffer = await imageResponse.arrayBuffer();
      
      return Buffer.from(imageBuffer);
    } catch (error) {
      console.error('Error generating image with Replicate:', error);
      
      if (error.message.includes('API') || error.message.includes('401') || error.message.includes('Token')) {
        throw new Error('Invalid Replicate API token. Please check your API token in the .env file.');
      } else if (error.message.includes('429')) {
        throw new Error('Rate limit exceeded. Please wait a moment and try again.');
      } else if (error.message.includes('insufficient') || error.message.includes('402')) {
        throw new Error('Insufficient Replicate credits. Please add credits to your account.');
      }
      
      throw new Error(`Failed to generate image with Replicate: ${error.message || 'Unknown error occurred'}`);
    }
  }
}

export default new ReplicateService();

