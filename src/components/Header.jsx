import React from 'react';

function Header({ activeTab, onNavigate }) {
  return (
    <header className="app-header">
      <div className="header-title">
        <h1>Panel de Administrador</h1>
      </div>
      <nav className="header-nav">
        <button
          className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => onNavigate('dashboard')}
        >
          Dashboard
        </button>
        <button
          className={`nav-btn ${activeTab === 'productos' ? 'active' : ''}`}
          onClick={() => onNavigate('productos')}
        >
          Productos
        </button>
        <button
          className={`nav-btn ${activeTab === 'usuarios' ? 'active' : ''}`}
          onClick={() => onNavigate('usuarios')}
        >
          Usuarios
        </button>
      </nav>
    </header>
  );
}

export default Header;