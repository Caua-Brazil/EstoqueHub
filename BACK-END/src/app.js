const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

require('dotenv').config();
require('./config/database');

const fornecedorRoutes = require('./routes/fornecedorRoutes');
const itemEstoqueRoutes = require('./routes/itemEstoqueRoutes');

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use('/api', fornecedorRoutes);
app.use('/api', itemEstoqueRoutes)

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});