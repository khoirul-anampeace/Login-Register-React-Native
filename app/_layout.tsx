import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      {/* Splash Screen */}
      <Stack.Screen
        name="splash"
        options={{ headerShown: false }}
      />

      {/* Login Screen */}
      <Stack.Screen
        name="login"
        options={{ headerShown: false }}
      />

      {/* Register Screen */}
      <Stack.Screen
        name="register"
        options={{ headerShown: false }}
      />

      {/* Home Screen */}
      <Stack.Screen
        name="home"
        options={{ headerShown: false }}
      />
    </Stack>
  );
}