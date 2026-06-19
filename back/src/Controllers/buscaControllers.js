const BuscaModel = require('../Models/buscaModels');

// =============================================
// CONTROLLER DE BUSCAS - QUESTÕES
// =============================================

/**
 * Lista todas as questões cadastradas
 * @param {Object} req - Requisição Express
 * @param {Object} res - Resposta Express
 */
async function listarTodos(req, res) {
  try {
    const dados = await BuscaModel.listarTodos();
    
    res.status(200).json(dados);
  } catch (erro) {
    console.error('Erro ao listar todas as questões:', erro);
    res.status(500).json({
      erro: erro.message
    });
  }
}

/**
 * Busca uma questão específica pelo ID
 * @param {Object} req - Requisição Express
 * @param {Object} res - Resposta Express
 */
async function buscarPorId(req, res) {
  try {
    const { id } = req.params;   // Pega o ID da URL (ex: /questoes/42)

    const dados = await BuscaModel.buscarPorId(id);

    // Se não encontrar a questão, retorna 404 (Not Found)
    if (!dados) {
      return res.status(404).json({
        mensagem: 'Questão não encontrada'
      });
    }

    res.status(200).json(dados);
  } catch (erro) {
    console.error('Erro ao buscar questão por ID:', erro);
    res.status(500).json({
      erro: erro.message
    });
  }
}

/**
 * Busca questões que contenham determinada palavra-chave
 * @param {Object} req - Requisição Express
 * @param {Object} res - Resposta Express
 */
async function buscarPorPalavra(req, res) {
  try {
    const { palavra } = req.params;   // Ex: /questoes/busca/matematica

    const dados = await BuscaModel.buscarPorPalavra(palavra);

    res.status(200).json(dados);
  } catch (erro) {
    console.error('Erro ao buscar por palavra:', erro);
    res.status(500).json({
      erro: erro.message
    });
  }
}

/**
 * Busca questões de um vestibular específico
 * @param {Object} req - Requisição Express
 * @param {Object} res - Resposta Express
 */
async function buscarPorVestibular(req, res) {
  try {
    const { vestibular } = req.params;   // Ex: /questoes/vestibular/enem

    const dados = await BuscaModel.buscarPorVestibular(vestibular);

    res.status(200).json(dados);
  } catch (erro) {
    console.error('Erro ao buscar por vestibular:', erro);
    res.status(500).json({
      erro: erro.message
    });
  }
}

/**
 * Busca questões de um ano específico
 * @param {Object} req - Requisição Express
 * @param {Object} res - Resposta Express
 */
async function buscarPorAno(req, res) {
  try {
    const { ano } = req.params;   // Ex: /questoes/ano/2023

    const dados = await BuscaModel.buscarPorAno(ano);

    res.status(200).json(dados);
  } catch (erro) {
    console.error('Erro ao buscar por ano:', erro);
    res.status(500).json({
      erro: erro.message
    });
  }
}

/**
 * Busca questões por nível de dificuldade
 * @param {Object} req - Requisição Express
 * @param {Object} res - Resposta Express
 */
async function buscarPorDificuldade(req, res) {
  try {
    const { dificuldade } = req.params;   // Ex: /questoes/dificuldade/facil

    const dados = await BuscaModel.buscarPorDificuldade(dificuldade);

    res.status(200).json(dados);
  } catch (erro) {
    console.error('Erro ao buscar por dificuldade:', erro);
    res.status(500).json({
      erro: erro.message
    });
  }
}

/**
 * Retorna apenas a resposta/gabarito de uma questão
 * Útil para não expor a questão inteira quando o aluno só quer conferir a resposta
 * @param {Object} req - Requisição Express
 * @param {Object} res - Resposta Express
 */
async function buscarResposta(req, res) {
  try {
    const { id } = req.params;

    const dados = await BuscaModel.buscarResposta(id);

    res.status(200).json(dados);
  } catch (erro) {
    console.error('Erro ao buscar resposta:', erro);
    res.status(500).json({
      erro: erro.message
    });
  }
}

// Exporta todas as funções para serem usadas nas rotas
module.exports = {
  listarTodos,
  buscarPorId,
  buscarPorPalavra,
  buscarPorVestibular,
  buscarPorAno,
  buscarPorDificuldade,
  buscarResposta
};