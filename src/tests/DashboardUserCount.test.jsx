import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../App'; 


describe('Prueba del Conteo de Usuarios en el Dashboard', () => {

  it('debería mostrar el número correcto de usuarios iniciales', () => {
    
    render(<App />);

  
  
    const userCountHeading = screen.getByRole('heading', { name: '2' });

   
    expect(userCountHeading).toBeInTheDocument();

 
    expect(screen.getByText('Usuarios registrados')).toBeInTheDocument();
  });

});