"use client";

import { useEffect, useState } from "react";
import { Task } from "@/types/task";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("tasks");

    if (data) {
      setTasks(JSON.parse(data));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask(title: string, description: string) {
    const task: Task = {
      id: crypto.randomUUID(),
      title,
      description,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks((prev) => [task, ...prev]);
  }

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  function editTask(
    id: string,
    title: string,
    description: string
) {
    setTasks((prev) =>
        prev.map((task) =>
            task.id === id
                ? {
                      ...task,
                      title,
                      description,
                  }
                : task
        )
    );
}

  return {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
    editTask
  };

  
}