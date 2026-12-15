import { RecipeDefinition, IngredientAmountDefinition } from '../../models/recipe-interface';
import { INGREDIENTS } from './ingredients';

const ingredient = (id: string) => {
  const result = INGREDIENTS.find((item) => item.id === id);

  if (!result) {
    throw new Error(`Ingredient not found: ${id}`);
  }

  return result;
};

const amount = (id: string, amount: number, unit: string): IngredientAmountDefinition => ({
  ingredient: ingredient(id),
  amount,
  unit,
});

export const RECIPES: RecipeDefinition[] = [
  // ==========================================
  // SPONGES
  // ==========================================

  {
    id: 'vanilla-sponge-recipe',
    name: 'Classic Vanilla Sponge',
    author: 'Berry & Batter',
    estimatedTime: 45,
    servings: 8,
    recipeSteps: [
      {
        title: 'Prepare the batter',
        description:
          'Preheat the oven to 180°C. Beat the eggs and sugar until pale and fluffy. Mix in the melted butter and vanilla extract. Gently fold in the flour, baking powder and salt.',
        duration: 15,
        ingredients: [
          amount('eggs', 4, 'piece'),
          amount('sugar', 150, 'g'),
          amount('butter', 120, 'g'),
          amount('flour', 180, 'g'),
          amount('baking-powder', 2, 'tsp'),
          amount('vanilla-extract', 1, 'tsp'),
          amount('salt', 1, 'pinch'),
        ],
      },
      {
        title: 'Bake the sponge',
        description:
          'Pour the batter into a greased and lined 20 cm cake tin. Bake for approximately 30 minutes until golden and a toothpick inserted into the centre comes out clean. Allow to cool completely.',
        duration: 30,
        ingredients: [],
      },
    ],
  },

  {
    id: 'chocolate-sponge-recipe',
    name: 'Chocolate Sponge',
    author: 'Berry & Batter',
    estimatedTime: 50,
    servings: 8,
    recipeSteps: [
      {
        title: 'Prepare the chocolate batter',
        description:
          'Preheat the oven to 180°C. Beat the eggs and sugar until fluffy. Melt the butter and chocolate together, then allow to cool slightly. Mix into the egg mixture. Sift in the flour, cocoa powder and baking powder.',
        duration: 20,
        ingredients: [
          amount('eggs', 4, 'piece'),
          amount('sugar', 160, 'g'),
          amount('butter', 120, 'g'),
          amount('dark-chocolate', 100, 'g'),
          amount('flour', 140, 'g'),
          amount('cocoa-powder', 30, 'g'),
          amount('baking-powder', 2, 'tsp'),
        ],
      },
      {
        title: 'Bake the sponge',
        description:
          'Pour the batter into a greased and lined 20 cm cake tin. Bake for approximately 30 minutes. Check with a toothpick and let the sponge cool completely before removing it from the tin.',
        duration: 30,
        ingredients: [],
      },
    ],
  },

  {
    id: 'lemon-sponge-recipe',
    name: 'Lemon Sponge',
    author: 'Berry & Batter',
    estimatedTime: 45,
    servings: 8,
    recipeSteps: [
      {
        title: 'Prepare the lemon batter',
        description:
          'Preheat the oven to 180°C. Beat the eggs and sugar until fluffy. Add melted butter, milk, lemon juice and lemon zest. Fold in the flour and baking powder.',
        duration: 15,
        ingredients: [
          amount('eggs', 3, 'piece'),
          amount('sugar', 150, 'g'),
          amount('butter', 120, 'g'),
          amount('milk', 60, 'ml'),
          amount('flour', 180, 'g'),
          amount('baking-powder', 2, 'tsp'),
          amount('lemon', 1, 'piece'),
        ],
      },
      {
        title: 'Bake the sponge',
        description:
          'Transfer the batter into a greased and lined 20 cm cake tin. Bake for approximately 30 minutes until cooked through. Allow the sponge to cool completely.',
        duration: 30,
        ingredients: [],
      },
    ],
  },

  {
    id: 'almond-sponge-recipe',
    name: 'Almond Sponge',
    author: 'Berry & Batter',
    estimatedTime: 45,
    servings: 8,
    recipeSteps: [
      {
        title: 'Prepare the almond batter',
        description:
          'Preheat the oven to 180°C. Beat the eggs and sugar until pale and fluffy. Mix in melted butter and vanilla extract. Fold in the flour, ground almonds and baking powder.',
        duration: 15,
        ingredients: [
          amount('eggs', 4, 'piece'),
          amount('sugar', 140, 'g'),
          amount('butter', 120, 'g'),
          amount('flour', 120, 'g'),
          amount('vanilla-extract', 1, 'tsp'),
          amount('baking-powder', 2, 'tsp'),
          amount('ground-almonds', 60, 'g'),
        ],
      },
      {
        title: 'Bake the sponge',
        description:
          'Pour the batter into a greased and lined 20 cm cake tin. Bake for approximately 30 minutes until golden and cooked through. Allow to cool completely.',
        duration: 30,
        ingredients: [],
      },
    ],
  },

  // ==========================================
  // FILLINGS
  // ==========================================

  {
    id: 'vanilla-buttercream-recipe',
    name: 'Vanilla Buttercream',
    author: 'Berry & Batter',
    estimatedTime: 15,
    servings: 8,
    recipeSteps: [
      {
        title: 'Beat the butter',
        description:
          'Allow the butter to soften to room temperature. Beat it for several minutes until pale and creamy.',
        duration: 5,
        ingredients: [amount('butter', 200, 'g')],
      },
      {
        title: 'Finish the buttercream',
        description:
          'Gradually add the powdered sugar. Mix in the vanilla extract and a little milk until the buttercream reaches a smooth and spreadable consistency.',
        duration: 10,
        ingredients: [
          amount('powdered-sugar', 300, 'g'),
          amount('vanilla-extract', 2, 'tsp'),
          amount('milk', 30, 'ml'),
        ],
      },
    ],
  },

  {
    id: 'chocolate-ganache-recipe',
    name: 'Chocolate Ganache',
    author: 'Berry & Batter',
    estimatedTime: 20,
    servings: 8,
    recipeSteps: [
      {
        title: 'Heat the cream',
        description:
          'Chop the dark chocolate into small pieces. Heat the heavy cream in a saucepan until it is steaming but not boiling.',
        duration: 5,
        ingredients: [amount('heavy-cream', 200, 'ml'), amount('dark-chocolate', 200, 'g')],
      },
      {
        title: 'Combine and cool',
        description:
          'Pour the hot cream over the chocolate. Let it sit briefly, then stir until completely smooth. Allow the ganache to cool until it reaches a spreadable consistency.',
        duration: 15,
        ingredients: [],
      },
    ],
  },

  {
    id: 'strawberry-cream-recipe',
    name: 'Strawberry Cream',
    author: 'Berry & Batter',
    estimatedTime: 20,
    servings: 8,
    recipeSteps: [
      {
        title: 'Prepare the strawberries',
        description:
          'Wash and remove the green tops from the strawberries. Cut them into small pieces and mash approximately half of them into a puree.',
        duration: 5,
        ingredients: [amount('strawberries', 200, 'g')],
      },
      {
        title: 'Prepare the cream',
        description:
          'Whip the heavy cream until soft peaks form. Mix the mascarpone with powdered sugar until smooth. Gently fold in the whipped cream and strawberry puree. Finally, fold in the remaining strawberry pieces.',
        duration: 15,
        ingredients: [
          amount('heavy-cream', 200, 'ml'),
          amount('mascarpone', 250, 'g'),
          amount('powdered-sugar', 60, 'g'),
        ],
      },
    ],
  },

  {
    id: 'raspberry-compote-recipe',
    name: 'Raspberry Compote',
    author: 'Berry & Batter',
    estimatedTime: 20,
    servings: 8,
    recipeSteps: [
      {
        title: 'Cook the raspberries',
        description:
          'Place the raspberries and sugar in a saucepan. Heat gently until the berries release their juices and begin to break down.',
        duration: 10,
        ingredients: [amount('raspberries', 250, 'g'), amount('sugar', 50, 'g')],
      },
      {
        title: 'Thicken the compote',
        description:
          'Mix the cornstarch with a little cold water. Stir it into the raspberries and simmer until thickened. Add lemon juice and allow the compote to cool completely.',
        duration: 10,
        ingredients: [amount('cornstarch', 1, 'tbsp'), amount('lemon', 0.5, 'piece')],
      },
    ],
  },

  // ==========================================
  // COVERS
  // ==========================================

  {
    id: 'vanilla-buttercream-cover-recipe',
    name: 'Vanilla Buttercream Cover',
    author: 'Berry & Batter',
    estimatedTime: 20,
    servings: 12,
    recipeSteps: [
      {
        title: 'Whip the butter',
        description: 'Beat the softened butter until it becomes very pale and fluffy.',
        duration: 8,
        ingredients: [amount('butter', 300, 'g')],
      },
      {
        title: 'Prepare the coating',
        description:
          'Gradually add powdered sugar. Mix in vanilla extract and milk. Beat until the buttercream is smooth and firm enough to coat the outside of a cake.',
        duration: 12,
        ingredients: [
          amount('powdered-sugar', 450, 'g'),
          amount('vanilla-extract', 2, 'tsp'),
          amount('milk', 40, 'ml'),
        ],
      },
    ],
  },

  {
    id: 'chocolate-ganache-cover-recipe',
    name: 'Chocolate Ganache Cover',
    author: 'Berry & Batter',
    estimatedTime: 25,
    servings: 12,
    recipeSteps: [
      {
        title: 'Heat the cream',
        description:
          'Finely chop the dark chocolate. Heat the heavy cream in a saucepan until steaming.',
        duration: 5,
        ingredients: [amount('dark-chocolate', 300, 'g'), amount('heavy-cream', 200, 'ml')],
      },
      {
        title: 'Prepare the coating',
        description:
          'Pour the cream over the chocolate and stir until smooth. Allow the ganache to cool and thicken before spreading it over the cake.',
        duration: 20,
        ingredients: [],
      },
    ],
  },

  {
    id: 'cream-cheese-cover-recipe',
    name: 'Cream Cheese Frosting',
    author: 'Berry & Batter',
    estimatedTime: 15,
    servings: 12,
    recipeSteps: [
      {
        title: 'Beat the butter',
        description: 'Beat softened butter until pale and creamy.',
        duration: 5,
        ingredients: [amount('butter', 150, 'g')],
      },
      {
        title: 'Mix the frosting',
        description:
          'Add powdered sugar and mix until combined. Add cold cream cheese and vanilla extract. Beat briefly until smooth and spreadable. Avoid overmixing.',
        duration: 10,
        ingredients: [
          amount('cream-cheese', 300, 'g'),
          amount('powdered-sugar', 150, 'g'),
          amount('vanilla-extract', 1, 'tsp'),
        ],
      },
    ],
  },

  {
    id: 'fondant-cover-recipe',
    name: 'White Fondant Cover',
    author: 'Berry & Batter',
    estimatedTime: 20,
    servings: 12,
    recipeSteps: [
      {
        title: 'Prepare the fondant',
        description:
          'Knead the fondant with clean hands until it becomes soft, smooth and pliable. Dust the work surface lightly with powdered sugar.',
        duration: 5,
        ingredients: [amount('fondant', 600, 'g'), amount('powdered-sugar', 20, 'g')],
      },
      {
        title: 'Roll out and cover',
        description:
          'Roll out the fondant into a large, even circle. Carefully drape it over a prepared cake and smooth it over the top and sides. Trim away the excess fondant.',
        duration: 15,
        ingredients: [],
      },
    ],
  },

  // ==========================================
  // DECORATIONS
  // ==========================================

  {
    id: 'chocolate-shavings-recipe',
    name: 'Chocolate Shavings',
    author: 'Berry & Batter',
    estimatedTime: 10,
    servings: 8,
    recipeSteps: [
      {
        title: 'Prepare the chocolate',
        description:
          'Take a block of dark chocolate and allow it to reach room temperature so it can be shaved easily.',
        duration: 5,
        ingredients: [amount('dark-chocolate', 100, 'g')],
      },
      {
        title: 'Create the shavings',
        description:
          'Use a vegetable peeler to carefully create thin chocolate curls. Collect the shavings and store them in a cool place until needed.',
        duration: 5,
        ingredients: [],
      },
    ],
  },

  {
    id: 'fresh-strawberries-recipe',
    name: 'Fresh Strawberries',
    author: 'Berry & Batter',
    estimatedTime: 10,
    servings: 8,
    recipeSteps: [
      {
        title: 'Wash the strawberries',
        description: 'Wash the strawberries carefully under cold water and pat them dry.',
        duration: 5,
        ingredients: [amount('strawberries', 250, 'g')],
      },
      {
        title: 'Prepare the decoration',
        description:
          'Remove the green tops and cut the strawberries into halves or slices. Arrange them on top of the finished cake.',
        duration: 5,
        ingredients: [],
      },
    ],
  },

  {
    id: 'raspberry-decoration-recipe',
    name: 'Fresh Raspberries',
    author: 'Berry & Batter',
    estimatedTime: 10,
    servings: 8,
    recipeSteps: [
      {
        title: 'Prepare the raspberries',
        description:
          'Carefully sort the raspberries and remove any damaged berries. Gently rinse if necessary and allow them to dry.',
        duration: 5,
        ingredients: [amount('raspberries', 150, 'g')],
      },
      {
        title: 'Arrange the decoration',
        description:
          'Place the raspberries individually or in small groups on the cake to create a colourful and natural decoration.',
        duration: 5,
        ingredients: [],
      },
    ],
  },

  {
    id: 'fondant-flowers-recipe',
    name: 'Fondant Flowers',
    author: 'Berry & Batter',
    estimatedTime: 30,
    servings: 8,
    recipeSteps: [
      {
        title: 'Prepare the fondant',
        description:
          'Knead the fondant until soft and pliable. Add a small amount of food colouring and knead until the colour is distributed evenly.',
        duration: 10,
        ingredients: [
          amount('fondant', 150, 'g'),
          amount('food-colouring', 2, 'g'),
          amount('powdered-sugar', 10, 'g'),
        ],
      },
      {
        title: 'Shape the flowers',
        description:
          'Roll out the coloured fondant and cut out small flower shapes. Shape the petals gently using your fingers or a modelling tool. Leave the flowers to dry before placing them on the cake.',
        duration: 20,
        ingredients: [],
      },
    ],
  },
];
