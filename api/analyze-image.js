// api/analyze-image.js - Vercel Serverless Function & Express Route Handler

module.exports = async function handler(req, res) {
    // Set CORS headers
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader(
        'Access-Control-Allow-Headers',
        'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
    );

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    try {
        const { image } = req.body || {};
        
        if (!image) {
            return res.status(400).json({ error: 'No image provided.' });
        }

        const apiKey = process.env.NVIDIA_API_KEY;
        if (!apiKey) {
            return res.status(500).json({ error: 'Server configuration error: Missing NVIDIA API Key on Vercel.' });
        }

        // System prompt to ask the model to act as a structured clothing analyzer
        const systemPrompt = `You are a clothing analysis expert for "Re Thread", a circular fashion application.
Analyze the provided clothing image and extract the following details. 
Return your response ONLY as a valid JSON object wrapped in \`\`\`json blocks.
The JSON must have the following keys:
- "category": (e.g., "Leather Jacket", "Denim Jeans", "T-Shirt")
- "colour": (e.g., "Black", "Blue")
- "condition": (e.g., "Excellent", "Good", "Fair")
- "visibleWear": (Describe any scuffs, fading, or damage. Use "None visible" if perfect.)
- "material": (Identify the likely material, e.g., "Leather", "Denim", "Cotton")
- "style": (e.g., "Classic", "Vintage", "Streetwear")
- "usability": (e.g., "High", "Medium", "Low")
- "recommendedAction": (Must be one of "Trade", "Upcycle", or "Recycle")
- "explanation": (A short 1-2 sentence explanation for the recommended action)`;

        const payload = {
            model: "nvidia/nemotron-nano-12b-v2-vl",
            messages: [
                {
                    role: "user",
                    content: [
                        { type: "text", text: systemPrompt },
                        { type: "image_url", image_url: { url: image } }
                    ]
                }
            ],
            max_tokens: 512,
            temperature: 0.2
        };

        const response = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`NVIDIA API Error: ${response.status} - ${errorText}`);
        }

        const data = await response.json();
        const rawContent = data.choices[0]?.message?.content || "";

        // Validation & Parsing Layer (Extract JSON from the model's text response)
        let parsedResult = null;
        try {
            const jsonMatch = rawContent.match(/```json\s*(\{[\s\S]*?\})\s*```/) || rawContent.match(/(\{[\s\S]*\})/);
            
            if (jsonMatch && jsonMatch[1]) {
                parsedResult = JSON.parse(jsonMatch[1]);
            } else {
                throw new Error("No JSON structure found in response.");
            }
        } catch (parseError) {
            console.error("Failed to parse model output natively. Falling back. Raw output:", rawContent);
            parsedResult = {
                category: "Garment",
                colour: "Unknown",
                condition: "Unknown",
                visibleWear: "Unable to analyze accurately",
                material: "Unknown",
                style: "Casual",
                usability: "Medium",
                recommendedAction: "Trade",
                explanation: "The AI could not confidently structure the analysis, but this item can still be traded manually."
            };
        }

        return res.status(200).json(parsedResult);

    } catch (error) {
        console.error("Analysis Error:", error);
        return res.status(500).json({ error: 'Failed to analyze the image.', details: error.message });
    }
};
