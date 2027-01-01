import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IngredientImpl } from '../../../../';
import { RecipeIngredients } from '../../../models/recipe-generation';
import { IngredientsView } from './ingredients-view';

describe('IngredientsView', () => {
  let fixture: ComponentFixture<IngredientsView>;
  let ingredient: IngredientImpl;

  beforeEach(async () => {
    ingredient = new IngredientImpl();
    ingredient.setName('Sugar');

    await TestBed.configureTestingModule({
      imports: [IngredientsView],
    }).compileComponents();

    fixture = TestBed.createComponent(IngredientsView);
    fixture.componentRef.setInput(
      'ingredients',
      new Map([
        [
          ingredient,
          new Map([['g', { amount: 100, unit: 'g', categories: new Set(['Sponges'] as const) }]]),
        ],
      ]) satisfies RecipeIngredients,
    );
    fixture.detectChanges();
  });

  it('refreshes the ingredient view when its totals change', () => {
    expect(fixture.nativeElement.textContent).toContain('100');
    expect(fixture.nativeElement.textContent).toContain('Sponges');

    fixture.componentRef.setInput(
      'ingredients',
      new Map([
        [
          ingredient,
          new Map([['g', { amount: 250, unit: 'g', categories: new Set(['Fillings'] as const) }]]),
        ],
      ]) satisfies RecipeIngredients,
    );
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('250');
    expect(fixture.nativeElement.textContent).toContain('Fillings');
    expect(fixture.nativeElement.textContent).not.toContain('Sponges');
  });
});
