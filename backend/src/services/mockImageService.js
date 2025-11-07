/** @format */

// Mock/Demo Image Generation Service for testing
// Generates simple placeholder images without requiring API keys
import sharp from 'sharp';
import fs from 'fs/promises';
import path from 'path';
import config from '../config/index.js';

class MockImageService {
	constructor() {
		this.colors = [
			// Blues
			{ r: 135, g: 206, b: 250 }, // Sky blue
			{ r: 176, g: 224, b: 230 }, // Powder blue
			{ r: 70, g: 130, b: 180 }, // Steel blue
			{ r: 30, g: 144, b: 255 }, // Dodger blue
			{ r: 100, g: 149, b: 237 }, // Cornflower blue
			{ r: 72, g: 209, b: 204 }, // Medium turquoise

			// Purples & Pinks
			{ r: 221, g: 160, b: 221 }, // Plum
			{ r: 255, g: 182, b: 193 }, // Light pink
			{ r: 255, g: 20, b: 147 }, // Deep pink
			{ r: 186, g: 85, b: 211 }, // Medium orchid
			{ r: 138, g: 43, b: 226 }, // Blue violet
			{ r: 147, g: 112, b: 219 }, // Medium slate blue

			// Greens
			{ r: 144, g: 238, b: 144 }, // Light green
			{ r: 60, g: 179, b: 113 }, // Medium sea green
			{ r: 46, g: 139, b: 87 }, // Sea green
			{ r: 152, g: 251, b: 152 }, // Pale green
			{ r: 0, g: 250, b: 154 }, // Medium spring green
			{ r: 50, g: 205, b: 50 }, // Lime green

			// Oranges & Yellows
			{ r: 255, g: 218, b: 185 }, // Peach
			{ r: 255, g: 165, b: 0 }, // Orange
			{ r: 255, g: 140, b: 0 }, // Dark orange
			{ r: 255, g: 215, b: 0 }, // Gold
			{ r: 255, g: 239, b: 213 }, // Papaya whip
			{ r: 255, g: 228, b: 181 }, // Moccasin

			// Reds & Corals
			{ r: 255, g: 99, b: 71 }, // Tomato
			{ r: 250, g: 128, b: 114 }, // Salmon
			{ r: 255, g: 160, b: 122 }, // Light salmon
			{ r: 240, g: 128, b: 128 }, // Light coral
			{ r: 233, g: 150, b: 122 }, // Dark salmon

			// Teals & Cyans
			{ r: 64, g: 224, b: 208 }, // Turquoise
			{ r: 0, g: 206, b: 209 }, // Dark turquoise
			{ r: 32, g: 178, b: 170 }, // Light sea green
			{ r: 95, g: 158, b: 160 }, // Cadet blue

			// Lavenders & Lilacs
			{ r: 230, g: 230, b: 250 }, // Lavender
			{ r: 216, g: 191, b: 216 }, // Thistle
			{ r: 238, g: 130, b: 238 }, // Violet
			{ r: 199, g: 21, b: 133 }, // Medium violet red
		];
	}

	async generateImage(prompt, size = '1024x1024') {
		// Special case for the word Ganesh in the prompt
		if (prompt.toLowerCase().includes('ganesh')) {
			try {
				const imagePath = path.join(config.paths.assets, 'ganesh.jpg');
				const imageBuffer = await fs.readFile(imagePath);
				return imageBuffer;
			} catch (error) {
				console.error('Error reading ganesh.jpg:', error);
				// Fallback to gradient if the image is missing
			}
		}

		try {
			// Parse size
			const [width, height] = size.split('x').map(Number);
			const finalWidth = width || 1024;
			const finalHeight = height || 1024;

			// Simulate API delay (1-2 seconds)
			await new Promise((resolve) =>
				setTimeout(resolve, 1000 + Math.random() * 1000)
			);

			// Generate a simple gradient image based on prompt
			const imageBuffer = await this.createGradientImage(
				finalWidth,
				finalHeight,
				prompt
			);

			return imageBuffer;
		} catch (error) {
			console.error('Error generating mock image:', error);
			throw new Error(`Failed to generate mock image: ${error.message}`);
		}
	}

	async createGradientImage(width, height, prompt) {
		// Simple gradient image using Sharp
		// Pick colors based on prompt hash
		const promptHash = this.hashString(prompt);
		const color1 = this.colors[Math.abs(promptHash) % this.colors.length];
		const color2 = this.colors[Math.abs(promptHash * 2) % this.colors.length];

		// Create SVG with gradient
		const svg = `
			<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
				<defs>
					<linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
						<stop offset="0%" style="stop-color:rgb(${color1.r},${color1.g},${
			color1.b
		});stop-opacity:1" />
						<stop offset="100%" style="stop-color:rgb(${color2.r},${color2.g},${
			color2.b
		});stop-opacity:1" />
					</linearGradient>
				</defs>
				<rect width="${width}" height="${height}" fill="url(#grad)"/>
				<text x="50%" y="50%" font-family="Arial, sans-serif" font-size="${Math.min(
					48,
					width / 20
				)}" fill="white" 
					text-anchor="middle" dominant-baseline="middle" opacity="0.4" font-weight="bold">
					${this.escapeXml(prompt.substring(0, 40))}
				</text>
				<text x="50%" y="60%" font-family="Arial, sans-serif" font-size="${Math.min(
					24,
					width / 40
				)}" fill="white" 
					text-anchor="middle" dominant-baseline="middle" opacity="0.3">
					[Mock Image - Demo Mode]
				</text>
			</svg>
		`;

		// Convert SVG to PNG using Sharp
		const pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer();

		return pngBuffer;
	}

	hashString(str) {
		let hash = 0;
		for (let i = 0; i < str.length; i++) {
			const char = str.charCodeAt(i);
			hash = (hash << 5) - hash + char;
			hash = hash & hash; // Convert to 32bit integer
		}
		return hash;
	}

	escapeXml(text) {
		return text
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;')
			.replace(/"/g, '&quot;')
			.replace(/'/g, '&apos;');
	}
}

export default new MockImageService();
