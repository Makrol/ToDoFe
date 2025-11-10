import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormFactory } from '../../../app/forms/form-factory';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { DictionaryType } from '../../enums/DictionaryType';
import { TaskDto } from '../../dto/TaskDto';
import { MainBaseApiCaller } from '../../api/main-base-api-caller.service';
import { CommonModule } from '@angular/common';
import { TaskApiCaller } from '../../api/task-api-caller.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-add-task-modal',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatButtonModule,
    MatInputModule,
    MatCheckboxModule,
    CommonModule
  ],
  templateUrl: './add-task-modal.component.html',
  styleUrl: './add-task-modal.component.scss'
})
export class AddTaskModalComponent implements OnInit {
  dictionaryType :DictionaryType = DictionaryType.Task;
  form: FormGroup;
  goToView: boolean = false;
  
  constructor(
    private dialogRef: MatDialogRef<AddTaskModalComponent>,
    private formFactory: FormFactory,
    private taskApiImplementation: TaskApiCaller,
    @Inject(MAT_DIALOG_DATA) public data:any
  ){
    this.form = this.formFactory.getTaskForm().forAdd();
  }

  ngOnInit(): void {
      if(this?.data?.id)
      {
        this.goToView=true;
        this.form.disable();
        this.loadForm(this.data.id);
      }
  }

  loadForm(id:string):void{
    this.taskApiImplementation.getItem(id).subscribe({
      next: (data:any)=>{
        this.form.patchValue(data.content)
      },
      error: err=>{

      }
    })
  }

  submit():void{
    if(!this.form.valid)
      return;
    const entity = new TaskDto(this.form.getRawValue());
    
    this.onAddOperation(this.taskApiImplementation,entity);
  }
  onAddOperation(apiImp:MainBaseApiCaller<any>,entity: TaskDto): void {
    apiImp.addItem(entity).subscribe({
      next: data=>{
        this.dialogRef.close();
      },
      error: error=>{

      }
    })
  }
  cancel():void{
    this.dialogRef.close();
  }

}
