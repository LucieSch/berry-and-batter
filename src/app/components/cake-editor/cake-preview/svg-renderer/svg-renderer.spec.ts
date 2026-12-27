import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SvgRenderer } from './svg-renderer';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('SvgRenderer', () => {
  let component: SvgRenderer;
  let fixture: ComponentFixture<SvgRenderer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SvgRenderer],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(SvgRenderer);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('assetUrl', '');
    fixture.componentRef.setInput('x', 0);
    fixture.componentRef.setInput('y', 0);
    fixture.componentRef.setInput('width', 0);
    fixture.componentRef.setInput('height', 0);
    fixture.componentRef.setInput('topColor', '');
    fixture.componentRef.setInput('sideColor', '');
    fixture.componentRef.setInput('detailColor', '');

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
