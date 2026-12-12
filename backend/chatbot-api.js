const express = require('express');
const cors = require('cors');
const { spawn } = require('child_process');
const app = express();

app.use(cors());
app.use(express.json());

app.post('/chat', (req, res) => {
  const question = req.body.message;
  

  const python = spawn('python3', ['real_ai_cli.py', question]);
  
  let output = '';
  python.stdout.on('data', (data) => { output += data.toString(); });
  python.on('close', () => { res.json({ reply: output.trim() }); });
});

app.listen(5002, () => console.log('Server on 5002'));