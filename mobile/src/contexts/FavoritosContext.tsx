import {
  createContext,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const CHAVE_STORAGE = "@turismo_caparao:favoritos";

export interface FavoritosContextValue {
  favoritos: number[];
  carregado: boolean;
  alternarFavorito: (localId: number) => void;
  ehFavorito: (localId: number) => boolean;
  limparFavoritos: () => void;
}

export const FavoritosContext = createContext<FavoritosContextValue | null>(null);

// Favoritos guardados localmente no aparelho (AsyncStorage), pois o app
// ainda não tem login/sessão. Antes, cada tela criava a sua própria cópia
// do estado; com a navegação por abas as telas permanecem montadas, então
// a cópia ficaria desatualizada (ex.: favoritar em Detalhes e a aba
// Favoritos não refletir). Por isso o estado agora vive em UM provider no
// layout raiz. A interface exposta por hooks/useFavoritos.ts não mudou.
//
// Quando houver autenticação, basta trocar a persistência aqui por
// chamadas a um endpoint /favoritos — as telas não precisam mudar.
export function FavoritosProvider({ children }: { children: ReactNode }) {
  const [favoritos, setFavoritos] = useState<number[]>([]);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(CHAVE_STORAGE)
      .then((valor) => {
        if (valor) setFavoritos(JSON.parse(valor));
      })
      .catch((error) => console.log("Erro ao carregar favoritos:", error))
      .finally(() => setCarregado(true));
  }, []);

  const persistir = useCallback((lista: number[]) => {
    AsyncStorage.setItem(CHAVE_STORAGE, JSON.stringify(lista)).catch((error) =>
      console.log("Erro ao salvar favoritos:", error)
    );
  }, []);

  const alternarFavorito = useCallback(
    (localId: number) => {
      setFavoritos((atual) => {
        const atualizado = atual.includes(localId)
          ? atual.filter((id) => id !== localId)
          : [...atual, localId];
        persistir(atualizado);
        return atualizado;
      });
    },
    [persistir]
  );

  const limparFavoritos = useCallback(() => {
    setFavoritos([]);
    persistir([]);
  }, [persistir]);

  const ehFavorito = useCallback(
    (localId: number) => favoritos.includes(localId),
    [favoritos]
  );

  const valor = useMemo(
    () => ({ favoritos, carregado, alternarFavorito, ehFavorito, limparFavoritos }),
    [favoritos, carregado, alternarFavorito, ehFavorito, limparFavoritos]
  );

  return (
    <FavoritosContext.Provider value={valor}>{children}</FavoritosContext.Provider>
  );
}
