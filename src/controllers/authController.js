// ============================================================
// Controller de autenticação JWT
// Responsabilidade: gerar o token no login
// ============================================================

const jwt = require('jsonwebtoken');

// Usuário fixo para fins didáticos
const USERS = [
  { username: 'admin', password: '123', role: 'admin' }
];

exports.login = (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'username e password são obrigatórios' });
    }

    const user = USERS.find(u => u.username === username && u.password === password);

    if (!user) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    // Gera o token JWT com payload e expiração
    const token = jwt.sign(
      { username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );

    res.status(200).json({
      message: 'Login realizado com sucesso',
      token,
      expiresIn: '2h'
    });

  } catch (err) {
    next(err);
  }
};
