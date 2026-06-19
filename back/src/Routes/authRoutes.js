// ======================================================
// ARQUIVO: AuthRoutes.js
// ======================================================
// Este arquivo é responsável por definir as rotas relacionadas
// à autenticação da aplicação (login e validação de token).
// 
// Segue o padrão de organização do Express, separando as rotas
// em arquivos específicos por funcionalidade.
// ======================================================

const express = require('express');
const router = express.Router();     // Cria um roteador modular do Express

// Importa o Controller que contém a lógica das funções de autenticação
const AuthController = require('../Controllers/authControllers');

// Importa o Middleware de autenticação (verifica token JWT)
const authMiddleware = require('../Middleware/authMiddleware');

// ======================================================
// ROTAS DE AUTENTICAÇÃO
// ======================================================

// Rota para realizar o login do usuário
// Método POST porque recebe dados sensíveis (email e senha) no body
router.post('/login', AuthController.login);

// Rota para validar o token JWT do usuário
// Usa o authMiddleware para proteger a rota (verifica se o token é válido)
// Só chega no controller se o middleware permitir
router.get('/validate', authMiddleware, AuthController.validarToken);

// ======================================================
// EXPORTAÇÃO DO ROTEADOR
// ======================================================

// Exporta o router para ser usado no app.js com o prefixo '/auth'
module.exports = router;