// =============================================
// ROTAS DE BUSCA - QUESTÕES
// Arquivo: buscaRoutes.js (ou routes/questoes.js)
// Projeto: Química para Vestibular
// =============================================

const express = require('express');
const router = express.Router();

// Importa o Controller que contém a lógica das funções
const BuscaController = require('../Controllers/buscaControllers');

/**
 * ROTAS PÚBLICAS / PROTEGIDAS
 * 
 * Aqui definimos os endpoints da API para busca de questões.
 * Todas as rotas seguem o padrão RESTful.
 */

// ====================== ROTAS ======================

// Listar todas as questões
router.get('/', BuscaController.listarTodos);

// Buscar questão por ID
router.get('/id/:id', BuscaController.buscarPorId);

// Buscar questões por palavra-chave
router.get('/palavra/:palavra', BuscaController.buscarPorPalavra);

// Buscar questões por vestibular
router.get('/vestibular/:vestibular', BuscaController.buscarPorVestibular);

// Buscar questões por ano
router.get('/ano/:ano', BuscaController.buscarPorAno);

// Buscar questões por nível de dificuldade
router.get('/dificuldade/:dificuldade', BuscaController.buscarPorDificuldade);

// Buscar apenas a resposta/gabarito de uma questão
router.get('/resposta/:id', BuscaController.buscarResposta);

// =============================================
// EXPORTAÇÃO DO ROUTER
// =============================================
module.exports = router;