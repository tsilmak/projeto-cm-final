import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { TabParamList } from "../../types";
import { useTema } from "../../theme/TemaContext";

import ListarComida from "../features/ListarComida";
import Perfil from "../features/Perfil";

const Tab = createBottomTabNavigator<TabParamList>();

export default function AppTabs() {
  const { cores } = useTema();

  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false, tabBarActiveTintColor: cores.primario }}
    >
      <Tab.Screen
        name="ListarComida"
        component={ListarComida}
        options={{
          title: "Comidas",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="fast-food" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Perfil"
        component={Perfil}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
