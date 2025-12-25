/**
 * Application constants
 * Single source of truth for frontend configuration
 */

// API endpoint - works for both vercel dev and production
export const API_BASE = '/api/chat';
export const MAX_MESSAGE_LENGTH = 2000;
export const STORAGE_KEY = 'chatSessionId';

export const STORE_NAME = 'QuickMart';
export const AGENT_NAME = 'Alex';

export const QUICK_ACTIONS = [
  { label: 'Return Policy', question: "What's your return policy?" },
  { label: 'Shipping Info', question: 'Do you ship internationally?' },
  { label: 'Support Hours', question: 'What are your support hours?' },
];

