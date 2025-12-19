console.log("JS Loaded");

const themeToggle = document.querySelector(".theme-toggle");
const promptform = document.querySelector(".prompt-form");
const promptinput = document.querySelector(".prompt-input");
const promptBtn = document.querySelector(".prompt-btn");
const modelSelect = document.querySelector("#model-select");
const countSelect = document.querySelector("#count-select");
const ratioSelect = document.querySelector("#ratio-select");
const gridGallary = document.querySelector(".galary-grid");

const examplePrompts = [
    "A futuristic cityscape at sunset, with flying cars and neon lights",
    "A serene forest scene with a crystal-clear river and wildlife",
    "A majestic mountain range under a starry night sky",
    "A bustling marketplace in a fantasy world, filled with colorful stalls and exotic goods",
    "A close-up portrait of a mythical creature with intricate details and vibrant colors",
];

// Theme setup
(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDarkTheme = savedTheme === "dark" || (!savedTheme && prefersDark);
    document.body.classList.toggle("dark-theme", isDarkTheme);
    themeToggle.querySelector("i").className = isDarkTheme ? "fa-solid fa-sun" : "fa-solid fa-moon";
})();

const toggleTheme = () => {
    const isDarkTheme = document.body.classList.toggle("dark-theme");
    localStorage.setItem("theme", isDarkTheme ? "dark" : "light");
    themeToggle.querySelector("i").className = isDarkTheme ? "fa-solid fa-sun" : "fa-solid fa-moon";
};

// Calculate width/height based on chosen ratio
const getImageDimensions = (aspectRatio, baseSize = 512) => {
    const [width, height] = aspectRatio.split("/").map(Number);
    const scaleFactor = baseSize / Math.sqrt(width * height);

    let calculateWidth = Math.round(width * scaleFactor);
    let calculateHeight = Math.round(height * scaleFactor);

    // Ensure dimensions are multiple of 64
    calculateWidth = Math.round(calculateWidth / 64) * 64;
    calculateHeight = Math.round(calculateHeight / 64) * 64;
    
    return {
        width: calculateWidth, 
        height: calculateHeight
    };
};

const updateImageCard = (imgindex, imgUrl) => {
    const imgCard = document.getElementById(`img-card-${imgindex}`);
    if (!imgCard) return;

    imgCard.classList.remove("loading");

    imgCard.innerHTML = `
        <img src="${imgUrl}" class="result-img" />
        <div class="img-overlay">
            <a href="${imgUrl}" class="img-download-btn" download="${Date.now()}.png">
                <i class="fa-solid fa-download"></i>
            </a>
        </div>`;
};

// Send request to server to generate images
const generateImage = async (selectedModel, imageCount, aspectRatio, promptText) => {
    const { width, height } = getImageDimensions(aspectRatio);

    const imagePromises = Array.from({ length: imageCount }, async (_, index) => {
        try {
            const response = await fetch("http://localhost:3000/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ selectedModel, promptText, width, height }),
            });

            console.log("Request:", { selectedModel, promptText, width, height });
            console.log("Response status:", response.status);
            console.log("Response content-type:", response.headers.get("content-type"));

            // Always try to read as text first to see what we got
            const responseText = await response.text();
            console.log("Response body:", responseText);

            if (!response.ok) {
                console.error("Server error - Status:", response.status);
                try {
                    const errorData = JSON.parse(responseText);
                    console.error("Error details:", errorData);
                } catch {
                    console.error("Error text:", responseText);
                }
                return;
            }

            // Check content type
            const contentType = response.headers.get("content-type");
            
            // If it's JSON, it's an error
            if (contentType && contentType.includes("application/json")) {
                try {
                    const errorData = JSON.parse(responseText);
                    console.error("Server returned error:", errorData);
                } catch {
                    console.error("JSON parse failed:", responseText);
                }
                return;
            }

            // Convert text back to blob for image
            const blob = new Blob([responseText], { type: contentType || 'image/png' });
            console.log("Blob size:", blob.size);

            // Check if blob is valid image
            if (blob.size < 1000) {
                console.error("Server returned invalid image (too small)");
                console.error("Response was:", responseText.substring(0, 200));
                return;
            }

            updateImageCard(index, URL.createObjectURL(blob));

        } catch (error) {
            console.error("Fetch failed:", error);
        }
    });

    await Promise.allSettled(imagePromises);
};

const createImageCards = (selectedModel, imageCount, aspectRatio, promptText) => {
    gridGallary.innerHTML = "";

    for (let i = 0; i < imageCount; i++) {
        gridGallary.innerHTML += `
            <div class="img-card loading" id="img-card-${i}" style="aspect-ratio:${aspectRatio}">
                <div class="status-container">
                    <div class="spinner"></div>
                    <p class="status-text">Generating...</p>
                </div>
            </div>`;
    }

    generateImage(selectedModel, imageCount, aspectRatio, promptText);
};

const handleFormSubmit = (e) => {
    e.preventDefault();

    const selectedModel = modelSelect.value;
    const imageCount = parseInt(countSelect.value) || 1;
    const aspectRatio = ratioSelect.value || "1/1";
    const promptText = promptinput.value.trim();

    if (!promptText) {
        alert("Please enter a prompt!");
        return;
    }

    createImageCards(selectedModel, imageCount, aspectRatio, promptText);
};

promptBtn.addEventListener("click", () => {
    const prompt = examplePrompts[Math.floor(Math.random() * examplePrompts.length)];
    promptinput.value = prompt;
    promptinput.focus();
});

promptform.addEventListener("submit", handleFormSubmit);
themeToggle.addEventListener("click", toggleTheme);