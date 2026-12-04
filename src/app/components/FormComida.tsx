import { useState } from "react";
import { Image, ScrollView, View } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Comida } from "../../types";
import { ErrosComida, temErros, validarComida } from "../../utils/validarComida";
import { useTema } from "../../theme/TemaContext";
import { espacos } from "../../theme/espacos";
import Header from "./Header";
import CampoTexto from "./CampoTexto";
import Botao from "./Botao";

type Props = {
  tituloEcra: string;
  textoBotao: string;
  inicial?: Comida;
  onGuardar: (dados: Omit<Comida, "id">) => void;
};

const FormComida = ({ tituloEcra, textoBotao, inicial, onGuardar }: Props) => {
  const { cores } = useTema();

  const [titulo, setTitulo] = useState(inicial?.titulo ?? "");
  const [quantidade, setQuantidade] = useState(inicial ? String(inicial.quantidade) : "");
  const [preco, setPreco] = useState(inicial ? String(inicial.preco) : "");
  const [imagem, setImagem] = useState(inicial?.imagem);
  const [erros, setErros] = useState<ErrosComida>({});

  const abrirCamera = async () => {
    const permissao = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissao.granted) return;

    const resultado = await ImagePicker.launchCameraAsync();
    if (!resultado.canceled) setImagem({ uri: resultado.assets[0].uri });
  };

  const guardar = () => {
    const novosErros = validarComida(titulo, quantidade, preco);
    setErros(novosErros);
    if (temErros(novosErros)) return;

    onGuardar({
      titulo: titulo.trim(),
      quantidade: Number(quantidade),
      preco: Number(preco.replace(",", ".")),
      imagem,
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: cores.fundo }}>
      <Header titulo={tituloEcra} voltar />

      <ScrollView contentContainerStyle={{ padding: espacos.lg }}>
        <CampoTexto
          label="Título"
          value={titulo}
          onChangeText={setTitulo}
          placeholder="Ex: Arroz"
          erro={erros.titulo}
        />

        <CampoTexto
          label="Quantidade"
          value={quantidade}
          onChangeText={setQuantidade}
          placeholder="Ex: 10"
          keyboardType="numeric"
          erro={erros.quantidade}
        />

        <CampoTexto
          label="Preço por unidade (€)"
          value={preco}
          onChangeText={setPreco}
          placeholder="Ex: 1,29"
          keyboardType="decimal-pad"
          erro={erros.preco}
        />

        <Botao
          texto={imagem ? "Trocar foto" : "Tirar foto"}
          icone="camera-outline"
          tipo="secundario"
          onPress={abrirCamera}
        />

        <Image
          source={imagem}
          style={{
            width: "100%",
            height: 200,
            borderRadius: 12,
            marginTop: espacos.md,
            backgroundColor: cores.borda,
          }}
        />

        <Botao texto={textoBotao} onPress={guardar} />
      </ScrollView>
    </View>
  );
};

export default FormComida;
