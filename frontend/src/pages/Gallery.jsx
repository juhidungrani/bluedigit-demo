/** @format */

import React, { useState, useEffect } from 'react';
import { imageAPI } from '../services/api';
import './Gallery.css';

function Gallery() {
	const [images, setImages] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [offset, setOffset] = useState(0);
	const [total, setTotal] = useState(0);
	const limit = 12;

	useEffect(() => {
		loadImages();
	}, [offset]);

	useEffect(() => {
		const interval = setInterval(() => {
			if (offset === 0) {
				console.log('Polling for new images...');
				loadImages();
			}
		}, 30000); // 30 seconds

		return () => clearInterval(interval);
	}, [offset]);

	const loadImages = async () => {
		try {
			setLoading(true);
			const response = await imageAPI.list(limit, offset);
			setImages(response.data.images);
			setTotal(response.data.total);
			setError(null);
		} catch (err) {
			setError('Failed to load images');
			console.error(err);
		} finally {
			setLoading(false);
		}
	};

	const handleDownload = (image) => {
		const [date] = image.relativePath.split('/').slice(1);
		const imageUrl = imageAPI.getImageUrl(date, image.filename);

		fetch(imageUrl)
			.then((res) => res.blob())
			.then((blob) => {
				const url = window.URL.createObjectURL(blob);
				const a = document.createElement('a');
				a.href = url;
				a.download = image.filename;
				document.body.appendChild(a);
				a.click();
				window.URL.revokeObjectURL(url);
				document.body.removeChild(a);
			});
	};

	const handleDelete = async (date, filename) => {
		if (window.confirm('Are you sure you want to delete this image?')) {
			try {
				await imageAPI.deleteImage(date, filename);
				// Refresh the gallery after deletion
				loadImages();
			} catch (err) {
				console.error('Failed to delete image:', err);
				alert('Failed to delete image.');
			}
		}
	};

	return (
		<div className='gallery'>
			<div className='card'>
				<h2>Image Gallery</h2>
				<p>Total images: {total}</p>
			</div>

			{loading && <div className='loading'>Loading...</div>}
			{error && <div className='error'>{error}</div>}

			{!loading && !error && images.length === 0 && (
				<div className='card'>
					<p>No images found. Generate your first image to get started!</p>
				</div>
			)}

			{!loading && !error && images.length > 0 && (
				<>
					<div className='image-grid'>
						{images.map((image) => {
							const [date] = image.relativePath.split('/').slice(1);
							const filename = image.filename;
							const imageUrl = imageAPI.getImageUrl(date, filename);

							return (
								<div
									key={image.relativePath}
									className='image-card'
								>
									<img
										src={imageUrl}
										alt={image.prompt}
									/>
									<div className='image-card-info'>
										<h3>{image.prompt}</h3>
										<p>{new Date(image.generatedAt).toLocaleString()}</p>
										{image.type && <p className='image-type'>{image.type}</p>}
									</div>
									<div className='image-card-actions'>
										<button
											className='btn btn-primary'
											onClick={() => handleDownload(image)}
										>
											Download
										</button>
										<button
											className='btn btn-danger'
											onClick={() => handleDelete(date, filename)}
										>
											Delete
										</button>
									</div>
								</div>
							);
						})}
					</div>

					<div className='pagination'>
						<button
							className='btn btn-secondary'
							onClick={() => setOffset(Math.max(0, offset - limit))}
							disabled={offset === 0}
						>
							Previous
						</button>
						<span>
							Page {Math.floor(offset / limit) + 1} of{' '}
							{Math.ceil(total / limit)}
						</span>
						<button
							className='btn btn-secondary'
							onClick={() => setOffset(offset + limit)}
							disabled={offset + limit >= total}
						>
							Next
						</button>
					</div>
				</>
			)}
		</div>
	);
}

export default Gallery;
