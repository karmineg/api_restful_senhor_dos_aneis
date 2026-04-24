// ============================================================
// Middleware centralizado de tratamento de erros
// Captura qualquer erro lançado com next(err) nas rotas
// ============================================================

module.exports = (err, req, res, next) => {
  console.error('Erro:', err.message);

  // Erros de validação do Mongoose (dados inválidos → 400)
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ error: 'Dados inválidos', details: messages });
  }

  // ID com formato inválido para MongoDB → 400
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'ID inválido: ' + err.value });
  }

  // Violação de campo único (duplicate key) → 409 Conflict
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(409).json({ error: `Já existe um registro com esse ${field}` });
  }

  // Erros lançados manualmente com err.status (404, 400, etc.)
  const status = err.status || 500;
  res.status(status).json({
    error: err.message || 'Erro interno do servidor'
  });
};
