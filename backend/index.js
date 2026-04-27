const express = require('express');
const rateLimit = require('express-rate-limit');
const cors = require('cors');

const urlRoutes = require('./routes/urlRoutes');

const app = express();
app.use(cors());
app.use(express.json());

const limiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
});

app.use('/shorten', limiter);
app.use('/', urlRoutes);

app.listen(5000, () => {
  console.log('Server running on port 5000');
});