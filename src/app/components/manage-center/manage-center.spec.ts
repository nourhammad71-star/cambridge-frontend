import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManageCenter } from './manage-center';

describe('ManageCenter', () => {
  let component: ManageCenter;
  let fixture: ComponentFixture<ManageCenter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageCenter],
    }).compileComponents();

    fixture = TestBed.createComponent(ManageCenter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
