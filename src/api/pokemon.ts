// src/api/pokemon.ts
import axios from "axios";
import type { PokemonData } from "../types/pokemon";

export const getPokemon = async (name: string): Promise<PokemonData> => {
  const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);
  return res.data;
};
