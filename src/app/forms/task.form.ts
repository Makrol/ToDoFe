import { FormControl, FormGroup, Validators } from "@angular/forms";

export class TaskForm extends FormGroup{
    constructor(){
        super({
            title: new FormControl("",Validators.required),
            description: new FormControl("",Validators.required),
            isDone: new FormControl(false)
        })
    }
    forAdd(){
        return this;
    }
}