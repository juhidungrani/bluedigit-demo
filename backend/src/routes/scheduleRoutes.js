/** @format */

import express from 'express';
import config from '../config/index.js';
import schedulerService from '../services/schedulerService.js';

const router = express.Router();

// Get schedule configuration
router.get('/schedule', (req, res) => {
	res.json({
		scheduleTime: config.scheduleTime,
		scheduleEnabled: config.scheduleEnabled,
		generateEvery30Seconds: config.generateEvery30Seconds,
		defaultPrompt: config.defaultPrompt,
	});
});

// Update schedule configuration
router.post('/schedule', (req, res) => {
	try {
		const {
			scheduleTime,
			scheduleEnabled,
			generateEvery30Seconds,
			defaultPrompt,
		} = req.body;

		if (scheduleTime !== undefined) {
			// Validate time format (HH:MM)
			const timeRegex = /^([0-1][0-9]|2[0-3]):[0-5][0-9]$/;
			if (!timeRegex.test(scheduleTime)) {
				return res
					.status(400)
					.json({ error: 'Invalid time format. Use HH:MM (24-hour format)' });
			}
			config.scheduleTime = scheduleTime;
		}

		if (scheduleEnabled !== undefined) {
			config.scheduleEnabled = scheduleEnabled;
		}

		if (generateEvery30Seconds !== undefined) {
			config.generateEvery30Seconds = generateEvery30Seconds;
		}

		if (defaultPrompt !== undefined) {
			config.defaultPrompt = defaultPrompt;
		}

		config.save();

		// Update scheduler
		schedulerService.updateSchedule();

		res.json({
			success: true,
			schedule: {
				scheduleTime: config.scheduleTime,
				scheduleEnabled: config.scheduleEnabled,
				generateEvery30Seconds: config.generateEvery30Seconds,
				defaultPrompt: config.defaultPrompt,
			},
		});
	} catch (error) {
		console.error('Error updating schedule:', error);
		res.status(500).json({
			error: 'Failed to update schedule',
			message: error.message,
		});
	}
});

export default router;
