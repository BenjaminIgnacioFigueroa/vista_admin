import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ProductManager from '../components/ProductManager';
import { productos as productosIniciales } from '../components/data.js';

describe('Prueba del Botón Editar en Productos', () => {

  it('debería mostrar el formulario con los datos del producto seleccionado', () => {
  
    render(<ProductManager productos={productosIniciales} setProductos={vi.fn()} />);

  
    const editButtons = screen.getAllByRole('button', { name: 'Editar' });
    
    expect(editButtons.length).toBeGreaterThan(0);

    fireEvent.click(editButtons[0]);

    expect(screen.getByText('Editando Producto', { exact: false })).toBeInTheDocument();

  
    expect(screen.getByPlaceholderText('ID del Producto (ej: FR004)')).toHaveValue('FR001');
    expect(screen.getByPlaceholderText('Nombre del producto')).toHaveValue('Manzanas Fuji');
  });

});