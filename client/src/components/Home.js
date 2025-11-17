import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const handleLogout = React.useCallback(() => {
    // Limpar dados do localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Redirecionar para login
    navigate('/login');
  }, [navigate]);

  useEffect(() => {
    // Carregar dados do usuário do localStorage
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        console.error('Erro ao carregar dados do usuário:', error);
        handleLogout();
      }
    } else {
      // Se não há dados do usuário, redirecionar para login
      navigate('/login');
    }
  }, [navigate, handleLogout]);

  if (!user) {
    return (
      <div className="home-container">
        <div className="home-card">
          <p>Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="home-container">
      <div className="home-card">
        <h1 className="home-title" data-cy="welcome-title">
          Bem-vindo ao Sistema!
        </h1>
        
        <p className="home-subtitle" data-cy="success-message">
          Login efetuado com sucesso!
        </p>

        <div className="user-info" data-cy="user-info">
          <h3>Informações do Usuário</h3>
          <p><strong>Nome:</strong> {user.name}</p>
          <p><strong>E-mail:</strong> {user.email}</p>
          <p><strong>ID:</strong> {user.id}</p>
        </div>

        <div>
          <button 
            onClick={handleLogout}
            className="btn-secondary"
            data-cy="logout-button"
          >
            Sair
          </button>
        </div>

        <div style={{ 
          marginTop: '30px', 
          padding: '20px', 
          backgroundColor: '#e8f5e8', 
          borderRadius: '8px',
          border: '1px solid #c3e6cb'
        }}>
          <h4 style={{ color: '#155724', marginBottom: '10px' }}>
            ✅ Teste E2E - Funcionalidades Implementadas
          </h4>
          <ul style={{ 
            textAlign: 'left', 
            color: '#155724',
            listStyle: 'none',
            padding: 0
          }}>
            <li>✓ Login com credenciais válidas</li>
            <li>✓ Validação de campos obrigatórios</li>
            <li>✓ Botão desabilitado quando campos vazios</li>
            <li>✓ Mensagens de erro para credenciais inválidas</li>
            <li>✓ Redirecionamento após login bem-sucedido</li>
            <li>✓ Autenticação com JWT</li>
            <li>✓ Proteção de rotas</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Home;