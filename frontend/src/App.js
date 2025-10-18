import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [input1, setInput1] = useState(''); // First user's input
  const [input2, setInput2] = useState(''); // Second user's input (simulated)
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleCompute = async () => {
    try {
      const response = await axios.post('http://localhost:5000/compute', {
        input1: parseFloat(input1),
        input2: parseFloat(input2),
      });
      setResult(response.data.result);
      setError('');
    } catch (err) {
      setError('Error computing result. Check backend logs.');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Secure Analytics MPC App</h1>
      <input
        type="number"
        placeholder="Enter first number"
        value={input1}
        onChange={(e) => setInput1(e.target.value)}
      />
      <br />
      <input
        type="number"
        placeholder="Enter second number"
        value={input2}
        onChange={(e) => setInput2(e.target.value)}
      />
      <br />
      <button onClick={handleCompute}>Compute Secure Addition</button>
      {result && <h2>Result: {result}</h2>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}

export default App;
