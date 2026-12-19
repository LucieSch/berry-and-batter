import { CoverDefinition } from '../../models/product-interface';

export const COVERS: CoverDefinition[] = [
  {
    id: 'vanilla-buttercream-cover',
    name: 'Vanilla Buttercream Cover',
    description:
      'A smooth vanilla buttercream suitable for coating the outside of a cake and creating a clean finish.',
    recipeId: 'vanilla-buttercream-cover-recipe',
  },
  {
    id: 'chocolate-ganache-cover',
    name: 'Chocolate Ganache Cover',
    description:
      'A rich chocolate coating that creates a smooth, elegant finish with an intense chocolate flavour.',
    recipeId: 'chocolate-ganache-cover-recipe',
  },
  {
    id: 'cream-cheese-cover',
    name: 'Cream Cheese Frosting',
    description:
      'A slightly tangy and creamy frosting made with cream cheese and butter. Particularly suitable for fruit cakes.',
    recipeId: 'cream-cheese-cover-recipe',
  },
  {
    id: 'fondant-cover',
    name: 'White Fondant Cover',
    description:
      'A smooth sugar paste that can be rolled out and placed over the cake to create a clean, decorative surface.',
    recipeId: 'fondant-cover-recipe',
  },
];
