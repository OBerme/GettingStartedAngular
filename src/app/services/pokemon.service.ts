import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Pokemon{
  id:number;
  name:string;
  base_experience:number;
}

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private http = inject(HttpClient);
  private apiURL = 'https://pokeapi.co/api/v2/pokemon/';
  private defaultPokemon = 44;


  private getDefaultPokemonURL(){
    return this.apiURL + this.defaultPokemon
  }

  getDefaultPokemon() {
    return this.http.get<Pokemon>(this.getDefaultPokemonURL())
  }
}
