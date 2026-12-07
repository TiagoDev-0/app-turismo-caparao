import { ColorValue, Platform, StyleSheet } from "react-native";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme";

type NomeIcone = keyof typeof Ionicons.glyphMap;

function icone(ativo: NomeIcone, inativo: NomeIcone) {
  return function IconeAba({ color, size, focused }: { color: ColorValue; size: number; focused: boolean }) {
    // O React Navigation tipa `color` como ColorValue, mas aqui ele sempre
    // recebe as strings de tabBarActiveTintColor/InactiveTintColor.
    return <Ionicons name={focused ? ativo : inativo} size={size} color={color as string} />;
  };
}

// Barra de navegação inferior: Início, Favoritos, Mapa e Configurações.
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primaria,
        tabBarInactiveTintColor: colors.texto.secundario,
        tabBarLabelStyle: styles.rotulo,
        tabBarStyle: styles.barra,
        sceneStyle: { backgroundColor: colors.fundo },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "Início", tabBarIcon: icone("home", "home-outline") }}
      />
      <Tabs.Screen
        name="favoritos"
        options={{ title: "Favoritos", tabBarIcon: icone("heart", "heart-outline") }}
      />
      <Tabs.Screen
        name="mapa"
        options={{ title: "Mapa", tabBarIcon: icone("map", "map-outline") }}
      />
      <Tabs.Screen
        name="configuracoes"
        options={{
          title: "Configurações",
          tabBarIcon: icone("settings", "settings-outline"),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  barra: {
    backgroundColor: colors.fundo,
    borderTopColor: colors.borda,
    borderTopWidth: StyleSheet.hairlineWidth,
    // Na web a altura padrão (48px) corta os rótulos; no celular o React
    // Navigation já calcula a altura certa, inclusive a área segura.
    ...(Platform.OS === "web" ? { height: 64, paddingTop: 4, paddingBottom: 8 } : {}),
  },
  rotulo: {
    fontSize: 11,
    fontWeight: "600",
  },
});
