import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AsteroidDetailsPage } from './asteroid-details.page';

describe('AsteroidDetailsPage', () => {
  let component: AsteroidDetailsPage;
  let fixture: ComponentFixture<AsteroidDetailsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AsteroidDetailsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
