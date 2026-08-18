import { View, Text } from "react-native";

export default function ReceivedMsg({ text }) {
  return (
    <View style={{ alignSelf: "flex-start", backgroundColor: "#eee", padding: 10, borderRadius: 10 }}>
      <Text>{text}</Text>
    </View>
  );
}