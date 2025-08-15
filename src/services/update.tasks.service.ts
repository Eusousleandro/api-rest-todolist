import { Task } from "@prisma/client";
import { TaskRepository } from "../repositories/tasks.repository";

export class UpdateTaskService {
    private constructor( private taskRepository: TaskRepository) {
        this.taskRepository = new TaskRepository()
    }

    public async exec(id: number, tasks: Task):Promise<Task> {
        const updateTask = await this.taskRepository.update(id, tasks);

        if(!updateTask) {
            throw new Error(`Não possível atualizar as tarefas por esse ${id}`)
        }
        return updateTask;
    }
}