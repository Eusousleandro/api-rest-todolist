import { Task } from "@prisma/client";
import { TaskRepository } from "../repositories/tasks.repository";

export class ListByIdTaskService {
    private constructor( private taskRepository: TaskRepository) {
        this.taskRepository = new TaskRepository()
    }

    public async exec(id: number): Promise<Task | null> {
        const task = await this.taskRepository.listById(id)

        if(!task) {
            throw new Error(`Não foi possível localicar essa task por ${id}`)
        }
        
        return task;
    }
}