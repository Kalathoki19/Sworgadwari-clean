// const express = require('express');
// const cors = require('cors');
// const { spawn } = require('child_process');
// const app = express();

// app.use(cors());
// app.use(express.json());

// app.post('/chat', (req, res) => {
//   const question = req.body.message;
  

//   const python = spawn('python3', ['real_ai_cli.py', question]);
  
//   let output = '';
//   python.stdout.on('data', (data) => { output += data.toString(); });
//   python.on('close', () => { res.json({ reply: output.trim() }); });
// });

// app.listen(5002, () => console.log('Server on 5002'));
const express = require('express');
const cors = require('cors');
const { spawn } = require('child_process');
const app = express();

app.use(cors());
app.use(express.json());

// Root route (वैकल्पिक, तर राम्रो)
app.get('/', (req, res) => {
  res.json({ message: 'Sworgadwari API is running!' });
});

app.post('/chat', (req, res) => {
  const question = req.body.message;

  // ⚠️ Python फाइलको नाम जाँच्नुहोस् — 'real_ai_cli.py' कि 'nepali_chatbot.py'?
  const python = spawn('python3', ['real_ai_cli.py', question]);

  let output = '';
  let errorOutput = '';

  python.stdout.on('data', (data) => { output += data.toString(); });
  python.stderr.on('data', (data) => { errorOutput += data.toString(); });

  python.on('close', (code) => {
    if (code !== 0) {
      console.error('Python error:', errorOutput);
      return res.status(500).json({ reply: 'च्याटबोटमा त्रुटि भयो।', error: errorOutput });
    }
    res.json({ reply: output.trim() });
  });
});

const PORT = process.env.PORT || 5002;
app.listen(PORT, '0.0.0.0', () => console.log(`Server on ${PORT}`));