export class TaskDto {

    constructor(data: TaskDto)
    {
        this.id = data.id;
        this.description = data.description;
        this.title = data.title;
        this.isDone = data.isDone;
    }

    id: string;
    title: string;
    description: string;
    isDone:boolean;

}