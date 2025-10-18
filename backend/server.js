const express = require('express');
const bodyParser = require('body-parser');
const { exec } = require('child_process'); // For running MP-SPDZ
const path = require('path');

const app = express();
const port = 5000;

app.use(bodyParser.json());

// Simple endpoint to handle MPC computation
app.post('/compute', (req, res) => {
  const { input1, input2 } = req.body; // Expect two numbers

  if (typeof input1 !== 'number' || typeof input2 !== 'number') {
    return res.status(400).json({ error: 'Invalid inputs. Must be numbers.' });
  }

  // Simulate MP-SPDZ call: This is a simplified example.
  // In a real app, you'd run an actual MP-SPDZ script.
  // Assuming MP-SPDZ is in ../MP-SPDZ and you have a script like Programs/Source/addition.mpc
  const mpSpdzPath = path.join(__dirname, '../MP-SPDZ'); // Adjust path as needed
  const script = 'Scripts/party.x'; // Example MP-SPDZ script; replace with your actual script

  // Command to run MP-SPDZ (example: secure addition)
  const command = `cd ${mpSpdzPath} && ./compile.py Programs/Source/addition.mpc && ./Scripts/party.x -N 2 Programs/Source/addition`; // Simplified; adapt for your use case

  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error(`MP-SPDZ Error: ${stderr}`);
      return res.status(500).json({ error: 'MPC computation failed.' });
    }
    // Parse the output (assuming it returns the result as a string)
    const result = parseFloat(stdout.trim()); // Example: MP-SPDZ outputs the sum
    res.json({ result: result });
  });
});

// Serve the frontend (for development)
app.use(express.static(path.join(__dirname, '../frontend/build')));

app.listen(port, () => {
  console.log(`Backend running on port ${port}`);
});
