import {
  ComponentFixture,
  fakeAsync,
  TestBed,
  tick,
} from '@angular/core/testing';
import { AddTaskModalComponent } from './add-task-modal.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TaskApiCaller } from '../../api/task-api-caller.service';
import { of } from 'rxjs';
import { TaskDto } from '../../dto/TaskDto';
import { ResponseDto } from '../../dto/response-dto';

describe('AddTaskModalComponent', () => {
  let component: AddTaskModalComponent;
  let fixture: ComponentFixture<AddTaskModalComponent>;
  let mockDialogRef: jasmine.SpyObj<MatDialogRef<AddTaskModalComponent>>;
  let mockTaskApi: jasmine.SpyObj<TaskApiCaller>;

  beforeEach(async () => {
    mockDialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);
    mockTaskApi = jasmine.createSpyObj('TaskApiCaller', ['addItem', 'getItem']);

    mockTaskApi.addItem.and.returnValue(of({}as ResponseDto<any>));
    mockTaskApi.getItem.and.returnValue(
      of({
        content: {
          title: 'Test',
          description: 'Desc',
          isDone: false,
        },
      } as ResponseDto<TaskDto>)
    );

    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        HttpClientTestingModule,
        AddTaskModalComponent,
      ],
      providers: [
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: TaskApiCaller, useValue: mockTaskApi },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddTaskModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should call addItem on submit', () => {
    component.form.setValue({
      title: 'Test',
      description: 'Desc',
      isDone: false,
    });
    component.submit();
    expect(mockTaskApi.addItem).toHaveBeenCalled();
    expect(mockDialogRef.close).toHaveBeenCalled();
  });

  it('should load form data if data.id is provided', async () => {
    component.data = { id: '123' };

    component.ngOnInit();
    await fixture.whenStable();

    expect(component.form.value.title).toBe('Test');
    expect(component.form.value.description).toBe('Desc');
    expect(component.form.value.isDone).toBe(false);
  });

  it('should not call addItem if form is invalid', () => {
    component.form.setValue({ title: '', description: '', isDone: false });
    component.submit();
    expect(mockTaskApi.addItem).not.toHaveBeenCalled();
  });
});
