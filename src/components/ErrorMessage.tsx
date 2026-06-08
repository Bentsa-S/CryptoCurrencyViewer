import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

export function ErrorMessage({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <View className="flex-1 justify-center items-center p-4">
      <Ionicons
        name="alert-circle-outline"
        size={60}
        color="#FF3B30"
        className="mb-3"
      />
      <Text className="text-xl font-bold mb-2 text-center text-black dark:text-white">
        Oops! Something went wrong
      </Text>
      <Text className="text-base text-center mb-4 leading-6 text-gray-600 dark:text-gray-300">
        {message}
      </Text>
      <TouchableOpacity
        className="flex-row items-center bg-primary dark:bg-primary px-4 py-3 rounded-lg shadow-md"
        onPress={onRetry}
        activeOpacity={0.8}
      >
        <Ionicons
          name="refresh-outline"
          size={18}
          color="#FFFFFF"
          className="mr-2"
        />
        <Text className="text-white text-base font-semibold">Try Again</Text>
      </TouchableOpacity>
    </View>
  );
}
