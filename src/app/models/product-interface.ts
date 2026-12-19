export interface ProductDefinition {
  id: string;
  name: string;
  description: string;
  recipeId: string;
}

export interface SpongeDefinition extends ProductDefinition {
  diameter: number;
}

export interface FillingDefinition extends ProductDefinition {}

export interface CoverDefinition extends ProductDefinition {}

export interface DecorationDefinition extends ProductDefinition {}

export interface IngredientDefinition extends ProductDefinition {}
