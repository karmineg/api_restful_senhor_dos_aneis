// ============================================================
// Model Mongoose para Personagem (ODM)
// Recurso 2: Personagem — relacionado com Raca
// Recurso 2: Personagem — relacionado com Raca
// ============================================================

const mongoose = require('mongoose');

const PersonagemSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: [true, 'Nome do personagem é obrigatório'],
    trim: true
  },
  classe: {
    type: String,
    required: [true, 'Classe é obrigatória'],
    enum: {
      values: ['Guerreiro', 'Mago', 'Arqueiro'],
      message: 'Classe deve ser: Guerreiro, Mago ou Arqueiro'
    }
  },
  forca: {
    type: Number,
    required: [true, 'Força é obrigatória'],
    min: [1, 'Força deve ser maior que 0']
  },
  agilidade: {
    type: Number,
    required: [true, 'Agilidade é obrigatória'],
    min: [1, 'Agilidade deve ser maior que 0']
  },
  inteligencia: {
    type: Number,
    required: [true, 'Inteligência é obrigatória'],
    min: [1, 'Inteligência deve ser maior que 0']
  },
  constituicao: {
    type: Number,
    required: [true, 'Constituição é obrigatória'],
    min: [1, 'Constituição deve ser maior que 0']
  },
  frase: {
    type: String,
    trim: true
  },
  sociedadeDoAnel: {
    type: Boolean,
    required: [true, 'Informação de aliança é obrigatória'],
    default: false
  },
  // Relacionamento: Personagem → Raca
  racaId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Raca',
    required: [true, 'Raça é obrigatória']
  }
}, { timestamps: true });

module.exports = mongoose.model('Personagem', PersonagemSchema);
