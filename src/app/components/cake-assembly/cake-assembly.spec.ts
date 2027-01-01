import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CakeAssembly } from './cake-assembly';

describe('CakeAssembly', () => {
  let component: CakeAssembly;
  let fixture: ComponentFixture<CakeAssembly>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CakeAssembly],
    }).compileComponents();

    fixture = TestBed.createComponent(CakeAssembly);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
