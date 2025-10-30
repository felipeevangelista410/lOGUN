import React from "react";
import apple from './assets/apple.png';
import face from './assets/face.png';
import gooogle from './assets/gooogle.png';
import github from './assets/github.png';
import { Link } from "react-router-dom";
import "./Cadastro.css";

function Cadastro() {
  return (
    <div className="container">
      <h1>Cadastrar-me</h1>

      <label className="usuario">Nome Completo</label>
      <input
        type="text"
        className="input"
        
      />

    

      <label className="usuario">E-mail</label>
      <input
        type="email"
        className="input"
        
      />

      <label className="usuario">Usuário</label>
      <input
        type="text"
        className="input"
       
      />

      <label className="senha">Senha</label>
      <input
        type="password"
        className="input"
        
      />

      <button className="btn">Cadastrar</button>

      <p className="texto">Ou cadastre-se com:</p>

      <div className="social">
        <img className="icone" src={apple} alt="Apple" />
        <img className="icone" src={gooogle} alt="Google" />
        <img className="icone" src={github} alt="Facebook" />
      </div>

      <p className="cadastro">
        Já tem uma conta? <Link to="/">Faça login</Link>
      </p>
    </div>
  );
}

export default Cadastro;
