import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponentView } from './component-view';

describe('ComponentView', () => {
  let component: ComponentView;
  let fixture: ComponentFixture<ComponentView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentView],
    }).compileComponents();

    fixture = TestBed.createComponent(ComponentView);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
