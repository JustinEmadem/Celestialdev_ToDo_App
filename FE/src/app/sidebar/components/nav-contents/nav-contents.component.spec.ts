import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavContentsComponent } from './nav-contents.component';

describe('NavContentsComponent', () => {
  let component: NavContentsComponent;
  let fixture: ComponentFixture<NavContentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavContentsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavContentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
