import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminPoints } from './admin-points';

describe('AdminPoints', () => {
  let component: AdminPoints;
  let fixture: ComponentFixture<AdminPoints>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminPoints],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminPoints);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
