import { Stack } from "expo-router";
import { useColorScheme } from "react-native";
import "../global.css";

export default function RootLayout() {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: isDark ? '#111827' : '#F9FAFB',
        },
        headerTintColor: isDark ? '#E5E7EB' : '#111827',
        headerTitleStyle: {
          fontWeight: "700",
          fontSize: 20,
        },
        headerShadowVisible: false,
        contentStyle: {
          backgroundColor: isDark ? '#111827' : '#F9FAFB',
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Crypto Tracker",
        }}
      />
      <Stack.Screen
        name="details/[id]"
        options={{
          title: "Coin Details",
        }}
      />
    </Stack>
  );
}
