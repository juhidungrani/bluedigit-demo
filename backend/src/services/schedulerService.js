/** @format */

import cron from 'node-cron';
import config from '../config/index.js';
import imageGenerationService from './imageGenerationService.js';
import imageCompositionService from './imageCompositionService.js';
import storageService from './storageService.js';

class SchedulerService {
	constructor() {
		this.cronJob = null;
	}

	start() {
		if (this.cronJob) {
			this.stop();
		}

		let cronExpression;
		let logMessage;

		if (config.generateEvery30Seconds) {
			cronExpression = '*/30 * * * * *';
			logMessage = `Starting scheduler to run every 30 seconds (cron: ${cronExpression})`;
		} else if (config.scheduleEnabled) {
			const [hours, minutes] = config.scheduleTime.split(':');
			cronExpression = `${minutes} ${hours} * * *`;
			logMessage = `Starting daily scheduler at ${config.scheduleTime} (cron: ${cronExpression})`;
		} else {
			console.log('Scheduler is disabled');
			return;
		}

		console.log(logMessage);

		this.cronJob = cron.schedule(
			cronExpression,
			async () => {
				console.log('Running scheduled image generation...');
				try {
					await this.generateScheduledImage();
				} catch (error) {
					console.error('Error in scheduled image generation:', error);
				}
			},
			{
				scheduled: true,
				timezone: 'UTC',
			}
		);
	}

	stop() {
		if (this.cronJob) {
			this.cronJob.stop();
			this.cronJob = null;
			console.log('Scheduler stopped');
		}
	}

	async generateScheduledImage() {
		try {
			const prompt = config.defaultPrompt;
			const headerText = config.headerText;
			const footerText = config.footerText;

			console.log(`Generating image with prompt: ${prompt}`);

			// Generate AI image
			const aiImageBuffer = await imageGenerationService.generateImage(prompt);

			// Compose with header and footer
			const finalImageBuffer = await imageCompositionService.composeImage(
				aiImageBuffer,
				headerText,
				footerText
			);

			// Save image
			const metadata = await storageService.saveImage(
				finalImageBuffer,
				prompt,
				{
					type: 'scheduled',
					scheduledAt: new Date().toISOString(),
				}
			);

			console.log(
				`Scheduled image generated successfully: ${metadata.relativePath}`
			);
			return metadata;
		} catch (error) {
			console.error('Error generating scheduled image:', error);
			throw error;
		}
	}

	updateSchedule() {
		this.stop();
		this.start();
	}
}

export default new SchedulerService();
