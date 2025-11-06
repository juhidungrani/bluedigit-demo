import sharp from 'sharp';
import fs from 'fs-extra';
import path from 'path';
import config from '../config/index.js';

class ImageCompositionService {
  constructor() {
    this.headerHeight = 150;
    this.footerHeight = 100;
    this.logoSize = 80;
    this.padding = 20;
  }

  async composeImage(aiImageBuffer, headerText, footerText) {
    try {
      // Get AI image dimensions
      const aiImage = sharp(aiImageBuffer);
      const aiMetadata = await aiImage.metadata();
      const aiWidth = aiMetadata.width;
      const aiHeight = aiMetadata.height;

      // Calculate final dimensions
      const finalWidth = aiWidth;
      const finalHeight = aiHeight + this.headerHeight + this.footerHeight;

      // Load logo if exists
      let logoBuffer = null;
      const logoExists = fs.existsSync(config.paths.logo);
      if (logoExists) {
        logoBuffer = await sharp(config.paths.logo)
          .resize(this.logoSize, this.logoSize, { fit: 'contain' })
          .toBuffer();
      }

      // Create header
      const headerSvg = this.createHeaderSvg(finalWidth, headerText, logoExists);
      const headerBuffer = await sharp(Buffer.from(headerSvg))
        .png()
        .toBuffer();

      // Composite header with logo if exists
      const headerComposites = [{ input: headerBuffer, top: 0, left: 0 }];
      if (logoBuffer) {
        headerComposites.push({
          input: logoBuffer,
          top: Math.floor((this.headerHeight - this.logoSize) / 2),
          left: this.padding
        });
      }

      const headerWithLogo = await sharp({
        create: {
          width: finalWidth,
          height: this.headerHeight,
          channels: 4,
          background: { r: 26, g: 26, b: 26, alpha: 1 }
        }
      })
        .composite(headerComposites)
        .png()
        .toBuffer();

      // Create footer
      const footerSvg = this.createFooterSvg(finalWidth, footerText);
      const footerBuffer = await sharp(Buffer.from(footerSvg))
        .png()
        .toBuffer();

      // Composite all layers
      const finalImage = await sharp({
        create: {
          width: finalWidth,
          height: finalHeight,
          channels: 4,
          background: { r: 255, g: 255, b: 255, alpha: 1 }
        }
      })
        .composite([
          { input: headerWithLogo, top: 0, left: 0 },
          { input: aiImageBuffer, top: this.headerHeight, left: 0 },
          { input: footerBuffer, top: this.headerHeight + aiHeight, left: 0 }
        ])
        .png()
        .toBuffer();

      return finalImage;
    } catch (error) {
      console.error('Error composing image:', error);
      throw new Error(`Failed to compose image: ${error.message}`);
    }
  }

  createHeaderSvg(width, text, hasLogo) {
    const logoX = hasLogo ? this.padding + this.logoSize + 20 : this.padding;
    
    return `
      <svg width="${width}" height="${this.headerHeight}" xmlns="http://www.w3.org/2000/svg">
        <text x="${logoX}" 
              y="${this.headerHeight / 2 + 10}" 
              font-family="Arial, sans-serif" 
              font-size="32" 
              font-weight="bold" 
              fill="#ffffff"
              dominant-baseline="middle">${this.escapeXml(text)}</text>
      </svg>
    `;
  }

  createFooterSvg(width, text) {
    return `
      <svg width="${width}" height="${this.footerHeight}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${width}" height="${this.footerHeight}" fill="#1e3a8a"/>
        <text x="${width / 2}" 
              y="${this.footerHeight / 2}" 
              font-family="Arial, sans-serif" 
              font-size="18" 
              fill="#ffffff"
              text-anchor="middle"
              dominant-baseline="middle">${this.escapeXml(text)}</text>
      </svg>
    `;
  }

  escapeXml(text) {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }
}

export default new ImageCompositionService();

