import { useContext, useEffect, useState } from "react";
import {
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CompositeScreenProps } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { RootStackParamList, TabParamList } from "../../types";
import ComidaCard from "../components/ComidaCard";
import Header from "../components/Header";
import { ComidasContext } from "../../utils/ComidasContext";
import { useTema } from "../../theme/TemaContext";
import { espacos } from "../../theme/espacos";

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, "ListarComida">,
  NativeStackScreenProps<RootStackParamList>
>;

const ListarComida = ({ navigation }: Props) => {
  const { cores } = useTema();
  const { comidas } = useContext(ComidasContext);
  const [pesquisa, setPesquisa] = useState("");

  const filtradas = comidas.filter((c) =>
    c.titulo.toLowerCase().includes(pesquisa.trim().toLowerCase()),
  );

  useEffect(() => {
    navigation.setOptions({ title: `Comidas (${comidas.length})` });
  }, [navigation, comidas.length]);

  return (
    <View style={{ flex: 1, backgroundColor: cores.fundo }}>
      <Header titulo="Comidas" voltar />

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: espacos.sm,
          backgroundColor: cores.cartao,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: cores.borda,
          paddingHorizontal: espacos.md,
          margin: espacos.lg,
          marginBottom: 0,
        }}
      >
        <Ionicons name="search" size={20} color={cores.textoSecundario} />
        <TextInput
          style={{
            flex: 1,
            paddingVertical: espacos.md,
            fontSize: 16,
            color: cores.texto,
          }}
          value={pesquisa}
          onChangeText={setPesquisa}
          placeholder="Pesquisar comida..."
          placeholderTextColor={cores.textoSecundario}
        />
      </View>

      <Text
        style={{
          fontSize: 16,
          color: cores.textoSecundario,
          padding: espacos.lg,
          paddingBottom: 0,
        }}
      >
        A mostrar {filtradas.length} de {comidas.length} itens
      </Text>

      <FlatList
        data={filtradas}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: espacos.lg }}
        ListEmptyComponent={
          <Text
            style={{
              textAlign: "center",
              color: cores.textoSecundario,
              marginTop: espacos.xl,
            }}
          >
            Nenhuma comida encontrada
          </Text>
        }
        renderItem={({ item }) => (
          <ComidaCard
            comida={item}
            onPress={() =>
              navigation.navigate("DetalhesComida", { id: item.id })
            }
          />
        )}
      />

      <TouchableOpacity
        onPress={() => navigation.navigate("CriarComida")}
        style={{
          position: "absolute",
          right: espacos.xl,
          bottom: espacos.xl,
          width: 56,
          height: 56,
          borderRadius: 28,
          backgroundColor: cores.primario,
          alignItems: "center",
          justifyContent: "center",
          elevation: 4,
          shadowColor: "#000",
          shadowOpacity: 0.2,
          shadowRadius: 4,
          shadowOffset: { width: 0, height: 2 },
        }}
      >
        <Ionicons name="add" size={32} color={cores.sobrePrimario} />
      </TouchableOpacity>
    </View>
  );
};

export default ListarComida;
