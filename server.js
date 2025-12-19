import express from "express";
import fetch from "node-fetch";
import cors from "cors";

console.log("Server.js Loaded");

const app = express();
app.use(cors());
app.use(express.json());

const HF_TOKEN = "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";

app.post("/generate", async (req, res) => {
    const { selectedModel, promptText, width, height } = req.body;

    console.log("Generate request:", { selectedModel, promptText, width, height });

    try {
        // Use the correct Hugging Face API endpoint
        const hfResponse = await fetch(
            `https://router.huggingface.co/models/${selectedModel}`,
            {
                
                headers: {
                    "Authorization": `Bearer ${HF_TOKEN}`,
                    "Content-Type": "application/json",
                },
                method: "POST",
                body: JSON.stringify({
                    inputs: promptText,
                    parameters: {
                        width: width,
                        height: height,
                        num_inference_steps: 20
                    }
                })
            }
        );

        console.log("HF STATUS:", hfResponse.status);
        console.log("HF CONTENT-TYPE:", hfResponse.headers.get("content-type"));

        // Check if model is loading
        if (hfResponse.status === 503) {
            const errorData = await hfResponse.json();
            console.log("Model loading:", errorData);
            
            if (errorData.error && errorData.error.includes("loading")) {
                const waitTime = errorData.estimated_time || 20;
                console.log(`Model is loading, waiting ${waitTime} seconds...`);
                
                return res.status(503).json({ 
                    error: `Model is loading. Please wait ${waitTime} seconds and try again.`,
                    estimated_time: waitTime
                });
            }
        }

        // If response is not OK, try to get error message
        if (!hfResponse.ok) {
            const contentType = hfResponse.headers.get("content-type");
            
            if (contentType && contentType.includes("application/json")) {
                const errorData = await hfResponse.json();
                console.error("HF API Error:", errorData);
                return res.status(hfResponse.status).json({ 
                    error: errorData.error || "Hugging Face API error"
                });
            }
            
            const errorText = await hfResponse.text();
            console.error("HF API Error:", errorText);
            return res.status(hfResponse.status).json({ 
                error: `Hugging Face API error: ${errorText}` 
            });
        }

        // Get the image as buffer (blob in the example)
        const buffer = Buffer.from(await hfResponse.arrayBuffer());
        
        console.log("Image buffer size:", buffer.length);
        
        // Send image
        res.set("Content-Type", "image/png");
        return res.send(buffer);

    } catch (err) {
        console.error("SERVER ERROR:", err);
        res.status(500).json({ error: `Server failed: ${err.message}` });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

