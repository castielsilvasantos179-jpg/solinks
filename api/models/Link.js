const mongoose = require('mongoose');

const linkSchema = new mongoose.Schema({
  codigo: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  urlOriginal: {
    type: String,
    required: true
  },
  nome: {
    type: String,
    default: 'Link sem nome'
  },
  cliques: {
    type: Number,
    default: 0
  },
  dataCriacao: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Link', linkSchema);
