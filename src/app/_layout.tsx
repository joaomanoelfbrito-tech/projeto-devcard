import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="cadastro" />
      <Stack.Screen name="preview" />
      <Stack.Screen name="sucesso" />
    </Stack>
  );
}

// npm install expo-router
// npm install -D @types/expo__router