
import { useEffect, useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonContent,
  IonIcon,
} from '@ionic/react';

import { checkmarkOutline } from 'ionicons/icons';

import type { Tarea } from '../types/tarea';
import type { Ubicacion } from '../services/locationService';

import { tomarFotografia } from '../services/cameraService';
import { obtenerUbicacion } from '../services/locationService';

import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';

import './Home.css';

const Home: React.FC = () => {
  const [tareas, setTareas] = useState<Tarea[]>(() => {
    try {
      const guardadas = localStorage.getItem('taskflow-tareas');

      if (!guardadas) return [];

      const datos = JSON.parse(guardadas) as Partial<Tarea>[];

      return datos.map((tarea) => ({
        id: tarea.id ?? Date.now() + Math.random(),
        titulo: tarea.titulo ?? '',
        descripcion: tarea.descripcion ?? '',
        realizada: tarea.realizada === true,
        fotografia: tarea.fotografia,
        ubicacion: tarea.ubicacion,
      }));
    } catch {
      return [];
    }
  });

  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [tareaEditando, setTareaEditando] = useState<number | null>(null);

  // Estados para fotografía y ubicación
  const [fotografia, setFotografia] = useState<string | null>(null);
  const [ubicacion, setUbicacion] = useState<Ubicacion | null>(null);

  useEffect(() => {
    localStorage.setItem(
      'taskflow-tareas',
      JSON.stringify(tareas)
    );
  }, [tareas]);

  // Limpiar todos los campos del formulario
  const limpiarFormulario = () => {
    setTitulo('');
    setDescripcion('');
    setFotografia(null);
    setUbicacion(null);
    setTareaEditando(null);
  };

  // Capturar fotografía con la cámara del dispositivo
  const manejarFotografia = async () => {
    try {
      const uri = await tomarFotografia();
      setFotografia(uri);
    } catch (error) {
      console.error('Error al tomar fotografía:', error);
      window.alert(
        'No fue posible tomar la fotografía. Verifica los permisos de cámara.'
      );
    }
  };

  // Obtener ubicación GPS del dispositivo
  const manejarUbicacion = async () => {
    try {
      const posicion = await obtenerUbicacion();
      setUbicacion(posicion);
    } catch (error) {
      console.error('Error al obtener ubicación:', error);
      window.alert(
        error instanceof Error
          ? error.message
          : 'No fue posible obtener la ubicación.'
      );
    }
  };

  // Guardar una tarea nueva o actualizar una existente
  const guardarTarea = () => {
    if (!titulo.trim() || !descripcion.trim()) return;

    if (tareaEditando !== null) {
      setTareas((anteriores) =>
        anteriores.map((tarea) =>
          tarea.id === tareaEditando
            ? {
                ...tarea,
                titulo: titulo.trim(),
                descripcion: descripcion.trim(),
                fotografia: fotografia ?? undefined,
                ubicacion: ubicacion ?? undefined,
              }
            : tarea
        )
      );
    } else {
      const nuevaTarea: Tarea = {
        id: Date.now(),
        titulo: titulo.trim(),
        descripcion: descripcion.trim(),
        realizada: false,
        fotografia: fotografia ?? undefined,
        ubicacion: ubicacion ?? undefined,
      };

      setTareas((anteriores) => [
        ...anteriores,
        nuevaTarea,
      ]);
    }

    limpiarFormulario();
  };

  // Cargar los datos de una tarea para editarla
  const editarTarea = (tarea: Tarea) => {
    setTitulo(tarea.titulo);
    setDescripcion(tarea.descripcion);
    setFotografia(tarea.fotografia ?? null);
    setUbicacion(tarea.ubicacion ?? null);
    setTareaEditando(tarea.id);

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Eliminar tarea
  const eliminarTarea = (id: number) => {
    setTareas((anteriores) =>
      anteriores.filter((tarea) => tarea.id !== id)
    );

    if (tareaEditando === id) {
      limpiarFormulario();
    }
  };

  // Cambiar estado de la tarea
  const cambiarEstadoTarea = (id: number) => {
    setTareas((anteriores) =>
      anteriores.map((tarea) =>
        tarea.id === id
          ? { ...tarea, realizada: !tarea.realizada }
          : tarea
      )
    );
  };

  return (
    <IonPage className="taskflow-page">
      <IonHeader className="taskflow-header">
        <IonToolbar className="taskflow-toolbar">
          <div className="brand" slot="start">
            <div className="brand-mark">
              <IonIcon icon={checkmarkOutline} />
            </div>

            <span className="brand-title">
              Daily<span className="brand-accent">Flow</span>
            </span>
          </div>

          <div className="header-label" slot="end">
            TU ESPACIO DIARIO
          </div>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="taskflow-content">
        <main className="taskflow-container">
          <section className="welcome-section">
            <div className="eyebrow">
              <span className="status-dot" />
              TU ESPACIO DE TRABAJO
            </div>

            <h1>
              Haz espacio
              <br />
              para lo <span>importante.</span>
            </h1>

            <p>
              Organiza tus pendientes y avanza a tu propio ritmo.
              Una cosa a la vez.
            </p>

            <div className="welcome-meta">
              <span>MI TABLERO</span>
              <span className="meta-divider" />
              <span>
                {tareas.length.toString().padStart(2, '0')} ACTIVIDADES
              </span>
            </div>
          </section>

          <TaskForm
            titulo={titulo}
            descripcion={descripcion}
            tareaEditando={tareaEditando}
            fotografia={fotografia}
            ubicacion={ubicacion}
            setTitulo={setTitulo}
            setDescripcion={setDescripcion}
            onGuardar={guardarTarea}
            onCancelar={limpiarFormulario}
            onTomarFotografia={manejarFotografia}
            onQuitarFotografia={() => setFotografia(null)}
            onObtenerUbicacion={manejarUbicacion}
          />

          <TaskList
            tareas={tareas}
            onEditar={editarTarea}
            onEliminar={eliminarTarea}
            onCambiarEstado={cambiarEstadoTarea}
          />
        </main>
      </IonContent>
    </IonPage>
  );
};

export default Home;
