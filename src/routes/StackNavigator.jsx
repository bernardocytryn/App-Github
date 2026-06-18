import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useAuth } from "../context/AuthContext";
import Autenticacao from "../screens/Autenticacao";
import CadastroUsuario from "../screens/CadastroUsuario";
import HomeBase from "../screens/HomeBase";
import DetalhesRepo from "../screens/DetalhesRepo";

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  const { state } = useAuth();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {state.logado ? (
        <>
          <Stack.Screen name="HomeBase" component={HomeBase} />
          <Stack.Screen name="DetalhesRepo" component={DetalhesRepo} />
        </>
      ) : (
        <>
          <Stack.Screen name="CadastroUsuario" component={CadastroUsuario} />
          <Stack.Screen name="Autenticacao" component={Autenticacao} />
        </>
      )}
    </Stack.Navigator>
  );
}
