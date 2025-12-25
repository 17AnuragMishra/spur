/**
 * Header Component
 * Single Responsibility: Renders chat header with logo and actions
 */

import React from 'react';
import { STORE_NAME } from '../constants';

export function Header({ onClear }) {
  return (
    <header className="chat-header">
      <div className="header-content">
        <div className="logo">
          <div className="logo-icon">Q</div>
          <div className="header-text">
            <h1>{STORE_NAME} Support</h1>
            <span className="status">
              <span className="status-dot"></span>
              Online
            </span>
          </div>
        </div>
        <button
          className="clear-btn"
          onClick={onClear}
          title="Start new conversation"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="3,6 5,6 21,6"></polyline>
            <path d="M19,6v14a2,2,0,0,1-2,2H7a2,2,0,0,1-2-2V6M8,6V4a2,2,0,0,1,2-2h4a2,2,0,0,1,2,2V6"></path>
          </svg>
        </button>
      </div>
    </header>
  );
}

