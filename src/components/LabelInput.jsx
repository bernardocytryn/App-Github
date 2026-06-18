import { View, Text, TextInput, StyleSheet } from "react-native";

export default function LabelInput({ label, value, onChangeText, ...rest }) {
  return (
    <View>
      <Text style={styles.label}>{label}: </Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        autoCapitalize="none"
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 16,
    marginBottom: 6,
    alignSelf: "flex-start",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#57bdf886",
    borderRadius: 8,
    backgroundColor: "#dfdddd",
    padding: 12,
    marginBottom: 10,
    fontSize: 16,
  },
});
