import { useContext } from "react";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../types";
import { ComidasContext } from "../../utils/ComidasContext";
import FormComida from "../components/FormComida";

type Props = NativeStackScreenProps<RootStackParamList, "CriarComida">;

const CriarComida = ({ navigation }: Props) => {
  const { criarComida } = useContext(ComidasContext);

  return (
    <FormComida
      tituloEcra="Criar"
      textoBotao="Criar"
      onGuardar={(dados) => {
        criarComida({ id: String(Date.now()), ...dados });
        navigation.goBack();
      }}
    />
  );
};

export default CriarComida;
