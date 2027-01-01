# Recipe Editor Components

The recipe editor is a standalone Angular component tree rendered at the
`/recipe-editor` route. It edits the recipe generated from the current cake.
`CakeEditor` calls `RecipeGeneratorService.generateRecipe()` and navigates to
the route when the user requests recipe generation.

For the recipe creation and update behavior behind these components, see
[Recipe generation service](./recipe-generator-service.md). For the model
services used by the editor, see
[Frontend services and model representation](../model_representation/frontend-services.md).

## Component tree

```text
RecipeEditor
├── RecipeOverview
├── IngredientsView
│   └── IngredientDialog (opened as a dialog)
└── PreparationPlanView
    └── RecipeStepView
```

## Component responsibilities

### `RecipeEditor`

[`RecipeEditor`](../../src/app/components/recipe-editor/recipe-editor/recipe-editor.ts)
is the page-level component. It reads the recipe, steps, and aggregated
ingredients from `RecipeGeneratorService.recipeGenerationResult`, then passes
them to the child views. It handles child events by delegating edits to
`RecipeGeneratorService`, including adding and removing steps, reordering
steps, and deleting ingredients.

The page also renders `RecipeOverview`, `IngredientsView`, and
`PreparationPlanView` as well as "Back to designer" and "Start Baking Simulation"
buttons.

### `RecipeOverview`

[`RecipeOverview`](../../src/app/components/recipe-editor/recipe-overview/recipe-overview.ts)
displays the recipe name, estimated time, tier count, and servings. The name
input updates the recipe through `BakeryService.updateRecipe()`. Tier count is
read from the cake linked to the recipe; servings and estimated time are read
from the recipe model.

### `IngredientsView` and `IngredientDialog`

[`IngredientsView`](../../src/app/components/recipe-editor/ingredients-view/ingredients-view.ts)
displays the aggregated ingredient totals, grouped by ingredient and unit,
with the categories in which each ingredient is used. Deleting a displayed
ingredient/unit pair emits an event to the page, which delegates deletion to
`RecipeGeneratorService`. The add button opens `IngredientDialog`.

[`IngredientDialog`](../../src/app/components/recipe-editor/ingredient-dialog/ingredient-dialog.ts)
offers ingredients from `BakeryService` and steps from the current generated
recipe. On submission it creates an `IngredientAmount`, adds it to the
selected step through `BakeryService`, refreshes the generated result, and
closes the dialog. Its form requires an ingredient, amount, unit, and recipe
step, and applies a minimum amount of zero.

### `PreparationPlanView` and `RecipeStepView`

[`PreparationPlanView`](../../src/app/components/recipe-editor/preparation-plan-view/preparation-plan-view.ts)
lists the recipe steps, supports drag-and-drop reordering, and emits events for
step changes, additions, and removals. It also forwards ingredient-amount
deletions from each step.

[`RecipeStepView`](../../src/app/components/recipe-editor/preparation-plan-view/recipe-step-view/recipe-step-view.ts)
displays and edits a step's title, description, duration, and ingredient
amounts. It emits change and delete events rather than managing the recipe
result itself. Negative duration and amount input is changed to zero before it
is sent to `BakeryService`.

## Editing flow

The child views emit user actions to `RecipeEditor`. Model changes are made
through `BakeryService` or `RecipeGeneratorService`; the generation service
then refreshes the aggregated result consumed by the page. Ingredient
aggregation and step-category behavior are described in
[Recipe generation service](./recipe-generator-service.md).
