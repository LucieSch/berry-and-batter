import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TierConfigurationView } from './tier-configuration-view';
import { CakeTierImpl } from '../../../../..';

describe('TierConfigurationView', () => {
  let component: TierConfigurationView;
  let fixture: ComponentFixture<TierConfigurationView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TierConfigurationView],
    }).compileComponents();

    fixture = TestBed.createComponent(TierConfigurationView);
    component = fixture.componentInstance;

    const tier = new CakeTierImpl();
    fixture.componentRef.setInput('tier', tier);
    fixture.componentRef.setInput('selected', false);

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
