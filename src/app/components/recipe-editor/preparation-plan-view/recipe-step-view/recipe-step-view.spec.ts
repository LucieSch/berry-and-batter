import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecipeStepView } from './recipe-step-view';

describe('RecipeStepView', () => {
  let component: RecipeStepView;
  let fixture: ComponentFixture<RecipeStepView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecipeStepView],
    }).compileComponents();

    fixture = TestBed.createComponent(RecipeStepView);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
