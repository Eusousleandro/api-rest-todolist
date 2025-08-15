import { Task } from "@prisma/client";
import { prisma } from "../config/database";

export class TaskRepository {
    
    async list() {
        const tasks = await prisma.task.findMany();
        return tasks;
    }

    async listById(id: number):Promise<Task | null> {
        const task = await prisma.task.findUnique({ where: { id }})
        return task;
    }

    async create(task: Task):Promise<Task> {
        const newTask = await prisma.task.create({
            data: { ...task }
        })

        return newTask;
    }

    async update(id: number, task: Task):Promise<Task> {
        const tasks = await prisma.task.update({
            where: { id },
            data: { ...task }
        });

        return tasks;
    }

    async delete(id: number):Promise<Task> {
        const task = await prisma.task.delete({
            where: { id }
        });

        return task;
    }
}