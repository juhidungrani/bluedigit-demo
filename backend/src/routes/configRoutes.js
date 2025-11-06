import express from 'express';
import config from '../config/index.js';

const router = express.Router();

// Get configuration
router.get('/config', (req, res) => {
  res.json({
    headerText: config.headerText,
    footerText: config.footerText,
    scheduleTime: config.scheduleTime,
    scheduleEnabled: config.scheduleEnabled,
    defaultPrompt: config.defaultPrompt
  });
});

// Update configuration
router.put('/config', (req, res) => {
  try {
    const { headerText, footerText, scheduleTime, scheduleEnabled, defaultPrompt } = req.body;

    if (headerText !== undefined) config.headerText = headerText;
    if (footerText !== undefined) config.footerText = footerText;
    if (scheduleTime !== undefined) config.scheduleTime = scheduleTime;
    if (scheduleEnabled !== undefined) config.scheduleEnabled = scheduleEnabled;
    if (defaultPrompt !== undefined) config.defaultPrompt = defaultPrompt;

    config.save();

    res.json({
      success: true,
      config: {
        headerText: config.headerText,
        footerText: config.footerText,
        scheduleTime: config.scheduleTime,
        scheduleEnabled: config.scheduleEnabled,
        defaultPrompt: config.defaultPrompt
      }
    });
  } catch (error) {
    console.error('Error updating config:', error);
    res.status(500).json({ 
      error: 'Failed to update configuration',
      message: error.message 
    });
  }
});

export default router;

