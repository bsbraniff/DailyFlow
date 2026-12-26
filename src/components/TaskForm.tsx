

import {
  IonItem,
  IonInput,
  IonTextarea,
  IonButton,
  IonIcon,
} from '@ionic/react';

import { Capacitor } from '@capacitor/core';

import {
  addOutline,
  checkmarkOutline,
  closeOutline,
  cameraOutline,
  locationOutline,
  trashOutline,
} from 'ionicons/icons';

import type { Ubicacion } from '../services/locationService';

interface TaskFormProps {
  titulo: string;
  descripcion: string;
  tareaEditando: number | null;
  fotografia: string | null;
  ubicacion: Ubicacion | null;
  setTitulo: (valor: string) => void;
  setDescripcion: (valor: string) => void;
  onGuardar: () => void;
  onCancelar: () => void;
  onTomarFotografia: () => void;
  onQuitarFotografia: () => void;
  onObtenerUbicacion: () => void;
}

const TaskForm: React.FC<TaskFormProps> = ({
  titulo,
  descripcion,
  tareaEditando,
  fotografia,
  ubicacion,
  setTitulo,
  setDescripcion,
  onGuardar,
  onCancelar,
  onTomarFotografia,
  onQuitarFotografia,
  onObtenerUbicacion,
}) => {
  const editando = tareaEditando !== null;

  const fotografiaUrl = fotografia
    ? fotografia.startsWith('data:') ||
      fotografia.startsWith('blob:') ||
      fotografia.startsWith('http')
      ? fotografia
      : Capacitor.convertFileSrc(fotografia)
    : null;

  return (
    <section className="task-editor">
      <div className="editor-heading">
        <div>
          <span className="section-index">
            {editando ? '01 / EDITANDO' : '01 / NUEVA ACTIVIDAD'}
          </span>

          <h2>
            {editando
              ? 'Ajusta los detalles'
              : '¿Qué tienes en mente?'}
          </h2>
        </div>

        <div className="editor-icon">
          <IonIcon icon={addOutline} />
        </div>
      </div>

      <div className="editor-fields">
        <IonItem className="form-item" lines="none">
          <IonInput
            label="Nombre de la tarea"
            labelPlacement="stacked"
            placeholder="Ej. Terminar proyecto de programación"
            value={titulo}
            maxlength={100}
            onIonInput={(e) =>
              setTitulo(e.detail.value ?? '')
            }
          />
        </IonItem>

        <IonItem
          className="form-item description-field"
          lines="none"
        >
          <IonTextarea
            label="Descripción"
            labelPlacement="stacked"
            placeholder="Agrega algunos detalles para tenerlo todo claro..."
            value={descripcion}
            autoGrow={true}
            rows={3}
            maxlength={500}
            onIonInput={(e) =>
              setDescripcion(e.detail.value ?? '')
            }
          />
        </IonItem>
      </div>

      <div className="native-features">
        <span className="section-index">
          RECURSOS DEL DISPOSITIVO
        </span>

        <div className="native-actions">
          <IonButton
            fill="outline"
            className="native-action"
            onClick={onTomarFotografia}
          >
            <IonIcon slot="start" icon={cameraOutline} />
            {fotografia ? 'Cambiar fotografía' : 'Tomar fotografía'}
          </IonButton>

          <IonButton
            fill="outline"
            className="native-action"
            onClick={onObtenerUbicacion}
          >
            <IonIcon slot="start" icon={locationOutline} />
            {ubicacion ? 'Actualizar ubicación' : 'Obtener ubicación'}
          </IonButton>
        </div>

        {fotografiaUrl && (
          <div className="photo-preview">
            <img
              src={fotografiaUrl}
              alt="Fotografía adjunta a la tarea"
            />

            <span>Fotografía adjunta</span>

            <IonButton
              fill="clear"
              color="danger"
              size="small"
              onClick={onQuitarFotografia}
              aria-label="Quitar fotografía"
            >
              <IonIcon slot="start" icon={trashOutline} />
              Quitar fotografía
            </IonButton>
          </div>
        )}

        {ubicacion && (
          <div className="location-preview">
            <IonIcon icon={locationOutline} />
            <span>
              Ubicación obtenida: {ubicacion.latitud.toFixed(5)},
              {' '}{ubicacion.longitud.toFixed(5)}
            </span>
          </div>
        )}
      </div>

      <div className="form-actions">
        <IonButton
          className="primary-action"
          expand="block"
          onClick={onGuardar}
          disabled={!titulo.trim() || !descripcion.trim()}
        >
          <IonIcon
            slot="start"
            icon={editando ? checkmarkOutline : addOutline}
          />
          {editando ? 'Guardar cambios' : 'Crear tarea'}
        </IonButton>

        {editando && (
          <IonButton
            className="cancel-action"
            expand="block"
            fill="clear"
            onClick={onCancelar}
          >
            <IonIcon slot="start" icon={closeOutline} />
            Cancelar
          </IonButton>
        )}
      </div>
    </section>
  );
};

export default TaskForm;
