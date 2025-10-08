import { Component, inject, OnInit } from '@angular/core';
import { AsyncPipe, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Pokemon } from '../../../models/pokemon';
import { mapeamentoDeCoresPorTipo } from '../../../util/mapeamento-de-cores-por-tipo';
import { PokeApiService } from '../../../services/poke-api-service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-listagem-pokemons',
  imports: [NgClass, RouterLink, AsyncPipe],
  templateUrl: './listagem-pokemons.html'
})
export class ListagemPokemons implements OnInit {
    public pokemons$?: Observable<Pokemon[]>;
    public mapeamentoDeCoresPorTipo = mapeamentoDeCoresPorTipo;


  private readonly pokeApiService = inject(PokeApiService);

  ngOnInit(): void {
    this.pokemons$ = this.pokeApiService.selecionarPokemons();
  }
}
