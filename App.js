import React, { useState } from 'react';
import CreditForm from './components/CreditForm';
import ScoreResult from './components/ScoreResult';
import axios from 'axios';
import './App.css';

function App() {
  const [result, setResult] = useState(null);

  const assessCredit = async (data) => {
    try {
      const response = await axios.post('http://127.0.0.1:8000/assess', data);
      setResult(response.data);
    } catch (error) {
      console.error('Error assessing credit:', error);
    }
  };

  return (
    <div className="App">
      <CreditForm onSubmit={assessCredit} />
      <ScoreResult result={result} />
    </div>
  );
}

export default App;
