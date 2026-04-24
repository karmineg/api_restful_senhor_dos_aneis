// ============================================================
// Camada Controller
// Responsabilidade: receber req, chamar Service, responder HTTP
// ============================================================

const racaService = require('../services/racaService');

const racaController = {

  // GET /racas
  getAll: async (req, res, next) => {
    try {
      const racas = await racaService.getAll();
      res.status(200).json(racas);
    } catch (err) {
      next(err);
    }
  },

  // GET /racas/:id
  getById: async (req, res, next) => {
    try {
      const raca = await racaService.getById(req.params.id);
      res.status(200).json(raca);
    } catch (err) {
      next(err);
    }
  },

  // POST /racas  (protegido por JWT)
  create: async (req, res, next) => {
    try {
      const raca = await racaService.create(req.body);
      res.status(201).json(raca);
    } catch (err) {
      next(err);
    }
  },

  // PUT /racas/:id  (protegido por JWT)
  update: async (req, res, next) => {
    try {
      const raca = await racaService.update(req.params.id, req.body);
      res.status(200).json(raca);
    } catch (err) {
      next(err);
    }
  },

  // DELETE /racas/:id  (protegido por JWT)
  remove: async (req, res, next) => {
    try {
      await racaService.remove(req.params.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }

};

module.exports = racaController;
