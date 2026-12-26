

import {
  IonButton,
  IonIcon,
} from '@ionic/react';

import { Capacitor } from '@capacitor/core';

import {
  createOutline,
  trashOutline,
  checkmarkOutline,
  closeOutline,
  locationOutline,
  cameraOutline,
} from 'ionicons/icons';

import type { Tarea } from '../types/tarea';

interface TaskItemProps {
  tarea: Tarea;
  numero: number;
  onEditar: (tarea: Tarea) => void;
  onEliminar: (id: number) => void;
  onCambiarEstado: (id: number) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({
  tarea,
  numero,
  onEditar,
  onEliminar,
  onCambiarEstado,
}) => {
  const fotografiaUrl = tarea.fotografia
    ? tarea.fotografia.startsWith('data:') ||
      tarea.fotografia.startsWith('blob:') ||
      tarea.fotografia.startsWith('http')
      ? tarea.fotografia
      : Capacitor.convertFileSrc(tarea.fotografia)
    : null;

  return (
    <article
      className={`task-row ${tarea.realizada ? 'task-completed' : ''}`}
    >
      <div className="task-number">
        {numero.toString().padStart(2, '0')}
      </div>

      <div className="task-status">
        <span />
      </div>

      <div className="task-information">
        <h3>{tarea.titulo}</h3>
        <p>{tarea.descripcion}</p>

        <span className="task-state-label">
          {tarea.realizada ? 'Realizada' : 'Pendiente'}
        </span>

        {fotografiaUrl && (
          <div className="task-attachment">
            <img
              className="task-photo"
              src={fotografiaUrl}
              alt={`Fotografía de ${tarea.titulo}`}
            />
            <span>
              <IonIcon icon={cameraOutline} />
              Fotografía adjunta
            </span>
          </div>
        )}

        {tarea.ubicacion && (
          <div className="task-location">
            <IonIcon icon={locationOutline} />
            <span>
              {tarea.ubicacion.direccion && (
                <>
                  {tarea.ubicacion.direccion}
                  {' · '}
                </>
              )}

              {tarea.ubicacion.latitud.toFixed(5)},
              {' '}
              {tarea.ubicacion.longitud.toFixed(5)}
            </span>
          </div>
        )}
      </div>

      <div className="task-actions">
        <IonButton
          className="task-icon-button status-button"
          fill="clear"
          aria-label={
            tarea.realizada
              ? 'Marcar como pendiente'
              : 'Marcar como realizada'
          }
          onClick={() => onCambiarEstado(tarea.id)}
        >
          <IonIcon
            slot="icon-only"
            icon={
              tarea.realizada
                ? closeOutline
                : checkmarkOutline
            }
          />
        </IonButton>

        <IonButton
          className="task-icon-button edit-button"
          fill="clear"
          aria-label={`Editar ${tarea.titulo}`}
          onClick={() => onEditar(tarea)}
        >
          <IonIcon slot="icon-only" icon={createOutline} />
        </IonButton>

        <IonButton
          className="task-icon-button delete-button"
          fill="clear"
          aria-label={`Eliminar ${tarea.titulo}`}
          onClick={() => onEliminar(tarea.id)}
        >
          <IonIcon slot="icon-only" icon={trashOutline} />
        </IonButton>
      </div>
    </article>
  );
};

export default TaskItem;
