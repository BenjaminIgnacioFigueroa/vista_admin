import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import UserManager from '../components/UserManager'; 
describe('Prueba del Botón "+ Agregar Usuario"', () => {

  it('debería ocultar la lista de usuarios y mostrar el formulario al hacer clic', () => {
   
    render(<UserManager usuarios={[]} setUsuarios={vi.fn()} />);

   
    const addButton = screen.getByText('+ Agregar Usuario');
    expect(addButton).toBeInTheDocument();

    expect(screen.queryByText('Agregar Nuevo Usuario')).not.toBeInTheDocument();

  
    fireEvent.click(addButton);

  
    expect(screen.queryByText('+ Agregar Usuario')).not.toBeInTheDocument();

   
    expect(screen.getByText('Agregar Nuevo Usuario')).toBeInTheDocument();
  });

});