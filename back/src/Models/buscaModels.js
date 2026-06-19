// ========================================================
// ARQUIVO: buscaModels.js
// ========================================================
// Este arquivo contém todas as funções responsáveis por 
// acessar o banco de dados relacionadas às questões de prova.
// 
// Segue o padrão Repository / Model, separando a lógica 
// de acesso a dados da lógica de negócio (controllers).
// ========================================================

const pool = require('../Config/database');   // Importa o pool de conexões com o PostgreSQL

// ========================================
// LISTAR TODAS AS QUESTÕES
// ========================================
/**
 * Retorna todas as questões cadastradas no banco.
 * 
 * @returns {Promise<Array>} Array com todas as questões ordenadas por ano (mais recente primeiro)
 */
async function listarTodos() {
  const result = await pool.query(`
    SELECT *
    FROM BUSCA
    ORDER BY ano DESC, id_questao
  `);

  return result.rows;
}

// ========================================
// BUSCAR QUESTÃO POR ID
// ========================================
/**
 * Busca uma questão específica pelo seu ID.
 * 
 * @param {number} id - ID da questão (id_questao)
 * @returns {Promise<Object|null>} Objeto com os dados da questão ou null se não encontrar
 */
async function buscarPorId(id) {
  const result = await pool.query(`
    SELECT *
    FROM BUSCA
    WHERE id_questao = $1
  `, [id]);

  return result.rows[0]; // Retorna o primeiro (e único) resultado ou undefined
}

// ========================================
// BUSCAR POR PALAVRA-CHAVE
// ========================================
/**
 * Realiza busca textual em título, enunciado ou palavras-chave.
 * Busca parcial e case-insensitive.
 * 
 * @param {string} palavra - Termo que será buscado
 * @returns {Promise<Array>} Array com todas as questões que contenham a palavra
 */
async function buscarPorPalavra(palavra) {
  const result = await pool.query(`
    SELECT *
    FROM BUSCA
    WHERE
      titulo ILIKE $1 OR
      enunciado ILIKE $1 OR
      palavra_chave ILIKE $1
  `, [`%${palavra}%`]);

  return result.rows;
}

// ========================================
// BUSCAR POR VESTIBULAR
// ========================================
/**
 * Busca questões de um vestibular específico.
 * 
 * @param {string} vestibular - Nome do vestibular (ex: "ENEM", "UERJ", "ITA")
 * @returns {Promise<Array>} Array com questões do vestibular informado
 */
async function buscarPorVestibular(vestibular) {
  const result = await pool.query(`
    SELECT *
    FROM BUSCA
    WHERE vestibular ILIKE $1
    ORDER BY ano DESC
  `, [`%${vestibular}%`]);

  return result.rows;
}

// ========================================
// BUSCAR POR ANO
// ========================================
/**
 * Busca todas as questões de um determinado ano.
 * 
 * @param {number} ano - Ano da prova (ex: 2023)
 * @returns {Promise<Array>} Array com questões do ano informado
 */
async function buscarPorAno(ano) {
  const result = await pool.query(`
    SELECT *
    FROM BUSCA
    WHERE ano = $1
  `, [ano]);

  return result.rows;
}

// ========================================
// BUSCAR POR DIFICULDADE
// ========================================
/**
 * Busca questões por nível de dificuldade.
 * 
 * @param {string} dificuldade - Nível de dificuldade (ex: "Fácil", "Médio", "Difícil")
 * @returns {Promise<Array>} Array com questões do nível informado
 */
async function buscarPorDificuldade(dificuldade) {
  const result = await pool.query(`
    SELECT *
    FROM BUSCA
    WHERE dificuldade ILIKE $1
  `, [`%${dificuldade}%`]);

  return result.rows;
}

// ========================================
// BUSCAR RESPOSTA DA QUESTÃO
// ========================================
/**
 * Busca a resposta/gabarito de uma questão específica.
 * 
 * @param {number} idQuestao - ID da questão (id_questao)
 * @returns {Promise<Object|null>} Objeto com os dados da resposta ou null se não encontrar
 */
async function buscarResposta(idQuestao) {
  const result = await pool.query(`
    SELECT *
    FROM Respostas
    WHERE idq_r = $1
  `, [idQuestao]);

  return result.rows[0];
}

// ========================================================
// EXPORTAÇÃO DAS FUNÇÕES
// ========================================
module.exports = {
  listarTodos,
  buscarPorId,
  buscarPorPalavra,
  buscarPorVestibular,
  buscarPorAno,
  buscarPorDificuldade,
  buscarResposta
};