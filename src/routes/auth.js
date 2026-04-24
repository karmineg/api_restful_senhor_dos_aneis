// ============================================================
// Rota de autenticação
// POST /auth/login → gera o token JWT
// ============================================================

/**
 * @openapi
 * tags:
 *   name: Auth
 *   description: Autenticação via JWT
 *
 * /auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Realiza login e retorna token JWT
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [username, password]
 *             properties:
 *               username:
 *                 type: string
 *                 example: admin
 *               password:
 *                 type: string
 *                 example: "123"
 *     responses:
 *       200:
 *         description: Token gerado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 token:
 *                   type: string
 *                 expiresIn:
 *                   type: string
 *       400:
 *         description: Campos obrigatórios ausentes
 *       401:
 *         description: Credenciais inválidas
 */

const router = require('express').Router();
const authController = require('../controllers/authController');

router.post('/login', authController.login);

module.exports = router;
