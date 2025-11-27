import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PassgetbyidComponent } from './passgetbyid.component';

describe('PassgetbyidComponent', () => {
  let component: PassgetbyidComponent;
  let fixture: ComponentFixture<PassgetbyidComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PassgetbyidComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PassgetbyidComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
