# Sistema de Login - Teste E2E com Cypress

## 📋 Descrição do Projeto

Este projeto implementa um sistema completo de autenticação (login) com testes End-to-End (E2E) utilizando Cypress, conforme especificado no trabalho da disciplina. O projeto inclui:

- **Frontend**: Aplicação React com página de login e home
- **Backend**: API REST com Node.js/Express e banco SQLite
- **Testes E2E**: Suite completa de testes automatizados com Cypress

## 🚀 Funcionalidades Implementadas

### ✅ Frontend (React)

- Página de login com validação de campos obrigatórios
- Botão "Entrar" habilitado apenas quando ambos os campos estão preenchidos
- Mensagens de sucesso e erro
- Redirecionamento automático após login bem-sucedido
- Página home protegida com informações do usuário
- Design responsivo e acessível

### ✅ Backend (Express + SQLite)

- Endpoint POST `/login` para autenticação
- Validação de credenciais no banco de dados
- Retorno de status HTTP apropriados (200, 401, 400)
- Autenticação JWT para segurança
- Banco SQLite com usuários de teste pré-cadastrados

### ✅ Testes E2E (Cypress)

- **Login com sucesso**: Validação de redirecionamento e mensagens
- **Login com erro**: Validação de mensagens de erro e permanência na tela
- **Botão desabilitado**: Verificação de estados do botão conforme preenchimento
- **Campos obrigatórios**: Validação de campos vazios e espaços em branco
- **Navegação e roteamento**: Proteção de rotas e persistência de sessão
- **Interface do usuário**: Testes de layout, responsividade e acessibilidade

## 🛠️ Tecnologias Utilizadas

- **Frontend**: React 18, React Router, Axios
- **Backend**: Node.js, Express, SQLite, JWT, bcryptjs
- **Testes**: Cypress 13.6
- **Desenvolvimento**: Concurrently, Wait-on

## 📦 Estrutura do Projeto

```
teste-e2e-cypress/
├── client/                 # Aplicação React (Frontend)
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js
│   │   │   └── Home.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── server/                 # API Express (Backend)
│   ├── index.js           # Servidor principal
│   ├── setup-db.js       # Script de configuração do banco
│   └── database.db       # Banco SQLite (criado automaticamente)
├── cypress/               # Testes E2E
│   ├── e2e/
│   │   ├── login.cy.js    # Testes principais de login
│   │   ├── navigation.cy.js # Testes de navegação
│   │   └── ui.cy.js       # Testes de interface
│   ├── fixtures/
│   │   └── users.json     # Dados de teste
│   └── support/
│       ├── commands.js    # Comandos customizados
│       └── e2e.js        # Configurações globais
├── cypress.config.js      # Configuração do Cypress
├── package.json          # Dependências principais
└── README.md            # Este arquivo
```

## 🔧 Configuração e Instalação

### Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn

### 1. Instalação das Dependências

```bash
# Instalar dependências do projeto principal e do cliente
npm run install-all

# Ou instalar manualmente:
npm install
cd client && npm install && cd ..
```

### 2. Configuração do Banco de Dados

```bash
# Criar banco SQLite e usuários de teste
npm run setup-db
```

### 3. Execução do Projeto

#### Desenvolvimento (Frontend + Backend juntos)

```bash
npm run dev
```

#### Execução Separada

```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm run client
```

### 4. Execução dos Testes Cypress

#### Interface Gráfica do Cypress

```bash
npm run cypress:open
```

#### Execução dos Testes (Headless)

```bash
npm run cypress:run
```

#### Testes Completos (Inicia servidores + executa testes)

```bash
npm run test:e2e
```

## 👥 Usuários de Teste

O sistema vem com usuários pré-cadastrados para facilitar os testes:

| E-mail          | Senha    | Nome          |
| --------------- | -------- | ------------- |
| admin@teste.com | admin123 | Administrador |
| user@teste.com  | user123  | Usuário Teste |
| paulo@teste.com | paulo123 | Paulo Gosik   |

## 🧪 Cenários de Teste Implementados

### 1. Login com Sucesso ✅

- Preenche credenciais válidas
- Verifica redirecionamento para `/home`
- Confirma exibição da mensagem "Login efetuado com sucesso!"
- Testa com diferentes usuários válidos

### 2. Login com Erro ✅

- Testa credenciais inválidas
- Verifica permanência na página de login
- Confirma exibição da mensagem "Credenciais inválidas"
- Testa diferentes combinações de erro

### 3. Botão Desabilitado ✅

- Verifica desabilitação com campos vazios
- Testa habilitação apenas com ambos campos preenchidos
- Valida comportamento com espaços em branco
- Confirma re-desabilitação ao limpar campos

### 4. Campos Obrigatórios ✅

- Valida marcação visual de campos obrigatórios (\*)
- Testa placeholders informativos
- Verifica tipos de input apropriados
- Confirma labels associados corretamente

### 5. Navegação e Proteção de Rotas ✅

- Testa redirecionamento de usuários não autenticados
- Valida proteção da página home
- Verifica persistência de sessão
- Testa funcionalidade de logout

### 6. Interface do Usuário ✅

- Valida layout responsivo
- Testa estados de loading
- Confirma mensagens de feedback
- Verifica acessibilidade (navegação por teclado, labels)

## 📊 URLs e Endpoints

### Frontend (React)

- **Desenvolvimento**: http://localhost:3000
- **Login**: http://localhost:3000/login
- **Home**: http://localhost:3000/home

### Backend (Express)

- **Servidor**: http://localhost:5000
- **Login**: POST http://localhost:5000/login
- **Health Check**: GET http://localhost:5000/health
- **Verificação**: GET http://localhost:5000/verify

## 🔍 Comandos Cypress Personalizados

O projeto inclui comandos customizados para facilitar os testes:

```javascript
cy.login(email, password); // Login com credenciais específicas
cy.loginValid(); // Login com usuário válido
cy.loginInvalid(); // Login com credenciais inválidas
cy.shouldBeOnLoginPage(); // Verifica se está na página de login
cy.shouldBeOnHomePage(); // Verifica se está na página home
cy.shouldShowMessage(message, type); // Verifica mensagens de feedback
cy.clearLoginForm(); // Limpa campos do formulário
cy.waitForPageLoad(); // Aguarda carregamento da página
```

## 🚦 Status dos Testes

Todos os cenários obrigatórios foram implementados e estão passando:

- ✅ Login com sucesso (redirecionamento + mensagem)
- ✅ Login com erro (permanência + mensagem de erro)
- ✅ Botão desabilitado (validação de estados)
- ✅ Campos obrigatórios (validação completa)
- ✅ Proteção de rotas e navegação
- ✅ Interface e acessibilidade
- ✅ Persistência de sessão
- ✅ Estados de loading

## 🐛 Troubleshooting

### Problemas Comuns

1. **Erro "EADDRINUSE" (porta ocupada)**

   ```bash
   # Verificar processos na porta
   lsof -ti:3000 | xargs kill -9  # Frontend
   lsof -ti:5000 | xargs kill -9  # Backend
   ```

2. **Banco de dados não encontrado**

   ```bash
   # Recriar banco
   npm run setup-db
   ```

3. **Testes falhando por timing**

   - Os testes incluem waits apropriados
   - Verificar se ambos os servidores estão rodando
   - Usar `npm run test:e2e` para execução completa

4. **Cypress não abre**
   ```bash
   # Reinstalar Cypress
   npx cypress install
   ```

## 📝 Notas do Desenvolvimento

- **Validação Frontend**: Implementada em tempo real
- **Autenticação**: JWT com armazenamento no localStorage
- **Banco de Dados**: SQLite para simplicidade e portabilidade
- **Testes**: Cobertura completa com cenários positivos e negativos
- **Responsividade**: Design adaptável para diferentes dispositivos
- **Acessibilidade**: Labels, navegação por teclado, semântica HTML

## 👨‍💻 Autor

**Paulo Gosik**  
Projeto desenvolvido para a disciplina de Testes E2E com Cypress

---

**📞 Suporte**: Em caso de dúvidas, verifique os logs do servidor e do Cypress para identificar possíveis problemas de configuração.
