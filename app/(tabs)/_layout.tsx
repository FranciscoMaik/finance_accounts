import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'Listas',
        }}
      />
      <Stack.Screen
        name="detailsList"
        options={{
          title: 'Detalhes da Lista',
        }}
      />
      <Stack.Screen
        name="listItems"
        options={{
          title: 'Itens da Lista',
        }}
      />
      <Stack.Screen
        name="editList"
        options={{
          title: 'Editar Lista',
        }}
      />
    </Stack>
  );
}
