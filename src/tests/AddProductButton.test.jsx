import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ProductManager from '../components/ProductManager'; 
describe('Prueba del Botón "+ Agregar Producto"', () => {

  it('debería ocultar la lista y mostrar el formulario al hacer clic', () => {
  
    render(<ProductManager productos={[]} setProductos={vi.fn()} />);

    
    const addButton = screen.getByText('+ Agregar Producto');
    expect(addButton).toBeInTheDocument();

    expect(screen.queryByText('Agregar Nuevo Producto')).not.toBeInTheDocument();

    fireEvent.click(addButton);

    
    expect(screen.queryByText('+ Agregar Producto')).not.toBeInTheDocument();

    expect(screen.getByText('Agregar Nuevo Producto')).toBeInTheDocument();
  });

});