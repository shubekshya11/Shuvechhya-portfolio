# Project Images

Place project screenshots in this directory with the following filenames:

## Selected Projects
- `workride.png` - WorkRide employee ride-sharing platform screenshot
- `careerconnect.png` - CareerConnect job portal screenshot
- `nemt.png` - Guideway NEMT non-emergency medical transportation website screenshot
- `trinova.png` - Educational Consultancy Platform screenshot

## Image Specifications for Crisp Display

All projects use the same size for uniform display:

- **Format**: PNG (recommended) or high-quality JPG
- **Dimensions**: 1200px width × 750px height (16:10 aspect ratio)
- **Quality**: Maximum quality (100% for PNG, 95+ for JPG)
- **File size**: Aim for under 1MB but prioritize quality over size
- **Color space**: sRGB
- **No compression artifacts** - avoid over-compression

## Tips for Crisp Screenshots

1. **Take screenshots at 2x or higher scale** for retina displays
2. **Use vector graphics** where possible (SVG → PNG export)
3. **Avoid browser scaling** - set browser zoom to 100% before capturing
4. **Use lossless formats** (PNG) for UI screenshots with text
5. **Keep text readable** - ensure UI text is at least 12px in the original
6. **Test on different displays** to ensure crispness across devices

## Next.js Image Configuration

The portfolio uses Next.js Image component with:
- `quality={95}` - High quality to avoid compression
- Responsive `sizes` for optimal loading
- `priority` for featured project to load immediately
- `object-cover` to maintain aspect ratio
