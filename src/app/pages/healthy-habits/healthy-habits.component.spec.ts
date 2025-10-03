import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HealthyHabitsComponent } from './healthy-habits.component';

describe('HealthyHabitsComponent (standalone)', () => {
  let component: HealthyHabitsComponent;
  let fixture: ComponentFixture<HealthyHabitsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HealthyHabitsComponent] // ✅ Standalone component imported directly
    }).compileComponents();

    fixture = TestBed.createComponent(HealthyHabitsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  // 🧪 Optional: Add more tests as your component grows
  // it('should render expected content', () => {
  //   const compiled = fixture.nativeElement as HTMLElement;
  //   expect(compiled.querySelector('h2')?.textContent).toContain('Healthy Habits');
  // });
});