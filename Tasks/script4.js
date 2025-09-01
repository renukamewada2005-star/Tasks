const express = require('express');
const app = express();

app.get('/api/message', (req, res) => {
     res.send("Hello World");
});

const PORT = 8000;
app.listen(PORT, () => {
  console.log(`API running at http://localhost:${PORT}`);
});