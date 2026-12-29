import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PreparationPlanView } from './preparation-plan-view';

describe('PreparationPlanView', () => {
  let component: PreparationPlanView;
  let fixture: ComponentFixture<PreparationPlanView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreparationPlanView],
    }).compileComponents();

    fixture = TestBed.createComponent(PreparationPlanView);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
