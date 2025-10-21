import React, { useState } from 'react';
import UserTable from './UserTable.jsx';
import UserForm from './UserForm.jsx';
import { usuarios as usuariosIniciales } from './Users.js';

function UserManager({ usuarios, setUsuarios }) {
  const [usuarioAEditar, setUsuarioAEditar] = useState(null);
  const [filtroTipo, setFiltroTipo] = useState('Todos');
  const [isFormVisible, setIsFormVisible] = useState(false);

  const handleEditarUsuario = (usuario) => {
    setUsuarioAEditar(usuario);
    setIsFormVisible(true);
  };

  const handleGuardarUsuario = (usuarioGuardado) => {
    if (usuarioAEditar) {
      setUsuarios(usuarios.map(u => u.run === usuarioAEditar.run ? usuarioGuardado : u));
    } else {
      if (usuarios.some(u => u.run === usuarioGuardado.run)) {
        alert('Error: El RUN del usuario ya existe.'); return;
      }
      setUsuarios([...usuarios, usuarioGuardado]);
    }
    setUsuarioAEditar(null);
    setIsFormVisible(false);
  };

  const handleCancel = () => {
    setUsuarioAEditar(null);
    setIsFormVisible(false);
  };

  const handleDeleteUsuario = (runUsuario) => {
    if (window.confirm('¿Seguro deseas eliminar este usuario?')) {
      setUsuarios(usuarios.filter(u => u.run !== runUsuario));
    }
  };

  const tiposDeUsuario = ['Todos', 'Administrador', 'Cliente', 'Vendedor'];
  const usuariosFiltrados = filtroTipo === 'Todos' ? usuarios : usuarios.filter(usuario => usuario.tipo === filtroTipo);

  return (
    isFormVisible ? (
      <div className="form-view-container">
        <h2>{usuarioAEditar ? `Editando Usuario` : 'Agregar Nuevo Usuario'}</h2>
        <UserForm onGuardar={handleGuardarUsuario} usuarioAEditar={usuarioAEditar} onCancel={handleCancel} />
      </div>
    ) : (
      <>
        <div className="list-header">
          <h2>Lista de Usuarios</h2>
          <button className="add-btn" onClick={() => { setUsuarioAEditar(null); setIsFormVisible(true); }}>
            + Agregar Usuario
          </button>
        </div>
        <UserTable usuarios={usuariosFiltrados} onEditar={handleEditarUsuario} onDelete={handleDeleteUsuario} tipos={tiposDeUsuario} filtroActual={filtroTipo} onFiltroChange={setFiltroTipo} />
      </>
    )
  );
}

export default UserManager;