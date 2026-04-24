// ============================================================
// Camada Controller
// Responsabilidade: receber req, chamar Service, responder HTTP
// ============================================================

const personagemService = require('../services/personagemService');

const personagemController = {

  // GET /personagens
  // Filtros opcionais: ?racaId=xxx ou ?sociedadeDoAnel=true|false
  getAll: async (req, res, next) => {
    try {
      if (req.query.racaId) {
        const personagens = await personagemService.getByRaca(req.query.racaId);
        return res.status(200).json(personagens);
      }
      if (req.query.sociedadeDoAnel !== undefined) {
        const personagens = await personagemService.getBySociedade(req.query.sociedadeDoAnel);
        return res.status(200).json(personagens);
      }
      const personagens = await personagemService.getAll();
      res.status(200).json(personagens);
    } catch (err) {
      next(err);
    }
  },

  // GET /personagens/:id
  getById: async (req, res, next) => {
    try {
      const personagem = await personagemService.getById(req.params.id);
      res.status(200).json(personagem);
    } catch (err) {
      next(err);
    }
  },

  // POST /personagens  (protegido por JWT)
  create: async (req, res, next) => {
    try {
      const personagem = await personagemService.create(req.body);
      res.status(201).json(personagem);
    } catch (err) {
      next(err);
    }
  },

  // PUT /personagens/:id  (protegido por JWT)
  update: async (req, res, next) => {
    try {
      const personagem = await personagemService.update(req.params.id, req.body);
      res.status(200).json(personagem);
    } catch (err) {
      next(err);
    }
  },

  // DELETE /personagens/:id  (protegido por JWT)
  remove: async (req, res, next) => {
    try {
      await personagemService.remove(req.params.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }

};

module.exports = personagemController;
