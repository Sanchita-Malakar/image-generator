# image-generator
# 🎨 AI Image Generator

A free, unlimited AI image generation web application powered by Puter.js. Generate stunning images using multiple AI models including Stable Diffusion, DALL-E, and more - all without API keys or server setup!


## ✨ Features

- 🆓 **Completely Free** - No API keys, no sign-ups, no hidden costs
- 🎯 **Multiple AI Models** - Choose from various state-of-the-art models
- 🎲 **Random Prompts** - Get creative inspiration with random prompt generator
- 🌓 **Dark/Light Theme** - Comfortable viewing in any lighting condition
- 📦 **Batch Generation** - Generate up to 4 images at once
- 💾 **Download Images** - Save your creations directly to your device
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile
- ⚡ **No Backend Required** - Pure frontend implementation

## 🚀 Quick Start

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, or Edge)
- Internet connection
- No additional installations required!

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ai-image-generator.git
   cd ai-image-generator
   ```

2. **Open in browser**
   ```bash
   # Simply open index.html in your browser
   # Or use a local server (optional)
   python -m http.server 8000
   # Then visit http://localhost:8000
   ```

That's it! No npm install, no build process, no configuration needed.

## 📁 Project Structure

```
ai-image-generator/
│
├── index.html          # Main HTML file
├── style.css           # Styling and themes
├── script.js           # Application logic
└── README.md          # Project documentation
```

## 🎯 Usage

1. **Enter a Prompt**
   - Type your image description in the text area
   - Or click the dice icon (🎲) for a random creative prompt

2. **Select Options**
   - **Model**: Choose your preferred AI model
   - **Image Count**: Select how many images to generate (1-4)
   - **Aspect Ratio**: Choose between Square, Landscape, or Portrait

3. **Generate**
   - Click the "Generate" button
   - Wait for your images to be created (usually 5-15 seconds per image)

4. **Download**
   - Hover over any generated image
   - Click the download button to save it

## 🤖 Available AI Models

- **stabilityai/stable-diffusion-2-1** - High-quality, versatile image generation
- **runwayml/stable-diffusion-v1-5** - Fast and reliable results
- **prompthero/openjourney** - Artistic and creative outputs

### Additional Models (Can be added)

According to Puter.js documentation, you can also use:
- `dall-e-3` - OpenAI's DALL-E 3
- `dall-e-2` - OpenAI's DALL-E 2
- `gpt-image-1` - GPT Image model
- `gemini-2.5-flash-image-preview` - Google's Gemini
- `stabilityai/stable-diffusion-3-medium` - Stable Diffusion 3
- `black-forest-labs/FLUX.1-schnell` - Flux models

## 🎨 Customization

### Adding New Models

Edit the `index.html` file and add options to the model select:

```html
<select class="custom-select" id="model-select" required>
    <option value="your-model-name">Your Model Name</option>
</select>
```

### Changing Theme Colors

Edit CSS variables in `style.css`:

```css
:root {
    --primary-color: #6366f1;    /* Main accent color */
    --secondary-color: #8b5cf6;  /* Secondary accent */
    /* Modify other colors as needed */
}
```

### Adding Custom Prompts

Edit the `samplePrompts` array in `script.js`:

```javascript
const samplePrompts = [
    "Your custom prompt here",
    "Another creative prompt",
    // Add more prompts...
];
```

## 🛠️ Technical Details

### Technologies Used

- **HTML5** - Structure and markup
- **CSS3** - Styling with custom properties and animations
- **Vanilla JavaScript** - Application logic
- **Puter.js** - AI image generation API
- **Font Awesome** - Icons

### Browser Support

- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Opera (Latest)

### Key Features Implementation

**Theme Switching**
- Uses CSS custom properties for seamless theme transitions
- Persists across page reloads (can be enhanced with localStorage)

**Parallel Image Generation**
- Multiple images generate simultaneously for faster results
- Each image has its own loading state

**Error Handling**
- Graceful error messages if generation fails
- Retry capability built-in

## 📝 How It Works

1. **User Input**: User enters a prompt and selects options
2. **API Call**: Puter.js sends request to AI model
3. **Processing**: AI generates image based on prompt
4. **Display**: Image is rendered in the gallery
5. **Download**: User can save image locally

The "User-Pays" model means each user covers their own usage costs through Puter, allowing developers to offer this for free!

## 🐛 Troubleshooting

### Images Not Generating?

- Check your internet connection
- Try a different AI model
- Refresh the page and try again
- Check browser console for errors

### Slow Generation?

- Some models take longer than others
- Complex prompts may require more processing time
- Try generating fewer images at once

### Download Not Working?

- Ensure pop-ups are not blocked
- Check browser download permissions
- Try right-click → "Save image as"

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Ideas for Contributions

- Add more AI models
- Implement image editing features
- Add prompt history
- Create image variations
- Add style presets
- Implement image upscaling

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Puter.js](https://puter.com) - For providing free AI image generation API
- [Font Awesome](https://fontawesome.com) - For beautiful icons
- [Stability AI](https://stability.ai) - For Stable Diffusion models
- All the amazing AI researchers and developers

## 📧 Contact

Have questions or suggestions? Feel free to:

- Open an issue on GitHub
- Submit a pull request
- Contact the maintainer

## 🌟 Show Your Support

If you found this project helpful, please consider:

- ⭐ Starring the repository
- 🍴 Forking for your own use
- 📢 Sharing with others
- 🐛 Reporting bugs or issues

---

**Made with ❤️ and AI**

Happy Image Generating! 🎨✨
