import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Perfil from "../screens/Perfil";
import UsuarioGithub from "../screens/UsuarioGithub";
import Repos from "../screens/Repos";
import Issues from "../screens/Issues";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          height: 60 + insets.bottom, 
          paddingBottom: insets.bottom > 0 ? insets.bottom : 10,
          paddingLeft: insets.left,   
          paddingRight: insets.right, 
        },
        tabBarIconStyle: {
          marginTop: 8,
        },
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Perfil: "person",
            UsuarioGithub: "logo-github",
            Repos: "folder",
            Issues: "alert-circle",
          };
          return (
            <Ionicons name={icons[route.name]} size={size} color={color} />
          );
        },
      })}
    >
      <Tab.Screen name="Perfil" component={Perfil} />
      <Tab.Screen name="UsuarioGithub" component={UsuarioGithub} />
      <Tab.Screen name="Repos" component={Repos} />
      <Tab.Screen name="Issues" component={Issues} />
    </Tab.Navigator>
  );
}
