
import {
  Camera,
  CameraResultType,
  CameraSource,
} from '@capacitor/camera';

import {
  Directory,
  Filesystem,
} from '@capacitor/filesystem';

import { Capacitor } from '@capacitor/core';

/**
 * Permite tomar una fotografía o seleccionar una imagen
 * desde la galería del dispositivo.
 */
export const tomarFotografia = async (): Promise<string> => {
  try {
    const fotografia = await Camera.getPhoto({
      quality: 80,
      allowEditing: false,
      resultType: CameraResultType.Base64,
      source: CameraSource.Prompt,
      promptLabelHeader: 'Seleccionar fotografía',
      promptLabelPhoto: 'Elegir de galería',
      promptLabelPicture: 'Tomar fotografía',
    });

    if (!fotografia.base64String) {
      throw new Error('No se pudo obtener la fotografía.');
    }

    const formato = fotografia.format || 'jpeg';

    // En la versión web utilizamos una URL de datos.
    if (!Capacitor.isNativePlatform()) {
      return `data:image/${formato};base64,${fotografia.base64String}`;
    }

    // En Android guardamos la imagen en el almacenamiento interno.
    const nombreArchivo = `tarea_${Date.now()}.${formato}`;

    const archivoGuardado = await Filesystem.writeFile({
      path: nombreArchivo,
      data: fotografia.base64String,
      directory: Directory.Data,
    });

    return archivoGuardado.uri;

  } catch (error) {
    console.error('Error al obtener la fotografía:', error);
    throw error;
  }
};
