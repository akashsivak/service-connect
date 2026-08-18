import { View, TextInput, TouchableOpacity, Text } from "react-native";

export default function ChatForm() {
  return (
    <View style={{ flexDirection: "row", padding: 10 }}>
      <TextInput
        placeholder="Message"
        style={{ flex: 1, borderWidth: 1, borderRadius: 20, padding: 10 }}
      />
      <TouchableOpacity>
        <Text style={{ marginLeft: 10 }}>🎤</Text>
      </TouchableOpacity>
    </View>
  );
}