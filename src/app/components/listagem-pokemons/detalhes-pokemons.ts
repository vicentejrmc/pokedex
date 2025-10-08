import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DetalhesDoPokemon } from '../../models/pokemon';
import { AsyncPipe, NgClass } from '@angular/common';
import { mapeamentoDeCoresPorTipo } from '../../util/mapeamento-de-cores-por-tipo';
import { PokeApiService } from '../../services/poke-api-service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-detalhes-pokemon',
  imports: [NgClass, AsyncPipe],
  templateUrl: './detalhes-pokemons.html'
})
export class DetalhesPokemon implements OnInit {
  public detalhesDoPokemon$?: Observable<DetalhesDoPokemon>;
  public mapeamentoDeCoresPorTipo = mapeamentoDeCoresPorTipo;

  private readonly url: string = "https://pokeapi.co/api/v2/pokemon";

  private readonly http = inject(HttpClient);
  private readonly route = inject(ActivatedRoute);
  private readonly pokeApiService = inject(PokeApiService);

  ngOnInit(): void {
    const pokemonIdParam = this.route.snapshot.paramMap.get("id");

    if(!pokemonIdParam)
      throw new Error ('Os detalhes do Pokemom não foram encontrados.')

    const pokemonId = parseInt(pokemonIdParam);

    this.detalhesDoPokemon$ = this.pokeApiService.selecionarDetalhesPorkemon(pokemonId);
  }

}
