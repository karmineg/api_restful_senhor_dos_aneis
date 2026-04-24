// ============================================================
// Camada DAO (Data Access Object)
// Responsabilidade: acesso direto ao banco de dados via Model Raca
// ============================================================

const Raca = require('../models/Raca');

const racaDAO = {
  findAll: () => Raca.find(),

  findById: (id) => Raca.findById(id),

  create: (data) => Raca.create(data),

  update: (id, data) => Raca.findByIdAndUpdate(id, data, { new: true, runValidators: true }),

  remove: (id) => Raca.findByIdAndDelete(id)
};

module.exports = racaDAO;
