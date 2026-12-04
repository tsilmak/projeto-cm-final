import { useContext } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../types";
import { ComidasContext } from "../../utils/ComidasContext";
import { useTema } from "../../theme/TemaContext";
import { espacos } from "../../theme/espacos";
import Header from "../components/Header";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

const Home = ({ navigation }: Props) => {
  const { cores } = useTema();
  const { comidas } = useContext(ComidasContext);

  return (
    <View style={{ flex: 1, backgroundColor: cores.fundo }}>
      <Header titulo="Início" />

      <View style={{ padding: espacos.lg }}>
        <View
          style={{
            backgroundColor: cores.cartao,
            borderRadius: 12,
            padding: espacos.xl,
            alignItems: "center",
          }}
        >
          <Ionicons name="fast-food" size={64} color={cores.texto} />
          <Text
            style={{
              fontSize: 24,
              fontWeight: "700",
              color: cores.texto,
              marginTop: espacos.lg,
            }}
          >
            A minha despensa
          </Text>
          <Text
            style={{
              fontSize: 16,
              color: cores.textoSecundario,
              marginTop: espacos.sm,
              textAlign: "center",
            }}
          >
            Tens {comidas.length} comidas registadas
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => navigation.navigate("AppTabs")}
          style={{
            backgroundColor: cores.primario,
            borderRadius: 12,
            padding: espacos.lg,
            marginTop: espacos.xl,
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            gap: espacos.md,
          }}
        >
          <Text
            style={{ fontSize: 16, fontWeight: "600", color: cores.sobrePrimario }}
          >
            Ver comidas
          </Text>
          <Ionicons name="arrow-forward" size={20} color={cores.sobrePrimario} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Home;
