import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CenterCertificates } from './center-certificates';

describe('CenterCertificates', () => {
  let component: CenterCertificates;
  let fixture: ComponentFixture<CenterCertificates>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CenterCertificates],
    }).compileComponents();

    fixture = TestBed.createComponent(CenterCertificates);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
