import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarouselWelcome } from './carousel-welcome';

describe('CarouselWelcome', () => {
  let component: CarouselWelcome;
  let fixture: ComponentFixture<CarouselWelcome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarouselWelcome],
    }).compileComponents();

    fixture = TestBed.createComponent(CarouselWelcome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
