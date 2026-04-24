// ============================================================
// Camada DAO (Data Access Object)
// Responsabilidade: acesso direto ao banco de dados via Model Personagem
// ============================================================

const Personagem = require('../models/Personagem');

const personagemDAO = {
  // populate faz o JOIN com a coleção Raca
  findAll: () => Personagem.find().populate('racaId', 'nome descricao aliancas'),

  findById: (id) => Personagem.findById(id).populate('racaId', 'nome descricao aliancas'),

  findByRaca: (racaId) => Personagem.find({ racaId }).populate('racaId', 'nome descricao aliancas'),

  findBySociedade: (sociedadeDoAnel) => Personagem.find({ sociedadeDoAnel }).populate('racaId', 'nome descricao aliancas'),

  create: (data) => Personagem.create(data),

  update: (id, data) => Personagem.findByIdAndUpdate(id, data, { new: true, runValidators: true }),

  remove: (id) => Personagem.findByIdAndDelete(id)
};

module.exports = personagemDAO;
