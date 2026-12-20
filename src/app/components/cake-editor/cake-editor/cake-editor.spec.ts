import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CakeEditor } from './cake-editor';

describe('CakeEditor', () => {
  let component: CakeEditor;
  let fixture: ComponentFixture<CakeEditor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CakeEditor],
    }).compileComponents();

    fixture = TestBed.createComponent(CakeEditor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
