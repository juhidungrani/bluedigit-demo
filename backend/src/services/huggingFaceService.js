/** @format */

// Hugging Face Inference API service (FREE tier available)
import config from '../config/index.js';

class HuggingFaceService {
	constructor() {
		this.apiKey = config.huggingFaceApiKey || process.env.HUGGINGFACE_API_KEY;
		// Using a simpler, more reliable model for free tier
		// Try different models if one doesn't work
		// Models that work with Hugging Face Inference API
		this.models = [
			'prompthero/openjourney-v4',
			// 'stabilityai/stable-diffusion-2-1-base',
			// 'stabilityai/stable-diffusion-xl-base-1.0',
			// 'runwayml/stable-diffusion-v1-5',
			// 'stabilityai/stable-diffusion-2-1',
		];
		this.currentModelIndex = 0;
	}

	async generateImage(prompt, size = '512x512') {
		try {
			const model = this.models[this.currentModelIndex];

			const headers = {
				'Content-Type': 'application/json',
			};

			// API key is required
			if (!this.apiKey) {
				throw new Error(
					'Hugging Face API key is required. Please get a free token from https://huggingface.co/settings/tokens and add HUGGINGFACE_API_KEY to your .env file.'
				);
			}

			headers['Authorization'] = `Bearer ${this.apiKey}`;

			// Try inference endpoint first (may still work with API key)
			let apiUrl = `https://api-inference.huggingface.co/models/${model}`;
			let requestBody = {
				inputs: prompt,
			};

			let response = await fetch(apiUrl, {
				method: 'POST',
				headers: headers,
				body: JSON.stringify(requestBody),
			});

			// If inference endpoint says deprecated, try router endpoint
			if (!response.ok) {
				const responseText = await response.text();

				if (
					responseText.includes('no longer supported') ||
					response.status === 404
				) {
					// Try router endpoint
					console.log('Trying router endpoint...');
					apiUrl = 'https://router.huggingface.co/hf-inference';
					requestBody = {
						model: model,
						inputs: prompt,
					};

					response = await fetch(apiUrl, {
						method: 'POST',
						headers: headers,
						body: JSON.stringify(requestBody),
					});
				}

				// If still 404, try next model
				if (!response.ok && response.status === 404) {
					if (this.currentModelIndex < this.models.length - 1) {
						this.currentModelIndex++;
						console.log(
							`Model ${model} not found, trying next model: ${
								this.models[this.currentModelIndex]
							}`
						);
						return await this.generateImage(prompt, size);
					}
				}
			}

			if (!response || !response.ok) {
				// Error handling is done above, but check for 503 (model loading)

				// Hugging Face returns errors in different formats
				if (response && response.status === 503) {
					// Model is loading, wait and retry
					await new Promise((resolve) => setTimeout(resolve, 10000)); // Wait 10 seconds
					return await this.generateImage(prompt, size); // Retry once
				}

				let errorMessage = 'Hugging Face API error';
				if (response) {
					try {
						// Clone response to read text multiple times if needed
						const responseClone = response.clone();
						const errorText = await responseClone.text();

						// Check for deprecated endpoint message
						if (errorText.includes('no longer supported')) {
							errorMessage =
								'Hugging Face endpoint format has changed. Please update your code to use the router endpoint.';
						} else {
							let errorData;
							try {
								errorData = JSON.parse(errorText);
							} catch {
								errorData = { error: errorText };
							}
							errorMessage =
								errorData.error ||
								errorData.message ||
								`Hugging Face API error: ${response.statusText} (Status: ${response.status})`;
						}
					} catch (e) {
						errorMessage = `Hugging Face API error: ${response.statusText} (Status: ${response.status})`;
					}
				} else {
					errorMessage = 'Failed to connect to Hugging Face API';
				}

				throw new Error(errorMessage);
			}

			// Hugging Face returns image as blob
			const imageBlob = await response.blob();
			const imageBuffer = await imageBlob.arrayBuffer();

			return Buffer.from(imageBuffer);
		} catch (error) {
			console.error('Error generating image with Hugging Face:', error);

			if (error.message.includes('503') || error.message.includes('loading')) {
				throw new Error(
					'Model is loading. Please wait a moment and try again. (Hugging Face free tier may take 20-30 seconds to load the model on first request)'
				);
			} else if (
				error.message.includes('429') ||
				error.message.includes('rate limit')
			) {
				throw new Error(
					'Rate limit exceeded. Hugging Face free tier has rate limits. Please wait a moment and try again.'
				);
			} else if (
				error.message.includes('401') ||
				error.message.includes('Unauthorized')
			) {
				throw new Error(
					'Invalid Hugging Face API key. You can use the service without an API key, but rate limits are stricter.'
				);
			}

			throw new Error(
				`Failed to generate image with Hugging Face: ${
					error.message || 'Unknown error occurred'
				}`
			);
		}
	}
}

export default new HuggingFaceService();
