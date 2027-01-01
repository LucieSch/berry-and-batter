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
import { RecipeCategory, RecipeIngredients } from '../models/recipe-generation';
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
    createRecipeStep: ReturnType<typeof vi.fn>;
    addRecipeStep: ReturnType<typeof vi.fn>;
    copyRecipeStep: ReturnType<typeof vi.fn>;
    removeRecipeStep: ReturnType<typeof vi.fn>;
    removeIngredientAmountFromRecipeStep: ReturnType<typeof vi.fn>;
    getIngredients: ReturnType<typeof vi.fn>;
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
      createRecipeStep: vi.fn((title: string, description: string, duration: number) => {
        const step = new RecipeStepImpl();
        step.setTitle(title);
        step.setDescription(description);
        step.setDuration(duration);
        return step;
      }),
      addRecipeStep: vi.fn((recipe: Recipe, recipeStep: RecipeStepImpl) =>
        recipe.getRecipeSteps().add(recipeStep),
      ),
      removeRecipeStep: vi.fn((recipe: Recipe, recipeStep: RecipeStepImpl) =>
        recipe.getRecipeSteps().remove(recipeStep),
      ),
      removeIngredientAmountFromRecipeStep: vi.fn(
        (recipeStep: RecipeStepImpl, ingredientAmount: IngredientAmountImpl) =>
          recipeStep.getIngredients().remove(ingredientAmount),
      ),
      getIngredients: vi.fn((recipeStep: RecipeStepImpl) => recipeStep.getIngredients().elements()),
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

    const expectedRecipeIngredients: RecipeIngredients = new Map<
      IngredientImpl,
      Map<
        string,
        {
          amount: number;
          unit: string;
          categories: Set<RecipeCategory>;
        }
      >
    >([
      [
        ingredients[0],
        new Map([
          [
            'g',
            {
              amount: 20,
              unit: 'g',
              categories: new Set<RecipeCategory>(['Sponges']),
            },
          ],
        ]),
      ],
      [
        ingredients[1],
        new Map([
          [
            'g',
            {
              amount: 60,
              unit: 'g',
              categories: new Set<RecipeCategory>(['Sponges', 'Fillings']),
            },
          ],
        ]),
      ],
      [
        ingredients[2],
        new Map([
          [
            'g',
            {
              amount: 20,
              unit: 'g',
              categories: new Set<RecipeCategory>(['Covers']),
            },
          ],
        ]),
      ],
      [
        ingredients[3],
        new Map([
          [
            'g',
            {
              amount: 20,
              unit: 'g',
              categories: new Set<RecipeCategory>(['Decorations']),
            },
          ],
        ]),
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
    const expectedSourceRecipeSteps = [
      ...tier1.spongeRecipe.getRecipeSteps().elements(),
      ...tier2.spongeRecipe.getRecipeSteps().elements(),
      ...tier1.fillingRecipe.getRecipeSteps().elements(),
      ...tier2.fillingRecipe.getRecipeSteps().elements(),
      ...tier1.coverRecipe.getRecipeSteps().elements(),
      ...tier2.coverRecipe.getRecipeSteps().elements(),
      ...tier1.decorationRecipe.getRecipeSteps().elements(),
      ...tier2.decorationRecipe.getRecipeSteps().elements(),
    ];
    const expectedRecipeSteps = recipe.getRecipeSteps().elements();

    expect(result.recipeSteps).toHaveLength(expectedSourceRecipeSteps.length);
    result.recipeSteps.forEach((step, index) => {
      expect(step).not.toBe(expectedSourceRecipeSteps[index]);
      expect(step.getTitle()).toBe(expectedSourceRecipeSteps[index].getTitle());
    });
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

    expect(result.ingredients.get(ingredients[4])?.get('tsp')).toEqual({
      amount: 5,
      unit: 'tsp',
      categories: new Set(['Sponges']),
    });
    expect(result.ingredients.get(ingredients[1])?.get('g')).toEqual({
      amount: 60,
      unit: 'g',
      categories: new Set(['Sponges', 'Fillings']),
    });
    expect(result.recipeSteps).toEqual(recipe.getRecipeSteps().elements());
    expect(service.recipeGenerationResult()).toBe(result);
  });

  it('keeps ingredient totals separate by unit', () => {
    const recipe = new RecipeImpl();
    bakeryServiceMock.createRecipe.mockReturnValue(recipe);
    service.generateRecipe(cake);

    const firstStep = recipe.getRecipeSteps().elements()[0];
    const addedAmount = new IngredientAmountImpl();
    addedAmount.setIngredient(ingredients[0]);
    addedAmount.setAmount(2);
    addedAmount.setUnit('ml');
    firstStep.getIngredients().add(addedAmount);

    const result = service.updateRecipeGenerationResult(recipe);

    expect(result.ingredients.get(ingredients[0])?.get('g')?.amount).toBe(20);
    expect(result.ingredients.get(ingredients[0])?.get('ml')).toEqual({
      amount: 2,
      unit: 'ml',
      categories: new Set(['Sponges']),
    });
  });

  it('deletes every matching ingredient amount across steps but retains other units', () => {
    const recipe = new RecipeImpl();
    bakeryServiceMock.createRecipe.mockReturnValue(recipe);
    service.generateRecipe(cake);
    const [firstStep, secondStep, thirdStep] = recipe.getRecipeSteps().elements();

    for (const [step, amount, unit] of [
      [firstStep, 3, 'g'],
      [secondStep, 4, 'g'],
      [thirdStep, 5, 'ml'],
    ] as const) {
      const ingredientAmount = new IngredientAmountImpl();
      ingredientAmount.setIngredient(ingredients[4]);
      ingredientAmount.setAmount(amount);
      ingredientAmount.setUnit(unit);
      step.getIngredients().add(ingredientAmount);
    }

    service.deleteIngredient(ingredients[4], 'g');

    expect(
      firstStep
        .getIngredients()
        .elements()
        .some((amount) => amount.getIngredient() === ingredients[4]),
    ).toBe(false);
    expect(
      secondStep
        .getIngredients()
        .elements()
        .some((amount) => amount.getIngredient() === ingredients[4]),
    ).toBe(false);
    expect(
      thirdStep
        .getIngredients()
        .elements()
        .some((amount) => amount.getIngredient() === ingredients[4]),
    ).toBe(true);
    expect(
      service.recipeGenerationResult()?.ingredients.get(ingredients[4])?.get('ml')?.amount,
    ).toBe(5);
  });

  it('deletes one ingredient amount and refreshes the aggregate', () => {
    const recipe = new RecipeImpl();
    bakeryServiceMock.createRecipe.mockReturnValue(recipe);
    service.generateRecipe(cake);
    const recipeStep = recipe.getRecipeSteps().elements()[0];
    const ingredientAmount = recipeStep.getIngredients().elements()[0];
    const originalAmount = ingredientAmount.getAmount();
    const ingredient = ingredientAmount.getIngredient();
    const unit = ingredientAmount.getUnit();
    const previousTotal = service
      .recipeGenerationResult()
      ?.ingredients.get(ingredient)
      ?.get(unit)?.amount;

    service.deleteIngredientAmount(ingredientAmount, recipeStep);

    expect(bakeryServiceMock.removeIngredientAmountFromRecipeStep).toHaveBeenCalledWith(
      recipeStep,
      ingredientAmount,
    );
    expect(recipeStep.getIngredients().elements()).not.toContain(ingredientAmount);
    expect(previousTotal).toBeDefined();
    expect(service.recipeGenerationResult()?.ingredients.get(ingredient)?.get(unit)?.amount).toBe(
      previousTotal! - originalAmount,
    );
  });

  it('reorders recipe steps and preserves each step category', () => {
    const recipe = new RecipeImpl();
    bakeryServiceMock.createRecipe.mockReturnValue(recipe);
    service.generateRecipe(cake);
    const originalSteps = recipe.getRecipeSteps().elements();
    const originalCategories = service.recipeGenerationResult()!.recipeStepCategories;
    const reorderedSteps = [...originalSteps].reverse();

    service.reorderRecipeSteps(reorderedSteps);

    expect(recipe.getRecipeSteps().elements()).toEqual(reorderedSteps);
    expect(service.recipeGenerationResult()?.recipeSteps).toEqual(reorderedSteps);
    expect(service.recipeGenerationResult()?.recipeStepCategories).toEqual(
      [...originalCategories].reverse(),
    );
  });

  it('rejects an invalid recipe step order without modifying the recipe', () => {
    const recipe = new RecipeImpl();
    bakeryServiceMock.createRecipe.mockReturnValue(recipe);
    service.generateRecipe(cake);
    const originalSteps = recipe.getRecipeSteps().elements();

    expect(() => service.reorderRecipeSteps(originalSteps.slice(1))).toThrowError(
      'Reordered recipe steps must contain every current step exactly once.',
    );
    expect(recipe.getRecipeSteps().elements()).toEqual(originalSteps);
  });

  it('adds and removes recipe steps while keeping their categories aligned', () => {
    const recipe = new RecipeImpl();
    bakeryServiceMock.createRecipe.mockReturnValue(recipe);
    service.generateRecipe(cake);
    const originalSteps = recipe.getRecipeSteps().elements();
    const originalCategories = service.recipeGenerationResult()!.recipeStepCategories;

    service.addRecipeStep(recipe, 'General');

    const addedStep = recipe.getRecipeSteps().elements().at(-1)!;
    expect(addedStep.getTitle()).toBe('New step');
    expect(addedStep.getDescription()).toBe('');
    expect(addedStep.getDuration()).toBe(0);
    expect(service.recipeGenerationResult()?.recipeStepCategories).toEqual([
      ...originalCategories,
      'General',
    ]);

    service.removeRecipeStep(recipe, originalSteps[2]);

    expect(recipe.getRecipeSteps().elements()).not.toContain(originalSteps[2]);
    expect(service.recipeGenerationResult()?.recipeStepCategories).toEqual([
      ...originalCategories.slice(0, 2),
      ...originalCategories.slice(3),
      'General',
    ]);
    expect(service.recipeGenerationResult()?.recipeSteps).toEqual(
      recipe.getRecipeSteps().elements(),
    );
  });
});
