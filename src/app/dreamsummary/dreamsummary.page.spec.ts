import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DreamsummaryPage } from './dreamsummary.page';

describe('DreamsummaryPage', () => {
  let component: DreamsummaryPage;
  let fixture: ComponentFixture<DreamsummaryPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DreamsummaryPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
