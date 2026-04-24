// ============================================================
// Model Mongoose para Raça (ODM)
// Recurso 1: Raca — agrupa os personagens da Terra-média por origem
// Raças: Humano, Elfo, Anão, Orc, Goblin, Maia
// ============================================================

const mongoose = require('mongoose');

const RacaSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: [true, 'Nome da raça é obrigatório'],
    unique: true,
    trim: true
  },
  descricao: {
    type: String,
    required: [true, 'Descrição é obrigatória'],
    trim: true
  },
  aliancas: {
    type: String,
    enum: {
      values: ['Sociedade do Anel', 'Sauron', 'Neutra'],
      message: 'Aliança deve ser: Sociedade do Anel, Sauron ou Neutra'
    },
    required: [true, 'Aliança é obrigatória']
  }
}, { timestamps: true });

module.exports = mongoose.model('Raca', RacaSchema);
