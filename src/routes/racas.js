// ============================================================
// Rotas de Raças
// Leitura pública | Escrita protegida por JWT
// ============================================================

/**
 * @openapi
 * tags:
 *   name: Raças
 *   description: Raças da Terra-média
 *
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *   schemas:
 *     Raca:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 64ab12cd34ef567890abcdef
 *         nome:
 *           type: string
 *           example: Humano
 *         descricao:
 *           type: string
 *           example: Raça mortal e versátil, capaz de grandes feitos de coragem
 *         aliancas:
 *           type: string
 *           enum: [Sociedade do Anel, Sauron, Neutra]
 *           example: Sociedade do Anel
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     RacaInput:
 *       type: object
 *       required: [nome, descricao, aliancas]
 *       properties:
 *         nome:
 *           type: string
 *           example: Humano
 *         descricao:
 *           type: string
 *           example: Raça mortal e versátil, capaz de grandes feitos de coragem
 *         aliancas:
 *           type: string
 *           enum: [Sociedade do Anel, Sauron, Neutra]
 *           example: Sociedade do Anel
 *
 * /racas:
 *   get:
 *     tags: [Raças]
 *     summary: Lista todas as raças
 *     responses:
 *       200:
 *         description: Lista de raças
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Raca'
 *   post:
 *     tags: [Raças]
 *     summary: Cria uma nova raça (requer JWT)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RacaInput'
 *     responses:
 *       201:
 *         description: Raça criada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Raca'
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Token ausente ou inválido
 *       409:
 *         description: Raça com mesmo nome já existe
 *
 * /racas/{id}:
 *   get:
 *     tags: [Raças]
 *     summary: Busca raça por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Raça encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Raca'
 *       404:
 *         description: Raça não encontrada
 *   put:
 *     tags: [Raças]
 *     summary: Atualiza raça por ID (requer JWT)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RacaInput'
 *     responses:
 *       200:
 *         description: Raça atualizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Raca'
 *       401:
 *         description: Token ausente ou inválido
 *       404:
 *         description: Raça não encontrada
 *   delete:
 *     tags: [Raças]
 *     summary: Remove raça por ID (requer JWT)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Raça removida (sem conteúdo)
 *       401:
 *         description: Token ausente ou inválido
 *       404:
 *         description: Raça não encontrada
 *       409:
 *         description: Raça possui personagens vinculados
 */

const router = require('express').Router();
const ctrl   = require('../controllers/racaController');
const auth   = require('../middlewares/auth');

// Leitura — pública
router.get('/',    ctrl.getAll);
router.get('/:id', ctrl.getById);

// Escrita — protegida por JWT
router.post('/',      auth, ctrl.create);
router.put('/:id',    auth, ctrl.update);
router.delete('/:id', auth, ctrl.remove);

module.exports = router;
