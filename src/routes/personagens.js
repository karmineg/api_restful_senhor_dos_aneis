// ============================================================
// Rotas de Personagens
// Leitura pública | Escrita protegida por JWT
// ============================================================

/**
 * @openapi
 * tags:
 *   name: Personagens
 *   description: Personagens da Terra-média organizados por raça
 *
 * components:
 *   schemas:
 *     Personagem:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 64ab12cd34ef567890abcdef
 *         nome:
 *           type: string
 *           example: Aragorn
 *         classe:
 *           type: string
 *           enum: [Guerreiro, Mago, Arqueiro]
 *           example: Guerreiro
 *         forca:
 *           type: number
 *           example: 10
 *         agilidade:
 *           type: number
 *           example: 7
 *         inteligencia:
 *           type: number
 *           example: 6
 *         constituicao:
 *           type: number
 *           example: 60
 *         frase:
 *           type: string
 *           example: A day may come when the courage of men fails… but it is not THIS day.
 *         sociedadeDoAnel:
 *           type: boolean
 *           example: true
 *         racaId:
 *           $ref: '#/components/schemas/Raca'
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     PersonagemInput:
 *       type: object
 *       required: [nome, classe, forca, agilidade, inteligencia, constituicao, sociedadeDoAnel, racaId]
 *       properties:
 *         nome:
 *           type: string
 *           example: Aragorn
 *         classe:
 *           type: string
 *           enum: [Guerreiro, Mago, Arqueiro]
 *           example: Guerreiro
 *         forca:
 *           type: number
 *           example: 10
 *         agilidade:
 *           type: number
 *           example: 7
 *         inteligencia:
 *           type: number
 *           example: 6
 *         constituicao:
 *           type: number
 *           example: 60
 *         frase:
 *           type: string
 *           example: A day may come when the courage of men fails… but it is not THIS day.
 *         sociedadeDoAnel:
 *           type: boolean
 *           example: true
 *         racaId:
 *           type: string
 *           description: ID da raça do personagem
 *           example: 64ab12cd34ef567890abcdef
 *
 * /personagens:
 *   get:
 *     tags: [Personagens]
 *     summary: Lista todos os personagens (filtros opcionais)
 *     parameters:
 *       - in: query
 *         name: racaId
 *         schema:
 *           type: string
 *         description: Filtra personagens por raça
 *       - in: query
 *         name: sociedadeDoAnel
 *         schema:
 *           type: boolean
 *         description: Filtra por aliança (true = Sociedade do Anel, false = inimigos)
 *     responses:
 *       200:
 *         description: Lista de personagens
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Personagem'
 *   post:
 *     tags: [Personagens]
 *     summary: Cria um novo personagem (requer JWT)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PersonagemInput'
 *     responses:
 *       201:
 *         description: Personagem criado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Personagem'
 *       400:
 *         description: Dados inválidos ou raça não encontrada
 *       401:
 *         description: Token ausente ou inválido
 *
 * /personagens/{id}:
 *   get:
 *     tags: [Personagens]
 *     summary: Busca personagem por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Personagem encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Personagem'
 *       404:
 *         description: Personagem não encontrado
 *   put:
 *     tags: [Personagens]
 *     summary: Atualiza personagem por ID (requer JWT)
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
 *             $ref: '#/components/schemas/PersonagemInput'
 *     responses:
 *       200:
 *         description: Personagem atualizado
 *       401:
 *         description: Token ausente ou inválido
 *       404:
 *         description: Personagem não encontrado
 *   delete:
 *     tags: [Personagens]
 *     summary: Remove personagem por ID (requer JWT)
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
 *         description: Personagem removido (sem conteúdo)
 *       401:
 *         description: Token ausente ou inválido
 *       404:
 *         description: Personagem não encontrado
 */

const router = require('express').Router();
const ctrl   = require('../controllers/personagemController');
const auth   = require('../middlewares/auth');

// Leitura — pública
router.get('/',    ctrl.getAll);
router.get('/:id', ctrl.getById);

// Escrita — protegida por JWT
router.post('/',      auth, ctrl.create);
router.put('/:id',    auth, ctrl.update);
router.delete('/:id', auth, ctrl.remove);

module.exports = router;
