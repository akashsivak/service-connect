import { View, Text, Image } from "react-native";

export default function ChatContact({ name, message }) {
  return (
    <View style={{ flexDirection: "row", padding: 10 }}>
      <Image
        source={{ uri: "https://via.placeholder.com/50" }}
        style={{ width: 50, height: 50, borderRadius: 25 }}
      />
      <View style={{ marginLeft: 10 }}>
        <Text style={{ fontWeight: "bold" }}>{name}</Text>
        <Text>{message}</Text>
      </View>
    </View>
  );
}