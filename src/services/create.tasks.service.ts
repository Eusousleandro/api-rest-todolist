import { Task } from "@prisma/client";
import { TaskRepository } from "../repositories/tasks.repository";

export class CreateTaskService {
    constructor(private taskRepository: TaskRepository) {
        this.taskRepository = new TaskRepository()
    }

    public async exec(tasks: Task):Promise<Task> {

        const existingTask = this.taskRepository.listById(tasks.id)

        if(!existingTask) {
            throw new Error("Essa tarefa ja foi criada")
        }

        const newTask = await this.taskRepository.create(tasks)

        if(!newTask) {
            throw new Error("Houve um error, e não foi possível criar uma nova tarefa")
        }

        return newTask;
    }
}