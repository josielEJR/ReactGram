require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

const port = process.env.PORT ;

const app = express();

// Solve CORS
app.use(cors({ credentials: true, origin: 'http://localhost:3000' }));

//Upload directtory
app.use('/uploads', express.static(path.join(__dirname, '/uploads')));

// DB connection
require('./config/db.js');

// config JSON and form data response
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes
const router = require('./routes/Router.js');
app.use(router);

app.listen(port, () => {
  console.log(`app rodando na porta ${port}`);
});