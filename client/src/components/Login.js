import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' ou 'error'
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  // Verificar se o botão deve estar habilitado
  const isFormValid = formData.email.trim() !== '' && formData.password.trim() !== '';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpar mensagens quando o usuário começar a digitar
    if (message) {
      setMessage('');
      setMessageType('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validação dos campos obrigatórios
    if (!formData.email.trim() || !formData.password.trim()) {
      setMessage('Todos os campos são obrigatórios');
      setMessageType('error');
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      const response = await axios.post('/login', {
        email: formData.email.trim(),
        password: formData.password
      });

      if (response.data.success) {
        // Salvar token e dados do usuário
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        // Mostrar mensagem de sucesso
        setMessage(response.data.message);
        setMessageType('success');
        
        // Redirecionar após um pequeno delay para mostrar a mensagem
        setTimeout(() => {
          navigate('/home');
        }, 1500);
      }
    } catch (error) {
      console.error('Erro no login:', error);
      
      if (error.response && error.response.data) {
        setMessage(error.response.data.message || 'Credenciais inválidas');
      } else {
        setMessage('Erro de conexão. Tente novamente.');
      }
      setMessageType('error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="login-card">
        <div className="login-header">
          <h1 className="login-title">Bem-vindo</h1>
          <p className="login-subtitle">Faça login para continuar</p>
        </div>

        {message && (
          <div 
            className={`message ${messageType}`}
            data-cy="message"
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} data-cy="login-form">
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              E-mail *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
              placeholder="Digite seu e-mail"
              data-cy="email-input"
              disabled={isLoading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Senha *
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="form-input"
              placeholder="Digite sua senha"
              data-cy="password-input"
              disabled={isLoading}
            />
          </div>

          <button
            type="submit"
            className="btn-primary"
            disabled={!isFormValid || isLoading}
            data-cy="submit-button"
          >
            {isLoading && <span className="loading"></span>}
            {isLoading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <div style={{ marginTop: '20px', fontSize: '14px', color: '#666', textAlign: 'center' }}>
          <p><strong>Usuários de teste:</strong></p>
          <p>admin@teste.com (admin123)</p>
          <p>user@teste.com (user123)</p>
          <p>paulo@teste.com (paulo123)</p>
        </div>
      </div>
    </div>
  );
};

export default Login;