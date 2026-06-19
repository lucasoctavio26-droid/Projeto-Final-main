// =============================================
// MIDDLEWARES GERAIS
// Arquivo: middleware.js
// Projeto: Química para Vestibular
// =============================================

/**
 * Middleware de Log
 * Registra todas as requisições que chegam ao servidor
 */
const logMiddleware = (req, res, next) => {
  // Exibe método HTTP, URL e horário da requisição
  console.log(`📌 [${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  
  next(); // Passa para o próximo middleware ou rota
};

/**
 * Middleware de Tratamento de Erros
 * Captura erros que ocorrem nas rotas e devolve uma resposta amigável
 * 
 * Este é um middleware de erro do Express (precisa de 4 parâmetros)
 */
const errorMiddleware = (erro, req, res, next) => {
  console.error('❌ Erro no servidor:', erro.message);
  console.error(erro.stack); // Mostra o stack trace completo (útil em desenvolvimento)

  // Resposta padronizada para o cliente
  res.status(500).json({
    sucesso: false,
    mensagem: 'Ocorreu um erro interno no servidor.',
    // Só mostra detalhes do erro em ambiente de desenvolvimento
    erro: process.env.NODE_ENV === 'development' ? erro.message : undefined
  });
};

/**
 * Middleware de Autenticação (versão simplificada)
 * 
 * Atualmente está em modo "simulado". 
 * Ideal para substituir pela versão completa com JWT que fizemos anteriormente.
 */
const authMiddleware = (req, res, next) => {
  // Pega o token do cabeçalho Authorization
  const token = req.headers.authorization;

  // Se não houver token, bloqueia o acesso
  if (!token) {
    return res.status(401).json({
      sucesso: false,
      mensagem: 'Acesso negado. Token não fornecido.'
    });
  }

  // TODO: Implementar validação real com JWT aqui
  // Exemplo:
  // try {
  //   const decoded = jwt.verify(token.split(' ')[1], process.env.JWT_SECRET);
  //   req.user = decoded;
  //   next();
  // } catch (error) { ... }

  // Por enquanto, apenas deixa passar (para testes)
  next();
};

// =============================================
// EXPORTAÇÃO DOS MIDDLEWARES
// =============================================
module.exports = {
  logMiddleware,
  errorMiddleware,
  authMiddleware
};