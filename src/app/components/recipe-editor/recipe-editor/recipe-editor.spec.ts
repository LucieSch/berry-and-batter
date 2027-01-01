import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WritableSignal, signal } from '@angular/core';
import {
  CakeImpl,
  IngredientAmountImpl,
  IngredientImpl,
  RecipeImpl,
  RecipeStepImpl,
} from '../../../../';
import { RecipeGenerationResult } from '../../../models/recipe-generation';
import { RecipeGeneratorService } from '../../../services/recipe-generator-service';
import { RecipeEditor } from './recipe-editor';

describe('RecipeEditor', () => {
  let component: RecipeEditor;
  let fixture: ComponentFixture<RecipeEditor>;
  let recipeGeneratorMock: {
    recipeGenerationResult: WritableSignal<RecipeGenerationResult | undefined>;
    updateRecipeGenerationResult: ReturnType<typeof vi.fn>;
    addRecipeStep: ReturnType<typeof vi.fn>;
    removeRecipeStep: ReturnType<typeof vi.fn>;
    reorderRecipeSteps: ReturnType<typeof vi.fn>;
    deleteIngredient: ReturnType<typeof vi.fn>;
    deleteIngredientAmount: ReturnType<typeof vi.fn>;
  };
  let recipe: RecipeImpl;
  let step: RecipeStepImpl;

  beforeEach(async () => {
    recipe = new RecipeImpl();
    const cake = new CakeImpl();
    cake.getProducedBy().add(recipe);
    step = new RecipeStepImpl();
    const ingredient = new IngredientImpl();
    const result: RecipeGenerationResult = {
      recipe,
      recipeSteps: [step],
      recipeStepCategories: ['General'],
      ingredients: new Map([[ingredient, new Map()]]),
    };
    recipeGeneratorMock = {
      recipeGenerationResult: signal<RecipeGenerationResult | undefined>(result),
      updateRecipeGenerationResult: vi.fn(),
      addRecipeStep: vi.fn(),
      removeRecipeStep: vi.fn(),
      reorderRecipeSteps: vi.fn(),
      deleteIngredient: vi.fn(),
      deleteIngredientAmount: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [RecipeEditor],
      providers: [{ provide: RecipeGeneratorService, useValue: recipeGeneratorMock }],
    }).compileComponents();

    fixture = TestBed.createComponent(RecipeEditor);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create and expose the current recipe generation result', () => {
    expect(component).toBeTruthy();
    expect(component.recipe()).toBe(recipe);
    expect(component.recipeSteps()).toEqual([step]);
    expect(component.ingredients().size).toBe(1);
  });

  it('delegates recipe edits to the recipe generator service', () => {
    const reorderedSteps = [step];
    const ingredient = new IngredientImpl();
    const ingredientAmount = new IngredientAmountImpl();

    component.onChange();
    component.onAddStep();
    component.onDeleteStep(step);
    component.onRecipeStepsReordered(reorderedSteps);
    component.onIngredientDeleted({ ingredient, unit: 'g' });
    component.onDeleteIngredientAmount({
      ingredientAmount,
      recipeStep: step,
    });

    expect(recipeGeneratorMock.updateRecipeGenerationResult).toHaveBeenCalledWith(recipe);
    expect(recipeGeneratorMock.addRecipeStep).toHaveBeenCalledWith(recipe, 'General');
    expect(recipeGeneratorMock.removeRecipeStep).toHaveBeenCalledWith(recipe, step);
    expect(recipeGeneratorMock.reorderRecipeSteps).toHaveBeenCalledWith(reorderedSteps);
    expect(recipeGeneratorMock.deleteIngredient).toHaveBeenCalledWith(ingredient, 'g');
    expect(recipeGeneratorMock.deleteIngredientAmount).toHaveBeenCalledWith(ingredientAmount, step);
  });

  it('does not call recipe edit operations when there is no active recipe', () => {
    recipeGeneratorMock.recipeGenerationResult.set(undefined);

    component.onChange();
    component.onAddStep();
    component.onDeleteStep(step);

    expect(recipeGeneratorMock.updateRecipeGenerationResult).not.toHaveBeenCalled();
    expect(recipeGeneratorMock.addRecipeStep).not.toHaveBeenCalled();
    expect(recipeGeneratorMock.removeRecipeStep).not.toHaveBeenCalled();
  });
});
