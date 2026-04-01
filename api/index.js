const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Conectar ao MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/url-shortener', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('✅ Conectado ao MongoDB');
}).catch((err) => {
  console.error('❌ Erro ao conectar ao MongoDB:', err);
});

// Importar modelo
const Link = require('./models/Link');

// Função para gerar código aleatório
function gerarCodigo() {
  const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let codigo = '';
  for (let i = 0; i < 7; i++) {
    codigo += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
  }
  return codigo;
}

// API: Criar novo link
app.post('/api/links', async (req, res) => {
  try {
    const { urlOriginal, nome } = req.body;

    if (!urlOriginal) {
      return res.status(400).json({ erro: 'URL original é obrigatória' });
    }

    let codigo = gerarCodigo();
    let existe = await Link.findOne({ codigo });

    while (existe) {
      codigo = gerarCodigo();
      existe = await Link.findOne({ codigo });
    }

    const novoLink = new Link({
      codigo,
      urlOriginal,
      nome: nome || 'Link sem nome'
    });

    await novoLink.save();

    res.json({
      id: novoLink._id,
      codigo,
      urlOriginal,
      nome: novoLink.nome,
      cliques: 0,
      urlEncurtada: `${req.protocol}://${req.get('host')}/${codigo}`
    });
  } catch (erro) {
    console.error('Erro ao criar link:', erro);
    res.status(500).json({ erro: 'Erro ao criar link' });
  }
});

// API: Listar todos os links
app.get('/api/links', async (req, res) => {
  try {
    const links = await Link.find().sort({ dataCriacao: -1 });
    res.json(links);
  } catch (erro) {
    console.error('Erro ao listar links:', erro);
    res.status(500).json({ erro: 'Erro ao listar links' });
  }
});

// API: Editar link
app.put('/api/links/:id', async (req, res) => {
  try {
    const { nome, urlOriginal } = req.body;
    const link = await Link.findByIdAndUpdate(
      req.params.id,
      { nome, urlOriginal },
      { new: true }
    );

    if (!link) {
      return res.status(404).json({ erro: 'Link não encontrado' });
    }

    res.json(link);
  } catch (erro) {
    console.error('Erro ao editar link:', erro);
    res.status(500).json({ erro: 'Erro ao editar link' });
  }
});

// API: Deletar link
app.delete('/api/links/:id', async (req, res) => {
  try {
    const link = await Link.findByIdAndDelete(req.params.id);

    if (!link) {
      return res.status(404).json({ erro: 'Link não encontrado' });
    }

    res.json({ sucesso: true });
  } catch (erro) {
    console.error('Erro ao deletar link:', erro);
    res.status(500).json({ erro: 'Erro ao deletar link' });
  }
});

// Rota de redirecionamento
app.get('/:codigo', async (req, res) => {
  try {
    const { codigo } = req.params;

    // Ignorar requisições para arquivos estáticos
    if (codigo.includes('.')) {
      return res.status(404).send('Não encontrado');
    }

    const link = await Link.findOne({ codigo });

    if (!link) {
      return res.status(404).send('Link não encontrado');
    }

    // Incrementar cliques
    link.cliques++;
    await link.save();

    // Redirecionar instantaneamente
    res.redirect(link.urlOriginal);
  } catch (erro) {
    console.error('Erro ao redirecionar:', erro);
    res.status(500).send('Erro ao redirecionar');
  }
});

// Servir index.html para a raiz
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
