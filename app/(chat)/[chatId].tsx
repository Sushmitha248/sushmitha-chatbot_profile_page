import { View, Text, TextInput, Pressable } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";

export default function ChatScreen() {
  const { chatId } = useLocalSearchParams();
  const [message, setMessage] = useState("");

  return (
    <View className="flex-1 bg-background px-4 pt-12">
      <Text className="text-white text-sm mb-4">
        Chat ID: {chatId}
      </Text>

      {/* Messages area */}
      <View className="flex-1 justify-end">
        <Text className="text-gray-400 mb-2">
          (Messages will appear here)
        </Text>
      </View>

      {/* Input */}
      <View className="flex-row items-center mb-6">
        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Message..."
          placeholderTextColor="gray"
          className="flex-1 bg-secondary-800 text-white px-4 py-3 rounded-xl mr-2"
        />

        <Pressable className="bg-primary-title px-4 py-3 rounded-xl">
          <Text className="text-black font-semibold">
            Send
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
