import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompanyGeneralInfoComponent } from './company-general-info.component';

describe('CompanyGeneralInfoComponent', () => {
  let component: CompanyGeneralInfoComponent;
  let fixture: ComponentFixture<CompanyGeneralInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CompanyGeneralInfoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompanyGeneralInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
