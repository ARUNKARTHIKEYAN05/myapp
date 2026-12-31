const express = require('express');
const app = express();
const port = 3000;


app.get('/', (req, res) => {
  res.send('Hello World!');
});

// new request send pandren
app.get('/MCA', (req, res) => {
  res.send('Hello MCA!');
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});