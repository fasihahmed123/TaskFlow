"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";

export default function EditTask({
    task,
    editTask,
}: any) {
    const [title, setTitle] = useState(task.title);

    const [description, setDescription] =
        useState(task.description);

    return (
        <Dialog>
            <DialogTrigger>
                <Button variant="secondary">
                    Edit
                </Button>
            </DialogTrigger>

            <DialogContent>

                <DialogHeader>

                    <DialogTitle>
                        Edit Task
                    </DialogTitle>

                </DialogHeader>

                <Input
                    value={title}
                    onChange={(e) =>
                        setTitle(e.target.value)
                    }
                />

                <Input
                    className="mt-3"
                    value={description}
                    onChange={(e) =>
                        setDescription(e.target.value)
                    }
                />

                <Button
                    className="mt-4"
                    onClick={() =>
                        editTask(
                            task.id,
                            title,
                            description
                        )
                    }
                >
                    Save
                </Button>

            </DialogContent>

        </Dialog>
    );
}