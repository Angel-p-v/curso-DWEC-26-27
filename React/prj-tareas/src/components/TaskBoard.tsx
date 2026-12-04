import { useState } from "react";
import type { Task } from "../type/Task";
import TaskItem from "./TaskItem";

function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Instalar Tailwind", completed: true },
    { id: 2, title: "Repasar map y filter", completed: false },
    { id: 3, title: "Hacer los deberes", completed: false },
  ]);

  function onToggle(id: number): void {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  }

  function onDelete(id: number): void {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  return (
    <div>
      <p>
        {tasks.filter((t) => !t.completed).length} pendientes de {tasks.length}
      </p>
      <ul>
        {tasks.map((t) => (
          <TaskItem
            key={t.id}
            task={t}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </div>
  );
}

export default TaskBoard;
