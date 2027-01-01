import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PreparationPlanView } from './preparation-plan-view';
import { IngredientAmountImpl, IngredientImpl, RecipeStep, RecipeStepImpl } from '../../../../';
import { CdkDragDrop } from '@angular/cdk/drag-drop';

describe('PreparationPlanView', () => {
  let component: PreparationPlanView;
  let fixture: ComponentFixture<PreparationPlanView>;
  let recipeStep: RecipeStepImpl;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreparationPlanView],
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

  it('emits add, delete, and change events from the preparation plan', () => {
    const changed = vi.fn();
    const addStep = vi.fn();
    const deleteStep = vi.fn();
    component.changed.subscribe(changed);
    component.addStep.subscribe(addStep);
    component.deleteStep.subscribe(deleteStep);

    component.onChange();
    component.addRecipeStep();
    component.onDelete(recipeStep);

    expect(changed).toHaveBeenCalledOnce();
    expect(addStep).toHaveBeenCalledOnce();
    expect(deleteStep).toHaveBeenCalledWith(recipeStep);
  });

  it('emits ingredient deletion details and reordered steps', () => {
    const ingredientAmount = new IngredientAmountImpl();
    const deletedIngredientAmount = vi.fn();
    const reordered = vi.fn();
    component.deleteIngredientAmount.subscribe(deletedIngredientAmount);
    component.reordered.subscribe(reordered);

    component.onDeleteIngredientAmount(ingredientAmount, recipeStep);
    const secondStep = new RecipeStepImpl();
    fixture.componentRef.setInput('recipeSteps', [recipeStep, secondStep]);
    fixture.detectChanges();
    component.onStepDrop({
      previousIndex: 0,
      currentIndex: 1,
    } as CdkDragDrop<RecipeStep[]>);

    expect(deletedIngredientAmount).toHaveBeenCalledWith({ ingredientAmount, recipeStep });
    expect(reordered).toHaveBeenCalledWith([secondStep, recipeStep]);
  });
});
