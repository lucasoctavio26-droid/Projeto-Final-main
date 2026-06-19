const jwt = require('jsonwebtoken');

/**
 * Middleware de Autenticação com JWT
 * 
 * Verifica se o usuário está autenticado antes de permitir
 * o acesso às rotas protegidas.
 * 
 * @param {Object} req - Objeto de requisição do Express
 * @param {Object} res - Objeto de resposta do Express
 * @param {Function} next - Função que passa o controle para o próximo middleware/rota
 */
const authMiddleware = (req, res, next) => {

    // Pega o cabeçalho Authorization da requisição
    const authHeader = req.headers['authorization'];

    // Extrai o token (formato esperado: "Bearer TOKEN_AQUI")
    const token = authHeader && authHeader.split(' ')[1];

    // Se não houver token, retorna erro 401 (Unauthorized)
    if (!token) {
        return res.status(401).json({
            sucesso: false,
            mensagem: 'Token não fornecido.'
        });
    }

    try {
        // Verifica e decodifica o token usando a chave secreta
        const decoded = jwt.verify(
            token, 
            process.env.JWT_SECRET || 'segredo-temporario-123'
        );

        // Armazena os dados do usuário decodificados na requisição
        // Para que os controllers posteriores possam acessar: req.user
        req.user = decoded;

        // Token válido → continua para a próxima função (rota ou middleware)
        next();

    } catch (error) {
        // Token inválido, expirado ou adulterado
        console.error('Erro na verificação do token:', error.message);
        
        return res.status(403).json({
            sucesso: false,
            mensagem: 'Token inválido ou expirado.'
        });
    }
};

module.exports = authMiddleware;