import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../App'; 


describe('Prueba de Navegación a Productos', () => {

  it('debería cambiar la vista del Dashboard a la Lista de Productos al hacer clic en el botón de navegación', () => {
  
    render(<App />);


    expect(screen.getByText('Inventario actual:', { exact: false })).toBeInTheDocument();

    
    expect(screen.queryByText('Lista de Productos')).not.toBeInTheDocument();

    const productosNavButton = screen.getByRole('button', { name: 'Productos' });
    fireEvent.click(productosNavButton);

 
    expect(screen.queryByText('Inventario actual:', { exact: false })).not.toBeInTheDocument();

    expect(screen.getByText('Lista de Productos')).toBeInTheDocument();
    expect(screen.getByText('+ Agregar Producto')).toBeInTheDocument();
  });

});