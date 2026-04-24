// ============================================================
// Camada Service
// Responsabilidade: regras de negócio e validações para Raça
// ============================================================

const racaDAO        = require('../dao/racaDAO');
const personagemDAO  = require('../dao/personagemDAO');

const racaService = {

  getAll: async () => {
    return await racaDAO.findAll();
  },

  getById: async (id) => {
    const raca = await racaDAO.findById(id);
    if (!raca) {
      const err = new Error('Raça não encontrada');
      err.status = 404;
      throw err;
    }
    return raca;
  },

  create: async (data) => {
    if (!data.nome || !data.nome.trim()) {
      const err = new Error('Nome da raça é obrigatório');
      err.status = 400;
      throw err;
    }
    return await racaDAO.create(data);
  },

  update: async (id, data) => {
    const raca = await racaDAO.findById(id);
    if (!raca) {
      const err = new Error('Raça não encontrada');
      err.status = 404;
      throw err;
    }
    return await racaDAO.update(id, data);
  },

  remove: async (id) => {
    const raca = await racaDAO.findById(id);
    if (!raca) {
      const err = new Error('Raça não encontrada');
      err.status = 404;
      throw err;
    }

    // Bloqueia exclusão se houver personagens vinculados
    const personagens = await personagemDAO.findByRaca(id);
    if (personagens.length > 0) {
      const err = new Error(
        `Não é possível excluir a raça "${raca.nome}" pois ela possui ${personagens.length} personagem(ns) vinculado(s). Remova os personagens primeiro.`
      );
      err.status = 409;
      throw err;
    }

    return await racaDAO.remove(id);
  }

};

module.exports = racaService;
