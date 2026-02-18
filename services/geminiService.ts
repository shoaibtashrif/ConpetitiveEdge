
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisReport } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateCompetitiveAnalysis(
  userUrl: string,
  competitorUrls: string[]
): Promise<AnalysisReport> {
  const model = "gemini-3-pro-preview";
  
  const prompt = `
    Analyze the following websites:
    Target Site: ${userUrl}
    Competitors: ${competitorUrls.join(", ")}

    Perform a deep competitive analysis including:
    1. PageSpeed estimates based on modern tech stacks and typical load performance.
    2. SEO metrics (Estimated backlinks, keyword ranking presence).
    3. Sentiment Analysis from Google Reviews/Public feedback.
    4. Pricing strategy positioning.
    5. Ad patterns (Social vs Search vs None).

    Format the final output as JSON according to this schema. 
    Ensure ALL metric fields are filled with numbers or strings as specified.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            userSite: {
              type: Type.OBJECT,
              properties: {
                url: { type: Type.STRING },
                metrics: {
                  type: Type.OBJECT,
                  properties: {
                    pageSpeed: { type: Type.NUMBER },
                    seoScore: { type: Type.NUMBER },
                    backlinks: { type: Type.STRING },
                    keywords: { type: Type.NUMBER }
                  },
                  required: ["pageSpeed", "seoScore", "backlinks", "keywords"]
                },
                sentiment: {
                  type: Type.OBJECT,
                  properties: {
                    score: { type: Type.NUMBER },
                    summary: { type: Type.STRING }
                  },
                  required: ["score", "summary"]
                },
                pricing: {
                  type: Type.OBJECT,
                  properties: {
                    positioning: { type: Type.STRING },
                    summary: { type: Type.STRING }
                  },
                  required: ["positioning", "summary"]
                },
                ads: {
                  type: Type.OBJECT,
                  properties: {
                    activity: { type: Type.STRING },
                    platforms: { type: Type.ARRAY, items: { type: Type.STRING } }
                  },
                  required: ["activity", "platforms"]
                }
              },
              required: ["url", "metrics", "sentiment", "pricing", "ads"]
            },
            competitors: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  url: { type: Type.STRING },
                  metrics: {
                    type: Type.OBJECT,
                    properties: {
                      pageSpeed: { type: Type.NUMBER },
                      seoScore: { type: Type.NUMBER },
                      backlinks: { type: Type.STRING },
                      keywords: { type: Type.NUMBER }
                    },
                    required: ["pageSpeed", "seoScore", "backlinks", "keywords"]
                  },
                  sentiment: {
                    type: Type.OBJECT,
                    properties: {
                      score: { type: Type.NUMBER },
                      summary: { type: Type.STRING }
                    },
                    required: ["score", "summary"]
                  },
                  pricing: {
                    type: Type.OBJECT,
                    properties: {
                      positioning: { type: Type.STRING },
                      summary: { type: Type.STRING }
                    },
                    required: ["positioning", "summary"]
                  },
                  ads: {
                    type: Type.OBJECT,
                    properties: {
                      activity: { type: Type.STRING },
                      platforms: { type: Type.ARRAY, items: { type: Type.STRING } }
                    },
                    required: ["activity", "platforms"]
                  }
                },
                required: ["url", "metrics", "sentiment", "pricing", "ads"]
              }
            },
            insights: {
              type: Type.OBJECT,
              properties: {
                trafficLossReason: { type: Type.STRING },
                competitorOutperformance: { type: Type.STRING },
                revenueGapEstimation: { type: Type.STRING },
                recommendedActions: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["trafficLossReason", "competitorOutperformance", "revenueGapEstimation", "recommendedActions"]
            }
          },
          required: ["userSite", "competitors", "insights"]
        }
      }
    });

    const result = JSON.parse(response.text.trim());
    return result as AnalysisReport;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Failed to generate competitive analysis. The AI model might have returned an incomplete response. Please try again.");
  }
}
