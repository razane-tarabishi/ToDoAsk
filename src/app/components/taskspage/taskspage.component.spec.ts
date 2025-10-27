import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskspageComponent } from './taskspage.component';

describe('TaskspageComponent', () => {
  let component: TaskspageComponent;
  let fixture: ComponentFixture<TaskspageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TaskspageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaskspageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
