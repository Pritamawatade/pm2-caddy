const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/crash', (req, res) => {
    
  res.send('Crashing the server...');
    process.exit(1);
});

app.get('/:id', (req, res) => {
  const id = req.params.id;
  res.send(`You requested ID: ${id}`);
})

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});