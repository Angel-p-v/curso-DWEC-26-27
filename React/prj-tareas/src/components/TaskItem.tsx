import type { Task } from "../type/Task";

interface TaskItemProps {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className={task.completed ? "line-through" : undefined}>
          {task.title}
        </span>
      </label>
      <button type="button" onClick={() => onDelete(task.id)}>
        Borrar
      </button>
    </li>
  );
}

export default TaskItem;
