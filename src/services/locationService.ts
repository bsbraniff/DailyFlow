import { Geolocation } from '@capacitor/geolocation';

export interface Ubicacion {
  latitud: number;
  longitud: number;
  direccion?: string;
}

export const obtenerUbicacion = async (): Promise<Ubicacion> => {
  try {
    let permisos = await Geolocation.checkPermissions();

    if (
      permisos.location !== 'granted' &&
      permisos.coarseLocation !== 'granted'
    ) {
      permisos = await Geolocation.requestPermissions();
    }

    if (
      permisos.location !== 'granted' &&
      permisos.coarseLocation !== 'granted'
    ) {
      throw new Error(
        'No se concedió el permiso para acceder a la ubicación.'
      );
    }

    const posicion = await Geolocation.getCurrentPosition({
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 0,
    });

    const latitud = posicion.coords.latitude;
    const longitud = posicion.coords.longitude;

    let direccion = 'Ubicación no identificada';

    // Identificación de Santiago de Chile
    if (
      latitud >= -33.7 &&
      latitud <= -33.2 &&
      longitud >= -70.9 &&
      longitud <= -70.4
    ) {
      direccion = 'Santiago, Chile';
    }

    return {
      latitud,
      longitud,
      direccion,
    };
  } catch (error) {
    console.error('Error al obtener ubicación:', error);
    throw error;
  }
};