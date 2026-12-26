
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { Camera, CameraSource } from '@capacitor/camera';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Capacitor } from '@capacitor/core';

import { tomarFotografia } from './cameraService';

// Simular el plugin de cámara
vi.mock('@capacitor/camera', () => ({
  Camera: {
    getPhoto: vi.fn(),
  },
  CameraResultType: {
    Base64: 'base64',
  },
  CameraSource: {
    Camera: 'CAMERA',
    Prompt: 'PROMPT',
  },
}));

// Simular el almacenamiento interno
vi.mock('@capacitor/filesystem', () => ({
  Filesystem: {
    writeFile: vi.fn(),
  },
  Directory: {
    Data: 'DATA',
  },
}));

// Simular Capacitor
vi.mock('@capacitor/core', () => ({
  Capacitor: {
    isNativePlatform: vi.fn(),
  },
}));

describe('Pruebas del servicio de cámara', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    // Por defecto, simulamos que estamos en Android.
    vi.mocked(Capacitor.isNativePlatform).mockReturnValue(true);
  });

  it('debe capturar una fotografía y guardarla correctamente en Android', async () => {
    vi.mocked(Camera.getPhoto).mockResolvedValue({
      base64String: 'imagen_base64_prueba',
      format: 'jpeg',
    } as Awaited<ReturnType<typeof Camera.getPhoto>>);

    vi.mocked(Filesystem.writeFile).mockResolvedValue({
      uri: 'file://fotografia_prueba.jpeg',
    } as Awaited<ReturnType<typeof Filesystem.writeFile>>);

    const resultado = await tomarFotografia();

    expect(Camera.getPhoto).toHaveBeenCalledWith(
      expect.objectContaining({
        resultType: 'base64',
        source: CameraSource.Prompt,
        promptLabelHeader: 'Seleccionar fotografía',
        promptLabelPhoto: 'Elegir de galería',
        promptLabelPicture: 'Tomar fotografía',
      })
    );

    expect(Filesystem.writeFile).toHaveBeenCalledWith(
      expect.objectContaining({
        data: 'imagen_base64_prueba',
        directory: Directory.Data,
      })
    );

    expect(resultado).toBe('file://fotografia_prueba.jpeg');
  });

  it('debe generar una imagen Base64 en el navegador', async () => {
    vi.mocked(Capacitor.isNativePlatform).mockReturnValue(false);

    vi.mocked(Camera.getPhoto).mockResolvedValue({
      base64String: 'imagen_base64_prueba',
      format: 'jpeg',
    } as Awaited<ReturnType<typeof Camera.getPhoto>>);

    const resultado = await tomarFotografia();

    expect(resultado).toBe(
      'data:image/jpeg;base64,imagen_base64_prueba'
    );

    expect(Filesystem.writeFile).not.toHaveBeenCalled();
  });

  it('debe generar un error si no se obtiene la fotografía', async () => {
    vi.mocked(Camera.getPhoto).mockResolvedValue({
      base64String: undefined,
    } as Awaited<ReturnType<typeof Camera.getPhoto>>);

    await expect(tomarFotografia()).rejects.toThrow(
      'No se pudo obtener la fotografía.'
    );

    expect(Filesystem.writeFile).not.toHaveBeenCalled();
  });

  it('debe manejar errores al intentar abrir la cámara o galería', async () => {
    vi.mocked(Camera.getPhoto).mockRejectedValue(
      new Error('Error de cámara')
    );

    await expect(tomarFotografia()).rejects.toThrow(
      'Error de cámara'
    );

    expect(Filesystem.writeFile).not.toHaveBeenCalled();
  });
});
