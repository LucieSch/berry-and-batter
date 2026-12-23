import { effect } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TierConfigurator } from './tier-configurator';
import { CakeBakingFactory } from '../../../../cakeBaking/cake-baking-factory';
import { BakeryService } from '../../../services/bakery-service';
import { CakeService } from '../../../services/cake-service';

describe('TierConfigurator', () => {
  let component: TierConfigurator;
  let fixture: ComponentFixture<TierConfigurator>;
  const factory = CakeBakingFactory.eINSTANCE;

  beforeEach(async () => {
    const sponge = factory.createSponge();
    const bakeryServiceMock = {
      factory,
      sponges: () => [sponge],
    };

    await TestBed.configureTestingModule({
      imports: [TierConfigurator],
      providers: [{ provide: BakeryService, useValue: bakeryServiceMock }],
    }).compileComponents();

    fixture = TestBed.createComponent(TierConfigurator);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('updates the tier view when a product is added', () => {
    fixture.detectChanges();

    const cakeService = TestBed.inject(CakeService);
    const onCakeViewChange = vi.fn();
    const watcher = TestBed.runInInjectionContext(() =>
      effect(() => {
        cakeService.cakeView();
        onCakeViewChange();
      }),
    );
    TestBed.tick();
    expect(onCakeViewChange).toHaveBeenCalledTimes(1);

    const filling = factory.createFilling();
    filling.setName('Raspberry filling');
    cakeService.addProductToTier(component.selectedTier!, filling);
    expect(component.selectedTier!.getFilling().elements()[0].getName()).toBe('Raspberry filling');

    TestBed.tick();
    expect(onCakeViewChange).toHaveBeenCalledTimes(2);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Raspberry filling');
    watcher.destroy();
  });
});
