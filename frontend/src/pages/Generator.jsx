import React, { useState } from 'react';
import { imageAPI, configAPI } from '../services/api';
import './Generator.css';

function Generator() {
  const [prompt, setPrompt] = useState('');
  const [headerText, setHeaderText] = useState('');
  const [footerText, setFooterText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [generatedImage, setGeneratedImage] = useState(null);

  React.useEffect(() => {
    loadConfig();
  }, []);

  const loadConfig = async () => {
    try {
      const response = await configAPI.get();
      const config = response.data;
      setHeaderText(config.headerText || '');
      setFooterText(config.footerText || '');
    } catch (err) {
      console.error('Failed to load config:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!prompt.trim()) {
      setError('Please enter a prompt');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setSuccess(null);
      setGeneratedImage(null);

      const response = await imageAPI.generate(
        prompt,
        headerText || undefined,
        footerText || undefined
      );

      const image = response.data.image;
      const [date] = image.relativePath.split('/').slice(1);
      const imageUrl = imageAPI.getImageUrl(date, image.filename);
      
      setGeneratedImage({ ...image, imageUrl });
      setSuccess('Image generated successfully!');
      setPrompt(''); // Clear prompt after successful generation
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to generate image';
      
      // Provide more helpful error messages
      if (errorMessage.includes('billing') || errorMessage.includes('quota')) {
        setError(`${errorMessage} Please add credits to your OpenAI account at https://platform.openai.com/account/billing`);
      } else if (errorMessage.includes('API key')) {
        setError(`${errorMessage} Please check your backend .env file.`);
      } else {
        setError(errorMessage);
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="generator">
      <div className="card">
        <h2>Generate Image</h2>
        <form onSubmit={handleSubmit}>
          {error && <div className="error">{error}</div>}
          {success && <div className="success">{success}</div>}
          
          <div className="form-group">
            <label htmlFor="prompt">Image Prompt *</label>
            <textarea
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the image you want to generate..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="headerText">Header Text (optional)</label>
            <input
              id="headerText"
              type="text"
              value={headerText}
              onChange={(e) => setHeaderText(e.target.value)}
              placeholder="Leave empty to use default"
            />
          </div>

          <div className="form-group">
            <label htmlFor="footerText">Footer Text (optional)</label>
            <input
              id="footerText"
              type="text"
              value={footerText}
              onChange={(e) => setFooterText(e.target.value)}
              placeholder="Leave empty to use default"
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Generating...' : 'Generate Image'}
          </button>
        </form>
      </div>

      {generatedImage && (
        <div className="card">
          <h2>Generated Image</h2>
          <div className="generated-image-container">
            <img src={generatedImage.imageUrl} alt={generatedImage.prompt} />
            <div className="image-info">
              <p><strong>Prompt:</strong> {generatedImage.prompt}</p>
              <p><strong>Generated:</strong> {new Date(generatedImage.generatedAt).toLocaleString()}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Generator;

