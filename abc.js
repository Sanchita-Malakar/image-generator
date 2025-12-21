// Get DOM elements
const promptForm = document.querySelector('.prompt-form');
const promptInput = document.querySelector('.prompt-input');
const promptBtn = document.querySelector('.prompt-btn');
const modelSelect = document.getElementById('model-select');
const countSelect = document.getElementById('count-select');
const ratioSelect = document.getElementById('ratio-select');
const generateBtn = document.querySelector('.generate-btn');
const galleryGrid = document.querySelector('.galary-grid');
const themeToggle = document.querySelector('.theme-toggle');

// Sample prompts for random generation
const samplePrompts = [
    "A peaceful mountain landscape at sunset with vibrant colors",
    "A futuristic city with flying cars and neon lights",
    "A magical forest with glowing mushrooms and fireflies",
    "An astronaut riding a horse on Mars",
    "A cozy coffee shop on a rainy day with warm lighting",
    "A dragon flying over a medieval castle",
    "An underwater city with colorful coral and fish",
    "A steampunk robot in a Victorian garden",
    "Northern lights over a frozen lake with mountains",
    "A treehouse village in an ancient forest"
];

// Random prompt generator
promptBtn.addEventListener('click', () => {
    const randomPrompt = samplePrompts[Math.floor(Math.random() * samplePrompts.length)];
    promptInput.value = randomPrompt;
});

// Theme toggle
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const icon = themeToggle.querySelector('i');
    if (document.body.classList.contains('dark-theme')) {
        icon.className = 'fa-solid fa-moon';
    } else {
        icon.className = 'fa-solid fa-sun';
    }
});

// Create image card
function createImageCard() {
    const imgCard = document.createElement('div');
    imgCard.className = 'img-card loading';
    
    imgCard.innerHTML = `
        <div class="status-container">
            <div class="spinner"></div>
            <p class="status-text">Generating...</p>
        </div>
        <img class="result-img" style="display: none;" />
        <div class="img-overlay">
            <button class="img-download-btn">
                <i class="fa-solid fa-download"></i>
            </button>
        </div>
    `;
    
    return imgCard;
}

// Download image
function setupDownload(card, imgElement) {
    const downloadBtn = card.querySelector('.img-download-btn');
    downloadBtn.addEventListener('click', () => {
        const link = document.createElement('a');
        link.href = imgElement.src;
        link.download = `ai-generated-${Date.now()}.png`;
        link.click();
    });
}

// Show error
function showError(card, message) {
    card.classList.remove('loading');
    card.classList.add('error');
    const statusContainer = card.querySelector('.status-container');
    statusContainer.innerHTML = `
        <i class="fa-solid fa-triangle-exclamation"></i>
        <p class="status-text">${message}</p>
    `;
}

// Generate single image
async function generateImage(prompt, model, card) {
    try {
        // Use Puter.js to generate image
        const imgElement = await puter.ai.txt2img(prompt, { model: model });
        
        // Update card with generated image
        card.classList.remove('loading');
        const resultImg = card.querySelector('.result-img');
        resultImg.src = imgElement.src;
        resultImg.style.display = 'block';
        
        // Hide status container
        card.querySelector('.status-container').style.display = 'none';
        
        // Setup download
        setupDownload(card, resultImg);
        
    } catch (error) {
        console.error('Error generating image:', error);
        showError(card, 'Failed to generate image. Please try again.');
    }
}

// Form submission
promptForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Get form values
    const prompt = promptInput.value.trim();
    const model = modelSelect.value;
    const count = parseInt(countSelect.value);
    const ratio = ratioSelect.value;
    
    // Validate inputs
    if (!prompt) {
        alert('Please enter a prompt');
        return;
    }
    
    if (!model) {
        alert('Please select a model');
        return;
    }
    
    if (!count) {
        alert('Please select image count');
        return;
    }
    
    if (!ratio) {
        alert('Please select aspect ratio');
        return;
    }
    
    // Disable generate button
    generateBtn.disabled = true;
    generateBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Generating...';
    
    // Clear previous gallery
    galleryGrid.innerHTML = '';
    
    // Generate multiple images
    for (let i = 0; i < count; i++) {
        const card = createImageCard();
        galleryGrid.appendChild(card);
        
        // Generate image (don't await to generate in parallel)
        generateImage(prompt, model, card);
    }
    
    // Re-enable button after a short delay
    setTimeout(() => {
        generateBtn.disabled = false;
        generateBtn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i>Generate';
    }, 1000);
});