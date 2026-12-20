import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CakePreview } from './cake-preview';

describe('CakePreview', () => {
  let component: CakePreview;
  let fixture: ComponentFixture<CakePreview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CakePreview],
    }).compileComponents();

    fixture = TestBed.createComponent(CakePreview);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
