import { Task } from "@prisma/client";
import { TaskRepository } from "../repositories/tasks.repository";

export class ListTaskServices {
    
    private constructor( private taskRepository: TaskRepository) {
        this.taskRepository = new TaskRepository()
    }

    public async exec():Promise<Task[]> {
        const tasks = await this.taskRepository.list()

        if(!tasks) {
            throw new Error("Não foi possível encontrar as tasks")
        }
        
        return tasks
    }
}