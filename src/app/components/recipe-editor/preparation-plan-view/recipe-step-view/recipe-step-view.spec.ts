import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IngredientAmountImpl, IngredientImpl, RecipeStepImpl } from '../../../../../';
import { BakeryService } from '../../../../services/bakery-service';
import { RecipeStepView } from './recipe-step-view';

describe('RecipeStepView', () => {
  let component: RecipeStepView;
  let fixture: ComponentFixture<RecipeStepView>;
  let bakeryServiceMock: {
    updateRecipeStep: ReturnType<typeof vi.fn>;
    updateIngredientAmount: ReturnType<typeof vi.fn>;
  };
  let recipeStep: RecipeStepImpl;

  beforeEach(async () => {
    bakeryServiceMock = {
      updateRecipeStep: vi.fn(),
      updateIngredientAmount: vi.fn(),
    };
    await TestBed.configureTestingModule({
      imports: [RecipeStepView],
      providers: [{ provide: BakeryService, useValue: bakeryServiceMock }],
    }).compileComponents();

    fixture = TestBed.createComponent(RecipeStepView);
    component = fixture.componentInstance;
    recipeStep = new RecipeStepImpl();
    recipeStep.setTitle('Mix');
    recipeStep.setDescription('Combine everything.');
    recipeStep.setDuration(10);
    fixture.componentRef.setInput('recipeStep', recipeStep);
    fixture.componentRef.setInput('ingredientAmounts', []);
    fixture.componentRef.setInput('index', 1);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create and render the step fields', () => {
    expect(component).toBeTruthy();
    expect(fixture.nativeElement.querySelector('[aria-label="Step 1 title"]').value).toBe('Mix');
    expect(fixture.nativeElement.querySelector('[aria-label="Step 1 description"]').value).toBe(
      'Combine everything.',
    );
    expect(
      fixture.nativeElement.querySelector('[aria-label="Step 1 duration in minutes"]').value,
    ).toBe('10');
  });

  it('updates title, description, and duration and emits changes', () => {
    const changed = vi.fn();
    component.changed.subscribe(changed);

    const title = fixture.nativeElement.querySelector(
      '[aria-label="Step 1 title"]',
    ) as HTMLInputElement;
    title.value = 'Bake';
    title.dispatchEvent(new Event('input'));
    const description = fixture.nativeElement.querySelector(
      '[aria-label="Step 1 description"]',
    ) as HTMLTextAreaElement;
    description.value = 'Bake until golden.';
    description.dispatchEvent(new Event('input'));
    const duration = fixture.nativeElement.querySelector(
      '[aria-label="Step 1 duration in minutes"]',
    ) as HTMLInputElement;
    duration.value = '25';
    duration.dispatchEvent(new Event('input'));

    expect(bakeryServiceMock.updateRecipeStep).toHaveBeenNthCalledWith(1, recipeStep, {
      title: 'Bake',
    });
    expect(bakeryServiceMock.updateRecipeStep).toHaveBeenNthCalledWith(2, recipeStep, {
      description: 'Bake until golden.',
    });
    expect(bakeryServiceMock.updateRecipeStep).toHaveBeenNthCalledWith(3, recipeStep, {
      duration: 25,
    });
    expect(changed).toHaveBeenCalledTimes(3);
  });

  it('clamps negative durations and ingredient amounts to zero', () => {
    const ingredient = new IngredientImpl();
    ingredient.setName('Sugar');
    const ingredientAmount = new IngredientAmountImpl();
    ingredientAmount.setIngredient(ingredient);
    ingredientAmount.setAmount(5);
    ingredientAmount.setUnit('g');
    fixture.componentRef.setInput('ingredientAmounts', [ingredientAmount]);
    fixture.detectChanges();

    const duration = fixture.nativeElement.querySelector(
      '[aria-label="Step 1 duration in minutes"]',
    ) as HTMLInputElement;
    duration.value = '-4';
    duration.dispatchEvent(new Event('input'));
    const amount = fixture.nativeElement.querySelector(
      '[aria-label="Sugar amount for step 1"]',
    ) as HTMLInputElement;
    amount.value = '-2';
    amount.dispatchEvent(new Event('input'));

    expect(duration.value).toBe('0');
    expect(amount.value).toBe('0');
    expect(bakeryServiceMock.updateRecipeStep).toHaveBeenCalledWith(recipeStep, { duration: 0 });
    expect(bakeryServiceMock.updateIngredientAmount).toHaveBeenCalledWith(ingredientAmount, {
      amount: 0,
    });
  });

  it('emits requests to delete the step and an ingredient amount', () => {
    const deleted = vi.fn();
    const deletedIngredientAmount = vi.fn();
    component.deleted.subscribe(deleted);
    component.deletedIngredientAmount.subscribe(deletedIngredientAmount);
    const ingredientAmount = new IngredientAmountImpl();

    component.onDelete();
    component.onDeleteIngredientAmount(ingredientAmount);

    expect(deleted).toHaveBeenCalledOnce();
    expect(deletedIngredientAmount).toHaveBeenCalledWith(ingredientAmount);
  });
});
