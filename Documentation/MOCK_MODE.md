# Mock/Demo Mode

The application now includes a **Mock/Demo Mode** for testing without requiring any API keys!

## Features

- ✅ **No API keys needed** - Works immediately
- ✅ **Generates gradient images** - Beautiful placeholder images
- ✅ **Shows your prompt** - Displays the prompt text on the image
- ✅ **Full functionality** - Tests all features (header, footer, scheduling, etc.)
- ✅ **Fast generation** - 1-2 second delay (simulates API call)

## How to Use

### Option 1: Default (Already Set)

The mock mode is now the **default** provider. Just start your server:

```bash
cd backend
npm start
```

No configuration needed!

### Option 2: Explicit Configuration

If you want to explicitly set it, add to `backend/.env`:

```env
IMAGE_PROVIDER=mock
```

## What You'll See

Mock images are:
- **Gradient backgrounds** - Colors change based on your prompt
- **Prompt text displayed** - Shows your prompt on the image
- **"[Mock Image - Demo Mode]" label** - Indicates it's a demo image
- **Full header/footer support** - Your logo and text will be added

## Switching Back to Real APIs

When you're ready to use real image generation, update `backend/.env`:

```env
# For Hugging Face (free)
IMAGE_PROVIDER=huggingface
HUGGINGFACE_API_KEY=your_key_here

# Or for other providers
IMAGE_PROVIDER=openai
OPENAI_API_KEY=your_key_here
```

## Perfect For

- ✅ Testing the application
- ✅ Demonstrating features
- ✅ Development without API costs
- ✅ Learning the interface
- ✅ Prototyping

Enjoy testing! 🎨

