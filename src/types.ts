import { ImageSourcePropType } from "react-native";

export type RootStackParamList = {
  Home: undefined;
  AppTabs: undefined;
  DetalhesComida: { id: string };
  CriarComida: undefined;
  EditarComida: { id: string };
};

export type TabParamList = {
  ListarComida: undefined;
  Perfil: undefined;
};

export type Comida = {
  id: string;
  titulo: string;
  quantidade: number;
  preco: number;
  imagem?: ImageSourcePropType;
};
