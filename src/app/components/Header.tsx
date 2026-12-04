import { Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useTema } from "../../theme/TemaContext";
import { espacos } from "../../theme/espacos";

type Props = {
  titulo: string;
  voltar?: boolean;
};

const Header = ({ titulo, voltar }: Props) => {
  const { cores } = useTema();
  const navigation = useNavigation();

  return (
    <SafeAreaView
      edges={["top"]}
      style={{
        backgroundColor: cores.cartao,
        borderBottomWidth: 1,
        borderBottomColor: cores.borda,
      }}
    >
      <View
        style={{ flexDirection: "row", alignItems: "center", gap: espacos.md, padding: espacos.lg }}
      >
        {voltar && (
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: cores.fundo,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons name="chevron-back" size={22} color={cores.texto} />
          </TouchableOpacity>
        )}
        <Text style={{ fontSize: 24, fontWeight: "bold", color: cores.texto }}>
          {titulo}
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default Header;
