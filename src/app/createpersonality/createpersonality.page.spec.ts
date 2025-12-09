import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreatepersonalityPage } from './createpersonality.page';

describe('CreatepersonalityPage', () => {
  let component: CreatepersonalityPage;
  let fixture: ComponentFixture<CreatepersonalityPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CreatepersonalityPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
