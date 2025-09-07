import React from 'react';

const ScoreResult = ({ result }) => {
  if (!result) return null;

  return (
    <div className="score-result">
      <h3>Credit Score: {result.score}</h3>
      <p>Risk Rating: <strong>{result.rating}</strong></p>
    </div>
  );
};

export default ScoreResult;
