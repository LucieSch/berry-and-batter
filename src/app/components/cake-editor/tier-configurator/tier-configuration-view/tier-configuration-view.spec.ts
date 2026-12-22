import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TierConfigurationView } from './tier-configuration-view';

describe('TierConfigurationView', () => {
  let component: TierConfigurationView;
  let fixture: ComponentFixture<TierConfigurationView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TierConfigurationView],
    }).compileComponents();

    fixture = TestBed.createComponent(TierConfigurationView);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
