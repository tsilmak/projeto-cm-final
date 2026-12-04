import { useContext } from "react";
import { Alert, Image, ScrollView, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../types";
import { ComidasContext } from "../../utils/ComidasContext";
import { useTema } from "../../theme/TemaContext";
import { espacos } from "../../theme/espacos";
import Header from "../components/Header";
import Botao from "../components/Botao";

type Props = NativeStackScreenProps<RootStackParamList, "DetalhesComida">;

const DetalhesComida = ({ route, navigation }: Props) => {
  const { cores } = useTema();
  const { comidas, apagarComida } = useContext(ComidasContext);
  const comida = comidas.find((c) => c.id === route.params.id);

  if (!comida) return null;

  const apagar = () => {
    Alert.alert(
      "Apagar comida",
      `Tens a certeza que queres apagar "${comida.titulo}"?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Apagar",
          style: "destructive",
          onPress: () => {
            apagarComida(comida.id);
            navigation.popTo("AppTabs");
          },
        },
      ],
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: cores.fundo }}>
      <Header titulo="Detalhes" voltar />

      <ScrollView contentContainerStyle={{ padding: espacos.lg }}>
        <View
          style={{ backgroundColor: cores.cartao, borderRadius: 12 }}
        >
          <Image
            source={comida.imagem}
            resizeMode="contain"
            style={{
              width: "100%",
              height: 220,
              borderTopLeftRadius: 12,
              borderTopRightRadius: 12,
              backgroundColor: cores.borda,
            }}
          />
          <View style={{ padding: espacos.xl }}>
            <Text style={{ fontSize: 28, fontWeight: "700", color: cores.texto }}>
              {comida.titulo}
            </Text>
            <Text
              style={{ fontSize: 14, color: cores.textoSecundario, marginTop: espacos.lg }}
            >
              Quantidade
            </Text>
            <Text style={{ fontSize: 22, fontWeight: "600", color: cores.texto }}>
              {comida.quantidade}
            </Text>
            <Text
              style={{ fontSize: 14, color: cores.textoSecundario, marginTop: espacos.lg }}
            >
              Preço por unidade
            </Text>
            <Text style={{ fontSize: 22, fontWeight: "600", color: cores.texto }}>
              {comida.preco.toFixed(2).replace(".", ",")} €
            </Text>
          </View>
        </View>

        <Botao
          texto="Editar"
          icone="create-outline"
          onPress={() => navigation.navigate("EditarComida", { id: comida.id })}
        />
        <Botao texto="Apagar" icone="trash-outline" tipo="perigo" onPress={apagar} />
      </ScrollView>
    </View>
  );
};

export default DetalhesComida;
