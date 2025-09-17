import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddnoComponent } from './addno.component';

describe('AddnoComponent', () => {
  let component: AddnoComponent;
  let fixture: ComponentFixture<AddnoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddnoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddnoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
