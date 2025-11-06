# Free Image Generation Providers

This guide covers **completely free** options for image generation. No credit card required!

## 🆓 Free Options

### 1. Hugging Face Inference API (Recommended - FREE)

**Provider ID**: `huggingface`

**Cost**: **100% FREE** (with rate limits)

**Features:**
- ✅ Completely free, no credit card needed
- ✅ Uses Stable Diffusion XL model
- ✅ Good quality images
- ✅ API key optional (but recommended for higher rate limits)
- ⚠️ Rate limits on free tier
- ⚠️ First request may take 20-30 seconds (model loading)

**Setup:**

**⚠️ IMPORTANT: API Key Required**

The new Hugging Face router endpoint requires an API key. Get one for free:

1. Sign up at https://huggingface.co/join (FREE, no credit card)
2. Go to https://huggingface.co/settings/tokens
3. Create a new token (read access is enough)
4. Add to `.env`:
   ```env
   IMAGE_PROVIDER=huggingface
   HUGGINGFACE_API_KEY=your_free_token_here
   ```

**Note:** The API key is completely free and takes 2 minutes to set up!

**Rate Limits:**
- Without API key: ~30 requests/day
- With free API key: ~1000 requests/month
- First request may be slow (model loading)

**Quality:** Good (Stable Diffusion XL)

---

### 2. Local Stable Diffusion (100% Free, No Limits)

**Cost**: **100% FREE** (runs on your computer)

**Requirements:**
- GPU recommended (NVIDIA with 4GB+ VRAM)
- OR CPU (slower, but works)
- Python 3.8+
- ~10GB disk space

**Setup:**

1. Install Python dependencies:
   ```bash
   pip install torch torchvision diffusers transformers accelerate
   ```

2. Create a local service file (I can help set this up)

**Pros:**
- ✅ Completely free
- ✅ No rate limits
- ✅ No internet required after setup
- ✅ Full control
- ✅ Privacy (images never leave your computer)

**Cons:**
- ⚠️ Requires GPU for good performance
- ⚠️ Initial setup more complex
- ⚠️ Uses your computer resources

---

## 🎯 Quick Start with Hugging Face (FREE)

1. **Update `.env` file:**
   ```env
   IMAGE_PROVIDER=huggingface
   # Optional: Get free token from https://huggingface.co/settings/tokens
   HUGGINGFACE_API_KEY=your_free_token_here
   ```

2. **Restart backend:**
   ```bash
   cd backend
   npm start
   ```

3. **That's it!** Start generating images for free!

---

## 📊 Comparison

| Provider | Cost | Rate Limits | Quality | Setup Difficulty |
|----------|------|-------------|---------|-------------------|
| **Hugging Face** | FREE | 30-1000/day | Good | ⭐ Easy |
| **Local SD** | FREE | None | Good | ⭐⭐⭐ Medium |
| OpenAI | Paid | High | Excellent | ⭐ Easy |
| Stability AI | Paid | High | Very Good | ⭐ Easy |
| Replicate | Paid | High | Good | ⭐ Easy |

---

## 💡 Tips for Free Usage

1. **Use Hugging Face API Key**: Even though it's free, getting an API key increases your rate limits significantly

2. **Be Patient**: First request may take 20-30 seconds as the model loads. Subsequent requests are faster.

3. **Respect Rate Limits**: If you hit limits, wait a bit before trying again.

4. **Optimize Prompts**: Better prompts = better results, reducing need for regeneration

5. **Batch Requests**: If you need many images, space them out to avoid hitting rate limits

---

## 🚀 Getting Your Free Hugging Face Token

1. Go to https://huggingface.co/join
2. Sign up (completely free, no credit card)
3. Go to https://huggingface.co/settings/tokens
4. Click "New token"
5. Name it (e.g., "Image Generator")
6. Select "Read" access
7. Copy the token
8. Add to your `.env` file

**That's it!** You now have a free API key with 1000 requests/month.

---

## ⚠️ Important Notes

- **Hugging Face Free Tier**: 
  - First request is slow (model loading)
  - Rate limits apply
  - Quality is good but not as polished as paid services
  
- **For Production/High Volume**: Consider paid options for better reliability and quality

- **For Testing/Learning**: Hugging Face free tier is perfect!

---

## 🆘 Troubleshooting

**"Model is loading" error:**
- This is normal for the first request
- Wait 20-30 seconds and try again
- Model stays loaded for subsequent requests

**Rate limit errors:**
- Wait a few minutes before trying again
- Get a free API key to increase limits
- Space out your requests

**Slow generation:**
- First request is always slow (model loading)
- Subsequent requests are faster
- This is normal for free tier

---

## 🎉 Enjoy Free Image Generation!

You can now generate images completely free using Hugging Face. No credit card, no payment, just sign up and start creating!

