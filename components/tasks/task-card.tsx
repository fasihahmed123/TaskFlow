"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Task } from "@/types/task";
import EditTask from "./edit-task";

interface Props {
  task: Task;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  editTask: (
    id: string,
    title: string,
    description: string
  ) => void;
}

export default function TaskCard({
  task,
  toggleTask,
  deleteTask,
  editTask,
}: Props) {
  return (
    <Card className="p-5">
      <h3
        className={`text-xl font-bold ${
          task.completed ? "line-through text-gray-400" : ""
        }`}
      >
        {task.title}
      </h3>

      <p className="text-gray-500 mt-2">
        {task.description}
      </p>

      <div className="flex gap-3 mt-5">
        <Button onClick={() => toggleTask(task.id)}>
          {task.completed ? "Undo" : "Complete"}
        </Button>

        <EditTask
          task={task}
          editTask={editTask}
        />

        <Button
          variant="destructive"
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </Button>
      </div>
    </Card>
  );
}