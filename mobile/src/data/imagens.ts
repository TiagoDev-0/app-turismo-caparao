import type { ImageSourcePropType } from "react-native";
import { NomeCategoriaRota } from "../types/Categoria";

// ÚNICO lugar que referencia as fotos empacotadas no app. Para trocar
// qualquer foto de demonstração, substitua o arquivo em
// assets/images/caparao/ (mantendo o nome) ou altere o require abaixo.
export const imagens = {
  picoDaBandeira: require("../../assets/images/caparao/pico-da-bandeira.jpg"),
  pedraMenina: require("../../assets/images/caparao/pedra-menina.jpg"),
  cachoeiraBonita: require("../../assets/images/caparao/cachoeira-bonita.jpg"),
  pousada: require("../../assets/images/caparao/pousada.jpg"),
  restaurante: require("../../assets/images/caparao/restaurante.jpg"),
} satisfies Record<string, ImageSourcePropType>;

// Foto de cada card de categoria na Home.
export const imagemCategoria: Record<NomeCategoriaRota, ImageSourcePropType> = {
  trilhas: imagens.picoDaBandeira,
  cachoeiras: imagens.cachoeiraBonita,
  hospedagens: imagens.pousada,
  restaurantes: imagens.restaurante,
};
