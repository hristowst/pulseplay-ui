import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OddsTileComponent } from './odds-tile.component';

describe('OddsTileComponent', () => {
  let component: OddsTileComponent;
  let fixture: ComponentFixture<OddsTileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OddsTileComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OddsTileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
