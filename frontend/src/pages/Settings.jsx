/** @format */

import React, { useState, useEffect } from 'react';
import { configAPI, scheduleAPI } from '../services/api';
import './Settings.css';

function Settings() {
	const [config, setConfig] = useState({
		headerText: '',
		footerText: '',
		scheduleTime: '09:00',
		scheduleEnabled: false,
		generateEvery30Seconds: false,
		defaultPrompt: '',
	});
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState(null);
	const [success, setSuccess] = useState(null);

	useEffect(() => {
		loadSettings();
	}, []);

	const loadSettings = async () => {
		try {
			setLoading(true);
			const [configResponse, scheduleResponse] = await Promise.all([
				configAPI.get(),
				scheduleAPI.get(),
			]);

			setConfig({
				headerText: configResponse.data.headerText || '',
				footerText: configResponse.data.footerText || '',
				scheduleTime: scheduleResponse.data.scheduleTime || '09:00',
				scheduleEnabled: scheduleResponse.data.scheduleEnabled || false,
				generateEvery30Seconds: scheduleResponse.data.generateEvery30Seconds || false,
				defaultPrompt: scheduleResponse.data.defaultPrompt || '',
			});
			setError(null);
		} catch (err) {
			setError('Failed to load settings');
			console.error(err);
		} finally {
			setLoading(false);
		}
	};

	const handleConfigUpdate = async (e) => {
		e.preventDefault();
		try {
			setSaving(true);
			setError(null);
			setSuccess(null);

			await configAPI.update({
				headerText: config.headerText,
				footerText: config.footerText,
			});

			setSuccess('Configuration updated successfully!');
		} catch (err) {
			setError(err.response?.data?.message || 'Failed to update configuration');
			console.error(err);
		} finally {
			setSaving(false);
		}
	};

	const handleScheduleUpdate = async (e) => {
		e.preventDefault();
		try {
			setSaving(true);
			setError(null);
			setSuccess(null);

			await scheduleAPI.update({
				scheduleTime: config.scheduleTime,
				scheduleEnabled: config.scheduleEnabled,
				generateEvery30Seconds: config.generateEvery30Seconds,
				defaultPrompt: config.defaultPrompt,
			});

			setSuccess('Schedule updated successfully!');
		} catch (err) {
			setError(err.response?.data?.message || 'Failed to update schedule');
			console.error(err);
		} finally {
			setSaving(false);
		}
	};

	if (loading) {
		return <div className='loading'>Loading settings...</div>;
	}

	return (
		<div className='settings'>
			<div className='card'>
				<h2>Header & Footer Configuration</h2>
				<form onSubmit={handleConfigUpdate}>
					{error && <div className='error'>{error}</div>}
					{success && <div className='success'>{success}</div>}

					<div className='form-group'>
						<label htmlFor='headerText'>Header Text</label>
						<input
							id='headerText'
							type='text'
							value={config.headerText}
							onChange={(e) =>
								setConfig({ ...config, headerText: e.target.value })
							}
							placeholder='Text to display in header'
						/>
					</div>

					<div className='form-group'>
						<label htmlFor='footerText'>Footer Text</label>
						<input
							id='footerText'
							type='text'
							value={config.footerText}
							onChange={(e) =>
								setConfig({ ...config, footerText: e.target.value })
							}
							placeholder='Text to display in footer'
						/>
					</div>

					<button
						type='submit'
						className='btn btn-primary'
						disabled={saving}
					>
						{saving ? 'Saving...' : 'Save Configuration'}
					</button>
				</form>
			</div>

			<div className='card'>
				<h2>Interval Schedule</h2>
				<form onSubmit={handleScheduleUpdate}>
					{error && <div className='error'>{error}</div>}
					{success && <div className='success'>{success}</div>}
					<div className='form-group'>
						<div className='toggle-switch'>
							<label htmlFor='generateEvery30Seconds'>Generate Image Every 30 Seconds</label>
							<input
								id='generateEvery30Seconds'
								type='checkbox'
								checked={config.generateEvery30Seconds}
								onChange={(e) =>
									setConfig({ ...config, generateEvery30Seconds: e.target.checked })
								}
							/>
						</div>
					</div>
					<button
						type='submit'
						className='btn btn-primary'
						disabled={saving}
					>
						{saving ? 'Saving...' : 'Save Schedule'}
					</button>
				</form>
			</div>

			<div className='card'>
				<h2>Daily Schedule Configuration</h2>
				<form onSubmit={handleScheduleUpdate}>
					{error && <div className='error'>{error}</div>}
					{success && <div className='success'>{success}</div>}

					<div className='form-group'>
						<div className='toggle-switch'>
							<label htmlFor='scheduleEnabled'>Enable Daily Generation</label>
							<input
								id='scheduleEnabled'
								type='checkbox'
								checked={config.scheduleEnabled}
								onChange={(e) =>
									setConfig({ ...config, scheduleEnabled: e.target.checked })
								}
							/>
						</div>
					</div>

					<div className='form-group'>
						<label htmlFor='scheduleTime'>
							Generation Time (24-hour format)
						</label>
						<input
							id='scheduleTime'
							type='time'
							value={config.scheduleTime}
							onChange={(e) =>
								setConfig({ ...config, scheduleTime: e.target.value })
							}
							required
						/>
					</div>

					<div className='form-group'>
						<label htmlFor='defaultPrompt'>
							Default Prompt for Scheduled Generation
						</label>
						<textarea
							id='defaultPrompt'
							value={config.defaultPrompt}
							onChange={(e) =>
								setConfig({ ...config, defaultPrompt: e.target.value })
							}
							placeholder='Prompt to use for daily automated generation'
							rows='4'
						/>
					</div>

					<button
						type='submit'
						className='btn btn-primary'
						disabled={saving}
					>
						{saving ? 'Saving...' : 'Save Schedule'}
					</button>
				</form>
			</div>
		</div>
	);
}

export default Settings;
