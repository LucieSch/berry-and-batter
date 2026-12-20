import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TierConfigurator } from './tier-configurator';

describe('TierConfigurator', () => {
  let component: TierConfigurator;
  let fixture: ComponentFixture<TierConfigurator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TierConfigurator],
    }).compileComponents();

    fixture = TestBed.createComponent(TierConfigurator);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
