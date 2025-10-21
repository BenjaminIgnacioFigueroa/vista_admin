import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../App'; 


describe('User Navigation Test', () => {

  it('should switch from the Dashboard to the User List view when the navigation button is clicked', () => {

    render(<App />);

 
    expect(screen.getByText('Usuarios registrados')).toBeInTheDocument();

 
    expect(screen.queryByText('Lista de Usuarios')).not.toBeInTheDocument();

 
    const usuariosNavButton = screen.getByRole('button', { name: 'Usuarios' });
    fireEvent.click(usuariosNavButton);

 
    expect(screen.queryByText('Usuarios registrados')).not.toBeInTheDocument();

    
    expect(screen.getByText('Lista de Usuarios')).toBeInTheDocument();
    expect(screen.getByText('+ Agregar Usuario')).toBeInTheDocument();
  });

});