import { Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Modo, useTema } from "../../theme/TemaContext";
import { espacos } from "../../theme/espacos";
import Header from "../components/Header";

const opcoes: {
  modo: Modo;
  nome: string;
  icone: keyof typeof Ionicons.glyphMap;
}[] = [
  { modo: "claro", nome: "Claro", icone: "sunny-outline" },
  { modo: "escuro", nome: "Escuro", icone: "moon-outline" },
  { modo: "sistema", nome: "Sistema", icone: "phone-portrait-outline" },
];

const Perfil = () => {
  const { cores, modo, setModo } = useTema();

  return (
    <View style={{ flex: 1, backgroundColor: cores.fundo }}>
      <Header titulo="Perfil" />
      <View style={{ padding: espacos.lg }}>
        <Text
          style={{
            fontSize: 14,
            color: cores.textoSecundario,
            marginBottom: espacos.xs,
          }}
        >
          Tema
        </Text>

        {opcoes.map((o) => {
          const ativo = o.modo === modo;
          return (
            <TouchableOpacity
              key={o.modo}
              onPress={() => setModo(o.modo)}
              style={{
                backgroundColor: ativo ? cores.primario : cores.cartao,
                borderRadius: 12,
                padding: espacos.lg,
                marginTop: espacos.md,
                flexDirection: "row",
                alignItems: "center",
                gap: espacos.md,
              }}
            >
              <Ionicons
                name={o.icone}
                size={20}
                color={ativo ? cores.sobrePrimario : cores.texto}
              />
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: ativo ? cores.sobrePrimario : cores.texto,
                }}
              >
                {o.nome}
              </Text>
              {ativo && (
                <Ionicons
                  name="checkmark"
                  size={20}
                  color={cores.sobrePrimario}
                  style={{ marginLeft: "auto" }}
                />
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default Perfil;
