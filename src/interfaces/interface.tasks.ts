import { Task } from "@prisma/client"

export interface ITasks {
    list(task: Task):Promise<Task>
    listById(id:number):Promise<Task | null>
    create(task: Task):Promise<Task>
    update(id:number, task: Task):Promise<Task>
    delete(id:number):Promise<Task>      
}