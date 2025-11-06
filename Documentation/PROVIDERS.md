# Image Generation Providers Guide

This application supports multiple AI image generation providers. You can switch between them by setting the `IMAGE_PROVIDER` environment variable.

> **🆓 Looking for FREE options?** See [FREE_PROVIDERS.md](./FREE_PROVIDERS.md) for completely free alternatives!

## Supported Providers

### 1. OpenAI DALL-E 3 (Default)
- **Provider ID**: `openai`
- **Quality**: Excellent, high-quality images
- **Pricing**: Pay-per-use, typically $0.04-$0.12 per image
- **Speed**: Fast (10-30 seconds)
- **API**: https://platform.openai.com/

**Setup:**
1. Get API key from https://platform.openai.com/api-keys
2. Add to `.env`:
   ```env
   IMAGE_PROVIDER=openai
   OPENAI_API_KEY=sk-your-key-here
   ```

**Pros:**
- Best image quality
- Fast generation
- Reliable API

**Cons:**
- More expensive
- Requires billing setup

---

### 2. Stability AI (Stable Diffusion XL)
- **Provider ID**: `stability`
- **Quality**: Very good, artistic images
- **Pricing**: Pay-per-use, typically $0.01-$0.05 per image
- **Speed**: Fast (5-20 seconds)
- **API**: https://platform.stability.ai/

**Setup:**
1. Get API key from https://platform.stability.ai/account/keys
2. Add to `.env`:
   ```env
   IMAGE_PROVIDER=stability
   STABILITY_API_KEY=sk-your-key-here
   ```

**Pros:**
- More affordable than OpenAI
- Good quality images
- Fast generation
- Free tier available (limited)

**Cons:**
- Slightly lower quality than DALL-E 3
- Requires account setup

---

### 3. Replicate (Multiple Models)
- **Provider ID**: `replicate`
- **Quality**: Varies by model (default: Stable Diffusion XL)
- **Pricing**: Pay-per-use, typically $0.002-$0.01 per image
- **Speed**: Moderate (30-120 seconds, async)
- **API**: https://replicate.com/

**Setup:**
1. Get API token from https://replicate.com/account/api-tokens
2. Add to `.env`:
   ```env
   IMAGE_PROVIDER=replicate
   REPLICATE_API_TOKEN=r8_your-token-here
   ```

**Pros:**
- Most affordable option
- Access to multiple models
- Good for experimentation

**Cons:**
- Slower generation (async polling)
- Quality varies by model

---

### 4. Hugging Face Inference API (FREE)
- **Provider ID**: `huggingface`
- **Quality**: Good (Stable Diffusion XL)
- **Pricing**: **100% FREE** (with rate limits)
- **Speed**: Moderate (20-30 seconds first request, faster after)
- **API**: https://huggingface.co/

**Setup:**
1. (Optional) Get free API token from https://huggingface.co/settings/tokens
2. Add to `.env`:
   ```env
   IMAGE_PROVIDER=huggingface
   HUGGINGFACE_API_KEY=your_free_token_here  # Optional but recommended
   ```

**Pros:**
- ✅ Completely free, no credit card needed
- ✅ Good quality images
- ✅ No payment required

**Cons:**
- Rate limits on free tier
- First request slow (model loading)
- Lower rate limits than paid services

**See [FREE_PROVIDERS.md](./FREE_PROVIDERS.md) for detailed free setup guide.**

---

## Switching Providers

To switch providers, simply update your `.env` file:

```env
# Switch to Stability AI
IMAGE_PROVIDER=stability
STABILITY_API_KEY=your-key

# Or switch to Replicate
IMAGE_PROVIDER=replicate
REPLICATE_API_TOKEN=your-token

# Or back to OpenAI
IMAGE_PROVIDER=openai
OPENAI_API_KEY=your-key
```

Then restart your backend server.

## Cost Comparison (Approximate)

| Provider | Cost per Image | Best For |
|----------|---------------|----------|
| **Hugging Face** | **FREE** | Free tier, testing, learning |
| OpenAI DALL-E 3 | $0.04 - $0.12 | Highest quality, professional use |
| Stability AI | $0.01 - $0.05 | Good balance of quality and cost |
| Replicate | $0.002 - $0.01 | Budget-friendly, experimentation |

## Recommendations

- **For Production/High Quality**: Use OpenAI DALL-E 3
- **For Cost-Effective Quality**: Use Stability AI
- **For Budget/Testing**: Use Replicate
- **For Daily Automation**: Stability AI or Replicate (lower cost)

## Getting API Keys

### OpenAI
1. Visit https://platform.openai.com/
2. Sign up or log in
3. Go to API Keys section
4. Create new secret key
5. Add billing method

### Stability AI
1. Visit https://platform.stability.ai/
2. Sign up for account
3. Go to Account → API Keys
4. Generate new API key
5. Add credits (free tier available)

### Replicate
1. Visit https://replicate.com/
2. Sign up with GitHub/Google
3. Go to Account → API Tokens
4. Create new token
5. Add payment method (pay-as-you-go)

## Troubleshooting

### Provider Not Working
- Check that the correct API key is set in `.env`
- Verify the `IMAGE_PROVIDER` matches the provider you want to use
- Check API key validity on provider's website
- Review error messages in server logs

### Rate Limits
- Each provider has different rate limits
- If you hit limits, wait or upgrade your plan
- Consider switching providers if one is rate-limited

### Billing Issues
- OpenAI: Check billing at https://platform.openai.com/account/billing
- Stability AI: Check credits at https://platform.stability.ai/account/credits
- Replicate: Check usage at https://replicate.com/account

