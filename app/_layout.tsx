import { Stack} from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        title: 'MLB Trade Analyzer',
        headerStyle: { backgroundColor: '#555555ff' },
        headerTitleStyle: { color: '#ffffffff' },
      }}
    />
  );
}
