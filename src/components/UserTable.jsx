import React from 'react';

function UserTable({
  usuarios,
  onEditar,
  onDelete,
  tipos,
  filtroActual,
  onFiltroChange
}) {
  return (
    <table style={{ width: '100%', marginTop: '1rem' }}>
      <thead>
        <tr>
          <th>RUN</th>
          <th>Nombre Completo</th>
          <th>Email</th>
          <th>
            <select
              value={filtroActual}
              onChange={(e) => onFiltroChange(e.target.value)}
              className="filtro-select"
            >
              {tipos.map(tipo => (
                <option key={tipo} value={tipo}>{tipo}</option>
              ))}
            </select>
          </th>
          <th>Fecha Creación</th>
          <th>Dirección</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {usuarios.map((usuario) => (
          <tr key={usuario.run}>
            <td className="run-cell">{usuario.run}</td>
            <td>{`${usuario.nombre} ${usuario.apellidos}`}</td>
            <td>{usuario.email}</td>
            <td>{usuario.tipo}</td>
            <td>{usuario.fecha_creacion}</td>
            <td>{`${usuario.direccion}, ${usuario.comuna}, ${usuario.region}`}</td>
            <td>
              <button className="edit-btn" onClick={() => onEditar(usuario)}>Editar</button>
              <button className="delete-btn" onClick={() => onDelete(usuario.run)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default UserTable;