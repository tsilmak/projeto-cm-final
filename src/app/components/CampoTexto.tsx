import { KeyboardTypeOptions, Text, TextInput, View } from "react-native";
import { useTema } from "../../theme/TemaContext";
import { espacos } from "../../theme/espacos";

type Props = {
  label: string;
  value: string;
  onChangeText: (texto: string) => void;
  erro?: string;
  placeholder?: string;
  keyboardType?: KeyboardTypeOptions;
};

const CampoTexto = ({
  label,
  value,
  onChangeText,
  erro,
  placeholder,
  keyboardType,
}: Props) => {
  const { cores } = useTema();

  return (
    <View style={{ marginTop: espacos.lg }}>
      <Text style={{ fontSize: 14, color: cores.textoSecundario }}>{label}</Text>

      <TextInput
        style={{
          backgroundColor: cores.cartao,
          color: cores.texto,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: erro ? cores.perigo : cores.borda,
          padding: espacos.md,
          fontSize: 16,
          marginTop: espacos.xs,
        }}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={cores.textoSecundario}
        keyboardType={keyboardType}
      />

      {erro ? (
        <Text style={{ color: cores.perigo, fontSize: 13, marginTop: espacos.xs }}>
          {erro}
        </Text>
      ) : null}
    </View>
  );
};

export default CampoTexto;
