import { useContext } from "react";
import {
  FavoritosContext,
  FavoritosContextValue,
} from "../contexts/FavoritosContext";

// Mesma interface de antes (favoritos, carregado, alternarFavorito,
// ehFavorito) — agora lida a partir do FavoritosProvider (app/_layout.tsx),
// de modo que todas as telas enxergam o mesmo estado.
export function useFavoritos(): FavoritosContextValue {
  const contexto = useContext(FavoritosContext);

  if (!contexto) {
    throw new Error("useFavoritos deve ser usado dentro de <FavoritosProvider>.");
  }

  return contexto;
}
