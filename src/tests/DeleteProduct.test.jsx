import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import React, { useState } from 'react'; 
import ProductManager from '../components/ProductManager';
import { productos as productosIniciales } from '../components/data.js';

describe('Prueba del Botón Eliminar en Productos', () => {

  
  const TestHarness = () => {
    const [productos, setProductos] = useState([...productosIniciales]);
    return <ProductManager productos={productos} setProductos={setProductos} />;
  };

  it('debería eliminar un producto de la lista después de la confirmación', () => {
 
    vi.spyOn(window, 'confirm').mockReturnValue(true);

   
    render(<TestHarness />);

    
    expect(screen.getByText('Naranjas Valencia')).toBeInTheDocument();

    const deleteButtons = screen.getAllByRole('button', { name: 'Eliminar' });

  
    fireEvent.click(deleteButtons[1]);

   
    expect(screen.queryByText('Naranjas Valencia')).not.toBeInTheDocument();

    expect(screen.getByText('Manzanas Fuji')).toBeInTheDocument();
  });

});