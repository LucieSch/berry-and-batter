import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponentView } from './component-view';
import { BakeryService } from '../../../services/bakery-service';
import { signal, Signal } from '@angular/core';
import {
  CakeTierImpl,
  Cover,
  CoverImpl,
  Decoration,
  DecorationImpl,
  Filling,
  FillingImpl,
  Sponge,
  SpongeImpl,
} from '../../../..';

describe('ComponentView', () => {
  let component: ComponentView;
  let fixture: ComponentFixture<ComponentView>;
  let bakeryServiceMock: {
    sponges: Signal<Sponge[]>;
    fillings: Signal<Filling[]>;
    covers: Signal<Cover[]>;
    decorations: Signal<Decoration[]>;
  };
  const sponges = signal([new SpongeImpl()]);
  const fillings = signal([new FillingImpl()]);
  const covers = signal([new CoverImpl()]);
  const decorations = signal([new DecorationImpl()]);

  beforeEach(async () => {
    bakeryServiceMock = {
      sponges,
      fillings,
      covers,
      decorations,
    };
    await TestBed.configureTestingModule({
      imports: [ComponentView],
      providers: [{ provide: BakeryService, useValue: bakeryServiceMock }],
    }).compileComponents();

    fixture = TestBed.createComponent(ComponentView);
    fixture.componentRef.setInput('selectedTier', undefined);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('does not render products when no tier is selected', () => {
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.product-list')).toBeNull();
  });

  it('should update displayed products when the active tab changes', () => {
    const tier = new CakeTierImpl();
    fixture.componentRef.setInput('selectedTier', tier);

    fixture.detectChanges();

    expect(component.activeTab()).toBe('sponges');
    expect(component.displayedProducts()).toBe(sponges());

    component.activeTab.set('fillings');
    expect(component.displayedProducts()).toBe(fillings());

    component.activeTab.set('covers');
    expect(component.displayedProducts()).toBe(covers());

    component.activeTab.set('decorations');
    expect(component.displayedProducts()).toBe(decorations());
  });
});
