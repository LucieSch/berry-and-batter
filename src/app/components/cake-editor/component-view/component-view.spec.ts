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
});
