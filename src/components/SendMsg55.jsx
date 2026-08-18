import { View, Text } from "react-native";

export default function SendMsg({ text }) {
  return (
    <View style={{ alignSelf: "flex-end", backgroundColor: "#4CAF50", padding: 10, borderRadius: 10 }}>
      <Text style={{ color: "white" }}>{text}</Text>
    </View>
  );
}