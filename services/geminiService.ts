
import { GoogleGenAI, Type } from "@google/genai";
import type { GeneratedContent } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const schema = {
  type: Type.OBJECT,
  properties: {
    titles: {
      type: Type.ARRAY,
      description: "3 to 4 unique, SEO-friendly, and engaging YouTube video titles. Each title should be compelling and likely to attract clicks.",
      items: {
        type: Type.STRING
      }
    },
    description: {
      type: Type.STRING,
      description: "A full, SEO-optimized YouTube video description. It should be at least 3-4 paragraphs long, include relevant keywords naturally, use hashtags at the end, and have a clear structure (intro, main body, outro/CTA)."
    },
    tags: {
      type: Type.ARRAY,
      description: "A list of 10 to 15 relevant YouTube tags. Include a mix of broad and specific keywords related to the video topic.",
      items: {
        type: Type.STRING
      }
    }
  },
  required: ["titles", "description", "tags"]
};

export async function generateYouTubeContent(topic: string): Promise<GeneratedContent> {
  const prompt = `
    You are a YouTube SEO expert and content strategist.
    Your task is to generate optimized content for a YouTube video based on the following topic.
    The output must be a valid JSON object matching the provided schema.

    Video Topic: "${topic}"

    Please generate the following:
    1.  **Titles**: 3-4 unique, catchy, and SEO-friendly video titles. They should be highly clickable.
    2.  **Description**: A complete, well-structured, and SEO-optimized video description. It should be several paragraphs long, contain relevant keywords, and end with 3-5 relevant hashtags.
    3.  **Tags**: A list of 10-15 relevant YouTube tags, including both specific and general terms.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.7,
      },
    });

    const jsonText = response.text.trim();
    // Basic validation to ensure we have a JSON object
    if (!jsonText.startsWith('{') || !jsonText.endsWith('}')) {
        throw new Error('Invalid JSON response format from API.');
    }
    
    const parsedJson = JSON.parse(jsonText);
    
    // Further validation on the parsed object
    if (!parsedJson.titles || !parsedJson.description || !parsedJson.tags) {
        throw new Error('Incomplete data in JSON response from API.');
    }

    return parsedJson as GeneratedContent;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Could not generate content from AI. Please check the console for more details.");
  }
}
