import { Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTema } from "../../theme/TemaContext";
import { espacos } from "../../theme/espacos";

type Props = {
  texto: string;
  onPress: () => void;
  icone?: keyof typeof Ionicons.glyphMap;
  tipo?: "primario" | "secundario" | "perigo";
};

const Botao = ({ texto, onPress, icone, tipo = "primario" }: Props) => {
  const { cores } = useTema();
  const primario = tipo === "primario";
  const cor = primario ? cores.sobrePrimario : tipo === "perigo" ? cores.perigo : cores.texto;

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: primario ? cores.primario : cores.cartao,
        borderWidth: primario ? 0 : 1,
        borderColor: tipo === "perigo" ? cores.perigo : cores.borda,
        borderRadius: 12,
        padding: espacos.lg,
        marginTop: espacos.lg,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: espacos.md,
      }}
    >
      {icone && <Ionicons name={icone} size={20} color={cor} />}
      <Text style={{ fontSize: 16, fontWeight: "600", color: cor }}>{texto}</Text>
    </TouchableOpacity>
  );
};

export default Botao;
