import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForloopContextualComponent } from './forloop-contextual.component';

describe('ForloopContextualComponent', () => {
  let component: ForloopContextualComponent;
  let fixture: ComponentFixture<ForloopContextualComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ForloopContextualComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForloopContextualComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
