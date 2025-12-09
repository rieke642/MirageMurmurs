import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreatedreamPage } from './createdream.page';

describe('CreatedreamPage', () => {
  let component: CreatedreamPage;
  let fixture: ComponentFixture<CreatedreamPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CreatedreamPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
