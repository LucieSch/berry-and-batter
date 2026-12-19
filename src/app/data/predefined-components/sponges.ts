import { SpongeDefinition } from '../../models/product-interface';

export const SPONGES: SpongeDefinition[] = [
  {
    id: 'vanilla-sponge',
    name: 'Classic Vanilla Sponge',
    description:
      'A light and fluffy vanilla sponge with a soft texture. A versatile base for fruit, chocolate and cream cakes.',
    recipeId: 'vanilla-sponge-recipe',
    diameter: 20,
  },
  {
    id: 'chocolate-sponge',
    name: 'Chocolate Sponge',
    description:
      'A moist and fluffy chocolate sponge with a rich cocoa flavour. Perfect for chocolate-based cakes.',
    recipeId: 'chocolate-sponge-recipe',
    diameter: 20,
  },
  {
    id: 'lemon-sponge',
    name: 'Lemon Sponge',
    description:
      'A soft and refreshing sponge with fresh lemon zest and juice. Ideal for light summer cakes.',
    recipeId: 'lemon-sponge-recipe',
    diameter: 20,
  },
  {
    id: 'almond-sponge',
    name: 'Almond Sponge',
    description: 'A delicate sponge with a subtle almond flavour and a moist, tender crumb.',
    recipeId: 'almond-sponge-recipe',
    diameter: 20,
  },
];
