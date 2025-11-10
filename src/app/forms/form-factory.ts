import { Injectable } from "@angular/core";
import { TaskForm } from "./task.form";
@Injectable({
    providedIn:'root'
})
export class FormFactory{
    public getTaskForm(){
        return new TaskForm();
    }
}