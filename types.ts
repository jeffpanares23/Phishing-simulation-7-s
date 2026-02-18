
export enum Step {
  INTRO = 'INTRO',
  ASSESSMENT = 'ASSESSMENT',
  FEEDBACK = 'FEEDBACK',
  SUMMARY = 'SUMMARY'
}

export enum Category {
  MC = 'Multiple Choice',
  TF = 'True or False',
  PHISHING = 'Phishing Simulation'
}

// Added Scenario interface to resolve the import error in ScenarioCard.tsx
export interface Scenario {
  type: string;
  context: string;
  displayName: string;
  fullAddress: string;
  subject: string;
  body: string;
}

export type AssessmentItem = {
  id: number;
  category: Category;
  question?: string;
  options?: string[];
  correctAnswer: string | boolean;
  explanation: string;
  // For Phishing items
  emailData?: {
    senderName: string;
    senderAddress: string;
    subject: string;
    body: string;
    hoverUrl: string;
    context: string;
  };
};

export interface UserResponse {
  itemId: number;
  isCorrect: boolean;
}
