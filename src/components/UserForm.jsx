import React, { useState, useEffect } from 'react';

function UserForm({ onGuardar, usuarioAEditar, onCancel }) {
  const initialState = { run: '', nombre: '', apellidos: '', email: '', tipo: '', region: '', comuna: '', direccion: '' };
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (usuarioAEditar) {
      setFormData(usuarioAEditar);
    } else {
      setFormData(initialState);
    }
  }, [usuarioAEditar]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGuardar(formData);
  };

  return (
    <form onSubmit={handleSubmit} id="formUsuario">
      <input type="text" name="run" placeholder="RUN (con guion)" value={formData.run} onChange={handleChange} disabled={!!usuarioAEditar} required />
      <input type="text" name="nombre" placeholder="Nombre" value={formData.nombre} onChange={handleChange} required />
      <input type="text" name="apellidos" placeholder="Apellidos" value={formData.apellidos} onChange={handleChange} required />
      <input type="email" name="email" placeholder="Correo electrónico" value={formData.email} onChange={handleChange} required />
      <select name="tipo" value={formData.tipo} onChange={handleChange} required>
        <option value="">Selecciona tipo</option>
        <option value="Administrador">Administrador</option>
        <option value="Cliente">Cliente</option>
        <option value="Vendedor">Vendedor</option>
      </select>
      <input type="text" name="region" placeholder="Región" value={formData.region} onChange={handleChange} required />
      <input type="text" name="comuna" placeholder="Comuna" value={formData.comuna} onChange={handleChange} required />
      <input type="text" name="direccion" placeholder="Dirección" value={formData.direccion} onChange={handleChange} required />
      
      <div className="form-actions">
        <button type="submit" className="btn-guardar">
          {usuarioAEditar ? 'Actualizar Usuario' : 'Guardar Usuario'}
        </button>
        <button type="button" className="btn-cancelar" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default UserForm;