import React from 'react';

/**
 * Pure presentational top reading progress bar driven by unified useScrollEngine().
 */
export const ScrollProgressBar: React.FC = () => (
  <div className="scroll-progress-track" aria-hidden="true">
    <div id="scroll-progress-fill" className="scroll-progress-fill" />
  </div>
);
