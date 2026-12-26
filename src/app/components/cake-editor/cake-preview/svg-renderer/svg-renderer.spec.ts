import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SvgRenderer } from './svg-renderer';

describe('SvgRenderer', () => {
  let component: SvgRenderer;
  let fixture: ComponentFixture<SvgRenderer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SvgRenderer],
    }).compileComponents();

    fixture = TestBed.createComponent(SvgRenderer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
