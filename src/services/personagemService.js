// ============================================================
// Camada Service
// Responsabilidade: regras de negócio e validações para Personagem
// ============================================================

const personagemDAO = require('../dao/personagemDAO');
const racaDAO       = require('../dao/racaDAO');

const personagemService = {

  getAll: async () => {
    return await personagemDAO.findAll();
  },

  getById: async (id) => {
    const personagem = await personagemDAO.findById(id);
    if (!personagem) {
      const err = new Error('Personagem não encontrado');
      err.status = 404;
      throw err;
    }
    return personagem;
  },

  getByRaca: async (racaId) => {
    // Valida se a raça existe antes de filtrar
    const raca = await racaDAO.findById(racaId);
    if (!raca) {
      const err = new Error('Raça não encontrada');
      err.status = 404;
      throw err;
    }
    return await personagemDAO.findByRaca(racaId);
  },

  getBySociedade: async (sociedadeDoAnel) => {
    return await personagemDAO.findBySociedade(sociedadeDoAnel === 'true');
  },

  create: async (data) => {
    // Valida se a raça referenciada existe
    const raca = await racaDAO.findById(data.racaId);
    if (!raca) {
      const err = new Error('Raça não encontrada para o racaId informado');
      err.status = 400;
      throw err;
    }
    return await personagemDAO.create(data);
  },

  update: async (id, data) => {
    const personagem = await personagemDAO.findById(id);
    if (!personagem) {
      const err = new Error('Personagem não encontrado');
      err.status = 404;
      throw err;
    }
    // Se estiver trocando de raça, valida se a nova raça existe
    if (data.racaId) {
      const raca = await racaDAO.findById(data.racaId);
      if (!raca) {
        const err = new Error('Raça não encontrada para o racaId informado');
        err.status = 400;
        throw err;
      }
    }
    return await personagemDAO.update(id, data);
  },

  remove: async (id) => {
    const personagem = await personagemDAO.findById(id);
    if (!personagem) {
      const err = new Error('Personagem não encontrado');
      err.status = 404;
      throw err;
    }
    return await personagemDAO.remove(id);
  }

};

module.exports = personagemService;
