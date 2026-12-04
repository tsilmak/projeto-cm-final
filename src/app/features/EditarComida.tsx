import { useContext } from "react";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../types";
import { ComidasContext } from "../../utils/ComidasContext";
import FormComida from "../components/FormComida";

type Props = NativeStackScreenProps<RootStackParamList, "EditarComida">;

const EditarComida = ({ route, navigation }: Props) => {
  const { comidas, editarComida } = useContext(ComidasContext);
  const comida = comidas.find((c) => c.id === route.params.id)!;

  return (
    <FormComida
      tituloEcra="Editar"
      textoBotao="Guardar"
      inicial={comida}
      onGuardar={(dados) => {
        editarComida({ id: comida.id, ...dados });
        navigation.popTo("AppTabs");
      }}
    />
  );
};

export default EditarComida;
