const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const productsRouter = require('./routes/products');
const usersRouter = require('./routes/users');

app.use('/api/products', productsRouter);
app.use('/api/users', usersRouter);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
