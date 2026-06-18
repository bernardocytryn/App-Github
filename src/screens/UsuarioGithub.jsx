import { View, Text, Image, StyleSheet } from "react-native";
import { useGithub } from "../context/GithubContext";

export default function UsuarioGithub() {
  const { state } = useGithub();
  const user = state.user;

  if (!user) {
    return (
      <View style={styles.tela}>
        <Text>Conecte seu GitHub na aba Perfil</Text>
      </View>
    );
  }
  return (
    <View style={styles.tela}>
      <Image source={{ uri: user.avatar_url }} style={styles.avatar} />
      <Text style={styles.nome}>{user.name}</Text>
      <Text style={styles.login}>@{user.login}</Text>
      {user.bio && <Text style={styles.bio}>{user.bio}</Text>}
      {user.location && <Text style={styles.location}>{user.location}</Text>}
      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statNumero}>{user.public_repos}</Text>
          <Text style={styles.statLabel}>Repos</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statNumero}>{user.followers}</Text>
          <Text style={styles.statLabel}>Seguidores</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statNumero}>{user.following}</Text>
          <Text style={styles.statLabel}>Seguindo</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  nome: {
    fontSize: 22,
    fontWeight: "500",
    marginBottom: 4,
  },
  login: {
    fontSize: 16,
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 8,
  },
  info: {
    fontSize: 14,
    marginBottom: 16,
  },
  stats: {
    flexDirection: "row",
    gap: 32,
    marginTop: 16,
  },
  stat: {
    alignItems: "center",
  },
  statNumero: {
    fontSize: 20,
    fontWeight: "500",
  },
  statLabel: {
    fontSize: 12,
  },
});
