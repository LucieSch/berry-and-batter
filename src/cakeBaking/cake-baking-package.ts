
import { EClass } from '@tripsnek/tmf';
import { EEnum } from '@tripsnek/tmf';
import { PackageRegistry } from './package-registry.js';
import { EPackageImpl } from '@tripsnek/tmf';
import { EAttribute } from '@tripsnek/tmf';
import { EFactory } from '@tripsnek/tmf';
import { EReference } from '@tripsnek/tmf';
import { EOperation } from '@tripsnek/tmf';
export class CakeBakingPackage extends EPackageImpl {
  public static BAKERY = 0;
  public static BAKERY_FEATURE_COUNT = 2;
  public static BAKERY__RECIPE = 0;
  public static BAKERY__PRODUCT = 1;
  public static PRODUCT = 1;
  public static PRODUCT_FEATURE_COUNT = 3;
  public static PRODUCT__PRODUCED_BY = 0;
  public static PRODUCT__NAME = 1;
  public static PRODUCT__DESCRIPTION = 2;
  public static CAKE = 2;
  public static CAKE_FEATURE_COUNT = 4;
  public static CAKE__CAKETIERS = 3;
  public static CAKE_TIER = 3;
  public static CAKE_TIER_FEATURE_COUNT = 7;
  public static CAKE_TIER__SPONGE = 3;
  public static CAKE_TIER__FILLING = 4;
  public static CAKE_TIER__COVER = 5;
  public static CAKE_TIER__DECORATION = 6;
  public static FILLING = 4;
  public static FILLING_FEATURE_COUNT = 3;
  public static COVER = 5;
  public static COVER_FEATURE_COUNT = 3;
  public static DECORATION = 6;
  public static DECORATION_FEATURE_COUNT = 3;
  public static SPONGE = 7;
  public static SPONGE_FEATURE_COUNT = 4;
  public static SPONGE__DIAMETER = 3;
  public static RECIPE_STEP = 8;
  public static RECIPE_STEP_FEATURE_COUNT = 4;
  public static RECIPE_STEP__INGREDIENTS = 0;
  public static RECIPE_STEP__DESCRIPTION = 1;
  public static RECIPE_STEP__DURATION = 2;
  public static RECIPE_STEP__TITLE = 3;
  public static INGREDIENT_AMOUNT = 9;
  public static INGREDIENT_AMOUNT_FEATURE_COUNT = 3;
  public static INGREDIENT_AMOUNT__AMOUNT = 0;
  public static INGREDIENT_AMOUNT__UNIT = 1;
  public static INGREDIENT_AMOUNT__INGREDIENT = 2;
  public static INGREDIENT = 10;
  public static INGREDIENT_FEATURE_COUNT = 3;
  public static RECIPE = 11;
  public static RECIPE_FEATURE_COUNT = 7;
  public static RECIPE__USES = 0;
  public static RECIPE__RECIPE_STEPS = 1;
  public static RECIPE__PRODUCES = 2;
  public static RECIPE__NAME = 3;
  public static RECIPE__AUTHOR = 4;
  public static RECIPE__ESTIMATED_TIME = 5;
  public static RECIPE__SERVING = 6;

  /** Singleton */
  public static _eINSTANCE: CakeBakingPackage = CakeBakingPackage.init();

  //if the singleton is initialized
  private static isInited = false;

  static eNS_URI =
    'http://www.example.org/cakeBaking';
  static eNAME = 'cakeBaking';
  static eNS_PREFIX = 'cakeBaking';

  /** Provides static access to EClass and EStructuralFeature instances */
  public static Literals = class {
    static BAKERY: EClass = CakeBakingPackage._eINSTANCE.getBakery();
    static BAKERY__RECIPE: EReference =
      CakeBakingPackage._eINSTANCE.getBakery_Recipe();
    static BAKERY__PRODUCT: EReference =
      CakeBakingPackage._eINSTANCE.getBakery_Product();
    static PRODUCT: EClass = CakeBakingPackage._eINSTANCE.getProduct();
    static PRODUCT__PRODUCED_BY: EReference =
      CakeBakingPackage._eINSTANCE.getProduct_ProducedBy();
    static PRODUCT__NAME: EAttribute =
      CakeBakingPackage._eINSTANCE.getProduct_Name();
    static PRODUCT__DESCRIPTION: EAttribute =
      CakeBakingPackage._eINSTANCE.getProduct_Description();
    static CAKE: EClass = CakeBakingPackage._eINSTANCE.getCake();
    static CAKE__CAKETIERS: EReference =
      CakeBakingPackage._eINSTANCE.getCake_Caketiers();
    static CAKE_TIER: EClass = CakeBakingPackage._eINSTANCE.getCakeTier();
    static CAKE_TIER__SPONGE: EReference =
      CakeBakingPackage._eINSTANCE.getCakeTier_Sponge();
    static CAKE_TIER__FILLING: EReference =
      CakeBakingPackage._eINSTANCE.getCakeTier_Filling();
    static CAKE_TIER__COVER: EReference =
      CakeBakingPackage._eINSTANCE.getCakeTier_Cover();
    static CAKE_TIER__DECORATION: EReference =
      CakeBakingPackage._eINSTANCE.getCakeTier_Decoration();
    static FILLING: EClass = CakeBakingPackage._eINSTANCE.getFilling();
    static COVER: EClass = CakeBakingPackage._eINSTANCE.getCover();
    static DECORATION: EClass = CakeBakingPackage._eINSTANCE.getDecoration();
    static SPONGE: EClass = CakeBakingPackage._eINSTANCE.getSponge();
    static SPONGE__DIAMETER: EAttribute =
      CakeBakingPackage._eINSTANCE.getSponge_Diameter();
    static RECIPE_STEP: EClass = CakeBakingPackage._eINSTANCE.getRecipeStep();
    static RECIPE_STEP__INGREDIENTS: EReference =
      CakeBakingPackage._eINSTANCE.getRecipeStep_Ingredients();
    static RECIPE_STEP__DESCRIPTION: EAttribute =
      CakeBakingPackage._eINSTANCE.getRecipeStep_Description();
    static RECIPE_STEP__DURATION: EAttribute =
      CakeBakingPackage._eINSTANCE.getRecipeStep_Duration();
    static RECIPE_STEP__TITLE: EAttribute =
      CakeBakingPackage._eINSTANCE.getRecipeStep_Title();
    static INGREDIENT_AMOUNT: EClass = CakeBakingPackage._eINSTANCE.getIngredientAmount();
    static INGREDIENT_AMOUNT__AMOUNT: EAttribute =
      CakeBakingPackage._eINSTANCE.getIngredientAmount_Amount();
    static INGREDIENT_AMOUNT__UNIT: EAttribute =
      CakeBakingPackage._eINSTANCE.getIngredientAmount_Unit();
    static INGREDIENT_AMOUNT__INGREDIENT: EReference =
      CakeBakingPackage._eINSTANCE.getIngredientAmount_Ingredient();
    static INGREDIENT: EClass = CakeBakingPackage._eINSTANCE.getIngredient();
    static RECIPE: EClass = CakeBakingPackage._eINSTANCE.getRecipe();
    static RECIPE__USES: EReference =
      CakeBakingPackage._eINSTANCE.getRecipe_Uses();
    static RECIPE__RECIPE_STEPS: EReference =
      CakeBakingPackage._eINSTANCE.getRecipe_RecipeSteps();
    static RECIPE__PRODUCES: EReference =
      CakeBakingPackage._eINSTANCE.getRecipe_Produces();
    static RECIPE__NAME: EAttribute =
      CakeBakingPackage._eINSTANCE.getRecipe_Name();
    static RECIPE__AUTHOR: EAttribute =
      CakeBakingPackage._eINSTANCE.getRecipe_Author();
    static RECIPE__ESTIMATED_TIME: EAttribute =
      CakeBakingPackage._eINSTANCE.getRecipe_EstimatedTime();
    static RECIPE__SERVING: EAttribute =
      CakeBakingPackage._eINSTANCE.getRecipe_Serving();
  };

  //flags that keep track of whether package is initialized
  private isCreated = false;
  private isInitialized = false;

  private bakeryEClass!: EClass;
  private productEClass!: EClass;
  private cakeEClass!: EClass;
  private cakeTierEClass!: EClass;
  private fillingEClass!: EClass;
  private coverEClass!: EClass;
  private decorationEClass!: EClass;
  private spongeEClass!: EClass;
  private recipeStepEClass!: EClass;
  private ingredientAmountEClass!: EClass;
  private ingredientEClass!: EClass;
  private recipeEClass!: EClass;

  //causes EPackage.Registry registration event
  //hard-coded URI, since referring to the static eNS_URI field in constructor can cause issues
  constructor() {
    super(
      'cakeBaking',
      'http://www.example.org/cakeBaking',
      'cakeBaking'
    );
  }

  /**
   * Invoked once. Initializes the Singleton.
   *
   * NOTE: Lots of differences here with the EMF version, which interacts with the package Registry,
   * other packages from the same model to register interdependencies, and freezes the package meta-data.
   */
  private static init(): CakeBakingPackage {
    if (CakeBakingPackage.isInited) return this._eINSTANCE;
    // Obtain or create and register package
    const theCakeBakingPackage = new CakeBakingPackage();
    //this is necessary specifically for EcorePackage generation, which needs to refer to itself
    this._eINSTANCE = theCakeBakingPackage;
    CakeBakingPackage.isInited = true;
    

    // Create package meta-data objects
    theCakeBakingPackage.createPackageContents();

    // Initialize created meta-data
    // theCakeBakingPackage.initializePackageContents();
    return this._eINSTANCE;
  }

  static get eINSTANCE(): CakeBakingPackage{
    this.ensureInitialized();
    return this._eINSTANCE;
  }  

  /**
   * Ensures this package and it's depdendencies are fully initialized and registered with TJson
   */
  private static ensureInitialized(): void {
    const packageName = 'cakeBaking';

    if (PackageRegistry.isInitialized(packageName)) {
      return;
    }

    // Initialize this package's contents
    const pkg = this._eINSTANCE;
    pkg.initializePackageContents();

    // Mark as initialized first to prevent cycles
    PackageRegistry.markInitialized(packageName);

    // Register with TJson
    PackageRegistry.registerWithTJson(packageName, pkg);
  }

  /**
   * Called by the factory to register itself with this package
   */
  static registerFactory(factory: EFactory): void {
    this._eINSTANCE.setEFactoryInstance(factory);
  }  

  //this used to be direct lazy retrieval of the
  //factory instance from the corresponding .ts factory file, but
  //that was eliminated to avoid circular imports
  public override getEFactoryInstance(): EFactory {
    if (!this._eFactoryInstance) {
      // Try to get factory from registry
      const factory = PackageRegistry.getFactory('cakeBaking');
      if (factory) {
        this.setEFactoryInstance(factory);
      }
    }  
    return this._eFactoryInstance;
  }

  /**
   * This will be invoked by the Factory when it is initialized, any invocations
   * afterwards will have no effect.
   */
  public override setEFactoryInstance(factoryInst: EFactory): void {
    if (!this._eFactoryInstance) this._eFactoryInstance = factoryInst;
  }

  public getBakery(): EClass {
    return this.bakeryEClass;
  }
  public getBakery_Recipe(): EReference {
    return <EReference>this.bakeryEClass.getEStructuralFeatures().get(0);
  }
  public getBakery_Product(): EReference {
    return <EReference>this.bakeryEClass.getEStructuralFeatures().get(1);
  }
  public getProduct(): EClass {
    return this.productEClass;
  }
  public getProduct_ProducedBy(): EReference {
    return <EReference>this.productEClass.getEStructuralFeatures().get(0);
  }
  public getProduct_Name(): EAttribute {
    return <EAttribute>this.productEClass.getEStructuralFeatures().get(1);
  }
  public getProduct_Description(): EAttribute {
    return <EAttribute>this.productEClass.getEStructuralFeatures().get(2);
  }
  public getCake(): EClass {
    return this.cakeEClass;
  }
  public getCake_Caketiers(): EReference {
    return <EReference>this.cakeEClass.getEStructuralFeatures().get(0);
  }
  public getCakeTier(): EClass {
    return this.cakeTierEClass;
  }
  public getCakeTier_Sponge(): EReference {
    return <EReference>this.cakeTierEClass.getEStructuralFeatures().get(0);
  }
  public getCakeTier_Filling(): EReference {
    return <EReference>this.cakeTierEClass.getEStructuralFeatures().get(1);
  }
  public getCakeTier_Cover(): EReference {
    return <EReference>this.cakeTierEClass.getEStructuralFeatures().get(2);
  }
  public getCakeTier_Decoration(): EReference {
    return <EReference>this.cakeTierEClass.getEStructuralFeatures().get(3);
  }
  public getFilling(): EClass {
    return this.fillingEClass;
  }
  public getCover(): EClass {
    return this.coverEClass;
  }
  public getDecoration(): EClass {
    return this.decorationEClass;
  }
  public getSponge(): EClass {
    return this.spongeEClass;
  }
  public getSponge_Diameter(): EAttribute {
    return <EAttribute>this.spongeEClass.getEStructuralFeatures().get(0);
  }
  public getRecipeStep(): EClass {
    return this.recipeStepEClass;
  }
  public getRecipeStep_Ingredients(): EReference {
    return <EReference>this.recipeStepEClass.getEStructuralFeatures().get(0);
  }
  public getRecipeStep_Description(): EAttribute {
    return <EAttribute>this.recipeStepEClass.getEStructuralFeatures().get(1);
  }
  public getRecipeStep_Duration(): EAttribute {
    return <EAttribute>this.recipeStepEClass.getEStructuralFeatures().get(2);
  }
  public getRecipeStep_Title(): EAttribute {
    return <EAttribute>this.recipeStepEClass.getEStructuralFeatures().get(3);
  }
  public getIngredientAmount(): EClass {
    return this.ingredientAmountEClass;
  }
  public getIngredientAmount_Amount(): EAttribute {
    return <EAttribute>this.ingredientAmountEClass.getEStructuralFeatures().get(0);
  }
  public getIngredientAmount_Unit(): EAttribute {
    return <EAttribute>this.ingredientAmountEClass.getEStructuralFeatures().get(1);
  }
  public getIngredientAmount_Ingredient(): EReference {
    return <EReference>this.ingredientAmountEClass.getEStructuralFeatures().get(2);
  }
  public getIngredient(): EClass {
    return this.ingredientEClass;
  }
  public getRecipe(): EClass {
    return this.recipeEClass;
  }
  public getRecipe_Uses(): EReference {
    return <EReference>this.recipeEClass.getEStructuralFeatures().get(0);
  }
  public getRecipe_RecipeSteps(): EReference {
    return <EReference>this.recipeEClass.getEStructuralFeatures().get(1);
  }
  public getRecipe_Produces(): EReference {
    return <EReference>this.recipeEClass.getEStructuralFeatures().get(2);
  }
  public getRecipe_Name(): EAttribute {
    return <EAttribute>this.recipeEClass.getEStructuralFeatures().get(3);
  }
  public getRecipe_Author(): EAttribute {
    return <EAttribute>this.recipeEClass.getEStructuralFeatures().get(4);
  }
  public getRecipe_EstimatedTime(): EAttribute {
    return <EAttribute>this.recipeEClass.getEStructuralFeatures().get(5);
  }
  public getRecipe_Serving(): EAttribute {
    return <EAttribute>this.recipeEClass.getEStructuralFeatures().get(6);
  }

  public createPackageContents(): void {
    if (this.isCreated) return;
    this.isCreated = true;
    this.bakeryEClass = this.createEClass(CakeBakingPackage.BAKERY);
    this.createEReference(
      this.bakeryEClass,
      CakeBakingPackage.BAKERY__RECIPE
    );
    this.createEReference(
      this.bakeryEClass,
      CakeBakingPackage.BAKERY__PRODUCT
    );
    this.productEClass = this.createEClass(CakeBakingPackage.PRODUCT);
    this.createEReference(
      this.productEClass,
      CakeBakingPackage.PRODUCT__PRODUCED_BY
    );
    this.createEAttribute(
      this.productEClass,
      CakeBakingPackage.PRODUCT__NAME
    );
    this.createEAttribute(
      this.productEClass,
      CakeBakingPackage.PRODUCT__DESCRIPTION
    );
    this.cakeEClass = this.createEClass(CakeBakingPackage.CAKE);
    this.createEReference(
      this.cakeEClass,
      CakeBakingPackage.CAKE__CAKETIERS
    );
    this.cakeTierEClass = this.createEClass(CakeBakingPackage.CAKE_TIER);
    this.createEReference(
      this.cakeTierEClass,
      CakeBakingPackage.CAKE_TIER__SPONGE
    );
    this.createEReference(
      this.cakeTierEClass,
      CakeBakingPackage.CAKE_TIER__FILLING
    );
    this.createEReference(
      this.cakeTierEClass,
      CakeBakingPackage.CAKE_TIER__COVER
    );
    this.createEReference(
      this.cakeTierEClass,
      CakeBakingPackage.CAKE_TIER__DECORATION
    );
    this.fillingEClass = this.createEClass(CakeBakingPackage.FILLING);
    this.coverEClass = this.createEClass(CakeBakingPackage.COVER);
    this.decorationEClass = this.createEClass(CakeBakingPackage.DECORATION);
    this.spongeEClass = this.createEClass(CakeBakingPackage.SPONGE);
    this.createEAttribute(
      this.spongeEClass,
      CakeBakingPackage.SPONGE__DIAMETER
    );
    this.recipeStepEClass = this.createEClass(CakeBakingPackage.RECIPE_STEP);
    this.createEReference(
      this.recipeStepEClass,
      CakeBakingPackage.RECIPE_STEP__INGREDIENTS
    );
    this.createEAttribute(
      this.recipeStepEClass,
      CakeBakingPackage.RECIPE_STEP__DESCRIPTION
    );
    this.createEAttribute(
      this.recipeStepEClass,
      CakeBakingPackage.RECIPE_STEP__DURATION
    );
    this.createEAttribute(
      this.recipeStepEClass,
      CakeBakingPackage.RECIPE_STEP__TITLE
    );
    this.ingredientAmountEClass = this.createEClass(CakeBakingPackage.INGREDIENT_AMOUNT);
    this.createEAttribute(
      this.ingredientAmountEClass,
      CakeBakingPackage.INGREDIENT_AMOUNT__AMOUNT
    );
    this.createEAttribute(
      this.ingredientAmountEClass,
      CakeBakingPackage.INGREDIENT_AMOUNT__UNIT
    );
    this.createEReference(
      this.ingredientAmountEClass,
      CakeBakingPackage.INGREDIENT_AMOUNT__INGREDIENT
    );
    this.ingredientEClass = this.createEClass(CakeBakingPackage.INGREDIENT);
    this.recipeEClass = this.createEClass(CakeBakingPackage.RECIPE);
    this.createEReference(
      this.recipeEClass,
      CakeBakingPackage.RECIPE__USES
    );
    this.createEReference(
      this.recipeEClass,
      CakeBakingPackage.RECIPE__RECIPE_STEPS
    );
    this.createEReference(
      this.recipeEClass,
      CakeBakingPackage.RECIPE__PRODUCES
    );
    this.createEAttribute(
      this.recipeEClass,
      CakeBakingPackage.RECIPE__NAME
    );
    this.createEAttribute(
      this.recipeEClass,
      CakeBakingPackage.RECIPE__AUTHOR
    );
    this.createEAttribute(
      this.recipeEClass,
      CakeBakingPackage.RECIPE__ESTIMATED_TIME
    );
    this.createEAttribute(
      this.recipeEClass,
      CakeBakingPackage.RECIPE__SERVING
    );
  }

  public initializePackageContents(): void {
    if (this.isInitialized) return;
    this.isInitialized = true;

    //reusable handle for eoperations, used for adding parameters
    let op: EOperation;
    this.initEClass(
      this.bakeryEClass,
      'Bakery',
      false,
      false,
      true
    );
    this.initEReference(
      this.getBakery_Recipe(),
      this.getRecipe(),
      undefined,
      'recipe',
      '',
      0,
      -1,
      '',
      false,
      false,
      true,
      true,
      false,
      true,
      false,
      false,
      false
    );
    this.initEReference(
      this.getBakery_Product(),
      this.getProduct(),
      undefined,
      'product',
      '',
      0,
      -1,
      '',
      false,
      false,
      true,
      true,
      false,
      true,
      false,
      false,
      false
    );
    this.initEClass(
      this.productEClass,
      'Product',
      true,
      false,
      true
    );
    this.initEReference(
      this.getProduct_ProducedBy(),
      this.getRecipe(),
      this.getRecipe_Produces(),
      'producedBy',
      '',
      0,
      -1,
      '',
      false,
      false,
      true,
      false,
      false,
      true,
      false,
      false,
      false
    );
    this.initEAttribute(
      this.getProduct_Name(),
      this.getEcorePackage().getEString(),
      'name',
      '',
      0,
      1,
      '',
      false,
      false,
      true,
      true,
      false,
      false,
      false,
      false
    );
    this.initEAttribute(
      this.getProduct_Description(),
      this.getEcorePackage().getEString(),
      'description',
      '',
      0,
      1,
      '',
      false,
      false,
      true,
      true,
      false,
      false,
      false,
      false
    );
    this.cakeEClass.getESuperTypes().add(this.getProduct());
    this.initEClass(
      this.cakeEClass,
      'Cake',
      false,
      false,
      true
    );
    this.initEReference(
      this.getCake_Caketiers(),
      this.getCakeTier(),
      undefined,
      'caketiers',
      '',
      0,
      -1,
      '',
      false,
      false,
      true,
      true,
      false,
      true,
      false,
      false,
      false
    );
    this.cakeTierEClass.getESuperTypes().add(this.getProduct());
    this.initEClass(
      this.cakeTierEClass,
      'CakeTier',
      false,
      false,
      true
    );
    this.initEReference(
      this.getCakeTier_Sponge(),
      this.getSponge(),
      undefined,
      'sponge',
      '',
      0,
      -1,
      '',
      false,
      false,
      true,
      true,
      false,
      true,
      false,
      false,
      false
    );
    this.initEReference(
      this.getCakeTier_Filling(),
      this.getFilling(),
      undefined,
      'filling',
      '',
      0,
      -1,
      '',
      false,
      false,
      true,
      true,
      false,
      true,
      false,
      false,
      false
    );
    this.initEReference(
      this.getCakeTier_Cover(),
      this.getCover(),
      undefined,
      'cover',
      '',
      0,
      1,
      '',
      false,
      false,
      true,
      true,
      false,
      true,
      false,
      false,
      false
    );
    this.initEReference(
      this.getCakeTier_Decoration(),
      this.getDecoration(),
      undefined,
      'decoration',
      '',
      0,
      -1,
      '',
      false,
      false,
      true,
      true,
      false,
      true,
      false,
      false,
      false
    );
    this.fillingEClass.getESuperTypes().add(this.getProduct());
    this.initEClass(
      this.fillingEClass,
      'Filling',
      false,
      false,
      true
    );
    this.coverEClass.getESuperTypes().add(this.getProduct());
    this.initEClass(
      this.coverEClass,
      'Cover',
      false,
      false,
      true
    );
    this.decorationEClass.getESuperTypes().add(this.getProduct());
    this.initEClass(
      this.decorationEClass,
      'Decoration',
      false,
      false,
      true
    );
    this.spongeEClass.getESuperTypes().add(this.getProduct());
    this.initEClass(
      this.spongeEClass,
      'Sponge',
      false,
      false,
      true
    );
    this.initEAttribute(
      this.getSponge_Diameter(),
      this.getEcorePackage().getEDouble(),
      'diameter',
      '',
      0,
      1,
      '',
      false,
      false,
      true,
      true,
      false,
      false,
      false,
      false
    );
    this.initEClass(
      this.recipeStepEClass,
      'RecipeStep',
      false,
      false,
      true
    );
    this.initEReference(
      this.getRecipeStep_Ingredients(),
      this.getIngredientAmount(),
      undefined,
      'ingredients',
      '',
      0,
      -1,
      '',
      false,
      false,
      true,
      true,
      false,
      true,
      false,
      false,
      false
    );
    this.initEAttribute(
      this.getRecipeStep_Description(),
      this.getEcorePackage().getEString(),
      'description',
      '',
      0,
      1,
      '',
      false,
      false,
      true,
      true,
      false,
      false,
      false,
      false
    );
    this.initEAttribute(
      this.getRecipeStep_Duration(),
      this.getEcorePackage().getEInt(),
      'duration',
      '',
      0,
      1,
      '',
      false,
      false,
      true,
      true,
      false,
      false,
      false,
      false
    );
    this.initEAttribute(
      this.getRecipeStep_Title(),
      this.getEcorePackage().getEString(),
      'title',
      '',
      0,
      1,
      '',
      false,
      false,
      true,
      true,
      false,
      false,
      false,
      false
    );
    this.initEClass(
      this.ingredientAmountEClass,
      'IngredientAmount',
      false,
      false,
      true
    );
    this.initEAttribute(
      this.getIngredientAmount_Amount(),
      this.getEcorePackage().getEFloat(),
      'amount',
      '',
      0,
      1,
      '',
      false,
      false,
      true,
      true,
      false,
      false,
      false,
      false
    );
    this.initEAttribute(
      this.getIngredientAmount_Unit(),
      this.getEcorePackage().getEString(),
      'unit',
      '',
      0,
      1,
      '',
      false,
      false,
      true,
      true,
      false,
      false,
      false,
      false
    );
    this.initEReference(
      this.getIngredientAmount_Ingredient(),
      this.getProduct(),
      undefined,
      'ingredient',
      '',
      0,
      1,
      '',
      false,
      false,
      true,
      false,
      false,
      true,
      false,
      false,
      false
    );
    this.ingredientEClass.getESuperTypes().add(this.getProduct());
    this.initEClass(
      this.ingredientEClass,
      'Ingredient',
      false,
      false,
      true
    );
    this.initEClass(
      this.recipeEClass,
      'Recipe',
      false,
      false,
      true
    );
    this.initEReference(
      this.getRecipe_Uses(),
      this.getIngredientAmount(),
      undefined,
      'uses',
      '',
      0,
      -1,
      '',
      false,
      false,
      true,
      false,
      false,
      true,
      false,
      false,
      false
    );
    this.initEReference(
      this.getRecipe_RecipeSteps(),
      this.getRecipeStep(),
      undefined,
      'recipeSteps',
      '',
      0,
      -1,
      '',
      false,
      false,
      true,
      true,
      false,
      true,
      false,
      false,
      false
    );
    this.initEReference(
      this.getRecipe_Produces(),
      this.getProduct(),
      this.getProduct_ProducedBy(),
      'produces',
      '',
      0,
      -1,
      '',
      false,
      false,
      true,
      false,
      false,
      true,
      false,
      false,
      false
    );
    this.initEAttribute(
      this.getRecipe_Name(),
      this.getEcorePackage().getEString(),
      'name',
      '',
      0,
      1,
      '',
      false,
      false,
      true,
      true,
      false,
      false,
      false,
      false
    );
    this.initEAttribute(
      this.getRecipe_Author(),
      this.getEcorePackage().getEString(),
      'author',
      '',
      0,
      1,
      '',
      false,
      false,
      true,
      true,
      false,
      false,
      false,
      false
    );
    this.initEAttribute(
      this.getRecipe_EstimatedTime(),
      this.getEcorePackage().getEInt(),
      'estimatedTime',
      '',
      0,
      1,
      '',
      false,
      false,
      true,
      true,
      false,
      false,
      false,
      false
    );
    this.initEAttribute(
      this.getRecipe_Serving(),
      this.getEcorePackage().getEInt(),
      'serving',
      '',
      0,
      1,
      '',
      false,
      false,
      true,
      true,
      false,
      false,
      false,
      false
    );
  }
}
