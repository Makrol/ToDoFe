import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import {MatButtonModule} from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { AddTaskModalComponent } from '../../../shared/modals/add-task-modal/add-task-modal.component';
import { DictionaryType } from '../../../shared/enums/DictionaryType';
import { catchError, map, merge, startWith, Subject, switchMap } from 'rxjs';
import { TaskApiCaller } from '../../../shared/api/task-api-caller.service';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
  standalone: true,
  imports: [
    MatPaginatorModule,
    MatTableModule,
    MatButtonModule,
    MatDividerModule,
    MatIconModule,
    CommonModule
]
})
export class ListComponent implements OnInit,AfterViewInit {
  dictionaryType: DictionaryType = DictionaryType.Task
  dataSource = new MatTableDataSource<any>([]);
  total:number = 0;
  listSubject$ = new Subject<void>();
  taskApiImplementation: TaskApiCaller;

  constructor(
    private addDialog:MatDialog,
    private httpClient:HttpClient
  ){
    this.taskApiImplementation = new TaskApiCaller(httpClient);
  }
  
 

  displayedColumns: string[] = ['title', 'description','isDone', 'actions'];

  @ViewChild(MatPaginator) paginator!: MatPaginator;

 ngOnInit(): void {
  this.listSubject$.subscribe(()=> this.loadPaginationdata());

  }
  ngAfterViewInit(): void {
      this.loadPaginationdata();
  }
  loadPaginationdata(): void{
    merge(this.paginator.page)
    .pipe(
      startWith({}),
      switchMap(()=>{
        return this.taskApiImplementation.getPageableItems({
          pageNumber: this.paginator.pageIndex+1,
          pageSize: this.paginator.pageSize || 10
        });
      }),
      map((data:any)=>{
        this.total = data.total;
        return data.result;
      }),
      catchError(()=>{
        return[];
      })
    )
    .subscribe((data)=>this.dataSource.data = data);
  }

  openAddToDo(){
    const dialogRef = this.addDialog.open(AddTaskModalComponent, {
      width: '400px',
    });

    dialogRef.afterClosed().subscribe(result => {
      this.listSubject$.next();
    });
  }
  markAsDone(id:string):void{
    this.taskApiImplementation.markTaskAsDone(id).subscribe({
      next: data=>{
        this.listSubject$.next();
      },
      error: err=>{
      }
    })
  }
  view(id:string):void{
    const dialogRef = this.addDialog.open(AddTaskModalComponent, {
      width: '400px',
      data: {id: id}
    });

    dialogRef.afterClosed().subscribe(result => {
      this.listSubject$.next();
    });
  }
}
