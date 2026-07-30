const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello, server');
});

app.listen(PORT, () => {
  console.log(`Hello, server! Server running on http://localhost:${PORT}`);
});
