<!-- @format -->

# 🆓 Quick Start - FREE Version

Get started with **100% FREE** image generation in 2 minutes!

## Step 1: Get Free API Key (2 minutes)

1. Sign up at https://huggingface.co/join (FREE, no credit card)
2. Go to https://huggingface.co/settings/tokens
3. Click "New token"
4. Name it (e.g., "Image Generator")
5. Select "Read" access
6. Copy the token

## Step 2: Update .env File

Create or update `backend/.env`:

```env
PORT=5000
NODE_ENV=development
IMAGE_PROVIDER=huggingface
HUGGINGFACE_API_KEY=your_free_token_here
```

**Note:** The API key is 100% free - just takes 2 minutes to get!

## Step 3: Start the Server

```bash
cd backend
npm start
```

## Step 4: Generate Your First Image

1. Open http://localhost:3000 (frontend)
2. Go to "Generate" page
3. Enter a prompt like: "A beautiful sunset over mountains"
4. Click "Generate Image"
5. Wait 20-30 seconds (first request loads the model)
6. Enjoy your free image! 🎉

## Why API Key is Required

The new Hugging Face router endpoint requires an API key for security. Don't worry - it's:

- ✅ 100% FREE
- ✅ Takes 2 minutes to get
- ✅ No credit card needed
- ✅ Increases rate limits to 1000/month

## That's It!

You're now generating images **completely FREE**!

### Tips:

- First request is slow (model loading) - be patient!
- Subsequent requests are faster
- If you hit rate limits, wait a few minutes
- Better prompts = better results

## Need Help?

See [FREE_PROVIDERS.md](./FREE_PROVIDERS.md) for detailed information.
