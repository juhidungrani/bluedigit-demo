import OpenAI from 'openai';
import config from '../config/index.js';

class OpenAIService {
  constructor() {
    this.client = null;
  }

  _getClient() {
    if (!this.client) {
      if (!config.openaiApiKey) {
        throw new Error('OPENAI_API_KEY is not set in environment variables');
      }
      this.client = new OpenAI({
        apiKey: config.openaiApiKey
      });
    }
    return this.client;
  }

  async generateImage(prompt, size = '1024x1024', quality = 'standard') {
    try {
      const client = this._getClient();
      const response = await client.images.generate({
        model: 'dall-e-3',
        prompt: prompt,
        n: 1,
        size: size,
        quality: quality,
        response_format: 'url'
      });

      const imageUrl = response.data[0].url;
      
      // Download the image
      const imageResponse = await fetch(imageUrl);
      const imageBuffer = await imageResponse.arrayBuffer();
      
      return Buffer.from(imageBuffer);
    } catch (error) {
      console.error('Error generating image with OpenAI:', error);
      
      // Handle specific OpenAI error codes
      if (error.code === 'billing_hard_limit_reached') {
        throw new Error('OpenAI billing limit reached. Please add credits to your OpenAI account to continue generating images.');
      } else if (error.code === 'insufficient_quota') {
        throw new Error('Insufficient OpenAI quota. Please check your account billing and usage limits.');
      } else if (error.code === 'invalid_api_key') {
        throw new Error('Invalid OpenAI API key. Please check your API key in the .env file.');
      } else if (error.status === 429) {
        throw new Error('Rate limit exceeded. Please wait a moment and try again.');
      } else if (error.status === 400) {
        throw new Error(`Invalid request: ${error.message || 'Please check your prompt and try again.'}`);
      }
      
      throw new Error(`Failed to generate image: ${error.message || 'Unknown error occurred'}`);
    }
  }
}

export default new OpenAIService();

