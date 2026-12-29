const express = require('express');
const app = express();
app.use(express.json());

const errorHandler = require('./middleware/error.middleware');

app.get('/', (req, res) => {
  res.send('hii');
});

const port = 3000;
app.listen(port, () => {
  console.log(`Employee API running on http://localhost:${port}`);
});

//central error handler
app.use(errorHandler);