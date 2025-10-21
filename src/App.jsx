import React, { useState } from 'react';
import Header from './components/Header';
import ProductManager from './components/ProductManager';
import UserManager from './components/UserManager';
import Dashboard from './components/Dashboard';
import { productos as productosIniciales } from './components/data.js';
import { usuarios as usuariosIniciales } from './components/Users.js';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [productos, setProductos] = useState(productosIniciales);
  const [usuarios, setUsuarios] = useState(usuariosIniciales);

  const inventarioTotal = productos.reduce((total, producto) => total + (producto.stock || 0), 0);

  return (
    <>
      <Header activeTab={activeTab} onNavigate={setActiveTab} />
      
      <main className="main-content">
        <div className="content-wrapper">
          {activeTab === 'dashboard' && (
            <Dashboard 
              productosCount={productos.length} 
              usuariosCount={usuarios.length}
              inventarioTotal={inventarioTotal}
            />
          )}
          {activeTab === 'productos' && (
            <ProductManager productos={productos} setProductos={setProductos} />
          )}
          {activeTab === 'usuarios' && (
            <UserManager usuarios={usuarios} setUsuarios={setUsuarios} />
          )}
        </div>
      </main>
    </>
  );
}

export default App;