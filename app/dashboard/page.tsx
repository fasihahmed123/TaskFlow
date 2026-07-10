"use client";

import DashboardLayout from "@/components/layout/dashboard-layout";
import StatCard from "@/components/dashboard/stat-card";
import AddTask from "@/components/tasks/add-task";
import TaskCard from "@/components/tasks/task-card";
import { useTasks } from "@/hooks/useTasks";

export default function DashboardPage() {
  const {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
    editTask,
  } = useTasks();

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <StatCard
          title="Total"
          value={tasks.length}
        />

        <StatCard
          title="Completed"
          value={
            tasks.filter((t) => t.completed)
              .length
          }
        />

        <StatCard
          title="Pending"
          value={
            tasks.filter((t) => !t.completed)
              .length
          }
        />

      </div>

      <div className="mt-10">

        <AddTask addTask={addTask} />

      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-8">

        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
            editTask={editTask}
          />
        ))}

      </div>

    </DashboardLayout>
  );
}