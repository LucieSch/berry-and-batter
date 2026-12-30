import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecipeStepView } from './recipe-step-view';
import { RecipeStepImpl } from '../../../../../';
import { BakeryService } from '../../../../services/bakery-service';

describe('RecipeStepView', () => {
  let component: RecipeStepView;
  let fixture: ComponentFixture<RecipeStepView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecipeStepView],
      providers: [
        {
          provide: BakeryService,
          useValue: {
            updateRecipeStep: vi.fn(),
            updateIngredientAmount: vi.fn(),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(RecipeStepView);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('recipeStep', new RecipeStepImpl());
    fixture.componentRef.setInput('ingredientAmounts', []);
    fixture.componentRef.setInput('index', 1);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
