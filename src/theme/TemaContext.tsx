import { createContext, ReactNode, useContext, useState } from "react";
import { useColorScheme } from "react-native";
import { coresClaro, coresEscuro } from "./cores";

export type Modo = "claro" | "escuro" | "sistema";

type Tema = {
  modo: Modo;
  setModo: (modo: Modo) => void;
  escuro: boolean;
  cores: typeof coresClaro;
};

const TemaContext = createContext({} as Tema);

export function TemaProvider({ children }: { children: ReactNode }) {
  const [modo, setModo] = useState<Modo>("sistema");
  const sistema = useColorScheme();
  const escuro = modo === "escuro" || (modo === "sistema" && sistema === "dark");
  const cores = escuro ? coresEscuro : coresClaro;

  return (
    <TemaContext.Provider value={{ modo, setModo, escuro, cores }}>
      {children}
    </TemaContext.Provider>
  );
}

export const useTema = () => useContext(TemaContext);
