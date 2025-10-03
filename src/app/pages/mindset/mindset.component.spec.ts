import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MindsetComponent } from './mindset.component';

describe('MindsetComponent (standalone)', () => {
  let component: MindsetComponent;
  let fixture: ComponentFixture<MindsetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MindsetComponent] // ✅ Correct for standalone components
    }).compileComponents();

    fixture = TestBed.createComponent(MindsetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  // 🧪 Optional: Add more tests as your component grows
  // it('should render expected content', () => {
  //   const compiled = fixture.nativeElement as HTMLElement;
  //   expect(compiled.querySelector('h2')?.textContent).toContain('Mindset Matters');
  // });
});