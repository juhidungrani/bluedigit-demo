# AI Image Generator Automation

An automation solution with a management interface that generates AI images with customizable headers and footers. Supports multiple AI providers (OpenAI DALL-E, Stability AI, Replicate) and both daily automated generation and on-demand generation.

## Features

- **On-Demand Generation**: Generate images instantly with custom prompts
- **Daily Automation**: Schedule automatic image generation at specified times
- **Header & Footer**: Add static logo and dynamic text to generated images
- **Image Management**: View, browse, and download all generated images
- **Configuration**: Customize header/footer text and schedule settings

## Project Structure

```
Bluedigit_task/
├── backend/              # Node.js/Express backend
│   ├── src/
│   │   ├── config/       # Configuration management
│   │   ├── routes/       # API routes
│   │   ├── services/     # Business logic services
│   │   └── server.js     # Express server
│   ├── assets/           # Static assets (logo.png)
│   ├── public/           # Generated images storage
│   └── package.json
├── frontend/             # React frontend
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API client
│   │   └── App.jsx
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- **No API keys needed for testing!** (Mock mode is default)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   NODE_ENV=development
   
   # Mock mode (default - no API key needed!)
   IMAGE_PROVIDER=mock
   
   # OR use a real provider:
   # IMAGE_PROVIDER=huggingface
   # HUGGINGFACE_API_KEY=your_key_here
   ```
   
   **📚 Documentation:**
   - **Mock Mode**: See [MOCK_MODE.md](./MOCK_MODE.md) for testing without API keys
   - **Free Providers**: See [FREE_PROVIDERS.md](./FREE_PROVIDERS.md) for free setup
   - **All Providers**: See [PROVIDERS.md](./PROVIDERS.md) for complete provider guide

4. (Optional) Add your logo:
   - Place your logo file as `backend/assets/logo.png`
   - Supported formats: PNG, JPG, SVG
   - Recommended size: 80x80px or larger

5. Start the backend server:
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will run on `http://localhost:3000`

## Usage

### Generating Images On-Demand

1. Navigate to the "Generate" page
2. Enter your image prompt
3. (Optional) Customize header and footer text
4. Click "Generate Image"
5. Wait for the image to be generated and displayed

### Setting Up Daily Automation

1. Navigate to the "Settings" page
2. Enable "Daily Generation"
3. Set the generation time (24-hour format)
4. Enter a default prompt for scheduled generations
5. Click "Save Schedule"

### Configuring Header & Footer

1. Navigate to the "Settings" page
2. Enter your desired header text
3. Enter your desired footer text
4. Click "Save Configuration"

These settings will be used for all future image generations unless overridden during on-demand generation.

### Viewing Generated Images

- **Dashboard**: View the 6 most recent images
- **Gallery**: Browse all generated images with pagination

## API Endpoints

### Image Generation
- `POST /api/generate` - Generate image on-demand
- `GET /api/images` - List all images
- `GET /api/images/:id` - Get image metadata
- `GET /api/images/:date/:filename` - Serve image file

### Configuration
- `GET /api/config` - Get current configuration
- `PUT /api/config` - Update header/footer configuration

### Schedule
- `GET /api/schedule` - Get schedule configuration
- `POST /api/schedule` - Update schedule configuration

## Storage

Generated images are stored in `backend/public/generated/` organized by date:
```
public/generated/
├── 2024-01-15/
│   ├── image-2024-01-15T10-30-00-000Z.png
│   └── image-2024-01-15T10-30-00-000Z.png.json
└── 2024-01-16/
    └── ...
```

Each image has an associated JSON metadata file containing:
- Prompt used
- Generation timestamp
- Header/footer text used
- Generation type (on-demand or scheduled)

## Configuration File

Configuration is stored in `backend/config.json` and includes:
- `headerText`: Default header text
- `footerText`: Default footer text
- `scheduleTime`: Daily generation time (HH:MM format)
- `scheduleEnabled`: Whether daily generation is enabled
- `defaultPrompt`: Default prompt for scheduled generations

## Notes

- The logo file should be placed at `backend/assets/logo.png`
- If no logo is provided, the header will display only text
- Generated images are 1024x1024 pixels (DALL-E 3 standard size)
- Header adds 150px height, footer adds 100px height to the final image
- Daily scheduler uses UTC timezone

## Image Generation Providers

This application supports multiple AI image generation providers:

- **🎨 Mock Mode**: **100% FREE** - No API keys needed! (Default - for testing)
- **🆓 Hugging Face**: **100% FREE** - Free API key required
- **OpenAI DALL-E 3**: Highest quality, professional results
- **Stability AI**: Cost-effective with good quality
- **Replicate**: Most affordable, multiple models available

**📚 Documentation:**
- **Mock Mode**: [MOCK_MODE.md](./MOCK_MODE.md) - Test without API keys
- **Free Setup**: [FREE_PROVIDERS.md](./FREE_PROVIDERS.md) - Free provider guide
- **All Providers**: [PROVIDERS.md](./PROVIDERS.md) - Complete provider information

## Troubleshooting

- **API errors**: Ensure your API key is valid and you have sufficient credits/quota
- **Provider not working**: Check that `IMAGE_PROVIDER` in `.env` matches your API key
- **Image composition errors**: Check that the logo file exists and is a valid image format
- **Scheduler not running**: Verify that `scheduleEnabled` is set to `true` in settings
- **Port conflicts**: Change the PORT in `.env` if 5000 is already in use

