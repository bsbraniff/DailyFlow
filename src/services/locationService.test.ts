
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { Geolocation } from '@capacitor/geolocation';

import { obtenerUbicacion } from './locationService';

// Simular el plugin GPS de Capacitor
vi.mock('@capacitor/geolocation', () => ({
  Geolocation: {
    checkPermissions: vi.fn(),
    requestPermissions: vi.fn(),
    getCurrentPosition: vi.fn(),
  },
}));

describe('Pruebas del servicio de ubicación GPS', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('debe obtener las coordenadas cuando los permisos ya están concedidos', async () => {
    vi.mocked(Geolocation.checkPermissions).mockResolvedValue({
      location: 'granted',
      coarseLocation: 'granted',
    } as Awaited<ReturnType<typeof Geolocation.checkPermissions>>);

    vi.mocked(Geolocation.getCurrentPosition).mockResolvedValue({
      coords: {
        latitude: -33.4489,
        longitude: -70.6693,
      },
    } as Awaited<ReturnType<typeof Geolocation.getCurrentPosition>>);

    const resultado = await obtenerUbicacion();

    expect(resultado.latitud).toBe(-33.4489);
    expect(resultado.longitud).toBe(-70.6693);
    expect(resultado.direccion).toBe('Santiago, Chile');

    expect(Geolocation.requestPermissions).not.toHaveBeenCalled();
  });

  it('debe solicitar permisos cuando todavía no están concedidos', async () => {
    vi.mocked(Geolocation.checkPermissions).mockResolvedValue({
      location: 'denied',
      coarseLocation: 'denied',
    } as Awaited<ReturnType<typeof Geolocation.checkPermissions>>);

    vi.mocked(Geolocation.requestPermissions).mockResolvedValue({
      location: 'granted',
      coarseLocation: 'granted',
    } as Awaited<ReturnType<typeof Geolocation.requestPermissions>>);

    vi.mocked(Geolocation.getCurrentPosition).mockResolvedValue({
      coords: {
        latitude: -33.4489,
        longitude: -70.6693,
      },
    } as Awaited<ReturnType<typeof Geolocation.getCurrentPosition>>);

    const resultado = await obtenerUbicacion();

    expect(Geolocation.requestPermissions).toHaveBeenCalled();
    expect(resultado.direccion).toBe('Santiago, Chile');
  });

  it('debe generar un error cuando el usuario deniega los permisos', async () => {
    vi.mocked(Geolocation.checkPermissions).mockResolvedValue({
      location: 'denied',
      coarseLocation: 'denied',
    } as Awaited<ReturnType<typeof Geolocation.checkPermissions>>);

    vi.mocked(Geolocation.requestPermissions).mockResolvedValue({
      location: 'denied',
      coarseLocation: 'denied',
    } as Awaited<ReturnType<typeof Geolocation.requestPermissions>>);

    await expect(obtenerUbicacion()).rejects.toThrow(
      'No se concedió el permiso para acceder a la ubicación.'
    );

    expect(Geolocation.getCurrentPosition).not.toHaveBeenCalled();
  });

  it('debe manejar errores al intentar obtener las coordenadas', async () => {
    vi.mocked(Geolocation.checkPermissions).mockResolvedValue({
      location: 'granted',
      coarseLocation: 'granted',
    } as Awaited<ReturnType<typeof Geolocation.checkPermissions>>);

    vi.mocked(Geolocation.getCurrentPosition).mockRejectedValue(
      new Error('Error de GPS')
    );

    await expect(obtenerUbicacion()).rejects.toThrow('Error de GPS');
  });
});
