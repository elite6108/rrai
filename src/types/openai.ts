// OpenAI API related types

// Response from OpenAI API
export interface OpenAIResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: {
    index: number;
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }[];
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

// Hazard item structure
export interface HazardItem {
  id: string;
  title: string;
  whoMightBeHarmed: string;
  howMightBeHarmed: string;
  beforeLikelihood: number;
  beforeSeverity: number;
  beforeTotal: number;
  controlMeasures: { id: string; description: string }[];
  afterLikelihood: number;
  afterSeverity: number;
  afterTotal: number;
}

// AI-generated hazard
export interface AIGeneratedHazard {
  title: string;
  whoMightBeHarmed: string;
  howMightBeHarmed: string;
  controlMeasures: string[];
}

// AI-generated guidelines
export interface AIGeneratedGuidelines {
  content: string;
}
