import { TestBed } from '@angular/core/testing';
import { CakeRenderingService } from './cake-rendering-service';

describe('CakeRenderingService', () => {
  let service: CakeRenderingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CakeRenderingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
