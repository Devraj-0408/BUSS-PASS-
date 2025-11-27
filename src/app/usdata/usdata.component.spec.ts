import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsdataComponent } from './usdata.component';

describe('UsdataComponent', () => {
  let component: UsdataComponent;
  let fixture: ComponentFixture<UsdataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsdataComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UsdataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
