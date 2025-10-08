import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetSetInputValComponent } from './get-set-input-val.component';

describe('GetSetInputValComponent', () => {
  let component: GetSetInputValComponent;
  let fixture: ComponentFixture<GetSetInputValComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetSetInputValComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetSetInputValComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
