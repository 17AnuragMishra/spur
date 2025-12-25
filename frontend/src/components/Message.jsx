/**
 * Message Component
 * Single Responsibility: Renders a single chat message
 */

import React from 'react';

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function Message({ message }) {
  const { sender, text, timestamp } = message;

  return (
    <div className={`message ${sender}`}>
      <div className="message-content">
        {sender === 'ai' && (
          <div className="avatar">
            <span>A</span>
          </div>
        )}
        <div className="bubble">
          <p>{text}</p>
          <span className="timestamp">{formatTime(timestamp)}</span>
        </div>
      </div>
    </div>
  );
}

