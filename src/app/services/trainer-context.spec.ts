import { TestBed } from '@angular/core/testing';
import { TrainerContextService } from './trainer-context.service';

describe('TrainerContextService', () => {
  let service: TrainerContextService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TrainerContextService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
