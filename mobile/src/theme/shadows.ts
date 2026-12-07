import { Platform } from "react-native";

// Sombra dos cards. Em tema escuro a sombra é quase imperceptível, então
// ela só reforça a separação entre a foto e o fundo (iOS: shadow*,
// Android: elevation — React Native não unifica isso).
export const shadowCard = Platform.select({
  ios: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
  },
  android: {
    elevation: 6,
  },
  default: {},
});
