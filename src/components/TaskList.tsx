
import { IonIcon, IonText } from '@ionic/react';
import { clipboardOutline } from 'ionicons/icons';

import type { Tarea } from '../types/tarea';
import TaskItem from './TaskItem';

interface TaskListProps {
  tareas: Tarea[];
  onEditar: (tarea: Tarea) => void;
  onEliminar: (id: number) => void;
  onCambiarEstado: (id: number) => void;
}

const TaskList: React.FC<TaskListProps> = ({
  tareas,
  onEditar,
  onEliminar,
  onCambiarEstado,
}) => {
  const pendientes = tareas.filter(
    (tarea) => !tarea.realizada
  ).length;

  return (
    <section className="tasks-section">
      <div className="tasks-heading">
        <div>
          <span className="section-index">02 / TU ESPACIO</span>
          <h2>
            Tus actividades
            <span className="heading-period">.</span>
          </h2>
        </div>

        <div className="task-count">
          <span>{tareas.length.toString().padStart(2, '0')}</span>
          <small>TAREAS</small>
        </div>
      </div>

      <div className="task-summary">
        {pendientes} {pendientes === 1 ? 'pendiente' : 'pendientes'} ·{' '}
        {tareas.length - pendientes} realizadas
      </div>

      {tareas.length === 0 ? (
        <div className="empty-state">
          <div className="empty-illustration">
            <IonIcon icon={clipboardOutline} />
            <span>+</span>
          </div>

          <h3>Todo comienza aquí.</h3>

          <IonText>
            Todavía no tienes tareas. Crea la primera y empieza
            a organizar tus ideas.
          </IonText>
        </div>
      ) : (
        <div className="tasks-list">
          {tareas.map((tarea, index) => (
            <TaskItem
              key={tarea.id}
              tarea={tarea}
              numero={index + 1}
              onEditar={onEditar}
              onEliminar={onEliminar}
              onCambiarEstado={onCambiarEstado}
            />
          ))}
        </div>
      )}

      <div className="list-footer">
        <span>UN PASO A LA VEZ.</span>
        <span>
          HECHO CON INTENCIÓN{' '}
          <span className="footer-star">✳</span>
        </span>
      </div>
    </section>
  );
};

export default TaskList;
