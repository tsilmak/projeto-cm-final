import { StatusBar } from "react-native";
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { RootStackParamList } from "../types";
import { TemaProvider, useTema } from "../theme/TemaContext";
import { ComidasProvider } from "../utils/ComidasContext";

import AppTabs from "./navigation/AppTabs";
import Home from "./features/Home";
import DetalhesComida from "./features/DetalhesComida";
import CriarComida from "./features/CriarComida";
import EditarComida from "./features/EditarComida";

const Stack = createNativeStackNavigator<RootStackParamList>();

function Navegacao() {
  const { escuro } = useTema();

  return (
    <NavigationContainer theme={escuro ? DarkTheme : DefaultTheme}>
      <StatusBar barStyle={escuro ? "light-content" : "dark-content"} />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="AppTabs" component={AppTabs} />
        <Stack.Screen name="DetalhesComida" component={DetalhesComida} />
        <Stack.Screen name="CriarComida" component={CriarComida} />
        <Stack.Screen name="EditarComida" component={EditarComida} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <TemaProvider>
      <ComidasProvider>
        <Navegacao />
      </ComidasProvider>
    </TemaProvider>
  );
}
