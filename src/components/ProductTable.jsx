import React from 'react';


function ProductTable({
  productos,
  onEditar,
  onDeleteProduct,
  categorias,
  filtroActual,
  onFiltroChange
}) {
  return (
    <table style={{width: '100%', marginTop: '1rem'}}>
      <thead>
        <tr>
          <th>Imagen</th>
          <th>ID</th>
          <th>Nombre</th>
          <th>Precio / Unidad</th>
          <th>Stock</th>
          
         
          <th>
            <select
              value={filtroActual}
              onChange={(e) => onFiltroChange(e.target.value)}
              className="filtro-select"
            >
              {categorias.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </th>
          
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
       
        {productos.map((producto) => (
          <tr key={producto.id}>
            <td>{producto.img && <img src={producto.img} alt={producto.nombre} width="50" style={{borderRadius: '4px'}} />}</td>
            <td>{producto.id}</td>
            <td>{producto.nombre}</td>
            <td>${producto.precio} / {producto.unidad}</td>
            <td>{producto.stock}</td>
            <td>{producto.categoria}</td>
            <td>
              <button className="edit-btn" onClick={() => onEditar(producto)}>Editar</button>
              <button className="delete-btn" onClick={() => onDeleteProduct(producto.id)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ProductTable;