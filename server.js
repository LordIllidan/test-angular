const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static('public'));
app.use(express.json());

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/calculate', (req, res) => {
  const result = 2 + 2;
  res.json({ result });
});

app.listen(PORT, () => {
  console.log(`Calculator app is running on http://localhost:${PORT}`);
});
