import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponentCard } from './component-card';
import { Cover, CoverImpl } from '../../../../..';

describe('ComponentCard', () => {
  let component: ComponentCard;
  let fixture: ComponentFixture<ComponentCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentCard],
    }).compileComponents();

    fixture = TestBed.createComponent(ComponentCard);
    component = fixture.componentInstance;

    const cover: Cover = new CoverImpl();
    fixture.componentRef.setInput('product', cover);
    fixture.componentRef.setInput('selectedByInput', false);

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
