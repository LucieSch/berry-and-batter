import { DialogRef } from '@angular/cdk/dialog';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { IngredientAmountImpl, IngredientImpl, RecipeImpl, RecipeStepImpl } from '../../../../';
import { BakeryService } from '../../../services/bakery-service';
import { RecipeGeneratorService } from '../../../services/recipe-generator-service';
import { IngredientDialog } from './ingredient-dialog';

describe('IngredientDialog', () => {
  let component: IngredientDialog;
  let fixture: ComponentFixture<IngredientDialog>;
  let bakeryServiceMock: {
    ingredients: ReturnType<typeof vi.fn>;
    getRecipeSteps: ReturnType<typeof vi.fn>;
    createIngredientAmount: ReturnType<typeof vi.fn>;
    addIngredientToRecipeStep: ReturnType<typeof vi.fn>;
  };
  let recipeGeneratorMock: {
    recipeGenerationResult: ReturnType<typeof signal>;
    updateRecipeGenerationResult: ReturnType<typeof vi.fn>;
  };
  let dialogRefMock: { close: ReturnType<typeof vi.fn> };
  let ingredients: IngredientImpl[];
  let recipe: RecipeImpl;
  let recipeSteps: RecipeStepImpl[];

  beforeEach(async () => {
    ingredients = [new IngredientImpl(), new IngredientImpl()];
    ingredients[0].setName('Sugar');
    ingredients[1].setName('Flour');
    recipe = new RecipeImpl();
    recipeSteps = [new RecipeStepImpl(), new RecipeStepImpl()];
    recipeSteps[0].setTitle('Mix');
    recipeSteps[1].setTitle('Bake');
    recipeGeneratorMock = {
      recipeGenerationResult: signal({ recipe }),
      updateRecipeGenerationResult: vi.fn(),
    };
    bakeryServiceMock = {
      ingredients: vi.fn(() => ingredients),
      getRecipeSteps: vi.fn(() => recipeSteps),
      createIngredientAmount: vi.fn((ingredient, amount, unit) => {
        const ingredientAmount = new IngredientAmountImpl();
        ingredientAmount.setIngredient(ingredient);
        ingredientAmount.setAmount(amount);
        ingredientAmount.setUnit(unit);
        return ingredientAmount;
      }),
      addIngredientToRecipeStep: vi.fn(),
    };
    dialogRefMock = { close: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [IngredientDialog],
      providers: [
        { provide: BakeryService, useValue: bakeryServiceMock },
        { provide: RecipeGeneratorService, useValue: recipeGeneratorMock },
        { provide: DialogRef, useValue: dialogRefMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(IngredientDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create and expose the current recipe steps', () => {
    expect(component).toBeTruthy();
    expect(component.ingredients()).toEqual(ingredients);
    expect(component.recipe()).toBe(recipe);
    expect(component.recipeSteps()).toEqual(recipeSteps);
    expect(fixture.nativeElement.textContent).toContain('Mix');
    expect(fixture.nativeElement.textContent).toContain('Bake');
  });

  it('adds the selected ingredient amount to the selected step and refreshes the result', async () => {
    component.model.set({
      ingredient: '1',
      amount: 125,
      unit: 'g',
      recipeStep: '1',
    });
    fixture.detectChanges();
    fixture.nativeElement
      .querySelector('form')
      .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await fixture.whenStable();

    expect(bakeryServiceMock.createIngredientAmount).toHaveBeenCalledWith(ingredients[1], 125, 'g');
    expect(bakeryServiceMock.addIngredientToRecipeStep).toHaveBeenCalledWith(
      recipeSteps[1],
      expect.any(IngredientAmountImpl),
    );
    expect(recipeGeneratorMock.updateRecipeGenerationResult).toHaveBeenCalledWith(recipe);
    expect(dialogRefMock.close).toHaveBeenCalledOnce();
  });

  it('closes without submitting when cancelled', () => {
    component.closeDialog();

    expect(dialogRefMock.close).toHaveBeenCalledOnce();
    expect(bakeryServiceMock.createIngredientAmount).not.toHaveBeenCalled();
  });
});
