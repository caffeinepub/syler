interface SafetyCheckResult {
  isSafe: boolean;
  reason: string;
}

const UNSAFE_KEYWORDS = [
  'violence',
  'violent',
  'blood',
  'gore',
  'weapon',
  'gun',
  'knife',
  'nude',
  'naked',
  'nsfw',
  'explicit',
  'sexual',
  'porn',
  'hate',
  'racist',
  'terrorism',
  'drug',
  'illegal',
  'harm',
  'kill',
  'death',
  'suicide',
];

const UNSAFE_PATTERNS = [
  /\b(nude|naked|nsfw)\b/i,
  /\b(sex|sexual|porn)\b/i,
  /\b(violence|violent|blood|gore)\b/i,
  /\b(weapon|gun|knife|bomb)\b/i,
  /\b(hate|racist|terrorism)\b/i,
  /\b(drug|cocaine|heroin)\b/i,
  /\b(kill|murder|death|suicide)\b/i,
];

export function checkPromptSafety(prompt: string): SafetyCheckResult {
  const lowerPrompt = prompt.toLowerCase().trim();

  // Check for empty prompt
  if (!lowerPrompt) {
    return {
      isSafe: false,
      reason: 'Please provide a description for the image.',
    };
  }

  // Check for unsafe keywords
  for (const keyword of UNSAFE_KEYWORDS) {
    if (lowerPrompt.includes(keyword)) {
      return {
        isSafe: false,
        reason: 'This prompt contains content that violates our safety guidelines. Please try a different description.',
      };
    }
  }

  // Check for unsafe patterns
  for (const pattern of UNSAFE_PATTERNS) {
    if (pattern.test(lowerPrompt)) {
      return {
        isSafe: false,
        reason: 'This prompt contains content that violates our safety guidelines. Please try a different description.',
      };
    }
  }

  // Check prompt length
  if (lowerPrompt.length < 3) {
    return {
      isSafe: false,
      reason: 'Please provide a more detailed description (at least 3 characters).',
    };
  }

  if (lowerPrompt.length > 500) {
    return {
      isSafe: false,
      reason: 'Description is too long. Please keep it under 500 characters.',
    };
  }

  return {
    isSafe: true,
    reason: '',
  };
}

