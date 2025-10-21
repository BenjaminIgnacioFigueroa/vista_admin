import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from '../App'; 

describe('Prueba de la Tarjeta de Reportes en el Dashboard', () => {

  it('debería mostrar una alerta con el mensaje correcto al hacer clic', () => {
   
    const alertSpy = vi.spyOn(window, 'alert');
    
    
    alertSpy.mockImplementation(() => {});

    
    render(<App />);

    
    const reportCard = screen.getByText('Reportes');
    fireEvent.click(reportCard);

    expect(alertSpy).toHaveBeenCalledTimes(1);

    
    expect(alertSpy).toHaveBeenCalledWith('Navegando a Reportes...');
    
    
    alertSpy.mockRestore();
  });

});