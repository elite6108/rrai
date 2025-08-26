import { OpenAIResponse } from '../types/openai';
import OpenAI from 'openai';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true // Required for client-side usage
});

/**
 * Makes a request to the OpenAI API
 * @param systemPrompt - The system prompt to guide the AI
 * @param userPrompt - The user prompt containing specific instructions
 * @returns The API response
 */
export async function callOpenAI(systemPrompt: string, userPrompt: string): Promise<OpenAIResponse> {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.7,
    });
    
    return response as unknown as OpenAIResponse;
  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    throw new Error('Failed to generate content. Please try again later.');
  }
}
