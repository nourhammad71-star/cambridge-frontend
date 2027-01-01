import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrainerNav } from './trainer-nav';

describe('TrainerNav', () => {
  let component: TrainerNav;
  let fixture: ComponentFixture<TrainerNav>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrainerNav],
    }).compileComponents();

    fixture = TestBed.createComponent(TrainerNav);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
