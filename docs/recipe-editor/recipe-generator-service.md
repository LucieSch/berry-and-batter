# Recipe Generation Service

`RecipeGeneratorService` creates the initial editable recipe from a configured
cake and keeps the editor's derived ingredient and step data synchronized as
the recipe changes. It uses `BakeryService` for model creation, copying,
linking, and recipe-step or ingredient operations.

For the component tree that consumes this service, see
[Recipe editor components](./components.md). For the broader service/model
boundary, see
[Frontend services and model representation](../model_representation/frontend-services.md).

## Generating a recipe

`generateRecipe(cake)` inspects every cake tier and its sponge, filling, cover,
and decoration products. It collects the recipes associated with those
products, then gathers their steps in this order: sponges, fillings, covers,
and decorations, with tiers visited in cake order within each category.

The service creates a new recipe named `<cake name> - Recipe`, with an empty
author, estimated time equal to the sum of all collected step durations, and
servings estimated as eight per cake tier. It copies each collected step with
`BakeryService.copyRecipeStep()` and adds those copies to the new recipe, then
links the recipe to the cake with `BakeryService.linkRecipeToProduct()`. The
new recipe is created through `BakeryService.createRecipe()`, so it is also
added to the bakery's recipe list. The original component recipes and their
steps are not reused as the generated recipe's editable steps.

The returned `RecipeGenerationResult` and the
`recipeGenerationResult` signal contain:

- `recipe`: the generated recipe model.
- `recipeSteps`: the recipe's step list.
- `recipeStepCategories`: the category corresponding to each step.
- `ingredients`: totals grouped by ingredient and then unit. Each total
  includes the summed amount and a set of categories in which that ingredient
  and unit occur.

Ingredient totals are calculated from the steps, so the same ingredient in
different units has a separate total for each unit.

## Keeping the result current

`updateRecipeGenerationResult(recipe, categories?)` rebuilds the result from
the recipe's current steps and ingredient amounts. If categories are supplied,
they are used for those steps. Otherwise, when refreshing the active recipe,
the existing category ordering is retained; for another recipe, categories
are derived by collecting the recipes associated with the first product linked
to that recipe. The service throws if the number of categories does not match
the number of recipe steps.

The editing operations use this refresh path:

- `deleteIngredient(ingredient, unit)` removes every matching ingredient
  amount from all current steps.
- `deleteIngredientAmount(ingredientAmount, recipeStep)` removes one amount
  from a specified step.
- `addRecipeStep(recipe, category)` creates a blank-description step titled
  "New step", adds it, and appends the provided category.
- `removeRecipeStep(recipe, recipeStep)` removes a step from the active recipe
  and removes the category at the same position.
- `reorderRecipeSteps(recipeSteps)` requires every current step exactly once,
  changes the model order, and moves each step's category with it.

Ingredient deletion and reordering throw if there is no active generated
result. Adding or removing a step also throws if the passed recipe is not the
active recipe. Reordering throws if its list does not contain every current
step exactly once. Removing a step that is not in the active result does
nothing.

Other direct edits, such as changing a step's title or amount through the
views, are applied by `BakeryService`; `RecipeEditor` then calls
`updateRecipeGenerationResult()` to refresh the derived data.

## Related model types

The result and aggregation types are defined in
`src/app/models/recipe-generation.ts`. `RecipeCategory` includes `Sponges`,
`Fillings`, `Covers`, `Decorations`, and `General`. `General` is used when the
editor adds a step without associating it with one of the cake component
categories.
