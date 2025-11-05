import React, { useState } from 'react';
import { Flower, Sun, Moon } from 'lucide-react';
import './Login.css';

const Login = ({ onLogin, isDarkMode, toggleDarkMode }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login process
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1000);
  };

  return (
    <div className={`login-container ${isDarkMode ? 'dark' : ''}`}>
      <div className="login-card">
        <div className="login-header">
          <div className="logo">
            <Flower className="logo-icon" />
            <h1>Asya Çiçekçilik</h1>
          </div>
          <p className="login-subtitle">Admin Paneli</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username" className="form-label">
              Kullanıcı Adı
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="form-input"
              placeholder="Kullanıcı adınızı girin"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Şifre
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
              placeholder="Şifrenizi girin"
              required
            />
          </div>

          <button
            type="submit"
            className={`btn btn-primary login-btn ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
          </button>
        </form>

        <div className="login-footer">
          <p className="demo-info">
            Demo için herhangi bir kullanıcı adı ve şifre ile giriş yapabilirsiniz.
          </p>
        </div>
      </div>

      <button
        className="theme-toggle"
        onClick={toggleDarkMode}
        title={isDarkMode ? 'Açık moda geç' : 'Koyu moda geç'}
      >
        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </div>
  );
};

export default Login;



