import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DietPlansComponent } from './diet-plans.component';

describe('DietPlansComponent (standalone)', () => {
  let component: DietPlansComponent;
  let fixture: ComponentFixture<DietPlansComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DietPlansComponent] // ✅ Standalone component imported directly
    }).compileComponents();

    fixture = TestBed.createComponent(DietPlansComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });


});