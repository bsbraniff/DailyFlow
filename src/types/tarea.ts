export interface Tarea {
  id: number;
  titulo: string;
  descripcion: string;
  realizada: boolean;
  fotografia?: string;
  ubicacion?: {
    latitud: number;
    longitud: number;
    direccion?: string;
  };
}