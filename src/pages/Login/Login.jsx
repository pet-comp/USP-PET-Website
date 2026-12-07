import { useState } from 'react';
import NavBar from "../../components/NavBar/NavBar";
import FooterUSP from "../../components/FooterUSP/FooterUSP";
import styles from './Login.module.css';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    console.log('Login:', { email, password, rememberMe });
  };

  const enterAdminPanel = () => {
    event.preventDefault();
    console.log("Formulário enviado com sucesso!");
    navigate('/admin'); 
  };

  return (
    <div>
      <NavBar />
      
      <main className={styles.mainContainer}>
        <div className={styles.contentWrapper}>
          <img src="/media/login/chupacubo_faded.svg" alt="" aria-hidden="true" className={styles.bgOctopus} />
          <img src="/media/login/pet_cubo_faded.svg" alt="" aria-hidden="true" className={styles.bgCube} />

          <div className={styles.headerSection}>
            <span className={styles.badge}>Acesso Restrito</span>
            <h1 className={styles.title}>
              Bem-vinde ao <br />
              <span className={styles.titleHighlight}>Painel PET Admin</span>
            </h1>
            <p className={styles.subtitle}>
              Gerencie projetos, membros e as atividades do<br />
              grupo de forma centralizada e eficiente.
            </p>
          </div>

          <div className={styles.card}>
            <h2 className={styles.cardTitle}>Login</h2>
            
            <form onSubmit={handleLogin} className={styles.form}>
              <div className={styles.inputGroup}>
                <label htmlFor="email">E-mail Institucional</label>
                <div className={styles.inputWrapper}>
                  <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  <input 
                    id="email" 
                    type="email" 
                    placeholder="seu.nome@usp.br"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              
              <div className={styles.inputGroup}>
                <label htmlFor="password">Senha</label>
                <div className={styles.inputWrapper}>
                  <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                  <input 
                    id="password" 
                    type={showPassword ? "text" : "password"} 
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button 
                    type="button" 
                    className={styles.eyeButton}
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Mostrar senha"
                  >
                    {showPassword ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div className={styles.formOptions}>
                <label className={styles.checkboxLabel}>
                  <input 
                    type="checkbox" 
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span className={styles.customCheckbox}></span>
                  Lembrar-me
                </label>
                <a href="#recuperar" className={styles.forgotPassword}>
                  Esqueci minha senha
                </a>
              </div>

              <button type="submit" onClick={enterAdminPanel} className={styles.submitBtn}>
                Entrar no Painel
              </button>
            </form>
          </div>
        </div>
      </main>
      <FooterUSP />
    </div>
  );
};

export default Login;