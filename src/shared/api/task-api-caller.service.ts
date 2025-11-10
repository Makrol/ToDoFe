import { HttpClient } from "@angular/common/http";
import { DictionaryType } from "../enums/DictionaryType";
import { MainBaseApiCaller } from "./main-base-api-caller.service";
import { Observable } from "rxjs";
import { TaskDto } from "../dto/TaskDto";
import { Injectable } from "@angular/core";

@Injectable({
    providedIn:"root"
})
export class TaskApiCaller extends MainBaseApiCaller<TaskDto>{
    constructor(protected override httpClient: HttpClient)
    {
        super(httpClient)
        this.setControllerPath(DictionaryType.Task);
    }

    public markTaskAsDone(id:string){
        return this.put("MarkAsDone/"+id);
    }
}