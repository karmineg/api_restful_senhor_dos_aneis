// ============================================================
// Configuração de conexão com MongoDB via Mongoose (ODM)
// ============================================================

const mongoose = require('mongoose');

module.exports = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB conectado:', process.env.MONGO_URI);
  } catch (err) {
    console.error('Erro ao conectar MongoDB:', err.message);
    process.exit(1);
  }
};
