# Encurtador de URLs com MongoDB

Um encurtador de URLs completo com Node.js, Express e MongoDB. Pronto para deploy na Vercel!

## ✨ Funcionalidades

- ✅ Criar links encurtados com nomes personalizados
- ✅ Editar nome e URL de links existentes
- ✅ Deletar links
- ✅ Copiar URL encurtada para clipboard
- ✅ Contador de cliques automático
- ✅ Redirecionamento instantâneo
- ✅ Banco de dados MongoDB
- ✅ API REST completa
- ✅ Design responsivo

## 🚀 Deploy na Vercel

### 1. Criar Banco de Dados MongoDB

1. Acesse https://www.mongodb.com/cloud/atlas
2. Crie uma conta gratuita
3. Crie um novo cluster (M0 é gratuito)
4. Copie a string de conexão (Connection String)

### 2. Configurar no GitHub

1. Crie um repositório no GitHub
2. Faça upload de todos os arquivos
3. Commit e push

### 3. Deploy na Vercel

1. Acesse https://vercel.com/new
2. Importe seu repositório GitHub
3. Adicione a variável de ambiente:
   - **Nome:** `MONGODB_URI`
   - **Valor:** Sua string de conexão do MongoDB
4. Clique em "Deploy"

Pronto! Seu encurtador estará online! 🎉

## 📁 Estrutura

```
meuslinks/
├── api/
│   ├── index.js          # Servidor Express
│   └── models/
│       └── Link.js       # Modelo MongoDB
├── public/
│   └── index.html        # Interface
├── package.json          # Dependências
├── vercel.json           # Configuração Vercel
├── .env.example          # Variáveis de ambiente
└── README.md
```

## 🔌 API Endpoints

- `POST /api/links` - Criar novo link
- `GET /api/links` - Listar todos os links
- `PUT /api/links/:id` - Editar link
- `DELETE /api/links/:id` - Deletar link
- `GET /:codigo` - Redirecionar para URL original

## 💻 Desenvolvimento Local

### Instalação

```bash
npm install
```

### Configurar .env

```bash
cp .env.example .env
# Edite .env e adicione sua MONGODB_URI
```

### Rodar localmente

```bash
npm run dev
```

Acesse `http://localhost:3000`

## 📝 Exemplo de Uso

### Criar link
```bash
curl -X POST http://localhost:3000/api/links \
  -H "Content-Type: application/json" \
  -d '{
    "urlOriginal": "https://exemplo.com/pagina-muito-longa",
    "nome": "Meu Link"
  }'
```

### Listar links
```bash
curl http://localhost:3000/api/links
```

### Editar link
```bash
curl -X PUT http://localhost:3000/api/links/ID \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Novo Nome",
    "urlOriginal": "https://novo-url.com"
  }'
```

### Deletar link
```bash
curl -X DELETE http://localhost:3000/api/links/ID
```

## 🎨 Design

- Interface moderna e intuitiva
- Totalmente responsivo
- Gradiente roxo elegante
- Animações suaves

## 📦 Dependências

- **express** - Framework web
- **mongoose** - ODM MongoDB
- **cors** - CORS middleware
- **dotenv** - Variáveis de ambiente

## 🔒 Segurança

- Validação de entrada
- Proteção contra injeção
- Códigos únicos para cada link
- Variáveis de ambiente para dados sensíveis

## 📄 Licença

MIT
