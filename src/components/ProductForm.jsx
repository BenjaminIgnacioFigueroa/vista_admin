import React, { useState, useEffect } from 'react';

function ProductForm({ onGuardar, productoAEditar, onCancel }) {
  const initialState = { id: '', nombre: '', precio: '', unidad: '', stock: '', stockCritico: '', img: '', categoria: '', descripcion: '' };
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (productoAEditar) {
      setFormData({ ...initialState, ...productoAEditar });
    } else {
      setFormData(initialState);
    }
  }, [productoAEditar]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const productoLimpio = {
      ...formData,
      precio: parseFloat(formData.precio) || 0,
      stock: parseInt(formData.stock, 10) || 0,
      stockCritico: parseInt(formData.stockCritico, 10) || 0,
    };
    onGuardar(productoLimpio);
  };

  return (
    <form onSubmit={handleSubmit} id="formProducto">
      <input type="text" name="id" placeholder="ID del Producto (ej: FR004)" value={formData.id} onChange={handleChange} disabled={!!productoAEditar} required />
      <input type="text" name="nombre" placeholder="Nombre del producto" value={formData.nombre} onChange={handleChange} required />
      <input type="number" name="precio" placeholder="Precio CLP" value={formData.precio} onChange={handleChange} required />
      <input type="text" name="unidad" placeholder="Unidad (kilo, litro, etc.)" value={formData.unidad} onChange={handleChange} required />
      <input type="number" name="stock" placeholder="Stock disponible" value={formData.stock} onChange={handleChange} required />
      <select name="categoria" value={formData.categoria} onChange={handleChange} required>
        <option value="">Selecciona una categoría</option>
        <option value="Frutas Frescas">Frutas Frescas</option>
        <option value="Verduras Orgánicas">Verduras Orgánicas</option>
        <option value="Productos Orgánicos">Productos Orgánicos</option>
        <option value="Productos Lácteos">Productos Lácteos</option>
      </select>
      <textarea name="descripcion" placeholder="Descripción (opcional)" value={formData.descripcion} onChange={handleChange}></textarea>
      <input type="number" name="stockCritico" placeholder="Stock Crítico (opcional)" value={formData.stockCritico} onChange={handleChange} />
      <input type="text" name="img" placeholder="URL de la Imagen (opcional)" value={formData.img} onChange={handleChange} />
      
      <div className="form-actions">
        <button type="submit" className="btn-guardar">
          {productoAEditar ? 'Actualizar Producto' : 'Guardar Producto'}
        </button>
        <button type="button" className="btn-cancelar" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default ProductForm;