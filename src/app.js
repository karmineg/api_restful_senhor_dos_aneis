// ============================================================
// Ponto de entrada da aplicação - Senhor dos Anéis API
// Registra middlewares globais, rotas e handler de erros
// ============================================================

require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Conecta ao banco de dados
connectDB();

// Middlewares globais
app.use(express.json());

// Documentação OpenAPI disponível em /api-docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rotas — Router → Controller → Service → DAO
app.use('/auth',        require('./routes/auth'));
app.use('/racas',       require('./routes/racas'));
app.use('/personagens', require('./routes/personagens'));

// Middleware centralizado de tratamento de erros (deve vir por último)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`\n Senhor dos Anéis API rodando em http://localhost:${PORT}`)
);
