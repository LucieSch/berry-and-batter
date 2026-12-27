import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CakeEditor } from './cake-editor';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('CakeEditor', () => {
  let component: CakeEditor;
  let fixture: ComponentFixture<CakeEditor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CakeEditor],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(CakeEditor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
