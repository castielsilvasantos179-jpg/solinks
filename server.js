const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Arquivo de dados
const dataFile = path.join(__dirname, 'data.json');

// Carregar dados
function loadData() {
  try {
    if (fs.existsSync(dataFile)) {
      return JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    }
  } catch (err) {
    console.error('Erro ao carregar dados:', err);
  }
  return [];
}

// Salvar dados
function saveData(data) {
  try {
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error('Erro ao salvar dados:', err);
  }
}

let links = loadData();

// Gerar código curto
function generateShortCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  
  // Verificar se já existe
  if (links.some(l => l.shortCode === code)) {
    return generateShortCode();
  }
  
  return code;
}

// API: Criar novo link
app.post('/api/links', (req, res) => {
  const { originalUrl, customName } = req.body;

  if (!originalUrl) {
    return res.status(400).json({ error: 'URL original é obrigatória' });
  }

  const shortCode = generateShortCode();
  const link = {
    id: Date.now(),
    shortCode,
    originalUrl,
    customName: customName || 'Link sem nome',
    clicks: 0,
    createdAt: new Date().toISOString()
  };

  links.push(link);
  saveData(links);

  res.json({ shortCode, url: `${req.protocol}://${req.get('host')}/${shortCode}` });
});

// API: Listar todos os links
app.get('/api/links', (req, res) => {
  res.json(links);
});

// API: Obter link por código
app.get('/api/links/:shortCode', (req, res) => {
  const { shortCode } = req.params;
  const link = links.find(l => l.shortCode === shortCode);

  if (!link) {
    return res.status(404).json({ error: 'Link não encontrado' });
  }

  // Incrementar cliques
  link.clicks++;
  saveData(links);

  res.json(link);
});

// API: Editar link
app.put('/api/links/:id', (req, res) => {
  const { id } = req.params;
  const { originalUrl, customName } = req.body;
  const linkIndex = links.findIndex(l => l.id === parseInt(id));

  if (linkIndex === -1) {
    return res.status(404).json({ error: 'Link não encontrado' });
  }

  if (originalUrl) links[linkIndex].originalUrl = originalUrl;
  if (customName) links[linkIndex].customName = customName;

  saveData(links);
  res.json({ success: true });
});

// API: Deletar link
app.delete('/api/links/:id', (req, res) => {
  const { id } = req.params;
  const linkIndex = links.findIndex(l => l.id === parseInt(id));

  if (linkIndex === -1) {
    return res.status(404).json({ error: 'Link não encontrado' });
  }

  links.splice(linkIndex, 1);
  saveData(links);

  res.json({ success: true });
});

// Rota para redirecionamento
app.get('/:shortCode', (req, res) => {
  const { shortCode } = req.params;

  // Se for um arquivo estático, pula
  if (shortCode.includes('.')) {
    return res.status(404).send('Não encontrado');
  }

  const link = links.find(l => l.shortCode === shortCode);

  if (!link) {
    return res.status(404).send('Link não encontrado');
  }

  // Incrementar cliques
  link.clicks++;
  saveData(links);

  // Redirecionar
  res.redirect(link.originalUrl);
});

// Servir index.html para a raiz
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log(`Links carregados: ${links.length}`);
});
