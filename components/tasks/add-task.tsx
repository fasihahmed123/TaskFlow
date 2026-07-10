"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Props {
  addTask: (
    title: string,
    description: string
  ) => void;
}

export default function AddTask({
  addTask,
}: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] =
    useState("");

  return (
    <div className="bg-white rounded-xl p-6 shadow">

      <Input
        placeholder="Task title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <Input
        className="mt-3"
        placeholder="Description"
        value={description}
        onChange={(e) =>
          setDescription(e.target.value)
        }
      />

      <Button
        className="mt-4 w-full"
        onClick={() => {
          if (!title) return;

          addTask(title, description);

          setTitle("");
          setDescription("");
        }}
      >
        Add Task
      </Button>

    </div>
  );
}