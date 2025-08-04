import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { type Game } from "../logic/types";
import AddGameScreen from "./screens/add-game";
import DetailScreen from "./screens/details";
import HomeScreen from "./screens/home";

export type RootStackParamList = {
  Home: undefined;
  AddGame: undefined;
  Detail: { game: Game };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: "#ffffff" },
          headerShadowVisible: false,
          headerTitleStyle: { fontWeight: "700" },
          headerTintColor: "#111827",
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Upcoming Games" }}
        />
        <Stack.Screen
          name="AddGame"
          component={AddGameScreen}
          options={{ title: "Add Game" }}
        />
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{ title: "Details" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
