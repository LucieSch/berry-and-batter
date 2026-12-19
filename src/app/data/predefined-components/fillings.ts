import { FillingDefinition } from '../../models/product-interface';

export const FILLINGS: FillingDefinition[] = [
  {
    id: 'vanilla-buttercream',
    name: 'Vanilla Buttercream',
    description:
      'A smooth and creamy buttercream with a classic vanilla flavour. Suitable for filling and layering cakes.',
    recipeId: 'vanilla-buttercream-recipe',
  },
  {
    id: 'chocolate-ganache',
    name: 'Chocolate Ganache',
    description: 'A rich and silky chocolate cream made from dark chocolate and heavy cream.',
    recipeId: 'chocolate-ganache-recipe',
  },
  {
    id: 'strawberry-cream',
    name: 'Strawberry Cream',
    description:
      'A light mascarpone cream combined with fresh strawberries for a fruity and refreshing filling.',
    recipeId: 'strawberry-cream-recipe',
  },
  {
    id: 'raspberry-compote',
    name: 'Raspberry Compote',
    description:
      'A sweet and slightly tangy raspberry filling with a thick, spreadable consistency.',
    recipeId: 'raspberry-compote-recipe',
  },
];
