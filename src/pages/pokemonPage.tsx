// src/pages/PokemonPage.tsx
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getPokemon } from "../api/pokemon";
import type { PokemonData } from "../types/pokemon";

type LocationState = { initialQuery?: string } | null;

function PokemonPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as LocationState;
  const initial = state?.initialQuery ?? "pikachu";

  const [pokemonName, setPokemonName] = useState(initial);
  const [search, setSearch] = useState(initial);

  const token = localStorage.getItem("token");
  if (!token) {
    navigate("/");
  }

  const { data, isLoading, isError, refetch } = useQuery<PokemonData>({
    queryKey: ["pokemon", search],
    queryFn: () => getPokemon(search),
    enabled: !!search,
    staleTime: 1000 * 60 * 5,
  });

  const handleSearch = () => {
    if (pokemonName.trim() === "") {
      alert("Escribe el nombre del Pokémon");
      return;
    }
    setSearch(pokemonName.trim().toLowerCase());
    refetch();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-pink-100 via-mint-100 to-blue-100 p-6">
      <h1 className="text-4xl font-extrabold text-pink-500 mb-8 drop-shadow-sm">
         PokeApi en React
      </h1>

      <div className="flex gap-3 mb-6">
        <input
          value={pokemonName}
          onChange={(e) => setPokemonName(e.target.value)}
          placeholder="Ejemplo: bulbasaur"
          className="border border-pink-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-pink-400 outline-none shadow-sm bg-white/70 placeholder-pink-300 text-gray-700"
        />
        <button
          onClick={handleSearch}
          className="bg-pink-400 hover:bg-pink-500 text-white font-semibold px-5 py-2 rounded-lg shadow-md transition"
        >
          Buscar
        </button>
      </div>

      {isLoading && (
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-pink-400"></div>
      )}

      {isError && (
        <p className="text-red-500 font-semibold mt-3">
          Pokémon no encontrado en la api
        </p>
      )}

      {data && (
        <div className="mt-6 bg-white/80 p-5 rounded-2xl shadow-lg text-center w-72 border border-pink-100">
          <h2 className="capitalize text-2xl font-bold text-gray-700 mb-3">
            {data.name}
          </h2>
          <img
            src={data.sprites.front_default}
            alt={data.name}
            className="mx-auto mb-4 w-36 h-36 drop-shadow-md"
          />
          <p className="text-gray-600">Altura: {data.height}</p>
          <p className="text-gray-600">Peso: {data.weight}</p>
          <p className="text-gray-700 mt-2">
            Tipos:{" "}
            <span className="font-semibold text-pink-500">
              {data.types.map((t) => t.type.name).join(", ")}
            </span>
          </p>
        </div>
      )}
    </div>
  );
}

export default PokemonPage;
