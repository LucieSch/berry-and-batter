import { EObject } from '@tripsnek/tmf';
import { EClass } from '@tripsnek/tmf';
import { EFactory } from '@tripsnek/tmf';
import { CakeBakingPackage } from './cake-baking-package.js';

import { Recipe } from './api/recipe.js';
import { RecipeImpl } from './impl/recipe-impl.js';
import { Ingredient } from './api/ingredient.js';
import { IngredientImpl } from './impl/ingredient-impl.js';
import { IngredientAmount } from './api/ingredient-amount.js';
import { IngredientAmountImpl } from './impl/ingredient-amount-impl.js';
import { RecipeStep } from './api/recipe-step.js';
import { RecipeStepImpl } from './impl/recipe-step-impl.js';
import { Sponge } from './api/sponge.js';
import { SpongeImpl } from './impl/sponge-impl.js';
import { Decoration } from './api/decoration.js';
import { DecorationImpl } from './impl/decoration-impl.js';
import { Cover } from './api/cover.js';
import { CoverImpl } from './impl/cover-impl.js';
import { Filling } from './api/filling.js';
import { FillingImpl } from './impl/filling-impl.js';
import { CakeTier } from './api/cake-tier.js';
import { CakeTierImpl } from './impl/cake-tier-impl.js';
import { Cake } from './api/cake.js';
import { CakeImpl } from './impl/cake-impl.js';
import { Bakery } from './api/bakery.js';
import { BakeryImpl } from './impl/bakery-impl.js';
import { PackageRegistry } from './package-registry.js';

export class CakeBakingFactory implements EFactory {
  /* Singleton */
  public static _eINSTANCE: CakeBakingFactory = CakeBakingFactory.init();
  public static init(): CakeBakingFactory {
    if (!CakeBakingFactory._eINSTANCE) {
      CakeBakingFactory._eINSTANCE = new CakeBakingFactory();
    }

    return CakeBakingFactory._eINSTANCE;
  }
  
  static get eINSTANCE(): CakeBakingFactory {
    CakeBakingPackage.eINSTANCE; // Ensure package is initialized
    CakeBakingPackage.registerFactory(this._eINSTANCE); // Register this factory with the package
    return this._eINSTANCE;
  }
  

  public create(eClass: EClass): EObject {
    switch (eClass.getClassifierId()) {
      case CakeBakingPackage.RECIPE:
        return this.createRecipe();
      case CakeBakingPackage.INGREDIENT:
        return this.createIngredient();
      case CakeBakingPackage.INGREDIENT_AMOUNT:
        return this.createIngredientAmount();
      case CakeBakingPackage.RECIPE_STEP:
        return this.createRecipeStep();
      case CakeBakingPackage.SPONGE:
        return this.createSponge();
      case CakeBakingPackage.DECORATION:
        return this.createDecoration();
      case CakeBakingPackage.COVER:
        return this.createCover();
      case CakeBakingPackage.FILLING:
        return this.createFilling();
      case CakeBakingPackage.CAKE_TIER:
        return this.createCakeTier();
      case CakeBakingPackage.CAKE:
        return this.createCake();
      case CakeBakingPackage.BAKERY:
        return this.createBakery();
      default:
        throw new Error(
          "The class '" + eClass.getName() + "' is not a valid classifier"
        );
    }
  }

  public createRecipe(): Recipe {
    return new RecipeImpl();
  }
  public createIngredient(): Ingredient {
    return new IngredientImpl();
  }
  public createIngredientAmount(): IngredientAmount {
    return new IngredientAmountImpl();
  }
  public createRecipeStep(): RecipeStep {
    return new RecipeStepImpl();
  }
  public createSponge(): Sponge {
    return new SpongeImpl();
  }
  public createDecoration(): Decoration {
    return new DecorationImpl();
  }
  public createCover(): Cover {
    return new CoverImpl();
  }
  public createFilling(): Filling {
    return new FillingImpl();
  }
  public createCakeTier(): CakeTier {
    return new CakeTierImpl();
  }
  public createCake(): Cake {
    return new CakeImpl();
  }
  public createBakery(): Bakery {
    return new BakeryImpl();
  }
}


// Register this factory class with the package registry
PackageRegistry.registerFactoryClass('cakeBaking', () => CakeBakingFactory);
