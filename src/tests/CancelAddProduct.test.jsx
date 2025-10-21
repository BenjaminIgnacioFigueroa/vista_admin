import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ProductManager from '../components/ProductManager'; 


describe('Prueba del Botón Cancelar en Formulario de Producto', () => {

  it('debería ocultar el formulario y volver a la lista de productos al hacer clic en Cancelar', () => {
    
    render(<ProductManager productos={[]} setProductos={vi.fn()} />);

    
    fireEvent.click(screen.getByText('+ Agregar Producto'));

    
    expect(screen.getByText('Agregar Nuevo Producto')).toBeInTheDocument();
    const cancelButton = screen.getByRole('button', { name: 'Cancelar' });
    expect(cancelButton).toBeInTheDocument();

    
    fireEvent.click(cancelButton);

   

    
    expect(screen.queryByText('Agregar Nuevo Producto')).not.toBeInTheDocument();

    
    expect(screen.getByText('Lista de Productos')).toBeInTheDocument();
    expect(screen.getByText('+ Agregar Producto')).toBeInTheDocument();
  });

});