import { CakeMaterialColors } from '../../models/cake-rendering';

export const CAKE_COLORS = {
  sponge: {
    'Classic Vanilla Sponge': {
      top: '#F5DDAA',
      side: '#d9b77d',
      detail: '#c9a66b',
    },
    'Chocolate Sponge': {
      top: '#805139',
      side: '#603a29',
      detail: '#4d2e22',
    },
    'Lemon Sponge': {
      top: '#f9e98e',
      side: '#e8d36c',
      detail: '#d6bf50',
    },
    'Almond Sponge': {
      top: '#e8c9a0',
      side: '#cba77b',
      detail: '#b58d62',
    },
  },
  filling: {
    'Vanilla Buttercream': {
      top: '#fff0cc',
      side: '#e8c994',
      detail: '#d9b77d',
    },
    'Chocolate Ganache': {
      top: '#75452f',
      side: '#583321',
      detail: '#452719',
    },
    'Strawberry Cream': {
      top: '#f7a3b5',
      side: '#e77d98',
      detail: '#d96683',
    },
    'Raspberry Compote': {
      top: '#c94b69',
      side: '#a93655',
      detail: '#8f2947',
    },
  },
  cover: {
    'Vanilla Buttercream Cover': {
      top: '#fff0d0',
      side: '#ead4ac',
      detail: '#d9c197',
    },
    'Chocolate Ganache Cover': {
      top: '#75452f',
      side: '#583321',
      detail: '#452719',
    },
    'Cream Cheese Frosting': {
      top: '#fff5e5',
      side: '#e8dcc8',
      detail: '#d6c8b2',
    },
    'White Fondant Cover': {
      top: '#ffffff',
      side: '#eaeaea',
      detail: '#d5d5d5',
    },
  },
} satisfies Record<string, Record<string, CakeMaterialColors>>;
