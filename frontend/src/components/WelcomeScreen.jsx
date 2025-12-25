/**
 * WelcomeScreen Component
 * Single Responsibility: Renders welcome message and quick actions
 */

import React from 'react';
import { STORE_NAME, AGENT_NAME, QUICK_ACTIONS } from '../constants';

export function WelcomeScreen({ onQuickAction }) {
  return (
    <div className="welcome-screen">
      <div className="welcome-icon">💬</div>
      <h2>Welcome to {STORE_NAME} Support</h2>
      <p>
        Hi! I'm {AGENT_NAME}, your support assistant. How can I help you today?
      </p>
      <div className="quick-actions">
        {QUICK_ACTIONS.map((action) => (
          <button
            key={action.label}
            onClick={() => onQuickAction(action.question)}
          >
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
}

