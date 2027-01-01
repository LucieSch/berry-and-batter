import { TestBed } from '@angular/core/testing';
import { CakeBakingPackage } from '../..';
import { COVERS } from '../data/predefined-components/covers';
import { DECORATIONS } from '../data/predefined-components/decorations';
import { FILLINGS } from '../data/predefined-components/fillings';
import { INGREDIENTS } from '../data/predefined-components/ingredients';
import { RECIPES } from '../data/predefined-components/recipes';
import { SPONGES } from '../data/predefined-components/sponges';
import {
  CoverDefinition,
  DecorationDefinition,
  FillingDefinition,
  IngredientDefinition,
  SpongeDefinition,
} from '../models/product-interface';
import { RecipeDefinition } from '../models/recipe-interface';
import { BakeryService } from './bakery-service';

const sugar: IngredientDefinition = {
  id: 'sugar',
  name: 'Sugar',
  description: 'White sugar',
  recipeId: '',
};
const flour: IngredientDefinition = {
  id: 'flour',
  name: 'Flour',
  description: 'Plain flour',
  recipeId: '',
};
const testIngredients = [sugar, flour];
const testRecipes: RecipeDefinition[] = [
  {
    id: 'simple-recipe',
    name: 'Simple recipe',
    author: 'Test baker',
    estimatedTime: 30,
    servings: 4,
    recipeSteps: [
      {
        title: 'Mix ingredients',
        description: 'Combine the ingredients.',
        duration: 10,
        ingredients: [{ ingredient: sugar, amount: 100, unit: 'g' }],
      },
    ],
  },
];
const testCovers: CoverDefinition[] = [
  { id: 'simple-cover', name: 'Simple cover', description: 'Cover', recipeId: 'simple-recipe' },
];
const testFillings: FillingDefinition[] = [
  {
    id: 'simple-filling',
    name: 'Simple filling',
    description: 'Filling',
    recipeId: 'simple-recipe',
  },
];
const testSponges: SpongeDefinition[] = [
  {
    id: 'simple-sponge',
    name: 'Simple sponge',
    description: 'Sponge',
    recipeId: 'simple-recipe',
    diameter: 18,
  },
];
const testDecorations: DecorationDefinition[] = [
  {
    id: 'simple-decoration',
    name: 'Simple decoration',
    description: 'Decoration',
    recipeId: 'simple-recipe',
  },
];

const originalComponents = {
  covers: [...COVERS],
  decorations: [...DECORATIONS],
  fillings: [...FILLINGS],
  ingredients: [...INGREDIENTS],
  recipes: [...RECIPES],
  sponges: [...SPONGES],
};

function replaceContents<T>(target: T[], contents: T[]) {
  target.splice(0, target.length, ...contents);
}

describe('BakeryService', () => {
  let service: BakeryService;

  beforeEach(() => {
    replaceContents(COVERS, testCovers);
    replaceContents(DECORATIONS, testDecorations);
    replaceContents(FILLINGS, testFillings);
    replaceContents(INGREDIENTS, testIngredients);
    replaceContents(RECIPES, testRecipes);
    replaceContents(SPONGES, testSponges);
    TestBed.configureTestingModule({});
    service = TestBed.inject(BakeryService);
  });

  afterAll(() => {
    replaceContents(COVERS, originalComponents.covers);
    replaceContents(DECORATIONS, originalComponents.decorations);
    replaceContents(FILLINGS, originalComponents.fillings);
    replaceContents(INGREDIENTS, originalComponents.ingredients);
    replaceContents(RECIPES, originalComponents.recipes);
    replaceContents(SPONGES, originalComponents.sponges);
  });

  it('initializes the bakery from the predefined components', () => {
    expect(service.recipes()).toHaveLength(1);
    expect(service.products()).toHaveLength(6);
    expect(service.sponges().map((product) => product.getName())).toEqual(['Simple sponge']);
    expect(service.fillings().map((product) => product.getName())).toEqual(['Simple filling']);
    expect(service.covers().map((product) => product.getName())).toEqual(['Simple cover']);
    expect(service.decorations().map((product) => product.getName())).toEqual([
      'Simple decoration',
    ]);
    expect(service.ingredients().map((ingredient) => ingredient.getName())).toEqual([
      'Sugar',
      'Flour',
    ]);

    const [recipe] = service.recipes();
    expect(recipe.getName()).toBe('Simple recipe');
    expect(recipe.getAuthor()).toBe('Test baker');
    expect(recipe.getEstimatedTime()).toBe(30);
    expect(recipe.getServing()).toBe(4);
    expect(service.getRecipeSteps(recipe).map((step) => step.getTitle())).toEqual([
      'Mix ingredients',
    ]);
    expect(service.getAllIngredients(recipe)).toHaveLength(1);
    expect(service.getAllIngredients(recipe)[0].getIngredient().getName()).toBe('Sugar');

    const sponge = service.sponges()[0];
    expect(sponge.getDiameter()).toBe(18);
    expect(service.getProductsByRecipe(recipe)).toContain(sponge);
  });

  it('creates products with their attributes and exposes them in the appropriate collections', () => {
    const sponge = service.createSponge('New sponge', 'A test sponge');
    const filling = service.createFilling('New filling', 'A test filling');
    const cover = service.createCover('New cover', 'A test cover');
    const decoration = service.createDecoration('New decoration', 'A test decoration');
    const ingredient = service.createIngredient('New ingredient', 'A test ingredient');

    expect(sponge.getDiameter()).toBe(20);
    expect(sponge.getName()).toBe('New sponge');
    expect(sponge.getDescription()).toBe('A test sponge');
    expect(filling.getName()).toBe('New filling');
    expect(cover.getName()).toBe('New cover');
    expect(decoration.getName()).toBe('New decoration');
    expect(ingredient.getName()).toBe('New ingredient');
    expect(service.sponges()).toContain(sponge);
    expect(service.fillings()).toContain(filling);
    expect(service.covers()).toContain(cover);
    expect(service.decorations()).toContain(decoration);
    expect(service.products()).toContain(ingredient);
  });

  it('adds and removes recipes and products from the bakery collections', () => {
    const recipe = service.factory.createRecipe();
    const product = service.factory.createCover();

    service.addRecipe(recipe);
    service.addProduct(product);
    expect(service.recipes()).toContain(recipe);
    expect(service.products()).toContain(product);

    service.removeRecipe(recipe);
    service.removeProduct(product);
    expect(service.recipes()).not.toContain(recipe);
    expect(service.products()).not.toContain(product);
  });

  it('creates recipes, recipe steps, and ingredient amounts and connects them', () => {
    const recipe = service.createRecipe('New recipe', 'A baker', 45, 6);
    const step = service.createRecipeStep('Bake', 'Bake until golden.', 20);
    const flour = service.products().find((product) => product.getName() === 'Flour')!;
    const amount = service.createIngredientAmount(flour, 200, 'g');

    service.addIngredientToRecipeStep(step, amount);
    service.addRecipeStep(recipe, step);

    expect(recipe.getName()).toBe('New recipe');
    expect(recipe.getAuthor()).toBe('A baker');
    expect(recipe.getEstimatedTime()).toBe(45);
    expect(recipe.getServing()).toBe(6);
    expect(service.getRecipeSteps(recipe)).toEqual([step]);
    expect(service.getIngredients(step)).toEqual([amount]);
    expect(service.getAllIngredients(recipe)).toEqual([amount]);
    expect(amount.getIngredient()).toBe(flour);
    expect(amount.getAmount()).toBe(200);
    expect(amount.getUnit()).toBe('g');
  });

  it('removes an ingredient amount and notifies recipe collection consumers', () => {
    const recipe = service.recipes()[0];
    const recipeStep = service.getRecipeSteps(recipe)[0];
    const ingredientAmount = service.getIngredients(recipeStep)[0];
    const previousRecipes = service.recipes();

    service.removeIngredientAmountFromRecipeStep(recipeStep, ingredientAmount);

    expect(service.getIngredients(recipeStep)).toEqual([]);
    expect(service.recipes()).not.toBe(previousRecipes);
  });

  it('removes a recipe step and notifies recipe collection consumers', () => {
    const recipe = service.recipes()[0];
    const recipeStep = service.getRecipeSteps(recipe)[0];
    const previousRecipes = service.recipes();

    service.removeRecipeStep(recipe, recipeStep);

    expect(service.getRecipeSteps(recipe)).toEqual([]);
    expect(service.recipes()).not.toBe(previousRecipes);
  });

  it('copies recipe steps and their ingredient amounts without sharing mutable amounts', () => {
    const sourceRecipe = service.recipes()[0];
    const sourceStep = service.getRecipeSteps(sourceRecipe)[0];
    const sourceAmount = service.getIngredients(sourceStep)[0];

    const copy = service.copyRecipeStep(sourceStep);
    const [copiedAmount] = service.getIngredients(copy);

    expect(copy).not.toBe(sourceStep);
    expect(copy.getTitle()).toBe(sourceStep.getTitle());
    expect(copy.getDescription()).toBe(sourceStep.getDescription());
    expect(copy.getDuration()).toBe(sourceStep.getDuration());
    expect(copiedAmount).not.toBe(sourceAmount);
    expect(copiedAmount.getIngredient()).toBe(sourceAmount.getIngredient());
    expect(copiedAmount.getAmount()).toBe(sourceAmount.getAmount());
    expect(copiedAmount.getUnit()).toBe(sourceAmount.getUnit());
  });

  it('links recipes to products', () => {
    const recipe = service.factory.createRecipe();
    const product = service.factory.createCover();
    product.getProducedBy().add(recipe);

    expect(service.getProductsByRecipe(recipe)).toEqual([product]);
    expect(service.getRecipesByProduct(product)).toEqual([recipe]);

    const linkedRecipe = service.factory.createRecipe();
    const linkedProduct = service.factory.createCover();
    service.linkRecipeToProduct(linkedRecipe, linkedProduct);
    expect(service.getProductsByRecipe(linkedRecipe)).toEqual([linkedProduct]);
    expect(service.getRecipesByProduct(linkedProduct)).toEqual([linkedRecipe]);
  });

  it('updates product attributes and only changes sponge diameter for sponges', () => {
    const sponge = service.createSponge('Original sponge', 'Original description');
    const cover = service.createCover('Original cover', 'Original cover description');

    service.updateProduct(sponge, {
      name: 'Updated sponge',
      description: 'Updated description',
      diameter: 24,
    });
    service.updateProduct(cover, {
      name: 'Updated cover',
      description: 'Updated cover description',
      diameter: 30,
    });

    expect(sponge.getName()).toBe('Updated sponge');
    expect(sponge.getDescription()).toBe('Updated description');
    expect(sponge.getDiameter()).toBe(24);
    expect(cover.getName()).toBe('Updated cover');
    expect(cover.getDescription()).toBe('Updated cover description');
    expect(service.covers()).toContain(cover);
    expect(service.products()).toContain(sponge);
  });

  it('updates recipe attributes', () => {
    const recipe = service.recipes()[0];

    service.updateRecipe(recipe, {
      name: 'Updated recipe',
      author: 'Updated author',
      estimatedTime: 60,
      servings: 8,
    });

    expect(recipe.getName()).toBe('Updated recipe');
    expect(recipe.getAuthor()).toBe('Updated author');
    expect(recipe.getEstimatedTime()).toBe(60);
    expect(recipe.getServing()).toBe(8);
    expect(service.recipes()).toContain(recipe);
  });

  it('updates ingredient amounts and recipe steps', () => {
    const recipe = service.recipes()[0];
    const amount = service.getAllIngredients(recipe)[0];
    const flour = service.products().find((product) => product.getName() === 'Flour')!;
    const step = service.getRecipeSteps(recipe)[0];

    service.updateIngredientAmount(amount, { ingredient: flour, amount: 250, unit: 'g' });
    service.updateRecipeStep(step, {
      title: 'Updated step',
      description: 'Updated instructions.',
      duration: 15,
    });

    expect(amount.getIngredient()).toBe(flour);
    expect(amount.getAmount()).toBe(250);
    expect(amount.getUnit()).toBe('g');
    expect(step.getTitle()).toBe('Updated step');
    expect(step.getDescription()).toBe('Updated instructions.');
    expect(step.getDuration()).toBe(15);
  });

  it('classifies created products using their model classifier', () => {
    expect(service.sponges()[0].eClass().getClassifierId()).toBe(CakeBakingPackage.SPONGE);
    expect(service.fillings()[0].eClass().getClassifierId()).toBe(CakeBakingPackage.FILLING);
    expect(service.covers()[0].eClass().getClassifierId()).toBe(CakeBakingPackage.COVER);
    expect(service.decorations()[0].eClass().getClassifierId()).toBe(CakeBakingPackage.DECORATION);
  });
});
