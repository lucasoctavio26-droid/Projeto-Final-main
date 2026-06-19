// ============================================================
// IMPORTAÇÕES
// ============================================================

// Módulo nativo do Node.js para trabalhar com caminhos de arquivos
const path = require('path');

// Carrega as variáveis de ambiente do arquivo .env
// O path.resolve garante que o sistema encontre o arquivo
// mesmo que este arquivo esteja dentro de várias pastas.
require('dotenv').config({
  path: path.resolve(__dirname, '..', '..', '.env')
});

// Importa a classe Pool da biblioteca pg (PostgreSQL)
// Pool = conjunto de conexões reutilizáveis com o banco
const { Pool } = require('pg');


// ============================================================
// LEITURA DAS VARIÁVEIS DE AMBIENTE
// ============================================================

// Obtém a senha do banco definida no arquivo .env
// Caso não exista, retorna undefined
const dbPassword = process.env.DB_PASSWORD
  ? String(process.env.DB_PASSWORD)
  : undefined;

// Obtém a porta do banco
// Se a porta for inválida ou não existir, usa 5432 (padrão PostgreSQL)
const dbPort = Number.isNaN(Number(process.env.DB_PORT))
  ? 5432
  : parseInt(process.env.DB_PORT, 10);


// ============================================================
// VALIDAÇÃO DAS CONFIGURAÇÕES
// ============================================================

// Verifica se a senha foi informada
if (!dbPassword) {
  console.error('❌ Erro: a variável DB_PASSWORD não está definida ou não é uma string.');
  console.error('💡 Verifique suas credenciais no arquivo .env e reinicie o servidor.');
}


// ============================================================
// CRIAÇÃO DA POOL DE CONEXÕES
// ============================================================

// A Pool gerencia várias conexões simultaneamente.
// Isso melhora o desempenho, pois evita abrir e fechar
// conexões a cada consulta realizada.
const pool = new Pool({

  // Usuário do banco de dados
  user: process.env.DB_USER,

  // Endereço do servidor PostgreSQL
  host: process.env.DB_HOST,

  // Nome do banco de dados
  database: process.env.DB_NAME,

  // Senha do banco
  password: dbPassword,

  // Porta de conexão
  port: dbPort,
});


// ============================================================
// TESTE DE CONEXÃO
// ============================================================

// Tenta abrir uma conexão com o banco para verificar
// se as credenciais estão corretas.
pool.connect((erro, client, release) => {

  // Caso ocorra algum erro durante a conexão
  if (erro) {

    console.error('❌ Erro ao conectar ao PostgreSQL:', erro.message);
    console.error('💡 Verifique suas credenciais no arquivo .env');

  } else {

    // Conexão realizada com sucesso
    console.log('✅ Conectado ao PostgreSQL com sucesso!');

    // Exibe informações da conexão
    console.log(`📊 Banco: ${process.env.DB_NAME}`);
    console.log(`🏠 Host: ${process.env.DB_HOST}:${process.env.DB_PORT}`);

    // Libera a conexão para voltar ao pool
    // Importante para evitar desperdício de recursos
    release();
  }
});


// ============================================================
// EXPORTAÇÃO
// ============================================================

// Exporta a pool para que outros arquivos possam utilizá-la
// Exemplo:
// const pool = require('../Config/database');
module.exports = pool;