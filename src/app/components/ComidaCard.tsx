import { Image, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Comida } from "../../types";
import { useTema } from "../../theme/TemaContext";
import { espacos } from "../../theme/espacos";

type Props = {
  comida: Comida;
  onPress: () => void;
};

const ComidaCard = ({ comida, onPress }: Props) => {
  const { cores } = useTema();

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: espacos.md,
        backgroundColor: cores.cartao,
        borderRadius: 12,
        padding: espacos.md,
        marginBottom: espacos.md,
      }}
    >
      <Image
        source={comida.imagem}
        style={{ width: 56, height: 56, borderRadius: 8, backgroundColor: cores.borda }}
      />
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 18, fontWeight: "600", color: cores.texto }}>
          {comida.titulo}
        </Text>
        <Text style={{ fontSize: 14, color: cores.textoSecundario }}>
          {comida.preco.toFixed(2).replace(".", ",")} € / unidade
        </Text>
      </View>
      <View
        style={{
          minWidth: 32,
          height: 32,
          borderRadius: 16,
          paddingHorizontal: espacos.sm,
          backgroundColor: cores.primario,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={{ color: cores.sobrePrimario, fontWeight: "700" }}>
          {comida.quantidade}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={22} color={cores.textoSecundario} />
    </TouchableOpacity>
  );
};

export default ComidaCard;
