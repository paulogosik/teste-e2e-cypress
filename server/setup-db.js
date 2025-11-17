const bcrypt = require('bcryptjs');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Conectar ao banco de dados
const dbPath = path.join(__dirname, 'database.db');
const db = new sqlite3.Database(dbPath);

async function setupDatabase() {
  console.log('🔧 Configurando banco de dados...');

  // Criar tabela de usuários
  db.serialize(async () => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      name TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Criar usuários de teste
    const testUsers = [
      {
        email: 'admin@teste.com',
        password: 'admin123',
        name: 'Administrador'
      },
      {
        email: 'user@teste.com', 
        password: 'user123',
        name: 'Usuário Teste'
      },
      {
        email: 'paulo@teste.com',
        password: 'paulo123',
        name: 'Paulo Gosik'
      }
    ];

    // Inserir usuários de teste
    for (const user of testUsers) {
      const hashedPassword = await bcrypt.hash(user.password, 10);
      
      db.run(
        'INSERT OR REPLACE INTO users (email, password, name) VALUES (?, ?, ?)',
        [user.email, hashedPassword, user.name],
        function(err) {
          if (err) {
            console.error(`❌ Erro ao criar usuário ${user.email}:`, err.message);
          } else {
            console.log(`✅ Usuário ${user.email} criado com sucesso!`);
          }
        }
      );
    }

    console.log('\n📋 Usuários de teste criados:');
    console.log('- admin@teste.com (senha: admin123)');
    console.log('- user@teste.com (senha: user123)');
    console.log('- paulo@teste.com (senha: paulo123)');
    console.log('\n✨ Banco de dados configurado com sucesso!');
  });
}

// Executar setup
setupDatabase();

// Fechar conexão após setup
setTimeout(() => {
  db.close((err) => {
    if (err) {
      console.error('Erro ao fechar banco:', err);
    } else {
      console.log('🔒 Conexão com banco fechada');
    }
  });
}, 2000);