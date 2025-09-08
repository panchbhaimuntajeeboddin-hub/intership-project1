import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "" 
});

export interface ChatResponse {
  message: string;
  error?: boolean;
}

export async function getChatResponse(userMessage: string, userId: string): Promise<ChatResponse> {
  try {
    if (!process.env.OPENAI_API_KEY && !process.env.OPENAI_API_KEY_ENV_VAR) {
      return {
        message: "OpenAI API key not configured. Please contact support.",
        error: true
      };
    }

    const systemPrompt = `You are an AI career guidance assistant for InternMatch, an internship recommendation platform. 
    You help students with:
    - Internship search strategies
    - Resume and cover letter advice
    - Interview preparation
    - Career path guidance
    - Skill development recommendations
    - Industry insights
    
    Provide helpful, actionable advice in a friendly and professional tone. Keep responses concise but informative.
    Focus on practical steps students can take to improve their internship prospects.`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage }
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    const assistantMessage = response.choices[0]?.message?.content;
    
    if (!assistantMessage) {
      throw new Error("No response from OpenAI");
    }

    return {
      message: assistantMessage,
      error: false
    };
  } catch (error: any) {
    console.error("OpenAI API error:", error);
    
    return {
      message: "I'm having trouble connecting right now. Please try again in a moment, or contact support if the issue persists.",
      error: true
    };
  }
}

export async function analyzeProfileForRecommendations(userProfile: any): Promise<string[]> {
  try {
    if (!process.env.OPENAI_API_KEY && !process.env.OPENAI_API_KEY_ENV_VAR) {
      return [];
    }

    const prompt = `Analyze this user profile and provide 3-5 specific career advice points for internship success:
    
    Profile:
    - Major: ${userProfile.major || 'Not specified'}
    - Skills: ${userProfile.skills || 'Not specified'}
    - Interests: ${userProfile.interests?.join(', ') || 'Not specified'}
    - Work Mode: ${userProfile.workMode || 'Not specified'}
    
    Provide actionable recommendations in JSON format: {"recommendations": ["tip1", "tip2", "tip3"]}`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      max_tokens: 300,
    });

    const result = JSON.parse(response.choices[0]?.message?.content || '{"recommendations": []}');
    return result.recommendations || [];
  } catch (error) {
    console.error("Profile analysis error:", error);
    return [];
  }
}
