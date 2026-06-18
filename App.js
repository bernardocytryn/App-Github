import { NavigationContainer } from "@react-navigation/native";
import { AuthProvider } from "./src/context/AuthContext";
import StackNavigator from "./src/routes/StackNavigator";
import { GithubProvider } from "./src/context/GithubContext";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <GithubProvider>
          <NavigationContainer>
            <StackNavigator />
          </NavigationContainer>
        </GithubProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
