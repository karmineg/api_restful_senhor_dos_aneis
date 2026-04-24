// ============================================================
// Configuração do Swagger / OpenAPI
// Documentação acessível em http://localhost:3000/api-docs
// ============================================================

const swaggerJsdoc = require('swagger-jsdoc');

module.exports = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Senhor dos Anéis API',
      version: '1.0.0',
      description:
        'API RESTful para gerenciamento de Raças e Personagens do Senhor dos Anéis. ' +
        'Rotas de leitura são públicas. Rotas de escrita exigem token JWT. ' +
        'Faça login em /auth/login com { username: "admin", password: "123" } para obter o token.'
    },
    servers: [{ url: 'http://localhost:3000', description: 'Servidor local' }]
  },
  // Lê os comentários @openapi de todas as rotas
  apis: ['./src/routes/*.js']
});
