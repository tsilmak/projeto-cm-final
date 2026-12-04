import { createContext, ReactNode, useState } from "react";
import { Comida } from "../types";

type ComidasContextType = {
  comidas: Comida[];
  criarComida: (nova: Comida) => void;
  editarComida: (editada: Comida) => void;
  apagarComida: (id: string) => void;
};

const comidasIniciais: Comida[] = [
  { id: "1", titulo: "Arroz Agulha Basmati (Pingo Doce)", quantidade: 10, preco: 2.49, imagem: require("../../assets/comidas/arroz.jpg") },
  { id: "2", titulo: "Batata", quantidade: 25, preco: 0.2, imagem: require("../../assets/comidas/batata.jpg") },
  { id: "3", titulo: "Maçã de Alcobaça", quantidade: 12, preco: 0.35, imagem: require("../../assets/comidas/maca.jpg") },
  { id: "4", titulo: "Leite Meio-Gordo (Mimosa)", quantidade: 6, preco: 0.99, imagem: require("../../assets/comidas/leite.jpg") },
  { id: "5", titulo: "Esparguete (Milaneza)", quantidade: 8, preco: 1.29, imagem: require("../../assets/comidas/massa.jpg") },
];

export const ComidasContext = createContext({} as ComidasContextType);

export function ComidasProvider({ children }: { children: ReactNode }) {
  const [comidas, setComidas] = useState(comidasIniciais);

  const criarComida = (nova: Comida) => {
    setComidas([...comidas, nova]);
  };

  const editarComida = (editada: Comida) => {
    setComidas(comidas.map((c) => (c.id === editada.id ? editada : c)));
  };

  const apagarComida = (id: string) => {
    setComidas(comidas.filter((c) => c.id !== id));
  };

  return (
    <ComidasContext.Provider
      value={{ comidas, criarComida, editarComida, apagarComida }}
    >
      {children}
    </ComidasContext.Provider>
  );
}
