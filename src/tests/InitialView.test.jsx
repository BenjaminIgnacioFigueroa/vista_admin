import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../App'; 

describe('Initial View Test', () => {

  it('should display the Dashboard view by default when the app loads', () => {
   
    render(<App />);

  
    expect(screen.getByText('Inventario actual:', { exact: false })).toBeInTheDocument();
    expect(screen.getByText('Usuarios registrados')).toBeInTheDocument();

   
    expect(screen.queryByText('Lista de Productos')).not.toBeInTheDocument();
    expect(screen.queryByText('Lista de Usuarios')).not.toBeInTheDocument();
  });

});