import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StyleOptRulesComponent } from './style-opt-rules.component';

describe('StyleOptRulesComponent', () => {
  let component: StyleOptRulesComponent;
  let fixture: ComponentFixture<StyleOptRulesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StyleOptRulesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StyleOptRulesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
