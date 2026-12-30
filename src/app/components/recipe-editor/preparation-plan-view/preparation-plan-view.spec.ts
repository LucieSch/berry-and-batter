import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PreparationPlanView } from './preparation-plan-view';
import { IngredientAmountImpl, IngredientImpl, RecipeStepImpl } from '../../../../';
import { BakeryService } from '../../../services/bakery-service';

describe('PreparationPlanView', () => {
  let component: PreparationPlanView;
  let fixture: ComponentFixture<PreparationPlanView>;
  let recipeStep: RecipeStepImpl;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreparationPlanView],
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

    fixture = TestBed.createComponent(PreparationPlanView);
    component = fixture.componentInstance;
    recipeStep = new RecipeStepImpl();
    recipeStep.setTitle('Mix ingredients');
    fixture.componentRef.setInput('recipeSteps', [recipeStep]);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should refresh ingredients when the same recipe step is updated', () => {
    const flour = new IngredientImpl();
    flour.setName('Flour');
    const flourAmount = new IngredientAmountImpl();
    flourAmount.setIngredient(flour);
    flourAmount.setAmount(100);
    flourAmount.setUnit('g');
    recipeStep.getIngredients().add(flourAmount);

    fixture.componentRef.setInput('recipeSteps', [recipeStep]);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.ingredient-row')).toHaveLength(1);

    const sugar = new IngredientImpl();
    sugar.setName('Sugar');
    const sugarAmount = new IngredientAmountImpl();
    sugarAmount.setIngredient(sugar);
    sugarAmount.setAmount(50);
    sugarAmount.setUnit('g');
    recipeStep.getIngredients().add(sugarAmount);

    fixture.componentRef.setInput('recipeSteps', [recipeStep]);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('.ingredient-row')).toHaveLength(2);
    expect(fixture.nativeElement.textContent).toContain('Sugar');
    expect(fixture.nativeElement.textContent).toContain('2 items');
  });
});
