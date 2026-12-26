
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Capacitor } from '@capacitor/core';

import TaskItem from './TaskItem';
import type { Tarea } from '../types/tarea';

// Simular componentes de Ionic para las pruebas
vi.mock('@ionic/react', async () => {
  const React = await import('react');

  return {
    IonButton: ({
      children,
      ...props
    }: React.ButtonHTMLAttributes<HTMLButtonElement>) =>
      React.createElement('button', props, children),

    IonIcon: () => React.createElement('span'),
  };
});

// Simular Capacitor
vi.mock('@capacitor/core', () => ({
  Capacitor: {
    convertFileSrc: vi.fn(
      (uri: string) => `imagen-convertida:${uri}`
    ),
  },
}));

describe('Pruebas de integración del componente TaskItem', () => {
  const tareaPrueba: Tarea = {
    id: 1,
    titulo: 'Comprar materiales',
    descripcion: 'Comprar materiales para el proyecto',
    realizada: false,
    fotografia: 'file://fotografia.jpeg',
    ubicacion: {
      latitud: -33.4489,
      longitud: -70.6693,
      direccion: 'Santiago, Chile',
    },
  };

  it('debe mostrar los datos principales de la tarea', () => {
    render(
      <TaskItem
        tarea={tareaPrueba}
        numero={1}
        onEditar={vi.fn()}
        onEliminar={vi.fn()}
        onCambiarEstado={vi.fn()}
      />
    );

    expect(screen.getByText('Comprar materiales')).toBeDefined();

    expect(
      screen.getByText('Comprar materiales para el proyecto')
    ).toBeDefined();

    expect(screen.getByText('Pendiente')).toBeDefined();
  });

  it('debe mostrar la fotografía adjunta', () => {
    render(
      <TaskItem
        tarea={tareaPrueba}
        numero={1}
        onEditar={vi.fn()}
        onEliminar={vi.fn()}
        onCambiarEstado={vi.fn()}
      />
    );

    const imagen = screen.getByAltText(
      'Fotografía de Comprar materiales'
    );

    expect(imagen).toBeDefined();

    expect(Capacitor.convertFileSrc).toHaveBeenCalledWith(
      'file://fotografia.jpeg'
    );
  });

  it('debe mostrar las coordenadas de la ubicación', () => {
    render(
      <TaskItem
        tarea={tareaPrueba}
        numero={1}
        onEditar={vi.fn()}
        onEliminar={vi.fn()}
        onCambiarEstado={vi.fn()}
      />
    );

    expect(screen.getByText(/-33\.44890/)).toBeDefined();
    expect(screen.getByText(/-70\.66930/)).toBeDefined();
  });

  it('debe ejecutar la acción para cambiar el estado', () => {
    const onCambiarEstado = vi.fn();

    render(
      <TaskItem
        tarea={tareaPrueba}
        numero={1}
        onEditar={vi.fn()}
        onEliminar={vi.fn()}
        onCambiarEstado={onCambiarEstado}
      />
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Marcar como realizada',
      })
    );

    expect(onCambiarEstado).toHaveBeenCalledWith(1);
  });

  it('debe ejecutar las acciones de editar y eliminar', () => {
    const onEditar = vi.fn();
    const onEliminar = vi.fn();

    render(
      <TaskItem
        tarea={tareaPrueba}
        numero={1}
        onEditar={onEditar}
        onEliminar={onEliminar}
        onCambiarEstado={vi.fn()}
      />
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Editar Comprar materiales',
      })
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Eliminar Comprar materiales',
      })
    );

    expect(onEditar).toHaveBeenCalledWith(tareaPrueba);
    expect(onEliminar).toHaveBeenCalledWith(1);
  });
});
