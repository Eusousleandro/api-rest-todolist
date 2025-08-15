import { Task } from "@prisma/client";
import { TaskRepository } from "../repositories/tasks.repository";

export class DeleteTaskService {
    private constructor( private taskRepository: TaskRepository) {
        this.taskRepository = new TaskRepository()
    }

    public async exec(id: number):Promise<Task> {
        const deleteTask = await this.taskRepository.delete(id);
    
        if(!deleteTask) {
            throw new Error(`Não possível atualizar as tarefas por esse ${id}`)
        }
        return deleteTask;
    }
}