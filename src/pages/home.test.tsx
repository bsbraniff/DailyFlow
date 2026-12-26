
import React from 'react';
import {
  render,
  screen,
  fireEvent,
  waitFor,
  cleanup,
} from '@testing-library/react';

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import Home from './Home';

import { tomarFotografia } from '../services/cameraService';
import { obtenerUbicacion } from '../services/locationService';

vi.mock('../services/cameraService', () => ({
  tomarFotografia: vi.fn(),
}));

vi.mock('../services/locationService', () => ({
  obtenerUbicacion: vi.fn(),
}));

// Simulamos el formulario para probar la lógica de Home.
vi.mock('../components/TaskForm', () => ({
  default: ({
    titulo,
    descripcion,
    setTitulo,
    setDescripcion,
    onGuardar,
    onTomarFotografia,
    onObtenerUbicacion,
  }: any) => (
    <div>
      <input
        aria-label="Nombre de la tarea"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />

      <textarea
        aria-label="Descripción"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
      />

      <button onClick={onTomarFotografia}>
        Tomar fotografía
      </button>

      <button onClick={onObtenerUbicacion}>
        Obtener ubicación
      </button>

      <button onClick={onGuardar}>
        Crear tarea
      </button>
    </div>
  ),
}));

// Simulamos la lista para verificar los datos recibidos.
vi.mock('../components/TaskList', () => ({
  default: ({ tareas }: any) => (
    <section>
      {tareas.map((tarea: any) => (
        <article key={tarea.id}>
          <h3>{tarea.titulo}</h3>
          <p>{tarea.descripcion}</p>

          {tarea.fotografia && (
            <span>Fotografía adjunta: {tarea.fotografia}</span>
          )}

          {tarea.ubicacion && (
            <span>
              Ubicación: {tarea.ubicacion.latitud},
              {tarea.ubicacion.longitud}
            </span>
          )}
        </article>
      ))}
    </section>
  ),
}));

describe('Integración de DailyFlow', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();

    vi.mocked(tomarFotografia).mockResolvedValue(
      'data:image/jpeg;base64,fotografia_prueba'
    );

    vi.mocked(obtenerUbicacion).mockResolvedValue({
      latitud: -33.4489,
      longitud: -70.6693,
      direccion: 'Santiago, Chile',
    });
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
  });

  it('debe crear una tarea integrando fotografía, GPS y almacenamiento local', async () => {
    const { unmount } = render(<Home />);

    // Completar los datos de la tarea.
    fireEvent.change(screen.getByLabelText('Nombre de la tarea'), {
      target: { value: 'Evaluación DailyFlow' },
    });

    fireEvent.change(screen.getByLabelText('Descripción'), {
      target: { value: 'Comprobar integración de periféricos' },
    });

    // Obtener fotografía.
    fireEvent.click(screen.getByText('Tomar fotografía'));

    await waitFor(() => {
      expect(tomarFotografia).toHaveBeenCalledTimes(1);
    });

    // Obtener ubicación GPS.
    fireEvent.click(screen.getByText('Obtener ubicación'));

    await waitFor(() => {
      expect(obtenerUbicacion).toHaveBeenCalledTimes(1);
    });

    // Crear la tarea.
    fireEvent.click(screen.getByText('Crear tarea'));

    // Comprobar que se muestra correctamente.
    expect(
      await screen.findByText('Evaluación DailyFlow')
    ).toBeDefined();

    expect(
      screen.getByText('Comprobar integración de periféricos')
    ).toBeDefined();

    expect(
      screen.getByText(/fotografia_prueba/)
    ).toBeDefined();

    expect(
      screen.getByText(/-33.4489/)
    ).toBeDefined();

    // Comprobar almacenamiento local.
    await waitFor(() => {
      const guardadas = JSON.parse(
        localStorage.getItem('taskflow-tareas') || '[]'
      );

      expect(guardadas).toHaveLength(1);
      expect(guardadas[0].titulo).toBe('Evaluación DailyFlow');
      expect(guardadas[0].fotografia).toContain('base64');
      expect(guardadas[0].ubicacion.latitud).toBe(-33.4489);
      expect(guardadas[0].ubicacion.longitud).toBe(-70.6693);
    });

    // Comprobar que los datos se recuperan al montar nuevamente Home.
    unmount();

    render(<Home />);

    expect(
      await screen.findByText('Evaluación DailyFlow')
    ).toBeDefined();
  });
});
