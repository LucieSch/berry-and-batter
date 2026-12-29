import { TestBed } from '@angular/core/testing';
import { RecipeGeneratorService } from './recipe-generator-service';
import {
  CakeImpl,
  CakeTierImpl,
  CoverImpl,
  DecorationImpl,
  FillingImpl,
  IngredientAmountImpl,
  IngredientImpl,
  Recipe,
  RecipeImpl,
  RecipeStepImpl,
  SpongeImpl,
} from '../..';
import { RecipeIngredients } from '../models/recipe-generation';
import { BakeryService } from './bakery-service';

function initializeIngredients() {
  const ingredient1 = new IngredientImpl();
  ingredient1.setName('Ingredient 1');

  const ingredient2 = new IngredientImpl();
  ingredient2.setName('Ingredient 2');

  const ingredient3 = new IngredientImpl();
  ingredient3.setName('Ingredient 3');

  const ingredient4 = new IngredientImpl();
  ingredient4.setName('Ingredient 4');

  const ingredient5 = new IngredientImpl();
  ingredient5.setName('Ingredient 5');

  return [ingredient1, ingredient2, ingredient3, ingredient4, ingredient5];
}

function initializeRecipe(recipeStepTitle: string, ingredients: IngredientImpl[]) {
  const recipe = new RecipeImpl();

  const recipeStep = new RecipeStepImpl();
  recipeStep.setTitle(recipeStepTitle);
  recipeStep.setDuration(10);

  // Initialize ingredient amounts
  for (let index = 0; index < ingredients.length; index++) {
    const ingredientAmount = new IngredientAmountImpl();
    ingredientAmount.setAmount(10 + index * 10);
    ingredientAmount.setUnit('g');
    ingredientAmount.setIngredient(ingredients[index]);

    recipeStep.getIngredients().add(ingredientAmount);
  }

  recipe.getRecipeSteps().add(recipeStep);

  return recipe;
}

function initializeTierAndRecipes(tierName: string, ingredients: IngredientImpl[]) {
  const tier = new CakeTierImpl();
  tier.setName(tierName);

  const sponge = new SpongeImpl();
  const filling = new FillingImpl();
  const cover = new CoverImpl();
  const decoration = new DecorationImpl();

  const spongeRecipe = initializeRecipe(tierName + ' Sponge recipe step', [
    ingredients[0],
    ingredients[1],
  ]);
  sponge.getProducedBy().add(spongeRecipe);

  const fillingRecipe = initializeRecipe(tierName + ' Filling recipe step', [ingredients[1]]);
  filling.getProducedBy().add(fillingRecipe);

  const coverRecipe = initializeRecipe(tierName + ' Cover recipe step', [ingredients[2]]);
  cover.getProducedBy().add(coverRecipe);

  const decorationRecipe = initializeRecipe(tierName + ' Decoration recipe step', [ingredients[3]]);
  decoration.getProducedBy().add(decorationRecipe);

  tier.getSponge().add(sponge);
  tier.getFilling().add(filling);
  tier.setCover(cover);
  tier.getDecoration().add(decoration);

  return {
    tier,
    spongeRecipe,
    fillingRecipe,
    coverRecipe,
    decorationRecipe,
  };
}

describe('RecipeGeneratorService', () => {
  let service: RecipeGeneratorService;
  let bakeryServiceMock: {
    createRecipe: ReturnType<typeof vi.fn>;
    addRecipeStep: ReturnType<typeof vi.fn>;
    copyRecipeStep: ReturnType<typeof vi.fn>;
    linkRecipeToProduct: ReturnType<typeof vi.fn>;
    getRecipeSteps: ReturnType<typeof vi.fn>;
  };

  const ingredients = initializeIngredients();

  const cake = new CakeImpl();
  cake.setName('Cake');
  const tier1 = initializeTierAndRecipes('Tier 1', ingredients);
  const tier2 = initializeTierAndRecipes('Tier 2', ingredients);
  cake.getCaketiers().add(tier1.tier);
  cake.getCaketiers().add(tier2.tier);

  beforeEach(() => {
    bakeryServiceMock = {
      createRecipe: vi.fn(),
      addRecipeStep: vi.fn((recipe: Recipe, recipeStep: RecipeStepImpl) =>
        recipe.getRecipeSteps().add(recipeStep),
      ),
      copyRecipeStep: vi.fn((recipeStep: RecipeStepImpl) => {
        const copy = new RecipeStepImpl();
        copy.setTitle(recipeStep.getTitle());
        copy.setDescription(recipeStep.getDescription());
        copy.setDuration(recipeStep.getDuration());

        for (const ingredientAmount of recipeStep.getIngredients().elements()) {
          const ingredientCopy = new IngredientAmountImpl();
          ingredientCopy.setIngredient(ingredientAmount.getIngredient());
          ingredientCopy.setAmount(ingredientAmount.getAmount());
          ingredientCopy.setUnit(ingredientAmount.getUnit());
          copy.getIngredients().add(ingredientCopy);
        }

        return copy;
      }),
      linkRecipeToProduct: vi.fn(),
      getRecipeSteps: vi.fn((recipe: Recipe) => recipe.getRecipeSteps().elements()),
    };
    TestBed.configureTestingModule({
      providers: [{ provide: BakeryService, useValue: bakeryServiceMock }],
    });
    service = TestBed.inject(RecipeGeneratorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should generate the expected recipe generation result', () => {
    // Mock return values for sponges
    bakeryServiceMock.getRecipeSteps.mockReturnValueOnce(
      tier1.spongeRecipe.getRecipeSteps().elements(),
    );
    bakeryServiceMock.getRecipeSteps.mockReturnValueOnce(
      tier2.spongeRecipe.getRecipeSteps().elements(),
    );

    // Mock return values for fillings
    bakeryServiceMock.getRecipeSteps.mockReturnValueOnce(
      tier1.fillingRecipe.getRecipeSteps().elements(),
    );
    bakeryServiceMock.getRecipeSteps.mockReturnValueOnce(
      tier2.fillingRecipe.getRecipeSteps().elements(),
    );

    // Mock return values for covers
    bakeryServiceMock.getRecipeSteps.mockReturnValueOnce(
      tier1.coverRecipe.getRecipeSteps().elements(),
    );
    bakeryServiceMock.getRecipeSteps.mockReturnValueOnce(
      tier2.coverRecipe.getRecipeSteps().elements(),
    );

    // Mock return values for decorations
    bakeryServiceMock.getRecipeSteps.mockReturnValueOnce(
      tier1.decorationRecipe.getRecipeSteps().elements(),
    );
    bakeryServiceMock.getRecipeSteps.mockReturnValueOnce(
      tier2.decorationRecipe.getRecipeSteps().elements(),
    );

    // Mock recipe creation return value
    const recipe = new RecipeImpl();
    bakeryServiceMock.createRecipe.mockReturnValueOnce(recipe);

    const result = service.generateRecipe(cake);

    expect(bakeryServiceMock.createRecipe).toHaveBeenCalledOnce();
    expect(bakeryServiceMock.createRecipe).toHaveBeenCalledWith('Cake - Recipe', '', 80, 16);
    expect(bakeryServiceMock.addRecipeStep).toHaveBeenCalledTimes(8);
    expect(bakeryServiceMock.linkRecipeToProduct).toHaveBeenCalledOnce();

    const expectedRecipeIngredients: RecipeIngredients = new Map([
      [
        ingredients[0],
        {
          amount: 20,
          unit: 'g',
          categories: new Set(['Sponges']),
        },
      ],
      [
        ingredients[1],
        {
          amount: 60,
          unit: 'g',
          categories: new Set(['Sponges', 'Fillings']),
        },
      ],
      [
        ingredients[2],
        {
          amount: 20,
          unit: 'g',
          categories: new Set(['Covers']),
        },
      ],
      [
        ingredients[3],
        {
          amount: 20,
          unit: 'g',
          categories: new Set(['Decorations']),
        },
      ],
    ]);

    const expectedRecipeStepCategories = [
      'Sponges',
      'Sponges',
      'Fillings',
      'Fillings',
      'Covers',
      'Covers',
      'Decorations',
      'Decorations',
    ];
    const expectedRecipeSteps = [
      ...tier1.spongeRecipe.getRecipeSteps().elements(),
      ...tier2.spongeRecipe.getRecipeSteps().elements(),
      ...tier1.fillingRecipe.getRecipeSteps().elements(),
      ...tier2.fillingRecipe.getRecipeSteps().elements(),
      ...tier1.coverRecipe.getRecipeSteps().elements(),
      ...tier2.coverRecipe.getRecipeSteps().elements(),
      ...tier1.decorationRecipe.getRecipeSteps().elements(),
      ...tier2.decorationRecipe.getRecipeSteps().elements(),
    ];

    expect(result).toEqual({
      ingredients: expectedRecipeIngredients,
      recipeSteps: expectedRecipeSteps,
      recipeStepCategories: expectedRecipeStepCategories,
      recipe: recipe,
    });
  });

  it('should refresh ingredients from the edited recipe and retain their categories', () => {
    const recipe = new RecipeImpl();
    bakeryServiceMock.createRecipe.mockReturnValue(recipe);
    service.generateRecipe(cake);

    const addedIngredientAmount = new IngredientAmountImpl();
    addedIngredientAmount.setIngredient(ingredients[4]);
    addedIngredientAmount.setAmount(5);
    addedIngredientAmount.setUnit('tsp');
    recipe.getRecipeSteps().elements()[0].getIngredients().add(addedIngredientAmount);

    const result = service.updateRecipeGenerationResult(recipe);

    expect(result.ingredients.get(ingredients[4])).toEqual({
      amount: 5,
      unit: 'tsp',
      categories: new Set(['Sponges']),
    });
    expect(result.ingredients.get(ingredients[1])).toEqual({
      amount: 60,
      unit: 'g',
      categories: new Set(['Sponges', 'Fillings']),
    });
    expect(result.recipeSteps).toEqual(recipe.getRecipeSteps().elements());
    expect(service.recipeGenerationResult()).toBe(result);
  });
});
