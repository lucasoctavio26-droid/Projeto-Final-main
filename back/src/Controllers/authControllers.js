const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const path = require('path');

// =============================================
// MÓDULO DE AUTENTICAÇÃO
// =============================================

/**
 * Função responsável por realizar o login do usuário
 * @param {Object} req - Objeto de requisição do Express
 * @param {Object} res - Objeto de resposta do Express
 */
const login = async (req, res) => {
    // Extrai email e senha do corpo da requisição (req.body)
    const { email, password } = req.body;

    // Log para facilitar o debug durante o desenvolvimento
    console.log('🔐 Tentativa de login:', email);

    // Validação básica: verifica se os campos foram enviados
    if (!email || !password) {
        return res.status(400).json({
            sucesso: false,
            mensagem: 'E-mail e senha são obrigatórios.'
        });
    }

    // =============================================
    // AUTENTICAÇÃO TEMPORÁRIA (para desenvolvimento)
    // =============================================
    // Compara as credenciais enviadas com as definidas no .env
    // Em produção, isso deve ser substituído por uma consulta no banco de dados
    // com hash da senha (bcrypt, Argon2, etc.)
    if (email === process.env.AUTH_USER && password === process.env.AUTH_PASSWORD) {
        
        // Gera o token JWT
        const token = jwt.sign(
            { 
                email: email,           // Payload: dados que serão armazenados no token
                nome: "Administrador"   // Pode adicionar mais informações úteis
            },
            process.env.JWT_SECRET || 'segredo-temporario-123', // Chave secreta (sempre use .env!)
            { 
                expiresIn: '24h'        // Tempo de expiração do token
            }
        );

        console.log('✅ Login bem-sucedido para:', email);

        // Retorna sucesso com o token
        return res.json({
            sucesso: true,
            mensagem: 'Login bem-sucedido.',
            token: token
        });
    } 
    else {
        // Credenciais inválidas
        return res.status(401).json({
            sucesso: false,
            mensagem: 'Email ou senha incorretos.'
        });
    }
};

/**
 * Função para validar se o token JWT ainda é válido
 * Geralmente usada em um middleware ou endpoint de verificação
 * @param {Object} req - Objeto de requisição do Express
 * @param {Object} res - Objeto de resposta do Express
 */
const validarToken = (req, res) => {
    // Se chegou até aqui, significa que o middleware de autenticação
    // já validou o token com sucesso
    res.json({ 
        sucesso: true, 
        mensagem: 'Token válido.' 
    });
};

// Exporta as funções para serem usadas em outros arquivos (ex: routes)
module.exports = { 
    login, 
    validarToken 
};