// ======================================================
// ARQUIVO PRINCIPAL: app.js (ou server.js)
// ======================================================
// Este é o coração da aplicação.
// Responsável por configurar o servidor Express, middlewares,
// rotas e iniciar o servidor.
// ======================================================

// Carrega as variáveis de ambiente do arquivo .env
// (ex: JWT_SECRET, DB_PASSWORD, PORT, etc.)
require('dotenv').config();

const express = require('express');
const path = require('path');   // Módulo nativo do Node para trabalhar com caminhos de arquivos

// Importa middlewares personalizados
const { logMiddleware, errorMiddleware } = require('./src/Middleware/Middleware');

// Importa as rotas
const authRoutes = require('./src/Routes/authRoutes');
const buscaRoutes = require('./src/Routes/buscaRoutes');   // Renomeado para ficar mais claro

const app = express();                    // Cria a aplicação Express
const PORT = process.env.PORT || 3000;    // Porta do servidor (usa .env ou 3000)

// ======================================================
// CONFIGURAÇÃO DE MIDDLEWARES (executados em TODAS as requisições)
// ======================================================

// Permite que o Express entenda JSON no corpo das requisições (req.body)
app.use(express.json());

// Middleware de log: registra todas as requisições no console
app.use(logMiddleware);

// ======================================================
// DEFINIÇÃO DAS ROTAS DA API
// ======================================================

// Rotas de autenticação (login, etc.)
app.use('/auth', authRoutes);

// Rotas de busca de questões
app.use('/busca', buscaRoutes);

// ======================================================
// ROTAS PARA O FRONTEND (páginas HTML)
// ======================================================

/**
 * Função auxiliar para servir a página Home
 */
const serveHomePage = (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'Front', 'public', 'pages', 'Home.html'));
};

// Rota raiz → Página inicial
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'Front', 'public', 'pages', 'index.html'));
});

// Rota /Home
app.get('/Home', serveHomePage);

// Redireciona cadastro para login (pode ser alterado depois)
app.get('/cadastro', (req, res) => {
    res.redirect('/login');
});

// Rota de login (serve a página de login)
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'Front', 'public', 'pages', 'index.html'));
});

// Rota de status da API (muito útil para testes)
app.get('/api', (req, res) => {
    res.json({
        mensagem: 'API de Questões com PostgreSQL',
        versao: '3.0',
        ambiente: process.env.NODE_ENV || 'development',
        banco: 'PostgreSQL'
    });
});

// ======================================================
// ARQUIVOS ESTÁTICOS (CSS, JavaScript, imagens, etc.)
// ======================================================

// Permite acessar todos os arquivos da pasta public diretamente
// Ex: http://localhost:3000/css/style.css
app.use(express.static(path.join(__dirname, '..', 'Front', 'public')));

// ======================================================
// MIDDLEWARE DE ERRO (deve ser o ÚLTIMO)
// ======================================================

// Captura erros que acontecem em qualquer rota
app.use(errorMiddleware);

// ======================================================
// INICIALIZAÇÃO DO SERVIDOR
// ======================================================

app.listen(PORT, () => {
    console.log('='.repeat(60));
    console.log('🚀 Servidor rodando com sucesso!');
    console.log(`📍 URL: http://localhost:${PORT}`);
    console.log(`💾 Banco: PostgreSQL (${process.env.DB_NAME || 'não configurado'})`);
    console.log(`🌍 Ambiente: ${process.env.NODE_ENV || 'development'}`);
    console.log(`🔐 Auth: ${process.env.AUTH_USER ? 'Configurado' : 'Não configurado'}`);
    console.log('='.repeat(60));
});