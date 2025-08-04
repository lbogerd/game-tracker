import { StatusBar } from "expo-status-bar";
import RootNavigator from "./ui/nav";

import "./global.css";

export default function App() {
  return (
    <>
      <RootNavigator />
      <StatusBar style="auto" />
    </>
  );
}
