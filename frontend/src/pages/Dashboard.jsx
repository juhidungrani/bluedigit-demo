import React, { useState, useEffect } from 'react';
import { imageAPI } from '../services/api';
import './Dashboard.css';

function Dashboard() {
  const [recentImages, setRecentImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadRecentImages();
  }, []);

  const loadRecentImages = async () => {
    try {
      setLoading(true);
      const response = await imageAPI.list(6, 0);
      setRecentImages(response.data.images);
      setError(null);
    } catch (err) {
      setError('Failed to load recent images');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <div className="card">
        <h1>Dashboard</h1>
        <p>Welcome to the AI Image Generator Management Interface</p>
      </div>

      <div className="card">
        <h2>Recent Images</h2>
        {loading && <div className="loading">Loading...</div>}
        {error && <div className="error">{error}</div>}
        {!loading && !error && recentImages.length === 0 && (
          <p>No images generated yet. Start by generating your first image!</p>
        )}
        {!loading && !error && recentImages.length > 0 && (
          <div className="image-grid">
            {recentImages.map((image) => {
              const [date] = image.relativePath.split('/').slice(1);
              const filename = image.filename;
              const imageUrl = imageAPI.getImageUrl(date, filename);
              
              return (
                <div key={image.relativePath} className="image-card">
                  <img src={imageUrl} alt={image.prompt} />
                  <div className="image-card-info">
                    <h3>{image.prompt}</h3>
                    <p>{new Date(image.generatedAt).toLocaleString()}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;

