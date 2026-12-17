import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskManagerPro } from './task-manager-pro';

describe('TaskManagerPro', () => {
  let component: TaskManagerPro;
  let fixture: ComponentFixture<TaskManagerPro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskManagerPro],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskManagerPro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
