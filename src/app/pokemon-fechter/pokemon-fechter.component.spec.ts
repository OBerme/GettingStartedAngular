import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokemonFechterComponent } from './pokemon-fechter.component';

describe('PokemonFechterComponent', () => {
  let component: PokemonFechterComponent;
  let fixture: ComponentFixture<PokemonFechterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonFechterComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PokemonFechterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
