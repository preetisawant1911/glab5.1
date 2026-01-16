const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

// Home route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Contact route
app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// Start server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
