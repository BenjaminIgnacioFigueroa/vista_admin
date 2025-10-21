import React, { useState } from 'react';
import ProductTable from './ProductTable.jsx';
import ProductForm from './ProductForm.jsx';
import { productos as productosIniciales } from './data.js';

function ProductManager({ productos, setProductos }) {
  const [productoAEditar, setProductoAEditar] = useState(null);
  const [filtroCategoria, setFiltroCategoria] = useState('Todas');
  const [isFormVisible, setIsFormVisible] = useState(false);

  const handleEditar = (producto) => {
    setProductoAEditar(producto);
    setIsFormVisible(true);
  };

  const handleGuardar = (productoGuardado) => {
    if (productoAEditar) {
      setProductos(productos.map(p => p.id === productoAEditar.id ? productoGuardado : p));
    } else {
      if (productos.some(p => p.id === productoGuardado.id)) {
        alert('Error: El ID del producto ya existe.'); return;
      }
      setProductos([...productos, productoGuardado]);
    }
    setProductoAEditar(null);
    setIsFormVisible(false);
  };
  
  const handleCancel = () => {
    setProductoAEditar(null);
    setIsFormVisible(false);
  };

  const handleDeleteProduct = (idProducto) => {
    if (window.confirm('¿Seguro deseas eliminar este producto?')) {
      setProductos(productos.filter(p => p.id !== idProducto));
    }
  };

  const categorias = ['Todas', ...new Set(productosIniciales.map(p => p.categoria))];
  const productosFiltrados = filtroCategoria === 'Todas' ? productos : productos.filter(p => p.categoria === filtroCategoria);

  return (
    isFormVisible ? (
      <div className="form-view-container">
        <h2>{productoAEditar ? `Editando Producto` : 'Agregar Nuevo Producto'}</h2>
        <ProductForm onGuardar={handleGuardar} productoAEditar={productoAEditar} onCancel={handleCancel} />
      </div>
    ) : (
      <>
        <div className="list-header">
          <h2>Lista de Productos</h2>
          <button className="add-btn" onClick={() => { setProductoAEditar(null); setIsFormVisible(true); }}>
            + Agregar Producto
          </button>
        </div>
        <ProductTable productos={productosFiltrados} onEditar={handleEditar} onDeleteProduct={handleDeleteProduct} categorias={categorias} filtroActual={filtroCategoria} onFiltroChange={setFiltroCategoria} />
      </>
    )
  );
}

export default ProductManager;