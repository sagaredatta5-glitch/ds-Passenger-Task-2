import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PassDashbordComponent } from './pass-dashbord.component';

describe('PassDashbordComponent', () => {
  let component: PassDashbordComponent;
  let fixture: ComponentFixture<PassDashbordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PassDashbordComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PassDashbordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
